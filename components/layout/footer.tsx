import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/ui/logo";
import { cacheLife } from "next/cache";
import { getSettings } from "@/lib/data/public";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Resources", href: "/past-questions" },
];

const socialIcons = {
  X: XIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
  LinkedIn: LinkedInIcon,
} as const;

export async function Footer() {
  const settings = await getSettings();
  const email = settings.contact.email;

  return (
    <footer className="relative z-20 border-t border-[#E8ECF1] bg-white">
      <Container className="py-12 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              Management Students Association, University of Lagos.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Quick Links</p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#4B5563] underline-offset-4 hover:text-ink hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Get in Touch</p>
            <ul className="mt-4 flex gap-2.5">
              {settings.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-11 items-center justify-center rounded-full border border-[#E7EBF0] text-ink hover:bg-[#F5F6F8]"
                    >
                      {Icon ? <Icon /> : social.label.slice(0, 1)}
                    </a>
                  </li>
                );
              })}
            </ul>
            {email && (
              <a href={`mailto:${email}`} className="mt-4 inline-block text-sm text-ink underline underline-offset-4">
                {email}
              </a>
            )}
          </div>
          <div>
            <Image src="/brand/msa-logo.png" alt="" width={36} height={36} className="size-9 rounded-lg" />
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              A proud student body of the Faculty of Management Sciences, UNILAG.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-[#E8ECF1] pt-5 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {await currentYear()} MSA UNILAG. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/constitution" className="hover:text-ink hover:underline">
              Constitution
            </Link>
            <Link href="/sponsors" className="hover:text-ink hover:underline">
              Sponsors
            </Link>
            <Link href="/about#contact" className="hover:text-ink hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M14.2 3h2.4c.2 1.8 1.3 3.3 3.2 3.8v2.4c-1.1 0-2.1-.3-3.1-.9v6.6c0 3.3-2.6 5.6-5.8 5.6S5 18.2 5 14.9c0-3.2 2.5-5.5 5.6-5.6v2.5c-1.4.1-2.5 1.3-2.5 3 0 1.7 1.3 3.1 3 3.1s3-1.4 3-3.2V3Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
      <path d="M17.6 3H20l-6.2 7.1L21 21h-5.5l-4.3-6.3L6.2 21H4l6.6-7.6L3.2 3h5.6l3.9 5.8L17.6 3Zm-1 16.2h1.5L7.5 4.7H5.9l10.7 14.5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16.7" cy="7.3" r="0.9" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M6.5 9.5H4V20h2.5V9.5ZM5.3 4C4.4 4 3.7 4.7 3.7 5.6s.7 1.6 1.6 1.6 1.6-.7 1.6-1.6S6.1 4 5.3 4ZM20 20h-2.5v-5.6c0-1.6-.6-2.5-1.8-2.5-1 0-1.5.7-1.8 1.3-.1.2-.1.5-.1.8V20H11s.1-9.2 0-10.5h2.5v1.7c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4.1 1.5 4.1 4.8V20Z" />
    </svg>
  );
}
