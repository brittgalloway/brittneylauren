import { defineField, defineType } from 'sanity';
import { slugRule } from './reservedSlugs.js';

// A text page: About, FAQ, Shipping, Returns, Payment, Accessibility,
// Wholesale... Each lives at /its-url. Add it to the footer in Site settings.
export const page = defineType({
  name: 'page',
  title: 'Text page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      description: 'The page will be at /this-text, for example /faq',
      options: { source: 'title', maxLength: 60 },
      validation: slugRule
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'blockContent'
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 2,
      description: 'Shown in search results. Aim for one or two sentences.',
      validation: (Rule) => Rule.max(160).warning('Search engines usually cut this off after about 160 characters.')
    })
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current' },
    prepare: ({ title, slug }) => ({ title, subtitle: slug ? `/${slug}` : '' })
  }
});
