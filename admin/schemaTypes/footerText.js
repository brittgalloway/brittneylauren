import { defineField, defineType } from 'sanity';

// A line of plain text in a footer column, such as opening hours or the PO Box
// address. Line breaks are kept.
export const footerText = defineType({
  name: 'footerText',
  title: 'Text',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required()
    })
  ],
  preview: {
    select: { text: 'text' },
    prepare({ text }) {
      return { title: text, subtitle: 'Text' };
    }
  }
});
