import alisadosImg from "@/assets/servicio-alisados.jpg";
import extensionesImg from "@/assets/servicio-extensiones.jpg";
import mechasImg from "@/assets/servicio-mechas.jpg";

import { whatsappLink } from "./whatsapp";

export const site = {
  name: "GA Estética",
  tagline: "Especialistas en mechas, extensiones y alisados",
  address: "Aráoz 227, Banfield",
  region: "Buenos Aires",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ar%C3%A1oz+227%2C+Banfield%2C+Buenos+Aires",
  whatsapp: "5491123460382",
  hours: "Martes a sábado de 9 a 20 h",
  generalMessage: "Hola GA Estética, quiero pedir un turno.",
} as const;

export function waLink(message: string = site.generalMessage): string {
  return whatsappLink(site.whatsapp, message);
}

export type ServicePath = "/mechas" | "/extensiones" | "/alisados";

export interface Service {
  to: ServicePath;
  name: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  cta: string;
  whatsappMessage: string;
  metaTitle: string;
  metaDescription: string;
}

export const mechas: Service = {
  to: "/mechas",
  name: "Mechas",
  short: "Balayage, babylights y rubios a medida, con el tono justo para tu piel.",
  headline: "Mechas con luz propia, hechas a tu medida",
  intro:
    "Diseñamos cada trabajo de color según tu base, tu tono de piel y el mantenimiento que querés tener. Rubios limpios, fundidos naturales y un pelo que sigue sano después del proceso.",
  image: mechasImg,
  imageAlt: "Cabello largo con mechas rubias fundidas sobre base castaña",
  highlights: [
    "Balayage, babylights y mechas tradicionales",
    "Diagnóstico de color antes de empezar",
    "Matización para un rubio sin tonos amarillos",
    "Cuidado de la fibra durante la decoloración",
  ],
  steps: [
    { title: "Diagnóstico", text: "Vemos tu base, el historial de color y la foto de lo que te gusta." },
    { title: "Diseño del color", text: "Definimos técnica, altura de tono y cuánto mantenimiento va a pedir." },
    { title: "Aplicación y matiz", text: "Trabajamos mecha por mecha y matizamos hasta lograr el tono exacto." },
    { title: "Terminación", text: "Corte de puntas si hace falta, brushing y rutina para cuidarlo en casa." },
  ],
  faqs: [
    {
      q: "¿Cuánto tiempo lleva un trabajo de mechas?",
      a: "Depende del largo, la cantidad de pelo y el tono al que querés llegar. Te confirmamos el tiempo estimado cuando nos escribís con una foto de tu pelo.",
    },
    {
      q: "¿Se puede llegar al rubio que quiero en una sola sesión?",
      a: "En muchos casos sí, pero si tu pelo tiene tintura oscura o color acumulado puede necesitar más de una sesión para llegar sin dañarlo. Lo evaluamos antes de empezar.",
    },
    {
      q: "¿Cómo pido el presupuesto?",
      a: "Escribinos por WhatsApp con una foto de tu pelo actual y una del resultado que buscás, y te pasamos el valor.",
    },
  ],
  cta: "Consultar por mechas",
  whatsappMessage: "Hola GA Estética, quiero consultar por un trabajo de mechas.",
  metaTitle: "Mechas y balayage en Banfield | GA Estética",
  metaDescription:
    "Mechas, balayage y babylights en Banfield. Rubios a medida con diagnóstico de color y cuidado del pelo. Pedí tu turno por WhatsApp.",
};

export const extensiones: Service = {
  to: "/extensiones",
  name: "Extensiones",
  short: "Más largo y más volumen con un resultado natural que no se nota.",
  headline: "Extensiones que se sienten como tu propio pelo",
  intro:
    "Sumamos largo y volumen eligiendo el color, la textura y la cantidad justa para que se fundan con tu pelo. Colocación prolija, cómoda y pensada para tu día a día.",
  image: extensionesImg,
  imageAlt: "Cabello castaño muy largo y con volumen gracias a extensiones",
  highlights: [
    "Asesoramiento sobre el método ideal para tu pelo",
    "Color igualado a tu tono natural o a tus mechas",
    "Colocación discreta y cómoda",
    "Mantenimiento y recolocación en el salón",
  ],
  steps: [
    { title: "Consulta", text: "Nos contás qué largo y volumen buscás y evaluamos tu pelo." },
    { title: "Selección", text: "Elegimos color, largo y cantidad para un resultado natural." },
    { title: "Colocación", text: "Aplicamos las extensiones cuidando tu pelo y tu comodidad." },
    { title: "Integración", text: "Cortamos y peinamos para que todo se vea como un solo pelo." },
  ],
  faqs: [
    {
      q: "¿Se notan las extensiones?",
      a: "No. Igualamos color y textura y las colocamos de forma que queden ocultas, incluso con el pelo atado.",
    },
    {
      q: "¿Cada cuánto necesitan mantenimiento?",
      a: "Depende del método y de cómo crece tu pelo. En la consulta te indicamos cada cuánto conviene venir a recolocarlas.",
    },
    {
      q: "¿Cómo sé cuántas necesito?",
      a: "Mandanos por WhatsApp una foto de tu pelo y contanos el resultado que querés. Con eso te armamos el presupuesto.",
    },
  ],
  cta: "Consultar por extensiones",
  whatsappMessage: "Hola GA Estética, quiero consultar por extensiones.",
  metaTitle: "Extensiones de cabello en Banfield | GA Estética",
  metaDescription:
    "Extensiones de cabello en Banfield: más largo y volumen con resultado natural. Asesoramiento, colocación y mantenimiento. Consultá por WhatsApp.",
};

export const alisados: Service = {
  to: "/alisados",
  name: "Alisados",
  short: "Pelo liso, brillante y sin frizz, con un acabado natural y duradero.",
  headline: "Alisados que dejan el pelo liso, sano y con brillo",
  intro:
    "Elegimos el tratamiento según tu tipo de pelo y el resultado que buscás: desde bajar el volumen y el frizz hasta un liso total. Menos tiempo de secado y un pelo manejable todos los días.",
  image: alisadosImg,
  imageAlt: "Cabello negro largo, perfectamente liso y brillante",
  highlights: [
    "Diagnóstico para elegir el alisado adecuado",
    "Reducción de frizz y volumen",
    "Brillo y suavidad desde la primera sesión",
    "Indicaciones de cuidado para que dure más",
  ],
  steps: [
    { title: "Diagnóstico", text: "Revisamos el estado de tu pelo y los procesos químicos anteriores." },
    { title: "Preparación", text: "Lavado profundo para que el producto trabaje parejo." },
    { title: "Aplicación", text: "Colocamos el tratamiento mechón por mechón y sellamos con calor." },
    { title: "Resultado", text: "Terminación y recomendaciones para mantenerlo en casa." },
  ],
  faqs: [
    {
      q: "¿Cuánto dura el alisado?",
      a: "Depende del tratamiento, de tu tipo de pelo y de los cuidados en casa. Te lo detallamos cuando definimos qué alisado te conviene.",
    },
    {
      q: "¿Puedo alisarme si tengo mechas o el pelo decolorado?",
      a: "En la mayoría de los casos sí, usando un tratamiento apto para pelo procesado. Lo confirmamos con el diagnóstico.",
    },
    {
      q: "¿Cómo pido el presupuesto?",
      a: "Escribinos por WhatsApp con una foto de tu pelo y su largo, y te pasamos el valor y la duración del turno.",
    },
  ],
  cta: "Consultar por alisados",
  whatsappMessage: "Hola GA Estética, quiero consultar por un alisado.",
  metaTitle: "Alisados en Banfield | GA Estética",
  metaDescription:
    "Alisados en Banfield: pelo liso, sin frizz y con brillo. Tratamiento elegido según tu tipo de pelo. Pedí tu turno por WhatsApp.",
};

export const services: Service[] = [mechas, extensiones, alisados];

export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
