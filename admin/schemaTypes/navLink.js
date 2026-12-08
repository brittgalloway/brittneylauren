import { defineField, defineType } from 'sanity';

// One link, used in the footer and for the home page button. Point it at a
// page or collection (the URL is worked out for you, and keeps working if the
// page's URL changes), or at an external address.
export const navLink = defineType({
  name: 'navLink',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Leave blank to use the page or collection title.'
    }),
    defineField({
      name: 'reference',
      title: 'Page or collection',
      type: 'reference',
      to: [{ type: 'page' }, { type: 'collection' }]
    }),
    defineField({
      name: 'url',
      title: 'External link',
      type: 'url',
      description: 'Use this instead of a page or collection to link somewhere else.',
      validation: (Rule) => Rule.uri({ scheme: ['https', 'mailto', 'tel'] })
    })
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!value) return true;
      const hasReference = Boolean(value.reference);
      const hasUrl = Boolean(value.url);
      if (hasReference === hasUrl) {
        return 'Choose a page or collection, or enter an external link. Not both, and not neither.';
      }
      if (hasUrl && !value.label) return 'Add a label for the external link.';
      return true;
    }),
  preview: {
    select: { label: 'label', referenceTitle: 'reference.title', url: 'url' },
    prepare({ label, referenceTitle, url }) {
      return {
        title: label || referenceTitle || url || 'Link',
        subtitle: url ? 'External link' : 'Page or collection'
      };
    }
  }
});
