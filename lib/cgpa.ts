/*
 * 5-point grading scale. Confirm the grade boundaries and class bands with MSA
 * before launch; they live here so the calculator UI never needs to change.
 */
export const gradeScale = [
  { grade: "A", points: 5, minScore: 70 },
  { grade: "B", points: 4, minScore: 60 },
  { grade: "C", points: 3, minScore: 50 },
  { grade: "D", points: 2, minScore: 45 },
  { grade: "E", points: 1, minScore: 40 },
  { grade: "F", points: 0, minScore: 0 },
] as const;

export type Grade = (typeof gradeScale)[number]["grade"];

export const classBands = [
  { label: "First Class", min: 4.5 },
  { label: "Second Class (Upper Division)", min: 3.5 },
  { label: "Second Class (Lower Division)", min: 2.4 },
  { label: "Third Class", min: 1.5 },
  { label: "Pass", min: 1.0 },
] as const;

export type CourseEntry = { units: number; grade: Grade };

export function gradePoints(grade: Grade) {
  return gradeScale.find((entry) => entry.grade === grade)!.points;
}

export function summarise(courses: CourseEntry[]) {
  const valid = courses.filter((course) => Number.isFinite(course.units) && course.units > 0);
  const units = valid.reduce((sum, course) => sum + course.units, 0);
  const points = valid.reduce((sum, course) => sum + course.units * gradePoints(course.grade), 0);
  return { units, points, gpa: units ? points / units : 0 };
}

/** Combines this semester with previously earned totals to give the cumulative figure. */
export function cumulative(
  current: { units: number; points: number },
  previous: { cgpa: number; units: number } | null,
) {
  const prevUnits = previous && previous.units > 0 ? previous.units : 0;
  const prevPoints = previous ? previous.cgpa * prevUnits : 0;
  const units = current.units + prevUnits;
  return units ? (current.points + prevPoints) / units : 0;
}

export function classOfDegree(cgpa: number) {
  return classBands.find((band) => cgpa >= band.min)?.label ?? "Below pass";
}
