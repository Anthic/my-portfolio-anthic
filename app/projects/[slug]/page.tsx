import { notFound } from "next/navigation";
import Link from "next/link";
import projectData from "@/data/project.json";
import ProjectDetailClient from "./ProjectDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projectData.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projectData.projects.find((p) => p.slug === slug);
  if (!project)
    return { title: "Project Not Found | Anthic Kumar Singh" };
  return {
    title: `${project.title} | Anthic Kumar Singh`,
    description: project.tagline ?? project.overview ?? "",
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projectData.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetailClient project={project} />;
}
