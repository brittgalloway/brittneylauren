import { defineArrayMember, defineField, defineType } from 'sanity';

// Everything that appears on every page: the header menu, the footer and the
// fine print. One document, with the fixed id "siteSettings".
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'header', title: 'Header', default: true },
    { name: 'footer', title: 'Footer' },
    { name: 'finePrint', title: 'Fine print' }
  ],
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      initialValue: 'Brittney Lauren Stationery',
      group: 'header',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'navCollections',
      title: 'Menu collections',
      type: 'array',
      group: 'header',
      description:
        'The collections in the header menu, in order. They are also listed under "Collections" in the footer.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'collection' }] })],
      validation: (Rule) => Rule.unique()
    }),
    defineField({
      name: 'accountUrl',
      title: 'Account link',
      type: 'url',
      group: 'header',
      description: 'Shown last in the header menu. Use your Stripe customer portal link.',
      validation: (Rule) => Rule.uri({ scheme: ['https'] })
    }),

    defineField({
      name: 'instagramUrl',
      title: 'Instagram link',
      type: 'url',
      group: 'footer',
      description: 'Optional. Shows an Instagram icon above the sign-up form on the home page.',
      validation: (Rule) => Rule.uri({ scheme: ['https'] })
    }),

    defineField({
      name: 'footerColumns',
      title: 'Footer columns',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'footerColumn',
          title: 'Column',
          fields: [
            defineField({
              name: 'title',
              title: 'Heading',
              type: 'string',
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: 'includeNavCollections',
              title: 'Start with the menu collections',
              type: 'boolean',
              description: 'Lists every collection from the header menu first, then the items below.',
              initialValue: false
            }),
            defineField({
              name: 'items',
              title: 'Items',
              type: 'array',
              description: 'Links, or lines of text such as opening hours or an address.',
              of: [defineArrayMember({ type: 'navLink' }), defineArrayMember({ type: 'footerText' })]
            })
          ],
          preview: {
            select: { title: 'title', items: 'items' },
            prepare: ({ title, items }) => ({
              title,
              subtitle: `${items?.length || 0} items`
            })
          }
        })
      ]
    }),

    defineField({
      name: 'finePrint',
      title: 'Fine print',
      type: 'object',
      group: 'finePrint',
      options: { collapsible: false },
      fields: [
        defineField({
          name: 'copyrightHolder',
          title: 'Copyright name',
          type: 'string',
          description: 'Shown as "© 2026 this name". The year updates itself.',
          initialValue: 'Brittney Lauren'
        }),
        defineField({
          name: 'paymentMethods',
          title: 'Payment methods accepted',
          type: 'array',
          of: [defineArrayMember({ type: 'string' })],
          options: {
            list: [
              { title: 'Visa', value: 'visa' },
              { title: 'Mastercard', value: 'mastercard' },
              { title: 'American Express', value: 'amex' },
              { title: 'Discover', value: 'discover' },
              { title: 'Apple Pay', value: 'apple-pay' },
              { title: 'Google Pay', value: 'google-pay' },
              { title: 'Link', value: 'link' },
              { title: 'PayPal', value: 'paypal' }
            ],
            layout: 'grid'
          },
          validation: (Rule) => Rule.unique()
        }),
        defineField({
          name: 'poweredBy',
          title: 'Powered by',
          type: 'array',
          description: 'Shown as "Powered by Name, Name and Name".',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'poweredByItem',
              fields: [
                defineField({
                  name: 'name',
                  title: 'Name',
                  type: 'string',
                  validation: (Rule) => Rule.required()
                }),
                defineField({
                  name: 'url',
                  title: 'Link',
                  type: 'url',
                  validation: (Rule) => Rule.uri({ scheme: ['https'] })
                })
              ],
              preview: { select: { title: 'name', subtitle: 'url' } }
            })
          ]
        })
      ]
    })
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) }
});