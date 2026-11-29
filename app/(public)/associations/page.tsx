import type { Metadata } from "next";
import { AboutMasthead } from "@/components/layout/about-masthead";
import { Section } from "@/components/layout/container";
import { Photo } from "@/components/ui/photo";
import { EmptyState } from "@/components/ui/placeholder";
import { getAssociations } from "@/lib/data/public";

export const metadata: Metadata = { title: "Associations" };

function siteHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function AssociationsPage() {
  const associations = await getAssociations();

  return (
    <>
      <AboutMasthead current="/associations" />
      <Section>
        <p className="mb-10 max-w-2xl text-muted-foreground">
          The departmental associations that make up MSA. Where an association keeps its own site, the address is on the card.
        </p>
        {associations.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {associations.map((association) => (
              <li key={association.id}>
                <article
                  id={association.slug}
                  className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]"
                >
                  {association.photo ? (
                    <Photo
                      src={association.photo}
                      alt={`${association.name} executives`}
                      position={association.photoPosition}
                      className="aspect-[4/3] rounded-none"
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs text-muted-foreground">Association</p>
                    <h2 className="mt-3 font-display text-xl font-medium tracking-tight">
                      {association.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {association.summary}
                    </p>
                    {association.website ? (
                      <a
                        href={association.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 w-fit text-sm font-medium text-[#1B4FBF] underline-offset-4 hover:underline"
                      >
                        {siteHost(association.website)}
                      </a>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Association details coming soon" />
        )}
      </Section>
    </>
  );
}
