import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/ServicePage";
import { mechas, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/mechas")({
  head: () => ({ meta: pageMeta(mechas.metaTitle, mechas.metaDescription) }),
  component: MechasPage,
});

function MechasPage() {
  return <ServicePage service={mechas} />;
}
