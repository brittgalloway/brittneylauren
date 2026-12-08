import { defineField, defineType } from 'sanity';
import { slugRule } from './reservedSlugs.js';

// A product category: Letter sets, Envelopes, Return labels, Stickers...
// Which collections appear in the header and footer, and in what order, is set
// in Site settings.
export const collection = defineType({
  name: 'collection',
  title: 'Collection',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      description: 'The page will be at /collections/this-text',
      options: { source: 'title', maxLength: 60 },
      validation: slugRule
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Shown at the top of the collection page.'
    }),
    defineField({
      name: 'theme',
      title: 'Colour theme',
      type: 'string',
      description: 'The colours used for this collection on the home page.',
      options: {
        list: [
          { title: 'Green', value: 'green' },
          { title: 'Warm', value: 'warm' },
          { title: 'Pink', value: 'pink' },
          { title: 'Blue', value: 'blue' }
        ],
        layout: 'radio'
      },
      initialValue: 'green',
      validation: (Rule) => Rule.required()
    })
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current' },
    prepare: ({ title, slug }) => ({ title, subtitle: slug ? `/collections/${slug}` : '' })
  }
});
