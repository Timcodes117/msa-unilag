"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition, type ReactNode } from "react";
import { postNewsComment, type CommentActionState } from "@/app/(public)/news/comment-actions";
import { likeNotice } from "@/app/(public)/news/like-actions";
import type { NewsComment } from "@/lib/types";
import { fieldClass, formatDate, initials, textareaClass } from "@/lib/utils";

export type FeedPost = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  publishedAt: string;
  pinned?: boolean;
  image?: { src: string; alt: string; contain?: boolean };
  links?: { label: string; href: string }[];
  commentCount?: number;
  likeCount?: number;
};

export type BlogSlide = {
  slug: string;
  title: string;
  publishedAt: string;
  cover?: string;
};

export type SideAccount = {
  name: string;
  href: string;
  detail: string;
  image?: string;
};

export type SideFeature = {
  title: string;
  href: string;
  image?: string;
  label: string;
};

const commentInitial: CommentActionState = { error: null };
const NAME_KEY = "msa-comment-name";

function LogoMark() {
  return (
    <Image src="/brand/msa-logo.png" alt="" width={40} height={40} className="size-10 rounded-full bg-white object-cover" />
  );
}

function IconButton({
  label,
  active,
  onClick,
  href,
  children,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
  children: ReactNode;
}) {
  const className = `inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
    active ? "bg-[#E7F0FA] text-[#1B4FBF]" : "bg-[#F2F4F5] text-[#576F76] hover:bg-[#E4E7E9]"
  }`;
  const content = (
    <>
      {children}
      <span>{label}</span>
    </>
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={label} aria-pressed={active} className={className}>
      {content}
    </button>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Which notices this browser has liked, kept on the device so the heart shows filled on return visits. */
const LIKED_KEY = "msa-liked-notices";
const LIKED_EVENT = "msa-liked-change";

function subscribeToLikes(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LIKED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LIKED_EVENT, onChange);
  };
}

function readLikedRaw() {
  return window.localStorage.getItem(LIKED_KEY) ?? "[]";
}

function parseLiked(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function rememberLiked(slug: string, liked: boolean) {
  const current = new Set(parseLiked(readLikedRaw()));
  if (liked) current.add(slug);
  else current.delete(slug);
  window.localStorage.setItem(LIKED_KEY, JSON.stringify([...current].slice(-500)));
  window.dispatchEvent(new Event(LIKED_EVENT));
}

const heart =
  "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z";

/** A like saved on the server: one per browser per notice, shown to everyone. */
function LikeButton({ slug, initialCount }: { slug: string; initialCount: number }) {
  const likedRaw = useSyncExternalStore(subscribeToLikes, readLikedRaw, () => "[]");
  const storedLiked = useMemo(() => parseLiked(likedRaw).includes(slug), [likedRaw, slug]);
  const [shown, setShown] = useState<{ liked: boolean; count: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const liked = shown?.liked ?? storedLiked;
  const count = shown?.count ?? Math.max(initialCount, storedLiked ? 1 : 0);

  function toggle() {
    if (pending) return;
    const next = !liked;
    const before = { liked, count };
    // Show the change at once; the saved count replaces it when the server answers.
    setShown({ liked: next, count: Math.max(0, count + (next ? 1 : -1)) });
    setError(null);
    startTransition(async () => {
      const result = await likeNotice(slug, next).catch(() => ({ error: "Your like couldn’t be saved. Try again." }));
      if ("error" in result) {
        setShown(before);
        setError(result.error);
        return;
      }
      rememberLiked(slug, result.liked);
      setShown({ liked: result.liked, count: result.count });
    });
  }

  const label = count === 0 ? "Like" : count === 1 ? "1 like" : `${count} likes`;
  return (
    <span className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={liked}
        aria-label={liked ? `Unlike this notice (${label})` : `Like this notice (${label})`}
        className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
          liked ? "bg-[#FDECEF] text-[#C8264B]" : "bg-[#F2F4F5] text-[#576F76] hover:bg-[#E4E7E9]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`size-4 transition-transform ${liked ? "scale-110" : ""}`}
          fill={liked ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden
        >
          <path d={heart} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>{label}</span>
      </button>
      {error ? (
        <span role="status" className="mt-1 text-[11px] text-[#C8264B]">
          {error}
        </span>
      ) : null}
    </span>
  );
}

function PostActions({
  slug,
  replyCount,
  replyHref,
  likeCount = 0,
}: {
  slug: string;
  replyCount: number;
  replyHref?: string;
  likeCount?: number;
}) {
  const [shared, setShared] = useState(false);

  async function share() {
    const url = `${window.location.origin}/news/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
      } catch {
        /* dismissed */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 1600);
    } catch {
      setShared(false);
    }
  }

  return (
    <footer className="mt-3">
      <div className="flex flex-wrap items-start gap-2">
        <LikeButton slug={slug} initialCount={likeCount} />
        <IconButton
          label={replyCount === 0 ? "Comment" : replyCount === 1 ? "1 comment" : `${replyCount} comments`}
          href={replyHref ?? "#comments"}
        >
          <Glyph d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </IconButton>
        <IconButton label={shared ? "Copied" : "Share"} onClick={share}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M21 3 10.5 13.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m21 3-6.8 18-3.7-7.5L3 9.8 21 3z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
      </div>
    </footer>
  );
}

function BlogCarousel({ posts }: { posts: BlogSlide[] }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const scroller = ref.current;
    if (!scroller) return;
    const card = scroller.querySelector("a");
    const gap = 12;
    const distance = card ? card.getBoundingClientRect().width + gap : 280;
    scroller.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  if (!posts.length) return null;

  return (
    <section className="mt-6" aria-label="From the blog">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-medium tracking-tight text-ink">From the blog</h2>
        <div className="flex items-center gap-2">
          <Link href="/blog" className="text-sm font-medium text-[#1B4FBF] hover:underline">
            All posts
          </Link>
          <button type="button" onClick={() => move(-1)} className="flex size-8 items-center justify-center rounded-full ring-1 ring-slate-200 text-ink" aria-label="Previous posts">
            <Glyph d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" onClick={() => move(1)} className="flex size-8 items-center justify-center rounded-full ring-1 ring-slate-200 text-ink" aria-label="Next posts">
            <Glyph d="M9 6l6 6-6 6" />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="mt-3 flex snap-x gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="w-[15.5rem] shrink-0 snap-start overflow-hidden rounded-2xl ring-1 ring-slate-200 lg:w-[calc((100%-1.5rem)/3)]"
          >
            <span className="relative block aspect-[16/9] bg-[#E8EEF6]">
              {post.cover ? (
                <Image
                  src={post.cover}
                  alt=""
                  fill
                  sizes="250px"
                  className={post.cover.endsWith(".png") ? "object-contain" : "object-cover"}
                />
              ) : null}
            </span>
            <span className="block px-3 py-3">
              <span className="block text-sm font-semibold leading-snug text-ink">{post.title}</span>
              <span className="mt-1 block text-xs text-slate-500">{formatDate(post.publishedAt)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function NewsFeed({
  posts,
  blog,
  accounts,
  feature,
}: {
  posts: FeedPost[];
  blog: BlogSlide[];
  accounts: SideAccount[];
  feature?: SideFeature | null;
}) {
  const [filter, setFilter] = useState<"latest" | "pinned">("latest");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const base = filter === "pinned" ? posts.filter((post) => post.pinned) : posts;
    const needle = query.trim().toLowerCase();
    if (!needle) return base;
    return base.filter(
      (post) => post.title.toLowerCase().includes(needle) || post.summary.toLowerCase().includes(needle),
    );
  }, [filter, posts, query]);

  return (
    <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-16 pt-[calc(var(--header-h,5.5rem)+1.25rem)] sm:px-6 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-10 lg:px-10 lg:pt-[calc(var(--header-h,8rem)+1rem)]">
      <div className="min-w-0">
        <h1 className="font-display text-[2rem] font-medium tracking-[-0.04em] text-ink">News</h1>
        <p className="mt-1 text-sm text-slate-500">Notices from the association, as posts.</p>

        <label className="mt-5 flex h-9 max-w-sm items-center gap-2 rounded-full px-3 ring-1 ring-slate-200">
          <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <circle cx="11" cy="11" r="6" />
            <path d="M16 16l4 4" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notices"
            className="w-full bg-transparent text-xs text-ink outline-none placeholder:text-slate-400"
          />
        </label>

        {/* Blog carousel is hidden on the news page. */}
        {false ? <BlogCarousel posts={blog} /> : null}

        <div className="mt-6 flex max-w-[42rem] gap-2">
          {(
            [
              ["latest", "Latest"],
              ["pinned", "Pinned"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                filter === id ? "bg-ink text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex max-w-[42rem] flex-col">
          {visible.length ? (
            visible.map((post) => (
              <article key={post.slug} className="border-t border-slate-200 py-5">
                <header className="flex items-center gap-3">
                  <LogoMark />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      MSA UNILAG
                      {post.pinned ? <span className="ml-2 rounded-full bg-[#E7F0FA] px-2 py-0.5 text-[11px] font-medium text-[#1B4FBF]">Pinned</span> : null}
                    </p>
                    <p className="text-xs text-slate-500">@msaunilag · {formatDate(post.publishedAt)}</p>
                  </div>
                </header>
                <Link href={`/news/${post.slug}`} className="mt-3 block">
                  <h2 className="font-display text-lg font-medium leading-snug tracking-[-0.02em] text-ink">{post.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{post.summary}</p>
                  {post.image ? (
                    <span className="relative mt-3 block aspect-[16/10] overflow-hidden rounded-2xl bg-[#E8EEF6]">
                      <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes="(min-width: 1024px) 56rem, 100vw"
                        className={post.image.contain ? "object-contain" : "object-cover"}
                      />
                    </span>
                  ) : null}
                </Link>
                <PostActions
                  slug={post.slug}
                  replyCount={post.commentCount ?? 0}
                  replyHref={`/news/${post.slug}#comments`}
                  likeCount={post.likeCount ?? 0}
                />
              </article>
            ))
          ) : (
            <p className="px-1 py-10 text-center text-sm text-slate-500">
              {query.trim() ? "No notices match that search." : "Nothing is pinned right now."}
            </p>
          )}
        </div>
      </div>

      <aside className="hidden lg:block lg:self-stretch">
        <div className="sticky top-[calc(var(--header-h,8rem)+1rem)] flex flex-col gap-4">
          <section className="rounded-[1.35rem] p-5 ring-1 ring-slate-200">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-ink">Associations</h2>
              <Link href="/associations" className="text-xs font-medium text-[#1B4FBF] hover:underline">
                View all
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-slate-200">
              {accounts.map((account) => (
                <li key={account.name} className="py-3">
                  <Link href={account.href} className="flex items-center gap-3">
                    <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-[#E8EEF6]">
                      {account.image ? <Image src={account.image} alt="" fill sizes="36px" className="object-cover" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink">{account.name}</span>
                      <span className="block truncate text-xs text-slate-500">{account.detail}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          {feature ? <div className="h-px bg-slate-200" aria-hidden /> : null}
          {feature ? (
            <section className="overflow-hidden rounded-[1.35rem] ring-1 ring-slate-200">
              <div className="flex items-center justify-between gap-3 px-5 pt-5">
                <h2 className="text-sm font-semibold text-ink">{feature.label}</h2>
                <Link href={feature.href} className="text-xs font-medium text-[#1B4FBF] hover:underline">
                  Open
                </Link>
              </div>
              <Link href={feature.href} className="mt-3 block">
                {feature.image ? (
                  <span className="relative block aspect-[16/9] bg-[#E8EEF6]">
                    <Image src={feature.image} alt="" fill sizes="360px" className={feature.image.endsWith(".png") ? "object-contain" : "object-cover"} />
                  </span>
                ) : null}
                <span className="block px-5 py-4 text-sm font-semibold leading-snug text-ink">{feature.title}</span>
              </Link>
            </section>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readStoredName() {
  return window.localStorage.getItem(NAME_KEY) ?? "";
}

function rememberName(value: string) {
  const name = value.trim();
  if (name) window.localStorage.setItem(NAME_KEY, name);
}

function CommentForm({
  slug,
  parentId,
  replyingTo,
  onCancel,
}: {
  slug: string;
  /** Set when this form posts a reply. */
  parentId?: string;
  replyingTo?: string;
  onCancel?: () => void;
}) {
  const [state, action, pending] = useActionState(postNewsComment.bind(null, slug), commentInitial);
  const reply = Boolean(parentId);
  const postedId = state.comment?.id;

  useEffect(() => {
    if (!postedId) return;
    const frame = window.requestAnimationFrame(() =>
      document.getElementById(`comment-${postedId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [postedId]);
  // The name remembered from an earlier comment fills the field until the visitor types their own.
  const storedName = useSyncExternalStore(subscribeToStorage, readStoredName, () => "");
  const [typedName, setTypedName] = useState<string | null>(null);
  const name = typedName ?? storedName;

  return (
    <form
      action={(formData) => {
        rememberName(String(formData.get("name") ?? ""));
        action(formData);
      }}
      className={reply ? "mt-3 flex flex-col gap-3 rounded-2xl bg-slate-50 p-4" : "mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4"}
    >
      {parentId ? <input type="hidden" name="parentId" value={parentId} /> : null}
      <p className="text-sm text-slate-500">
        {reply ? (
          <>
            Replying to <span className="font-medium text-ink">{replyingTo}</span>
          </>
        ) : (
          "No account needed. Leave your name and a message."
        )}
      </p>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <label className="space-y-1 text-sm">
        <span className="font-medium text-ink">Username</span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={40}
          value={name}
          onChange={(event) => setTypedName(event.target.value)}
          onBlur={(event) => rememberName(event.target.value)}
          placeholder="Your name"
          autoComplete="nickname"
          className={fieldClass}
        />
      </label>
      <label className="space-y-1 text-sm">
        <span className="font-medium text-ink">Message</span>
        <textarea
          name="message"
          required
          minLength={2}
          maxLength={1000}
          rows={reply ? 3 : 4}
          placeholder={reply ? `Write a reply to ${replyingTo}` : "Write a comment on this notice"}
          className={`${textareaClass} ${reply ? "min-h-[5rem]" : "min-h-[7rem]"}`}
          autoFocus={reply}
        />
      </label>
      {state.error ? (
        <p role="alert" className="text-sm text-peach-strong">
          {state.error}
        </p>
      ) : null}
      <div className="flex items-center justify-end gap-2">
        {onCancel ? (
          <button type="button" onClick={onCancel} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {pending ? "Posting…" : reply ? "Post reply" : "Post comment"}
        </button>
      </div>
    </form>
  );
}

function CommentBody({ comment, onReply }: { comment: NewsComment; onReply: () => void }) {
  return (
    <div id={`comment-${comment.id}`} className="flex scroll-mt-32 gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white">
        {initials(comment.name)}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">
          {comment.name} <span className="font-normal text-slate-400">{formatDate(comment.createdAt)}</span>
        </p>
        <p className="mt-0.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600">
          {comment.replyToName ? <span className="font-medium text-[#1B4FBF]">@{comment.replyToName} </span> : null}
          {comment.message}
        </p>
        <button type="button" onClick={onReply} className="mt-1 text-xs font-semibold text-slate-500 hover:text-ink">
          Reply
        </button>
      </div>
    </div>
  );
}

/** Top-level comments, each with its replies indented underneath. */
function CommentList({ slug, comments }: { slug: string; comments: NewsComment[] }) {
  // The open reply box remembers how many comments there were, so it closes once a new one arrives.
  const [open, setOpen] = useState<{ threadId: string; targetId: string; name: string; count: number } | null>(null);
  const ids = new Set(comments.map((comment) => comment.id));
  const top = comments.filter((comment) => !comment.parentId || !ids.has(comment.parentId));
  const replies = Map.groupBy(
    comments.filter((comment) => comment.parentId && ids.has(comment.parentId)),
    (comment) => comment.parentId!,
  );
  // The reply joins the thread of the top-level comment, but names the person it answers.
  const replyTo = (threadId: string, target: NewsComment) =>
    setOpen({ threadId, targetId: target.id, name: target.name, count: comments.length });
  const active = open && open.count === comments.length ? open : null;

  return (
    <ol className="mt-4 space-y-5">
      {top.map((comment) => {
        const thread = replies.get(comment.id) ?? [];
        return (
          <li key={comment.id}>
            <CommentBody comment={comment} onReply={() => replyTo(comment.id, comment)} />
            {thread.length || active?.threadId === comment.id ? (
              <div className="ml-4 mt-3 space-y-3 border-l-2 border-slate-100 pl-4 sm:ml-11">
                {thread.length ? (
                  <ol className="space-y-3">
                    {thread.map((reply) => (
                      <li key={reply.id}>
                        <CommentBody comment={reply} onReply={() => replyTo(comment.id, reply)} />
                      </li>
                    ))}
                  </ol>
                ) : null}
                {active?.threadId === comment.id ? (
                  <CommentForm
                    key={active.targetId}
                    slug={slug}
                    parentId={active.targetId}
                    replyingTo={active.name}
                    onCancel={() => setOpen(null)}
                  />
                ) : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function NewsThread({ post, comments }: { post: FeedPost; comments: NewsComment[] }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-[calc(var(--header-h,5.5rem)+1.25rem)] sm:px-6 lg:pt-[calc(var(--header-h,8rem)+1rem)]">
      <Link href="/news" className="text-sm text-slate-500 hover:text-ink">
        Back to news
      </Link>
      <article className="mt-4">
        <header className="flex items-center gap-3">
          <LogoMark />
          <div>
            <p className="text-sm font-semibold text-ink">MSA UNILAG</p>
            <p className="text-xs text-slate-500">@msaunilag · {formatDate(post.publishedAt)}</p>
          </div>
        </header>
        <h1 className="mt-4 font-display text-2xl font-medium leading-snug tracking-[-0.03em] text-ink">{post.title}</h1>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700">
          {post.body.split(/\n\n+/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {post.image ? (
          <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl bg-[#E8EEF6]">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              sizes="40rem"
              className={post.image.contain ? "object-contain" : "object-cover"}
              priority
            />
          </div>
        ) : null}
        {post.links?.length ? (
          <p className="mt-4 flex flex-wrap gap-2">
            {post.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#E7F0FA] px-3 py-1 text-xs font-medium text-[#1B4FBF] hover:underline">
                {link.label}
              </a>
            ))}
          </p>
        ) : null}
        <PostActions slug={post.slug} replyCount={comments.length} likeCount={post.likeCount ?? 0} />
      </article>

      <section id="comments" className="mt-8">
        <h2 className="text-sm font-semibold text-ink">
          {comments.length === 1 ? "1 comment" : `${comments.length} comments`}
        </h2>
        {comments.length ? (
          <CommentList slug={post.slug} comments={comments} />
        ) : (
          <p className="mt-3 text-sm text-slate-500">Be the first to comment. No sign-in required.</p>
        )}
        <CommentForm slug={post.slug} />
      </section>
    </div>
  );
}
