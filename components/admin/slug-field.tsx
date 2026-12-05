"use client";

import { useState } from "react";
import { slugify } from "@/lib/slug";
import { fieldClass } from "@/lib/utils";
import { Field } from "./editor-field";

export function TitleSlugFields({
  defaultTitle = "",
  defaultSlug = "",
  lockSlug,
}: {
  defaultTitle?: string;
  defaultSlug?: string;
  lockSlug?: boolean;
}) {
  const [title, setTitle] = useState(defaultTitle);
  const [slug, setSlug] = useState(defaultSlug);
  const [slugTouched, setSlugTouched] = useState(lockSlug || Boolean(defaultSlug));

  return (
    <>
      <Field label="Title">
        <input
          name="title"
          required
          value={title}
          onChange={(event) => {
            const next = event.target.value;
            setTitle(next);
            if (!slugTouched) setSlug(slugify(next));
          }}
          className={fieldClass}
        />
      </Field>
      <Field label="URL slug" hint="Used in the public page address.">
        <input
          name="slug"
          required
          value={slug}
          onChange={(event) => {
            setSlugTouched(true);
            setSlug(slugify(event.target.value));
          }}
          className={fieldClass}
        />
      </Field>
    </>
  );
}
