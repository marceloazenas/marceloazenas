/* =========================================================
   CONFIGURACIÓN — edita SOLO este archivo para personalizar
   ========================================================= */
const CONFIG = {
  nombre: "Marcelo Azenas",
  titulo: "Asesor inmobiliario independiente · Bolivia",
  ciudad: "Santa Cruz de la Sierra",              // tu ciudad base
  whatsapp: "59170000000",                         // código país + número, sin + ni espacios
  email: "contacto@tudominio.com",
  redes: {
    tiktok:    "https://www.tiktok.com/@tuusuario",
    instagram: "https://www.instagram.com/tuusuario",
    facebook:  "https://www.facebook.com/tupagina"
  }
};

/* =========================================================
   VIDEOS — agrega uno nuevo copiando un bloque.
   plataforma: "tiktok" | "instagram" | "facebook" | "archivo"
   url: el enlace del video tal cual lo copias de la app
        (para "archivo": ruta a un .mp4 dentro de la carpeta videos/)
   categoria: "comprar" | "vender" | "anticretico" | "legal" | "inversion" | "mercado"
   ========================================================= */
const VIDEOS = [
  {
    titulo: "¿Qué es el anticrético y cómo protegerte?",
    descripcion: "Lo que nadie te explica antes de entregar tu dinero.",
    categoria: "anticretico",
    plataforma: "tiktok",
    url: "" // ej: https://www.tiktok.com/@tuusuario/video/7312345678901234567
  },
  {
    titulo: "Folio Real: cómo saber si un inmueble está limpio",
    descripcion: "Revisa esto en Derechos Reales antes de pagar un peso.",
    categoria: "legal",
    plataforma: "instagram",
    url: "" // ej: https://www.instagram.com/reel/ABC123xyz/
  },
  {
    titulo: "Costos ocultos al comprar casa en Bolivia",
    descripcion: "Impuestos, notaría, trámites: haz bien tus cuentas.",
    categoria: "comprar",
    plataforma: "facebook",
    url: "" // ej: https://www.facebook.com/tupagina/videos/1234567890
  },
  {
    titulo: "Cómo ponerle precio real a tu propiedad",
    descripcion: "Por qué sobrevalorar te hace perder meses.",
    categoria: "vender",
    plataforma: "tiktok",
    url: ""
  },
  {
    titulo: "¿Lote, departamento o casa? Dónde conviene invertir",
    descripcion: "Ventajas y riesgos de cada opción.",
    categoria: "inversion",
    plataforma: "instagram",
    url: ""
  },
  {
    titulo: "Estafas inmobiliarias más comunes",
    descripcion: "Doble venta, loteadores sin papeles y más.",
    categoria: "legal",
    plataforma: "tiktok",
    url: ""
  }
];
