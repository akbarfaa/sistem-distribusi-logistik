import { createFileRoute } from "@tanstack/react-router";
import { ErpShell } from "@/components/erp/Shell";

export const Route = createFileRoute("/erp")({
  head: () => ({
    meta: [
      { title: "ERP — GM TRANS Operations" },
      { name: "description", content: "Transportation management system for GM TRANS operations team." },
    ],
  }),
  component: ErpShell,
});