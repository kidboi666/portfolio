import Image from "next/image";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  type Project,
} from "@/app/portfolio/_data/projects";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Page() {
  return (
    <div className="not-prose flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h2 className="font-bold text-2xl">React Native</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <FeaturedCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-bold text-2xl">Web</h2>
        <div className="flex flex-col gap-3">
          {OTHER_PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="rounded-lg border p-4 transition-colors hover:bg-accent"
            >
              <p className="text-muted-foreground text-xs">
                {project.kind} · {project.period}
              </p>
              <p className="font-semibold">{project.title}</p>
              <p className="text-muted-foreground text-sm">{project.summary}</p>
            </Link>
          ))}
        </div>
        <p className="text-muted-foreground text-sm">
          학습 이력 : 코드잇 부트캠프 팀 프로젝트 3건 (Mogazoa, Taskuit, Rolling
          · 2024)
        </p>
      </section>
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <Link href={project.href} className="group">
      <Card className="h-full overflow-hidden pt-0 transition-shadow group-hover:shadow-md">
        {project.cover && (
          <Image
            src={project.cover}
            alt={`${project.title} 커버`}
            width={640}
            height={360}
            className="aspect-video w-full object-cover"
          />
        )}
        <CardHeader>
          <CardDescription>
            {project.kind} · {project.period}
          </CardDescription>
          <CardTitle className="text-xl">{project.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm">{project.summary}</p>
          <ul className="flex flex-wrap gap-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border px-2 py-0.5 text-muted-foreground text-xs"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Link>
  );
}
