import { createFileRoute } from "@tanstack/react-router";
import { Stub } from "@/components/erp/Stub";
export const Route = createFileRoute("/erp/drivers")({
  component: () => <Stub title="Drivers" subtitle="Roster, Licenses, Performance" />,
});