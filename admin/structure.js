// The left-hand menu in the Studio.
//
// "Site settings" and "Home page" are singletons: one document each, with a
// fixed id (the same as the type name). The website's queries look them up by
// that id, so don't rename these.

export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage']);

const singleton = (S, id, title) =>
  S.listItem()
    .title(title)
    .id(id)
    .child(S.document().schemaType(id).documentId(id).title(title));

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'siteSettings', 'Site settings'),
      singleton(S, 'homePage', 'Home page'),
      S.divider(),
      S.documentTypeListItem('collection').title('Collections'),
      S.documentTypeListItem('page').title('Text pages')
    ]);
