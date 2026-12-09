import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { PageHeader, Section } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/placeholder";
import { getSettings, getSponsors } from "@/lib/data/public";

export const metadata: Metadata = previewMetadata({
  title: "Sponsors",
  description: "Organisations that support MSA UNILAG programmes and students.",
  path: "/sponsors",
});

export default async function SponsorsPage() {
  const [sponsors, settings] = await Promise.all([getSponsors(), getSettings()]);
  const email = settings.contact.email;

  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Sponsors"
        description="The organisations that support MSA and its students."
      />
      <Section>
        {sponsors.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((sponsor) => (
              <li key={sponsor.id}>
                <Card className="h-full min-h-44">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-medium tracking-tight">{sponsor.name}</h2>
                    {sponsor.tier && <Badge tone="peach">{sponsor.tier}</Badge>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {sponsor.description}
                  </p>
                  {sponsor.website && (
                    <a
                      href={sponsor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-sm font-medium"
                    >
                      Visit website →
                    </a>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Sponsor information coming soon" />
        )}
      </Section>
      <Section title="Partner with MSA">
        <Card className="max-w-3xl">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            MSA works with organisations that want to reach management students through Faculty Week,
            career conversations, academic support and public notices. Partnerships can cover printing,
            venues, prizes, professional speakers or a named programme.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Write to {email} with your organisation, what you can offer, and which
            session activities you want to support. The public relations desk will reply with the
            current partnership note.
          </p>
          <a href={email ? `mailto:${email}` : "/about#contact"} className={buttonClasses("secondary", "mt-8")}>
            Email MSA
          </a>
        </Card>
      </Section>
    </>
  );
}
