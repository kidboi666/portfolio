"use client";

import { DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="w-fit print:hidden"
      onClick={() => window.print()}
    >
      <DownloadIcon />
      PDF로 저장
    </Button>
  );
}
