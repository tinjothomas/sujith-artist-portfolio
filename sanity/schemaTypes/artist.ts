import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'artist',
  title: 'Artist Information',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'image',
      title: 'Artist Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'exhibitions',
      title: 'Exhibitions & Awards',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})
