import { projectsData } from "@/content/projects";
import ProjectDetailClient from "./ProjectDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ProjectDetailClient id={id} />;
}

// Generate static params for Next.js static build exports
export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}
