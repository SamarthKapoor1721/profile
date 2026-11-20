import { cn } from "@/lib/utils";
import { WordsPullUp } from "@/components/ui/words-pull-up";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  const centered = align === "center";

  return (
    <div className={cn("max-w-4xl", centered && "mx-auto text-center", className)}>
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <h2 className="mt-4 text-4xl leading-[1.04] tracking-[-0.055em] md:text-6xl">
        <WordsPullUp
          segments={[{ text: title }]}
          className={cn("flex flex-wrap gap-x-[0.24em]", centered && "justify-center")}
        />
      </h2>
      {description && (
        <p className={cn("mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted", centered && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
