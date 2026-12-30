import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("abre el chat del salón con el mensaje del servicio ya escrito", () => {
    const link = whatsappLink("+54 9 11 0000-0000", "Hola GA Estética, quiero consultar por extensiones.");
    const url = new URL(link);
    expect(url.origin + url.pathname).toBe("https://wa.me/5491100000000");
    expect(url.searchParams.get("text")).toBe("Hola GA Estética, quiero consultar por extensiones.");
  });
});
