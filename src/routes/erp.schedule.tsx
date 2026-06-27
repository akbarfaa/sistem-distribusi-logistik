import { createFileRoute } from "@tanstack/react-router";
import { Stub } from "@/components/erp/Stub";
export const Route = createFileRoute("/erp/schedule")({
  component: () => <Stub title="Schedule" subtitle="Dispatch & Route Planning" />,
});