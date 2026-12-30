import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/ServicePage";
import { extensiones, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/extensiones")({
  head: () => ({ meta: pageMeta(extensiones.metaTitle, extensiones.metaDescription) }),
  component: ExtensionesPage,
});

function ExtensionesPage() {
  return <ServicePage service={extensiones} />;
}
