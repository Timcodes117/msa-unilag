import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { PageHeader, Section } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { gradeScale } from "@/lib/cgpa";
import { Calculator } from "./calculator";

export const metadata: Metadata = previewMetadata({
  title: "CGPA Calculator",
  description: "Free GPA and CGPA calculator for management students. No account needed.",
  path: "/cgpa-calculator",
  image: "/IridescentCalculator.png",
});

export default function CgpaCalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="CGPA Calculator"
        description="Calculate your semester GPA and cumulative CGPA. Free for everyone, no sign-in required."
      />
      <Section>
        <Calculator />
      </Section>
      <Section title="Grading scale">
        <ul className="flex flex-wrap gap-3">
          {gradeScale.map((entry) => (
            <li key={entry.grade}>
              <Card className="px-4 py-3 sm:p-4">
                <span className="font-semibold">{entry.grade}</span>
                <span className="ml-2 text-sm text-muted-foreground">
                  {entry.points} point{entry.points === 1 ? "" : "s"} · {entry.minScore}+
                </span>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
