import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/lib/media";
import type { NavGroup } from "@/lib/site";

type MegaConfig = {
  allHref: string;
  allLabel: string;
  featured: { src: string; alt: string; position?: string };
  footer: { href: string; label: string }[];
};

const megaByLabel: Record<string, MegaConfig> = {
  About: {
    allHref: "/about",
    allLabel: "All about",
    featured: photos.aboutHero,
    footer: [
      { href: "/leadership", label: "Meet the executives" },
      { href: "/constitution", label: "Read the constitution" },
    ],
  },
  Updates: {
    allHref: "/news",
    allLabel: "All updates",
    featured: photos.welcomeBack,
    footer: [
      { href: "/events", label: "See upcoming events" },
      { href: "/gallery", label: "Open the gallery" },
    ],
  },
  Resources: {
    allHref: "/past-questions",
    allLabel: "All resources",
    featured: photos.pastQuestions,
    footer: [
      { href: "/past-questions", label: "Browse past questions" },
      { href: "/cgpa-calculator", label: "Open the calculator" },
    ],
  },
};

export function HeaderMega({
  group,
  top,
  onMouseEnter,
  onMouseLeave,
}: {
  group: NavGroup;
  top: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  if (!group.children) return null;
  const mega = megaByLabel[group.label];
  if (!mega) return null;

  return (
    <div
      className="fixed inset-x-0 z-50 border-b border-border bg-white"
      style={{ top: Math.max(top - 1, 0) }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onMouseEnter}
    >
      <div
        className="max-h-[calc(100dvh-8.5rem)] overflow-y-auto overflow-x-hidden"
        style={{ maxHeight: `calc(100dvh - ${Math.max(top, 0)}px)` }}
      >
        <div className="mx-auto max-w-[88rem] px-5 py-6 sm:px-8 lg:px-12 lg:py-7">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{group.label}</h3>
            <Link href={mega.allHref} className="shrink-0 text-sm font-medium text-blue hover:text-ink">
              {mega.allLabel} →
            </Link>
          </div>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
            <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {group.children.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block">
                    <p className="font-medium tracking-tight text-ink">{link.label}</p>
                    {link.description && (
                      <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={mega.allHref} className="group hidden lg:block">
              <Photo
                src={mega.featured.src}
                alt={mega.featured.alt}
                position={mega.featured.position}
                className="h-44 w-full xl:h-48"
                sizes="20rem"
              />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink">
            {mega.footer.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-blue">
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
