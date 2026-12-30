import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/ServicePage";
import { alisados, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/alisados")({
  head: () => ({ meta: pageMeta(alisados.metaTitle, alisados.metaDescription) }),
  component: AlisadosPage,
});

function AlisadosPage() {
  return <ServicePage service={alisados} />;
}
