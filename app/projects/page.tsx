import type { Metadata } from "next";
import ProjectsClient from "@/components/projects-client";

export const metadata: Metadata = {
  title: "Projects — Reha Tuncer",
  description:
    "Applied web engineering, human-centered AI tools, and behavioral product builds — CDEL, LOOP, and BeatRec.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
