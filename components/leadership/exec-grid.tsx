import type { Executive } from "@/lib/types";
import { ExecPortrait } from "@/components/leadership/exec-portrait";

export function ExecGrid({
  executives,
  featuredPresident = true,
}: {
  executives: Executive[];
  featuredPresident?: boolean;
}) {
  const president = featuredPresident
    ? (executives.find((exec) => exec.position.toLowerCase() === "president") ?? executives[0])
    : undefined;
  if (!executives.length) return null;

  const others = president ? executives.filter((exec) => exec.id !== president.id) : executives;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {president ? (
        <div className="col-span-2">
          <ExecPortrait
            name={president.name}
            position={president.position}
            photo={president.photo}
            photoPosition={president.photoPosition}
            featured
            priority
          />
        </div>
      ) : null}
      {others.map((exec, index) => (
        <ExecPortrait
          key={exec.id}
          name={exec.name}
          position={exec.position}
          photo={exec.photo}
          photoPosition={exec.photoPosition}
          priority={index < 2}
        />
      ))}
    </div>
  );
}
