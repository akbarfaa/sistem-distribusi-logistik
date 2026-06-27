import { createFileRoute } from "@tanstack/react-router";
import { Stub } from "@/components/erp/Stub";
export const Route = createFileRoute("/erp/maintenance")({
  component: () => <Stub title="Maintenance" subtitle="Service Schedule & Workshop Tickets" />,
});