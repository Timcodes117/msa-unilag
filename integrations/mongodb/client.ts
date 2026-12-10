import "server-only";
import { MongoClient, type Db } from "mongodb";

declare global {
  var _msaMongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | null = null;

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

function createMongoClient(uri: string): MongoClient {
  return new MongoClient(uri, {
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
    // Leave optional fields out instead of saving them as null: forms and pages expect "missing", not null.
    ignoreUndefined: true,
  });
}

async function connectClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._msaMongoClientPromise) {
      global._msaMongoClientPromise = createMongoClient(uri)
        .connect()
        .catch((error) => {
          global._msaMongoClientPromise = undefined;
          throw error;
        });
    }
    return global._msaMongoClientPromise;
  }

  if (!clientPromise) {
    // Forget a failed attempt so the next request tries again instead of failing forever.
    clientPromise = createMongoClient(uri)
      .connect()
      .catch((error) => {
        clientPromise = null;
        throw error;
      });
  }
  return clientPromise;
}

/** Connects only when called, not when the module loads. */
export async function getDb(): Promise<Db> {
  const client = await connectClient();
  return client.db(process.env.MONGODB_DB_NAME?.trim() || "msa");
}

/** Round-trips to the database, for the admin's setup page. Never throws. */
export async function pingDatabase(): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!isMongoConfigured()) return { ok: false, reason: "MONGODB_URI is not set." };
  try {
    await (await getDb()).command({ ping: 1 });
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/auth/i.test(message)) return { ok: false, reason: "Wrong database username or password in MONGODB_URI." };
    if (/ENOTFOUND|querySrv|getaddrinfo/i.test(message)) return { ok: false, reason: "The database address in MONGODB_URI can't be found." };
    if (/timed out|Server selection/i.test(message))
      return { ok: false, reason: "The database didn't answer. In Atlas → Network Access, allow access from anywhere (0.0.0.0/0) for Vercel." };
    return { ok: false, reason: "Couldn't connect to the database." };
  }
}
