import { isLocalizedToolSlug, type SupportedLocale } from "./types";

export const languages = [
  { code: "en", lang: "en", title: "English" },
  { code: "es", lang: "es", title: "Español" },
  { code: "pt", lang: "pt-BR", title: "Português" },
  { code: "id", lang: "id", title: "Bahasa Indonesia" },
] as const;

export function pageLanguage(pathname: string) {
  const segment = pathname.split("/")[1];
  return languages.find(({ code }) => code === segment) ?? languages[0];
}

export function languageLinks(pathname: string) {
  const parts = pathname.split("/");
  const slug = parts[pageLanguage(pathname).code === "en" ? 1 : 2];
  const tool = isLocalizedToolSlug(slug) ? "/" + slug : "";
  return languages.map(({ code, lang, title }) => ({
    href: (code === "en" ? "" : "/" + code) + tool || "/",
    label: code.toUpperCase(), lang, title,
  }));
}

export const localizedNav = {
  es: {
    generator: "Generador", tools: "Herramientas", faq: "Preguntas frecuentes",
    language: "Idioma", menu: "Menú", login: "Entrar", logout: "Cerrar sesión",
    purchaseNote: "Los resultados de IA se generan en inglés. ¿Continuar a la compra de 100 créditos por 9,90 USD?",
    about: "Quiénes somos", pricing: "Precios", contact: "Contacto", privacy: "Privacidad", terms: "Términos",
    info: "Información en inglés", guides: "Guías", fandoms: "Fandoms",
    note: "Ideas de escritura para personajes, parejas y universos de ficción.",
    model: "Las ideas gratuitas usan plantillas. El modo de IA genera ideas en inglés con DeepSeek V4.1 Flash.",
  },
  pt: {
    generator: "Gerador", tools: "Ferramentas", faq: "Perguntas frequentes",
    language: "Idioma", menu: "Menu", login: "Entrar", logout: "Sair",
    purchaseNote: "Os resultados de IA são em inglês. Continuar para a compra de 100 créditos por US$ 9,90?",
    about: "Sobre", pricing: "Preços", contact: "Contato", privacy: "Privacidade", terms: "Termos",
    info: "Informações em inglês", guides: "Guias", fandoms: "Fandoms",
    note: "Ideias de escrita para personagens, casais e universos de ficção.",
    model: "As ideias gratuitas usam modelos de texto. O modo de IA gera ideias em inglês com DeepSeek V4.1 Flash.",
  },
  id: {
    generator: "Generator", tools: "Alat", faq: "Pertanyaan umum",
    language: "Bahasa", menu: "Menu", login: "Masuk", logout: "Keluar",
    purchaseNote: "Hasil AI tersedia dalam bahasa Inggris. Lanjutkan untuk membeli 100 kredit seharga US$9,90?",
    about: "Tentang kami", pricing: "Harga", contact: "Kontak", privacy: "Privasi", terms: "Ketentuan",
    info: "Informasi dalam bahasa Inggris", guides: "Panduan", fandoms: "Fandom",
    note: "Ide menulis untuk karakter, pasangan, dan dunia fiksi.",
    model: "Ide gratis menggunakan templat. Mode AI menghasilkan ide dalam bahasa Inggris dengan DeepSeek V4.1 Flash.",
  },
} satisfies Record<SupportedLocale, Record<string, string>>;
