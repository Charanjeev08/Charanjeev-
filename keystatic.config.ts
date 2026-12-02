import { config, fields, singleton } from '@keystatic/core';

// Local mode while developing on a computer, GitHub mode on the live site.
const isProd = import.meta.env.PROD;

export default config({
  storage: isProd
    ? { kind: 'github', repo: { owner: 'Charanjeev08', name: 'Charanjeev-' } }
    : { kind: 'local' },
  ui: { brand: { name: 'Charanjeev' } },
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
