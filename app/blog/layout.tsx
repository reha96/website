import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Reha Tuncer",
  description: "Notes and guides on research workflows, web development, and applied AI.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
