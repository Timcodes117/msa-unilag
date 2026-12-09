import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/placeholder";
import { getPastQuestions } from "@/lib/data/public";

export const metadata: Metadata = { title: "Past Questions" };

export default async function PastQuestionsPage() {
  const questions = await getPastQuestions();
  const byLevel = Map.groupBy(questions, (question) => question.level);
  const levels = [...byLevel.keys()];

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Past Questions"
        description="Past examination papers from the Faculty of Management Sciences, grouped by level, session and semester."
      />
      {questions.length ? (
        <>
          <Section className="pb-0 sm:pb-0">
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
          <EmptyState title="No past questions yet" />
        </Section>
      )}
    </>
  );
}
