import { openGraphLanguages, pageAlternates } from "../../../../localization/locales";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCasePage from "../../../../components/ProjectCasePage";
import { getProject, projectSlugs } from "../../../../projects-data";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug, "zh-TW");
  if (!project) return {};
  const alternates = pageAlternates(`/projects/${slug}`, "zh-TW");
  return {
    title: project.name,
    description: project.summary,
    alternates,
    openGraph: {
      title: project.name,
      description: project.summary,
      url: alternates.canonical,
      siteName: "Proxy Society",
      type: "website",
      locale: openGraphLanguages["zh-TW"]
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: project.summary
    }
  };
}

export default async function ProjectZhTwPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getProject(slug, "zh-TW")) notFound();
  return <ProjectCasePage locale="zh-TW" slug={slug} />;
}
