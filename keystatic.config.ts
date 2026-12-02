import { collection, config, fields, singleton } from '@keystatic/core';

// Local mode while developing on a computer, GitHub mode on the live site.
const isProd = import.meta.env.PROD;

export default config({
  storage: isProd
    ? { kind: 'github', repo: { owner: 'Charanjeev08', name: 'Charanjeev-' } }
    : { kind: 'local' },
  ui: { brand: { name: 'Charanjeev' } },
  collections: {
    posts: collection({
      label: 'Off the clock (sports posts)',
      slugField: 'title',
      path: 'content/posts/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['sport', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' }, slug: { label: 'Web address (auto from title)' } }),
        sport: fields.select({
          label: 'Sport',
          options: [
            { label: 'Football', value: 'football' },
            { label: 'Cricket', value: 'cricket' },
            { label: 'F1', value: 'f1' },
          ],
          defaultValue: 'football',
        }),
        date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
        summary: fields.text({
          label: 'Short summary',
          description: 'One or two sentences. Shown on the list page and in Google results.',
          multiline: true,
          validation: { length: { min: 1, max: 200 } },
        }),
        video: fields.url({
          label: 'YouTube video link (optional)',
          description: 'Paste a normal YouTube link, for example https://www.youtube.com/watch?v=...',
        }),
        cover: fields.image({
          label: 'Cover image (optional)',
          description: 'Used when there is no video. Landscape works best.',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
        }),
        draft: fields.checkbox({ label: 'Draft (hide from the site)', defaultValue: false }),
        body: fields.markdoc({ label: 'Post' }),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: 'Homepage',
      path: 'content/home/',
      format: { data: 'json' },
      schema: {
        eyebrow: fields.text({ label: 'Eyebrow (small line above the headline)' }),
        headlineStart: fields.text({ label: 'Headline, first part' }),
        headlineHighlight: fields.text({ label: 'Headline, highlighted part (shown in the cream box)' }),
        lead: fields.text({ label: 'Intro paragraph', multiline: true }),
        trustPoints: fields.array(fields.text({ label: 'Point' }), {
          label: 'Trust points under the buttons',
          itemLabel: (props) => props.value,
        }),
      },
    }),
  },
});
