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
      <div className="space-y-8 rounded-[1.5rem] border border-border bg-white p-6 sm:p-8">
        <fieldset className="space-y-3">
          <legend className="mb-3 text-lg font-semibold tracking-tight">This semester&apos;s courses</legend>
          <div className="hidden grid-cols-[1fr_6rem_6rem_2.5rem] gap-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Course (optional)</span>
            <span>Units</span>
            <span>Grade</span>
          </div>
          {rows.map((row, index) => (
            <div key={row.id} className="grid grid-cols-[1fr_5rem_5rem_2.5rem] gap-2 sm:grid-cols-[1fr_6rem_6rem_2.5rem]">
              <input
                aria-label={`Course ${index + 1} name`}
                value={row.course}
                onChange={(event) => update(row.id, { course: event.target.value })}
                className={fieldClass}
              />
              <input
                aria-label={`Course ${index + 1} units`}
                type="number"
                min={0}
                max={12}
                inputMode="numeric"
                value={row.units}
                onChange={(event) => update(row.id, { units: event.target.value })}
                className={fieldClass}
              />
              <select
                aria-label={`Course ${index + 1} grade`}
                value={row.grade}
                onChange={(event) => update(row.id, { grade: event.target.value as Grade })}
                className={fieldClass}
              >
                <option value="" />
                {gradeScale.map((entry) => (
                  <option key={entry.grade} value={entry.grade}>
                    {entry.grade} ({entry.points})
                  </option>
                ))}
              </select>
              <button
                type="button"
                aria-label={`Remove course ${index + 1}`}
                onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
                className="h-11 rounded-2xl text-muted-foreground hover:bg-muted"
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
          <div className="grid max-w-md grid-cols-2 gap-3">
            <label className="space-y-1 text-sm">
              <span>Previous CGPA</span>
              <input
                type="number"
                step="0.01"
                min={0}
                max={5}
                value={prevCgpa}
                onChange={(event) => setPrevCgpa(event.target.value)}
                className={fieldClass}
              />
            </label>
            <label className="space-y-1 text-sm">
              <span>Units completed</span>
              <input
                type="number"
                min={0}
                value={prevUnits}
                onChange={(event) => setPrevUnits(event.target.value)}
                className={fieldClass}
              />
            </label>
          </div>
        </fieldset>
      </div>

      <aside className="h-fit rounded-[1.75rem] bg-ink p-7 text-white lg:sticky lg:top-28" aria-live="polite">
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
