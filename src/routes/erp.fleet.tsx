import { createFileRoute } from "@tanstack/react-router";
import { Stub } from "@/components/erp/Stub";
export const Route = createFileRoute("/erp/fleet")({
  component: () => <Stub title="Vehicles" subtitle="Fleet Registry & Compliance" />,
});