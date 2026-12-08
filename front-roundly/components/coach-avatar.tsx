export function CoachAvatar({
  name,
  className = "h-12 w-12",
}: {
  name: string;
  className?: string;
}) {
  const initialsName = name.split(" ").map((p) => p[0]).join("").slice(0, 2);
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground ${className}`}
    >
      {initialsName}
    </div>
  );
}
