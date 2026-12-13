import type { LayoutProps } from "spacepress/app";
import "./downloads.css";

export const template = "blank";
export const metadata = { title: "Software downloads" };

export default function Layout({ children }: LayoutProps) {
  return <div className="downloads">{children}</div>;
}
