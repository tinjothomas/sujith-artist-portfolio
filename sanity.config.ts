import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './sanity/schemaTypes'

export default defineConfig({
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'yoursanityid',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  title: 'Artist Portfolio Studio',

  plugins: [structureTool()],

  schema: {
    types: schema.types,
  },
})
