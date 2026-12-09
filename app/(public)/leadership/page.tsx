import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { AboutMasthead } from "@/components/layout/about-masthead";
import { Section } from "@/components/layout/container";
import { ExecGrid } from "@/components/leadership/exec-grid";
import { ExecProfiles } from "@/components/leadership/exec-profile-card";
import { getExecutives, getSettings } from "@/lib/data/public";

export const metadata: Metadata = previewMetadata({
  title: "Leadership",
  description: "Meet the executives who run the Management Students Association.",
  path: "/leadership",
});

export default async function LeadershipPage() {
  const [executives, settings] = await Promise.all([getExecutives(), getSettings()]);
  const withBio = executives.filter((executive) => executive.bio);
  const withoutBio = executives.filter((executive) => !executive.bio);

  return (
    <>
      <AboutMasthead current="/leadership" />
      <Section>
        <p className="mb-10 max-w-2xl text-muted-foreground">
          Current MSA executives for the {settings.currentSession} academic session.
        </p>
        {withBio.length ? (
          <div className={withoutBio.length ? "mb-4" : undefined}>
            <ExecProfiles executives={withBio} currentSession={settings.currentSession} />
          </div>
        ) : null}
        {withoutBio.length ? <ExecGrid executives={withoutBio} featuredPresident={false} /> : null}
      </Section>
    </>
  );
}
