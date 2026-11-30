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
  });
}

async function connectClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._msaMongoClientPromise) {
      global._msaMongoClientPromise = createMongoClient(uri).connect();
    }
    return global._msaMongoClientPromise;
  }

  if (!clientPromise) {
    clientPromise = createMongoClient(uri).connect();
  }
  return clientPromise;
}

/** Connects only when called, not when the module loads. */
export async function getDb(): Promise<Db> {
  const client = await connectClient();
  return client.db(process.env.MONGODB_DB_NAME?.trim() || "msa");
}
