import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { Suspense } from "react";
import { PageHeader, Section } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ListRow } from "@/components/ui/list-row";
import { EmptyState } from "@/components/ui/placeholder";
import { searchSite } from "@/lib/data/search";
import { pillFieldClass } from "@/lib/utils";

export const metadata: Metadata = previewMetadata({
  title: "Search",
  description: "Search notices, events, past questions, study resources and more across MSA UNILAG.",
  path: "/search",
});

function SearchForm({ defaultValue }: { defaultValue?: string }) {
  return (
    <form action="/search" role="search" className="flex max-w-2xl items-center gap-2">
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search news, events, resources, associations…"
        aria-label="Search the website"
        className={pillFieldClass}
      />
      <Button type="submit" className="h-14 px-6">
        Search
      </Button>
    </form>
  );
}

async function SearchResults({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const results = await searchSite(query);

  return (
    <>
      <SearchForm defaultValue={query} />
      <div className="mt-10">
        {!query ? null : results.length ? (
          <>
            <p className="mb-3 text-sm text-muted-foreground">
              {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
            </p>
            <ul className="rounded-[1.5rem] border border-border bg-white p-2">
              {results.map((result) => (
                <li key={`${result.type}-${result.href}-${result.title}`}>
                  <ListRow
                    href={result.href}
                    mark={
                      <span className="px-1 text-center text-[10px] font-medium uppercase leading-tight tracking-wide text-muted-foreground">
                        {result.type}
                      </span>
                    }
                    title={result.title}
                    description={result.snippet}
                  />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState title={`No results for “${query}”`} description="Try a different word." />
        )}
      </div>
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <>
      <PageHeader title="Search" description="Find pages, news, events, people and resources." />
      <Section>
        <Suspense fallback={<SearchForm />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </Section>
    </>
  );
}
