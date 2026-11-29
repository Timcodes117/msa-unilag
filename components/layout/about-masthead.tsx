import Image from "next/image";
import { Chip } from "@/components/ui/chip";

export const aboutNav = [
  { href: "/about", label: "Who we are" },
  { href: "/leadership", label: "Leadership" },
  { href: "/associations", label: "Associations" },
  { href: "/constitution", label: "Constitution" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about#contact", label: "Contact us" },
];

export function AboutMasthead({
  current,
  image,
}: {
  current: string;
  image?: {
    src: string;
    alt: string;
    position?: string;
    mobile?: { src: string; position?: string };
  };
}) {
  return (
    <div className={image ? undefined : "pt-[calc(var(--header-h,5.5rem)+2.5rem)] lg:pt-[calc(var(--header-h,8rem)+1.5rem)]"}>
      {image ? (
        <div className="w-full pt-[calc(var(--header-h,5.5rem)+1.5rem)] lg:mx-auto lg:max-w-[75rem] lg:px-6 lg:pt-[calc(var(--header-h,8rem)+2rem)]">
          <h1 className="sr-only">About MSA</h1>
          <div className="relative isolate h-[min(58vh,36rem)] min-h-72 overflow-hidden bg-ink sm:min-h-80 lg:rounded-[2.5rem]">
            {image.mobile ? (
              <Image
                src={image.mobile.src}
                alt={image.alt}
                fill
                preload
                quality={90}
                sizes="100vw"
                className="object-cover lg:hidden"
                style={{ objectPosition: image.mobile.position ?? "center" }}
              />
            ) : null}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload={!image.mobile}
              quality={90}
              sizes="100vw"
              className={image.mobile ? "hidden object-cover lg:block" : "object-cover"}
              style={{ objectPosition: image.position ?? "center" }}
            />
          </div>
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <h1 className="font-display text-[1.85rem] font-bold uppercase leading-none tracking-[-0.03em] text-ink sm:text-[2.65rem]">
            About MSA
          </h1>
        </div>
      )}
      <div className="mx-auto w-full max-w-[75rem] px-6 pb-3 pt-6 sm:pt-8">
        <nav aria-label="About" className="flex flex-wrap items-center gap-2">
          {aboutNav.map((item) => (
            <Chip key={item.href} href={item.href} active={item.href === current} compact>
              {item.label}
            </Chip>
          ))}
        </nav>
      </div>
    </div>
  );
}
