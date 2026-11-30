import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Header } from "@/app/_components/header";
import { cn } from "@/lib/utils";

const lexend = Lexend({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "이진욱 | React Native Developer",
  description:
    "보면 바로 만들고, 만들면 바로 배포하는 React Native 개발자 이진욱의 포트폴리오",
  keywords: [
    "React Native 개발자",
    "앱 개발자",
    "프론트엔드",
    "포트폴리오",
    "React",
    "React Native",
    "Expo",
    "Kotlin",
    "Swift",
    "TypeScript",
    "Next.js",
  ],

  openGraph: {
    title: "이진욱 - React Native Developer",
    description: "보면 바로 만들고, 만들면 바로 배포하는 개발자",
    url: "https://portfolio-leejinwook.vercel.app",
    images: ["/images/portfolio/parae_cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={cn("antialiased", lexend.className)}>
        <ThemeProvider attribute="class">
          <main className="mx-auto max-w-full items-center justify-center lg:w-3xl">
            <Header className="sticky top-2 z-50 m-2 print:hidden" />
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
