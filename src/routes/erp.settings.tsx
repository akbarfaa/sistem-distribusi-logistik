import { createFileRoute } from "@tanstack/react-router";
import { Stub } from "@/components/erp/Stub";
export const Route = createFileRoute("/erp/settings")({
  component: () => <Stub title="Settings" subtitle="Organization, Roles, Integrations" />,
});