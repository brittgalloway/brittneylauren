import { defineArrayMember, defineField, defineType } from 'sanity';

// The content of the home page. One document, with the fixed id "homePage".
export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Top section', default: true },
    { name: 'collections', title: 'Collections' },
    { name: 'story', title: 'Story' },
    { name: 'seo', title: 'Search' }
  ],
  fields: [
    defineField({
      name: 'heroHeadline',
      title: 'Headline',
      type: 'string',
      group: 'hero',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Subheading',
      type: 'text',
      rows: 2,
      group: 'hero'
    }),
    defineField({
      name: 'heroCta',
      title: 'Button',
      type: 'navLink',
      group: 'hero',
      description: 'Optional. Add a label and choose where it goes.'
    }),
    defineField({
      name: 'heroImage',
      title: 'Image',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Describe the image',
          type: 'string',
          description: 'Read aloud by screen readers. Leave blank if the image is purely decorative.'
        })
      ]
    }),

    defineField({
      name: 'featuredHeading',
      title: 'Heading',
      type: 'string',
      group: 'collections',
      initialValue: 'Shop by collection'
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
