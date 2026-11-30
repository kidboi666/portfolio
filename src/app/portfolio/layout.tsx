import { ProseWrapper } from "@/components/shared/prose_wrapper";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProseWrapper hasResponsiveGrid className="p-4">
      {children}
    </ProseWrapper>
  );
}
