import { getTool } from "@/affiliates";

type Props = {
  id?: string;
  href?: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary";
};

/** Affiliate CTA button. Use with an id from affiliates.ts, or a direct href. */
export default function AffiliateButton({ id, href, children, variant = "primary" }: Props) {
  const tool = id ? getTool(id) : undefined;
  const url = href ?? tool?.url ?? "#";
  const label = children ?? (tool ? `Try ${tool.name} →` : "Learn more →");
  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`${variant === "primary" ? "btn-primary" : "btn-secondary"} not-prose my-2 no-underline`}
    >
      {label}
    </a>
  );
}
