/** Shared WPDS treatment for actions, including link and popup triggers. */
const variants = {
  primary: { variant: "solid", tone: "brand" },
  secondary: { variant: "solid", tone: "neutral" },
  ghost: { variant: "minimal", tone: "neutral" },
  danger: { variant: "minimal", tone: "neutral" },
} as const;

export function buttonProps(
  intent: keyof typeof variants,
  size: "default" | "compact" = "default",
  className?: string,
) {
  return {
    ...variants[intent],
    size,
    className: [
      "sp-ui-btn",
      `sp-ui-btn-${intent}`,
      size === "compact" && "sp-ui-btn-sm",
      className,
    ].filter(Boolean).join(" "),
  };
}
