import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { ALL_PROJECTS } from "@/app/portfolio/_data/projects";

export function ProjectHeader({ slug }: { slug: string }) {
  const project = ALL_PROJECTS.find((item) => item.slug === slug);
  if (!project) return null;

  return (
    <div className="not-prose mb-8 flex flex-col gap-3">
      <Link
        href="/portfolio"
        className="flex w-fit items-center gap-1 text-muted-foreground text-sm hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        프로젝트 목록
      </Link>
      <p className="text-muted-foreground text-sm">
        {project.platform} · {project.kind} · {project.period}
      </p>
      <h1 className="font-bold text-3xl">{project.title}</h1>
    </div>
  );
}
