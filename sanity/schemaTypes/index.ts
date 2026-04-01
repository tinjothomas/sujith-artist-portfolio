import { type SchemaTypeDefinition } from 'sanity'
import artist from './artist'
import category from './category'
import artwork from './artwork'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [artist, category, artwork],
}
