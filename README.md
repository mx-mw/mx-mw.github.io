# mxmw.au

Source for [mxmw.au](https://mxmw.au). Every push to `main` rebuilds the site and publishes it through GitHub Pages, usually within two minutes.

All the words and images live in `content/`. You never need to touch `src/` to change what the site says.

## Editing without code

Three ways, easiest first:

1. **Pages CMS.** Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub and open this repo. Site settings, experience and projects appear as forms, and images can be uploaded there. Saving commits to `main`, which redeploys the site.
2. **GitHub in the browser.** Open a file in `content/` on github.com, press the pencil, edit, commit.
3. **Locally.** Edit files in `content/`, then commit and push.

## What lives where

| File | Controls |
| --- | --- |
| `content/site.yaml` | Name, intro, facts beside the intro, contact details, footer links, section headings and which sections show |
| `content/resume.yaml` | Experience, education and skills |
| `content/projects/*.md` | One file per project. The file name becomes the URL: `siri.md` is `/projects/siri/` |
| `content/media/` | Images. Refer to them as `@media/folder/file.png` |
| `public/` | Files served as-is, such as `public/files/airfoil-optimisation-paper.pdf` at `/files/airfoil-optimisation-paper.pdf` |
| `src/styles/tokens.css` | Colours, fonts, sizes and spacing for the whole site |

## Adding a project

Copy an existing file in `content/projects/`, rename it, and change the top section:

```yaml
---
title: Project name
summary: One sentence shown on the home page.
year: 2026            # or "2025 - now"
status: In progress   # any text; statuses containing "progress" show in orange
role: Optional role
stack: [Rust, Onshape]
featured: true        # true: large, with its cover image. false: compact row
order: 3              # position on the home page, lowest first
draft: false          # true hides it from the site
cover: "@media/my-project/cover.png"
coverAlt: What the cover image shows
links:
  - label: Source
    url: https://github.com/mx-mw/...
gallery:
  - image: "@media/my-project/detail.png"
    caption: Shown under the image
progress:             # optional status table
  - goal: Something to build
    status: Complete
    notes: Optional detail
---

The write-up, in Markdown. Use ## for subheadings.
```

Only `title` and `summary` are required. If something is wrong (a misspelt field, an image that does not exist) the build fails and GitHub emails you the reason; the live site stays as it was.

## Working on it locally

Needs Node 24 or newer.

    npm install
    npm run dev        # http://localhost:4321, reloads as you edit
    npm run build      # what GitHub runs; output in dist/

## Notes

- The domain is set by `public/CNAME`. Other repos published with Pages, such as `trivago-2027`, still appear under `mxmw.au/<repo>/`.
- The `kuri` project is included but hidden (`draft: true`), as an example of hiding a project.
