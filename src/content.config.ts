import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    ordem: z.number(),
    cor: z.enum(['yellow', 'mint', 'sky', 'pink', 'orange', 'lilac']),
    capa: z.enum(['blog', 'workflow', 'chamada', 'recytech', 'evolucao', 'museu', 'hobbies']),
    destaque: z.boolean().default(false),
    tipo: z.enum(['backend', 'fullstack', 'mobile', 'jogos', 'academico']),
    papel: z.string(),
    equipe: z.string(),
    periodo: z.string(),
    ano: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    links: z.array(z.object({ rotulo: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { projetos };
