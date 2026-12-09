import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { AboutMasthead } from "@/components/layout/about-masthead";
import { Section } from "@/components/layout/container";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Prose } from "@/components/ui/prose";
import { getInfoPage } from "@/lib/data/public";

export const metadata: Metadata = previewMetadata({
  title: "Constitution",
  description: "The constitution of the Management Students Association, University of Lagos.",
  path: "/constitution",
});

export default async function ConstitutionPage() {
  const page = await getInfoPage("constitution");

  return (
    <>
      <AboutMasthead current="/constitution" />
      <Section>
        <p className="mb-10 max-w-2xl text-muted-foreground">
          The governing document of the Management Students Association.
        </p>
        <Card className="max-w-3xl">
          {page?.body ? <Prose text={page.body} /> : null}
          {page?.documentUrl ? (
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={page.documentUrl}
                download="MSA-UNILAG-Constitution.pdf"
                className={buttonClasses("primary")}
              >
                Download PDF
              </a>
              <a
                href={page.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary")}
              >
                Open in a new tab
              </a>
            </div>
          ) : !page?.body ? (
            <p className="text-muted-foreground">The constitution will appear here when it is published.</p>
          ) : null}
        </Card>
        {page?.documentUrl ? (
          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-border bg-muted">
            <iframe
              src={`${page.documentUrl}#view=FitH`}
              title="MSA Constitution"
              className="h-[min(80vh,56rem)] w-full"
            />
          </div>
        ) : null}
      </Section>
    </>
  );
}
