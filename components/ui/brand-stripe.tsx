export function BrandStripe() {
  return (
    <div className="flex h-[5px] w-full" aria-hidden>
      <span className="flex-1 bg-ink" />
      <span className="w-24 bg-peach sm:w-36" />
      <span className="w-8 bg-blue sm:w-12" />
    </div>
  );
}
