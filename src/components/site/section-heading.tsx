import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  lead,
  tone = "light",
  align = "start",
  className,
  as: Tag = "h2",
  id,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Tag
        id={id}
        className={cn(
          "type-display text-[clamp(2.2rem,5.2vw,3.9rem)] text-balance",
          tone === "dark" ? "text-rice-50" : "text-jangal-900",
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p
          className={cn(
            "mt-4 text-base leading-8 text-pretty md:text-lg md:leading-9",
            tone === "dark" ? "text-rice-100/70" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
