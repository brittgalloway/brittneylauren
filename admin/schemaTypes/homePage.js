import { defineArrayMember, defineField, defineType } from 'sanity';

// The content of the home page: the envelope, the paper inside it, and the
// search description. One document, with the fixed id "homePage".
export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'envelope', title: 'Envelope', default: true },
    { name: 'collections', title: 'Collections' },
    { name: 'story', title: 'Story' },
    { name: 'seo', title: 'Search' }
  ],
  fields: [
    defineField({
      name: 'flapText',
      title: 'Text on the envelope flap',
      type: 'string',
      group: 'envelope',
      initialValue: 'for those that share love',
      description: 'Shown on the closed envelope. This is also the main heading of the page.',
      validation: (Rule) => Rule.required().max(60)
    }),

    defineField({
      name: 'featuredHeading',
      title: 'Heading',
      type: 'string',
      group: 'collections',
      initialValue: 'Shop'
    }),
    defineField({
      name: 'featuredCollections',
      title: 'Featured collections',
      type: 'array',
      group: 'collections',
      description: 'Up to four, shown as coloured tiles.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'collection' }] })],
      validation: (Rule) => Rule.max(4).unique()
    }),

    defineField({
      name: 'storyHeading',
      title: 'Heading',
      type: 'string',
      group: 'story'
    }),
    defineField({
      name: 'storyBody',
      title: 'Text',
      type: 'blockContent',
      group: 'story'
    }),

    defineField({
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (Rule) => Rule.max(160).warning('Search engines usually cut this off after about 160 characters.')
    })
  ],
  preview: { prepare: () => ({ title: 'Home page' }) }
});