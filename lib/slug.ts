/** URL slug from a title. Keeps letters, numbers and hyphens. */
export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "item";
}

/**
 * With Cache Components, generateStaticParams must return at least one param or the build
 * fails. When a collection is empty, prerender one slug that resolves to notFound();
 * real slugs added later in the admin are still rendered on request.
 */
export function staticSlugParams(slugs: string[]) {
  return (slugs.length ? slugs : ["_"]).map((slug) => ({ slug }));
}
