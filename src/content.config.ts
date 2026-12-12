import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/* ============================================================
   CRÉDITOS NODALES
============================================================ */

const creditSchema = z.object({
  node: z.string(),
  role: z.string(),
});

const creditsSchema = z.array(creditSchema).optional();

const videoCreditSchema = creditSchema.extend({
  trace: z.boolean().optional(),
});

const videoCreditsSchema = z.array(videoCreditSchema).optional();

/* ============================================================
   ENSAYOS / EXPEDIENTES
============================================================ */

const ensayos = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/ensayos",
  }),

  schema: z.object({
    title: z.string(),
    date: z.date(),
    expediente: z.number(),
    descripcion: z.string(),

    author: z.string().optional(),
    role: z.string().optional(),
    translator: z.string().optional(),
    sourceLanguage: z.string().optional(),
    sourceTitle: z.string().optional(),
    sourceUrl: z.string().url().optional(),

    /*
     * Identidad nodal interna.
     * No sustituye author ni translator.
     */
    credits: creditsSchema,

    language: z.enum(["es", "en"]).default("es"),
    translationKey: z.string().optional(),
    excludeFromLead: z.boolean().default(false),

    video: z
      .object({
        youtubeId: z.string(),
        title: z.string(),
        context: z.string(),
        label: z.string(),
        date: z.date(),

        /*
         * Créditos específicos del material audiovisual.
         * trace: false permite conservar el crédito sin
         * convertirlo en una traza del nodo.
         */
        credits: videoCreditsSchema,
      })
      .optional(),
  }),
});

/* ============================================================
   TRANSMISIONES
============================================================ */

const transmisiones = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/transmisiones",
  }),

  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    pubDate: z.date(),
    numero: z.number(),
    youtubeId: z.string().optional(),
    duration: z.string().optional(),

    credits: creditsSchema,
    excludeFromLead: z.boolean().default(false),
  }),
});

/* ============================================================
   DESTILADOS
============================================================ */

const destilados = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/destilados",
  }),

  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    numero: z.number(),

    /* Autor de la obra original */
    autor: z.string(),

    /* Obra o texto del que se realiza el destilado */
    obra: z.string(),

    /* Persona que realizó el destilado */
    destiladoPor: z.string(),

    credits: creditsSchema,

    language: z.enum(["es", "en"]).default("es"),
    translationKey: z.string().optional(),
    excludeFromLead: z.boolean().default(false),
  }),
});

/* ============================================================
   ALÍCUOTAS
============================================================ */

const alicuotas = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/alicuotas",
  }),

  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    numero: z.number(),

    autor: z.string(),
    translator: z.string().optional(),
    tipo: z.string().optional(),

    credits: creditsSchema,

    language: z.enum(["es", "en"]).default("es"),
    translationKey: z.string().optional(),
    format: z.enum(["standard", "plaquette"]).default("standard"),
    excludeFromLead: z.boolean().default(false),
  }),
});

/* ============================================================
   EXPORTACIÓN
============================================================ */

export const collections = {
  ensayos,
  transmisiones,
  destilados,
  alicuotas,
};