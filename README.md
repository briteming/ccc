# CCC

A Saber blog with the MIT-licensed Aimer 0.20.6 theme, adapted with top navigation on desktop and phones, and a neutral CCC wordmark. It includes one test post and none of the upstream site’s posts, photos, personal branding, analytics, or comments accounts.

## Build

Use Node.js 22 and Yarn 1.22.22. From this directory:

```sh
yarn install --frozen-lockfile --ignore-scripts
SITE_URL=https://ccc-1x6.pages.dev yarn build
```

Set `SITE_URL` to the real address of your site (no trailing slash). Upload the **contents** of `public/` to the Cloudflare Pages project. `yarn dev` starts a local preview.

## Deploy

Push to the `cloudflare` branch to build and deploy to the existing CCC Cloudflare Pages project. A push to `main` does not deploy CCC. GitHub Actions builds the two sites separately so the links and feed work at both the Cloudflare site root and the GitHub Pages `/ccc/` path.

## Add a post

Copy `examples/first-post.md` to a filename like `pages/_posts/2026-12-20-my-first-post.md`, replace the sample with your writing, then commit and push to `cloudflare`. The post appears on `/blog/` and in the Atom feed. The blog shows the newest posts first, five per page, with real archive URLs such as `/blog/page/2`. Files under `examples/` are never built. Do not add private drafts to `pages/_posts/` because an excluded post may still have a public URL.

## Theme and licenses

Aimer 0.20.6 is derived from the author's MIT-licensed [December 2020 snapshot](https://github.com/chawyehsu/chawyehsu.com/tree/6afd056683888b4de9e13cd33a673fb0e8e7eb6e/theme). See `theme/license` and `static/licenses/` for notices that ship with the site.
