import {pageAlternates} from "../../localization/locales";
import type { Metadata } from "next";
import ProjectsIndex from "../../components/ProjectsIndex";

export const metadata: Metadata = {
  title: "Projects",
  description: "Eleven field systems testing human intent, delegated agency, authority, rights, identity and public infrastructure.",
  alternates: pageAlternates("/projects","en")
};

export default function ProjectsPage() {
  return <ProjectsIndex locale="en" />;
}
