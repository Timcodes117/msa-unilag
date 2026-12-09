import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { PageHeader, Section } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/placeholder";
import { AcademicResources } from "@/components/resources/academic-resources";
import { getAcademicResources, getAssociations, getPastQuestions } from "@/lib/data/public";

export const metadata: Metadata = previewMetadata({
  title: "Past Questions",
  description: "Academic resources by year and past examination papers by level, for the Faculty of Management Sciences.",
  path: "/past-questions",
  image: "/FuturisticPastQuestionsStudy.png",
});

export default async function PastQuestionsPage() {
  const [questions, resources, associations] = await Promise.all([
    getPastQuestions(),
    getAcademicResources(),
    getAssociations(),
  ]);
  const byLevel = Map.groupBy(questions, (question) => question.level);
  const levels = [...byLevel.keys()];

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Past Questions"
        description="Course materials for each year, and past examination papers from the Faculty of Management Sciences."
      />
      {resources.length ? (
        <Section id="resources">
          <h2 className="font-display text-2xl font-medium tracking-tight">Academic resources</h2>
          <p className="mb-6 mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Course outlines, slides and other study materials from each department, on Google Drive. They open in a new tab, and
            no account is needed.
          </p>
          <AcademicResources resources={resources} departments={associations} />
        </Section>
      ) : null}
      {questions.length ? (
        <>
          <Section className="pb-0 sm:pb-0">
            {resources.length ? <h2 className="mb-2 font-display text-2xl font-medium tracking-tight">Past papers</h2> : null}
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              Papers are listed by course code so you can find the right sitting quickly. Open a
              paper on Google Drive when a link is available. Listed papers without a link can
              still be requested through your class representative or the MSA academic desk.
            </p>
          </Section>
          {levels.length > 1 && (
            <Section className="py-0 sm:py-0">
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <Chip key={level} href={`#level-${level}`} variant="soft">
                    {level} Level
                  </Chip>
                ))}
              </div>
            </Section>
          )}
          {[...byLevel].map(([level, items]) => (
            <Section key={level}>
              <div id={`level-${level}`}>
                <h2 className="mb-4 font-display text-2xl font-medium tracking-tight">{level} Level</h2>
                <ul className="rounded-[1.5rem] border border-border bg-white p-2">
                  {items.map((question) => (
                    <li key={question.id}>
                      <div className="flex items-start gap-4 rounded-[1.15rem] p-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-white text-[11px] font-semibold tracking-tight">
                          {question.courseCode}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium tracking-tight">{question.courseTitle}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {question.session} · {question.semester}
                          </p>
                        </div>
                        {question.fileUrl ? (
                          <a
                            href={question.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white"
                          >
                            Open
                          </a>
                        ) : (
                          <Badge>No link yet</Badge>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Section>
          ))}
        </>
      ) : (
        <Section>
          {resources.length ? <h2 className="mb-4 font-display text-2xl font-medium tracking-tight">Past papers</h2> : null}
          <EmptyState title="No past questions yet" />
        </Section>
      )}
    </>
  );
}
