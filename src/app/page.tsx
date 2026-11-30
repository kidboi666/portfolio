import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { ProseWrapper } from "@/components/shared/prose_wrapper";
import { Button } from "@/components/ui/button";

const KEY_FACTS = [
  { value: "2개", label: "직접 개발해 스토어에 출시한 앱" },
  { value: "4종", label: "Kotlin · Swift 네이티브 모듈" },
  { value: "1년", label: "회사 실서비스 앱 개발 · 운영" },
];

const STORE_LINKS = [
  {
    app: "리턴엑스",
    appStore: "https://apps.apple.com/kr/app/id6759081542",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.prismx.returnx",
  },
  {
    app: "무드로그 (Parae)",
    appStore:
      "https://apps.apple.com/kr/app/%EB%AC%B4%EB%93%9C%EB%A1%9C%EA%B7%B8/id6752590873",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.kidboi666.moodlog",
  },
];

export default function Home() {
  return (
    <ProseWrapper className="p-4">
      <div className="not-prose flex min-h-[calc(100vh-6rem)] flex-col justify-center gap-10">
        <div className="flex flex-col gap-3">
          <p className="font-medium text-sky-500 dark:text-sky-400">
            React Native 개발자 이진욱
          </p>
          <h1 className="font-bold text-3xl leading-snug md:text-4xl">
            보면 바로 만들고,
            <br />
            만들면 바로 배포하는 개발자.
          </h1>
          <p className="text-muted-foreground">
            앱을 처음부터 설계해 출시하고, 운영 중 생기는 문제까지 끝까지
            해결합니다.
          </p>
        </div>

        <ul className="grid gap-3 md:grid-cols-3">
          {KEY_FACTS.map(({ value, label }) => (
            <li key={label} className="rounded-lg border p-4">
              <p className="font-bold text-2xl">{value}</p>
              <p className="text-muted-foreground text-sm">{label}</p>
            </li>
          ))}
        </ul>

        <ul className="flex flex-col gap-2 text-sm">
          {STORE_LINKS.map(({ app, appStore, googlePlay }) => (
            <li key={app} className="flex flex-wrap gap-x-3">
              <span className="font-medium">{app}</span>
              <a
                href={appStore}
                className="text-sky-600 hover:underline dark:text-sky-400"
              >
                App Store
              </a>
              <a
                href={googlePlay}
                className="text-sky-600 hover:underline dark:text-sky-400"
              >
                Google Play
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/portfolio">
              프로젝트 보기
              <ArrowUpRightIcon />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/resume">
              이력서 보기
              <ArrowUpRightIcon />
            </Link>
          </Button>
        </div>
      </div>
    </ProseWrapper>
  );
}
