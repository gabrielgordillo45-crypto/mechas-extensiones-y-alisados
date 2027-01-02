import { whatsappLink } from "./whatsapp";

import alisadosImage from "@/assets/media/alisados.jpg";
import alisadosPortada from "@/assets/media/alisados-portada.jpg";
import alisadosResena1 from "@/assets/media/alisados-resena-1.jpg";
import alisadosResena2 from "@/assets/media/alisados-resena-2.jpg";
import alisadosResena3 from "@/assets/media/alisados-resena-3.jpg";
import alisadosResena4 from "@/assets/media/alisados-resena-4.jpg";
import alisadosResena5 from "@/assets/media/alisados-resena-5.jpg";
import alisadosResena6 from "@/assets/media/alisados-resena-6.jpg";
import alisadosVideo1 from "@/assets/media/alisados-video-1.mp4";
import alisadosVideo1Poster from "@/assets/media/alisados-video-1-poster.jpg";
import alisadosVideo2 from "@/assets/media/alisados-video-2.mp4";
import alisadosVideo2Poster from "@/assets/media/alisados-video-2-poster.jpg";
import alisadosVideo3 from "@/assets/media/alisados-video-3.mp4";
import alisadosTestimonio1 from "@/assets/media/alisados-testimonio-1.mp4";
import alisadosTestimonio2 from "@/assets/media/alisados-testimonio-2.mp4";
import extensionesVideo1 from "@/assets/media/extensiones-video-1.mp4";
import extensionesVideo1Poster from "@/assets/media/extensiones-video-1-poster.jpg";
import extensionesVideo2 from "@/assets/media/extensiones-video-2.mp4";
import extensionesVideo3 from "@/assets/media/extensiones-video-3.mp4";
import extensionesPortada from "@/assets/media/extensiones-portada.jpg";
import extensionesImage from "@/assets/media/extensiones.jpg";
import generalResena1 from "@/assets/media/general-resena-1.jpg";
import generalResena2 from "@/assets/media/general-resena-2.jpg";
import generalResena3 from "@/assets/media/general-resena-3.jpg";
import generalResena4 from "@/assets/media/general-resena-4.jpg";
import giselleTitulos from "@/assets/media/giselle-titulos.mp4";
import mechasResena1 from "@/assets/media/mechas-resena-1.jpg";
import mechasResena2 from "@/assets/media/mechas-resena-2.jpg";
import mechasResena3 from "@/assets/media/mechas-resena-3.jpg";
import mechasResena4 from "@/assets/media/mechas-resena-4.jpg";
import mechasImage from "@/assets/media/mechas.jpg";
import mechasVideo1 from "@/assets/media/mechas-video-1.mp4";
import mechasVideo1Poster from "@/assets/media/mechas-video-1-poster.jpg";
import mechasVideo2 from "@/assets/media/mechas-video-2.mp4";
import mechasVideo3 from "@/assets/media/mechas-video-3.mp4";

export const site = {
  name: "GA Estética",
  tagline: "Especialistas en mechas, extensiones y alisados",
  address: "Aráoz 227, Banfield",
  region: "Buenos Aires",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ar%C3%A1oz+227%2C+Banfield%2C+Buenos+Aires",
  googleReviewsUrl:
    "https://www.google.com/maps/place/GA+ESTETICA/@-34.7348537,-58.3981947,16z/data=!4m8!3m7!1s0x95bccd0023cfd4c1:0x3a77da4e4133f1ab!8m2!3d-34.7362027!4d-58.3982376!9m1!1b1!16s%2Fg%2F11z3xfsjf9",
  whatsapp: "5491123460382",
  hours: "Martes a sábado de 9 a 20 h",
  generalMessage: "Hola GA Estética, quiero pedir un turno.",
  instagramUrl: "https://www.instagram.com/ga.esteticaa/",
} as const;

export function waLink(message: string = site.generalMessage): string {
  return whatsappLink(site.whatsapp, message);
}

export const home = {
  title: "Extensiones, mechas y alisados en Banfield",
  subtitle:
    "Resultados naturales, diseñados según tu cabello. Cada trabajo comienza con un diagnóstico gratuito y personalizado.",
  cta: "Agendá tu diagnóstico gratuito",
  whatsappMessage: "Hola GA Estética, quiero agendar un diagnóstico gratuito.",
} as const;

export type ServicePath = "/mechas" | "/extensiones" | "/alisados";

export interface MediaItem {
  src: string;
  alt: string;
  poster?: string;
}

export interface ReviewItem extends MediaItem {
  source: "google" | "whatsapp";
}

export interface Service {
  to: ServicePath;
  name: string;
  short: string;
  image: string;
  cover?: string;
  portrait?: boolean;
  headline: string;
  intro: string;
  problem: string;
  solution: string;
  highlights: string[];
  beforeAfter: MediaItem[];
  videos: MediaItem[];
  testimonials?: MediaItem[];
  reviews: ReviewItem[];
  process: { title: string; text: string }[];
  price?: string;
  faqs: { q: string; a: string }[];
  cta: string;
  whatsappMessage: string;
  metaTitle: string;
  metaDescription: string;
  cardTitle?: string;
}

const googleReview = (src: string, alt: string): ReviewItem => ({
  src,
  alt,
  source: "google",
});

export const generalReviews: ReviewItem[] = [
  googleReview(generalResena1, "Reseña de Google de una clienta de GA Estética"),
  googleReview(generalResena2, "Reseña de Google de una clienta de GA Estética"),
  googleReview(generalResena3, "Reseña de Google de una clienta de GA Estética"),
  googleReview(generalResena4, "Reseña de Google de una clienta de GA Estética"),
];

export const alisadosReviews: ReviewItem[] = [
  googleReview(alisadosResena1, "Reseña de Google de una clienta de alisados"),
  googleReview(alisadosResena2, "Reseña de Google de una clienta de alisados"),
  googleReview(alisadosResena3, "Reseña de Google de una clienta de alisados"),
  {
    src: alisadosResena4,
    alt: "Mensaje de WhatsApp de una clienta de alisados",
    source: "whatsapp",
  },
  {
    src: alisadosResena5,
    alt: "Mensaje de WhatsApp de una clienta de alisados",
    source: "whatsapp",
  },
  {
    src: alisadosResena6,
    alt: "Mensaje de WhatsApp de una clienta de alisados",
    source: "whatsapp",
  },
];

export const mechasReviews: ReviewItem[] = [
  { src: mechasResena1, alt: "Mensaje de WhatsApp de una clienta de mechas", source: "whatsapp" },
  googleReview(mechasResena2, "Reseña de Google de una clienta de mechas"),
  googleReview(mechasResena3, "Reseña de Google de una clienta de mechas"),
  { src: mechasResena4, alt: "Mensaje de WhatsApp de una clienta de mechas", source: "whatsapp" },
];

export const allReviews: ReviewItem[] = [...generalReviews, ...alisadosReviews, ...mechasReviews];

export const mechas: Service = {
  to: "/mechas",
  name: "Mechas",
  short: "Diseño personalizado de mechas y balayage.",
  cardTitle: "Quiero renovar mi color",
  image: mechasImage,
  portrait: true,
  cover: mechasImage,
  intro:
    "Diseñamos un resultado personalizado, con diagnóstico y prueba de mecha antes de empezar.",
  problem:
    "Una de las principales preocupaciones al hacer mechas es que el tono, la altura o la separación queden marcadas.",
  solution:
    "Trabajamos con un diseño pensado para tu base y tu tono de piel. Primero hacemos el diagnóstico y una prueba de mecha para definir el resultado.",
  highlights: [
    "Balayage: crecimiento natural y duración de más de 6 meses",
    "Mechas con gorro o papel: retoque cada 2 meses",
    "Incluye tratamiento Plex",
    "Puede llevar 5 horas o más",
  ],
  beforeAfter: [],
  videos: [
    {
      src: mechasVideo1,
      poster: mechasVideo1Poster,
      alt: "Video de resultado antes y después de mechas",
    },
    {
      src: mechasVideo2,
      alt: "Video de resultado antes y después de mechas",
    },
    {
      src: mechasVideo3,
      alt: "Video de resultado antes y después de mechas",
    },
  ],
  reviews: mechasReviews,
  process: [
    {
      title: "Diagnóstico gratuito presencial",
      text: "Evaluamos tu pelo, tu base y el resultado que buscás.",
    },
    {
      title: "Prueba de mecha",
      text: "Probamos el tono y el diseño antes de comenzar.",
    },
    {
      title: "Diseño personalizado",
      text: "Definimos balayage, mechas con gorro o mechas con papel según tu objetivo.",
    },
    {
      title: "Aplicación",
      text: "Trabajamos el color y finalizamos con tratamiento Plex.",
    },
  ],
  price: "Desde $170.000 · baño de luz desde $50.000",
  faqs: [
    {
      q: "¿El diagnóstico tiene costo?",
      a: "No. El diagnóstico es gratuito y se realiza presencialmente.",
    },
    {
      q: "¿Cuánto tiempo puede llevar?",
      a: "Puede llevar 5 horas o más, según el diseño y el estado de tu pelo.",
    },
    {
      q: "¿Cada cuánto tengo que hacer el retoque?",
      a: "Las mechas con gorro o papel requieren un retoque cada 2 meses. El balayage tiene crecimiento natural y puede durar más de 6 meses.",
    },
  ],
  cta: "Agendá tu diagnóstico gratuito",
  whatsappMessage: "Hola GA Estética, quiero agendar un diagnóstico gratuito de mechas.",
  metaTitle: "Mechas y balayage en Banfield | GA Estética",
  metaDescription:
    "Mechas personalizadas y balayage en Banfield con diagnóstico gratuito presencial y prueba de mecha.",
};

export const extensiones: Service = {
  to: "/extensiones",
  name: "Extensiones",
  short: "Largo y volumen con técnica microring.",
  cardTitle: "Quiero más largo y volumen",
  image: extensionesImage,
  cover: extensionesPortada,
  intro:
    "Microring con cabello 100% natural, sin calor ni pegamento. Se pueden peinar, teñir y lavar normalmente.",
  problem:
    "Cuando querés sumar largo o volumen, la elección del método y la colocación hacen una gran diferencia.",
  solution:
    "Trabajamos con técnica microring y cabello 100% natural, pensada para cuidar tu pelo y lograr un resultado integrado.",
  highlights: [
    "Cabello 100% natural",
    "Sin calor ni pegamento",
    "Se pueden peinar, teñir y lavar normalmente",
    "Mantenimiento cada 2 meses",
    "Puede haber una leve molestia el primer día",
  ],
  beforeAfter: [],
  videos: [
    {
      src: extensionesVideo1,
      poster: extensionesVideo1Poster,
      alt: "Video de resultado de extensiones",
    },
    {
      src: extensionesVideo2,
      alt: "Video de resultado de extensiones",
    },
    {
      src: extensionesVideo3,
      alt: "Video de resultado de extensiones",
    },
  ],
  reviews: generalReviews,
  process: [
    {
      title: "Diagnóstico gratuito presencial",
      text: "Evaluamos tu pelo y el largo y volumen que querés lograr.",
    },
    {
      title: "Selección",
      text: "Definimos la cantidad y el tipo de cabello según tu objetivo.",
    },
    {
      title: "Colocación",
      text: "Aplicamos la técnica microring sin calor ni pegamento.",
    },
    {
      title: "Integración",
      text: "Terminamos el trabajo para que el resultado se adapte a tu pelo.",
    },
  ],
  price: "Desde $500.000 · mantenimiento desde $100.000",
  faqs: [
    {
      q: "¿El diagnóstico tiene costo?",
      a: "No. El diagnóstico es gratuito y se realiza presencialmente.",
    },
    {
      q: "¿Cada cuánto hay que hacer mantenimiento?",
      a: "El mantenimiento se recomienda cada 2 meses.",
    },
    {
      q: "¿Puedo lavar, peinar y teñir las extensiones?",
      a: "Sí. Se pueden lavar, peinar y teñir normalmente.",
    },
  ],
  cta: "Agendá tu diagnóstico gratuito",
  whatsappMessage: "Hola GA Estética, quiero agendar un diagnóstico gratuito de extensiones.",
  metaTitle: "Extensiones microring en Banfield | GA Estética",
  metaDescription:
    "Extensiones microring con cabello 100% natural en Banfield. Diagnóstico gratuito presencial.",
};

export const alisados: Service = {
  to: "/alisados",
  name: "Alisados",
  short: "Pelo liso y manejable con hidratación profunda.",
  cardTitle: "Quiero olvidarme del frizz",
  image: alisadosImage,
  cover: alisadosPortada,
  intro:
    "Un alisado pensado para cuidar tu pelo, con duración de hasta 6 meses e hidratación profunda.",
  problem:
    "El frizz y el volumen pueden hacer que el secado y la plancha se conviertan en una rutina larga todos los días.",
  solution:
    "Trabajamos con un alisado elegido según tu pelo y tu objetivo, con hidratación profunda incluida.",
  highlights: [
    "Duración de hasta 6 meses",
    "Incluye hidratación profunda",
    "Tratamiento pensado para cuidar tu pelo",
  ],
  beforeAfter: [],
  videos: [
    {
      src: alisadosVideo1,
      poster: alisadosVideo1Poster,
      alt: "Video de resultado antes y después de alisado",
    },
    {
      src: alisadosVideo2,
      poster: alisadosVideo2Poster,
      alt: "Video de resultado antes y después de alisado",
    },
    {
      src: alisadosVideo3,
      alt: "Video de resultado antes y después de alisado",
    },
  ],
  testimonials: [
    {
      src: alisadosTestimonio1,
      alt: "Testimonio de clienta de alisados",
    },
    {
      src: alisadosTestimonio2,
      alt: "Testimonio de clienta de alisados",
    },
  ],
  reviews: alisadosReviews,
  process: [
    {
      title: "Diagnóstico gratuito presencial",
      text: "Evaluamos tu tipo de pelo y los procesos anteriores.",
    },
    {
      title: "Selección del tratamiento",
      text: "Definimos el alisado adecuado según tu objetivo.",
    },
    {
      title: "Aplicación",
      text: "Aplicamos el tratamiento y realizamos la hidratación profunda.",
    },
    {
      title: "Indicaciones de cuidado",
      text: "Te damos recomendaciones para cuidar el resultado.",
    },
  ],
  faqs: [
    {
      q: "¿El diagnóstico tiene costo?",
      a: "No. El diagnóstico es gratuito y se realiza presencialmente.",
    },
    {
      q: "¿Cuánto dura el alisado?",
      a: "Dura hasta 6 meses.",
    },
    {
      q: "¿Incluye hidratación?",
      a: "Sí. Incluye hidratación profunda.",
    },
  ],
  cta: "Agendá tu diagnóstico gratuito",
  whatsappMessage: "Hola GA Estética, quiero agendar un diagnóstico gratuito de alisado.",
  metaTitle: "Alisados en Banfield | GA Estética",
  metaDescription:
    "Alisados en Banfield con hidratación profunda y diagnóstico gratuito presencial.",
};

export const services: Service[] = [mechas, extensiones, alisados];

export { giselleTitulos };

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
