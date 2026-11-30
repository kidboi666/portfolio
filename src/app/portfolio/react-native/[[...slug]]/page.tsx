import { notFound, redirect } from "next/navigation";
import { ProjectHeader } from "@/app/portfolio/_components/project_header";
import Parae from "../parae.mdx";
import ReturnX from "../returnx.mdx";

const projects = new Map([
  ["returnx", ReturnX],
  ["parae", Parae],
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: [] },
    ...Array.from(projects.keys(), (slug) => ({ slug: [slug] })),
  ];
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  if (slug.length === 0) redirect("/portfolio");
  const Project = projects.get(slug[0]);
  if (slug.length > 1 || !Project) notFound();
  return (
    <>
      <ProjectHeader slug={slug[0]} />
      <Project />
    </>
  );
}
