import type { Metadata } from "next";
import ProjectsClient from "@/components/projects-client";

export const metadata: Metadata = {
  title: "Projects | Reha Tuncer",
  description:
    "Web applications, AI prototypes, and machine learning projects: CDEL, LOOP, and BeatRec.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
