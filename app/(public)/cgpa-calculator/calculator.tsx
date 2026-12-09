"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  classOfDegree,
  cumulative,
  gradeScale,
  summarise,
  type Grade,
} from "@/lib/cgpa";
import { fieldClass } from "@/lib/utils";

type Row = { id: number; course: string; units: string; grade: Grade | "" };

let nextId = 4;
const initialRows: Row[] = [
  { id: 1, course: "", units: "", grade: "" },
  { id: 2, course: "", units: "", grade: "" },
  { id: 3, course: "", units: "", grade: "" },
];

export function Calculator() {
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [prevCgpa, setPrevCgpa] = useState("");
  const [prevUnits, setPrevUnits] = useState("");

  const update = (id: number, patch: Partial<Row>) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));

  const semester = summarise(
    rows.flatMap((row) => (row.grade === "" ? [] : [{ units: Number(row.units), grade: row.grade }])),
  );
  const hasSemester = semester.units > 0;
  const hasPrevious = prevCgpa !== "" && prevUnits !== "";
  const cgpa = cumulative(
    semester,
    hasPrevious ? { cgpa: Number(prevCgpa), units: Number(prevUnits) } : null,
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-8 rounded-[1.5rem] border border-border bg-white p-4 sm:p-8">
        <fieldset className="space-y-3">
          <legend className="mb-3 text-lg font-semibold tracking-tight">This semester&apos;s courses</legend>
          {rows.map((row, index) => (
            <div
              key={row.id}
              // Phones: a small card per course, name on its own line. Wider screens: one row per course.
              className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-end gap-2 rounded-2xl border border-border p-3 sm:grid-cols-[minmax(0,1fr)_6rem_7.5rem_2.5rem] sm:rounded-none sm:border-0 sm:p-0"
            >
              <label className="col-span-3 min-w-0 space-y-1 text-sm sm:col-span-1">
                <span className={index === 0 ? "font-medium" : "font-medium sm:sr-only"}>
                  <span className="sm:hidden">Course {index + 1} </span>
                  <span className="hidden sm:inline">Course </span>(optional)
                </span>
                <input
                  value={row.course}
                  onChange={(event) => update(row.id, { course: event.target.value })}
                  placeholder="e.g. ACC 101"
                  className={fieldClass}
                />
              </label>
              <label className="min-w-0 space-y-1 text-sm">
                <span className={index === 0 ? "font-medium" : "font-medium sm:sr-only"}>Units</span>
                <input
                  type="number"
                  min={0}
                  max={12}
                  inputMode="numeric"
                  value={row.units}
                  onChange={(event) => update(row.id, { units: event.target.value })}
                  placeholder="3"
                  className={fieldClass}
                />
              </label>
              <label className="min-w-0 space-y-1 text-sm">
                <span className={index === 0 ? "font-medium" : "font-medium sm:sr-only"}>Grade</span>
                <select
                  value={row.grade}
                  onChange={(event) => update(row.id, { grade: event.target.value as Grade })}
                  className={fieldClass}
                >
                  <option value="">Select</option>
                  {gradeScale.map((entry) => (
                    <option key={entry.grade} value={entry.grade}>
                      {entry.grade} ({entry.points})
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                aria-label={`Remove course ${index + 1}`}
                onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
                className="h-11 rounded-2xl text-lg text-muted-foreground hover:bg-muted"
              >
                ×
              </button>
            </div>
          ))}
          <Button
            type="button"
            variant="secondary"
            onClick={() => setRows((current) => [...current, { id: nextId++, course: "", units: "", grade: "" }])}
          >
            Add course
          </Button>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="mb-2 text-lg font-semibold tracking-tight">Previous results (optional)</legend>
          <p className="text-sm text-muted-foreground">
            Enter your CGPA and total units so far to get your new cumulative CGPA.
          </p>
          <div className="grid max-w-md gap-3 min-[380px]:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span className="font-medium">Previous CGPA</span>
              <input
                type="number"
                step="0.01"
                min={0}
                max={5}
                value={prevCgpa}
                onChange={(event) => setPrevCgpa(event.target.value)}
                placeholder="e.g. 4.25"
                className={fieldClass}
              />
            </label>
            <label className="space-y-1 text-sm">
              <span className="font-medium">Units completed</span>
              <input
                type="number"
                min={0}
                value={prevUnits}
                onChange={(event) => setPrevUnits(event.target.value)}
                placeholder="e.g. 48"
                className={fieldClass}
              />
            </label>
          </div>
        </fieldset>
      </div>

      {hasSemester ? (
        // On phones the results card sits below the form, so keep the numbers in view while typing.
        <div
          aria-hidden
          className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-3 text-white shadow-[0_12px_30px_rgba(4,30,84,0.35)] lg:hidden"
        >
          <span className="text-sm text-white/70">
            GPA <span className="ml-1 font-display text-xl font-medium text-white">{semester.gpa.toFixed(2)}</span>
          </span>
          {hasPrevious ? (
            <span className="text-sm text-white/70">
              CGPA <span className="ml-1 font-display text-xl font-medium text-white">{cgpa.toFixed(2)}</span>
            </span>
          ) : (
            <span className="text-xs text-white/60">{semester.units} units</span>
          )}
        </div>
      ) : null}

      <aside className="mb-20 h-fit rounded-[1.75rem] bg-ink p-7 text-white lg:sticky lg:top-28 lg:mb-0" aria-live="polite">
        <p className="text-sm text-white/60">Semester GPA</p>
        <p className="mt-1 font-display text-5xl font-medium tracking-[-0.04em]">
          {hasSemester ? semester.gpa.toFixed(2) : "—"}
        </p>
        {hasSemester ? <p className="mt-1 text-xs text-white/50">{semester.units} units</p> : null}

        {hasPrevious && hasSemester ? (
          <>
            <p className="mt-8 text-sm text-white/60">Cumulative CGPA</p>
            <p className="mt-1 font-display text-5xl font-medium tracking-[-0.04em]">{cgpa.toFixed(2)}</p>
          </>
        ) : null}

        {hasSemester ? (
          <p className="mt-8 inline-flex rounded-full bg-peach px-3 py-1 text-sm font-medium text-ink">
            {classOfDegree(hasPrevious ? cgpa : semester.gpa)}
          </p>
        ) : null}
      </aside>
    </div>
  );
}
