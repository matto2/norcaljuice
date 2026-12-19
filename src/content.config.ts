// Content collections: folders of Markdown files that Astro reads and checks.
// Docs: https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "issues" = every .md file in src/content/issues/.
// The file name becomes the URL: february-1994.md → /issues/february-1994/
const issues = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/issues' }),

  // The frontmatter fields each issue file must have.
  // If a file is missing one (or has the wrong type), `npm run build` stops and tells you.
  schema: z.object({
    volume: z.number(),                  // 1
    issue: z.number(),                   // 1   (volume + issue are used to sort the list)
    period: z.string(),                  // "February" or "Winter": whatever is printed on the cover
    year: z.number(),                    // 1994
    pages: z.number().optional(),        // 24
    editor: z.string().optional(),       // "Eric Mitchell"
    publisher: z.string().optional(),    // "OM Productions"
    cover: z.string(),                   // "/images/issues/february-1994.jpg" (file lives in public/images/issues/)
    coverAlt: z.string(),                // describes the cover photo for screen readers
    coverLines: z.array(z.string()).default([]), // headlines printed on the cover
    archiveUrl: z.string().url(),        // this issue's page on EOS Archive (archive.surf)
  }),
});

export const collections = { issues };
