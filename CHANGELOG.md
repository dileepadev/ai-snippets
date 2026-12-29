# Changelog

Notable changes to the site, tooling, and library coverage are recorded here, in the [Keep a Changelog](https://keepachangelog.com/) style. Individual snippet additions and re-checks are in the git history and in each snippet's `verified` date.

Sections: **Added**, **Changed**, **Fixed**, **Removed**. See [VERSIONING.md](VERSIONING.md) for how versions are chosen.

## [Unreleased]

- Nothing recorded yet.

## [0.1.0] - 2026-12-31

### Added

**Site**

- Home, browse, category, snippet, provider, collection, contribute, and 404 pages, built with Astro and served as static files.
- Search by task, provider, SDK, language, and setup requirement, with combined filters and sorting kept in the URL.
- A personal list of saved snippets that stays in the browser, with no account or tracking.
- Six task-based collections, from first API calls to multimodal examples.
- Code grouped by language, with copy and download.
- Prerequisites, expected output, and caveats on every snippet, and the age of its last source check worked out when the page opens.
- Light, dark, and system themes, `/` and `Ctrl/⌘ K` search shortcuts, and keyboard and contrast checks on every page.

**Library**

- 33 snippets from 16 providers across nine categories: model APIs, local models, agent SDKs, frameworks, embeddings, vision, speech, image and video, and protocols.
- A source link, comparison date, and package versions (or a note explaining the gap) on each snippet.

**Tooling**

- `npm run new` to create a snippet from the template, and `npm run validate` to check frontmatter, dates, categories, and possible API keys.
- Tests for the built site and both scripts.
- GitHub Actions that check every pull request, and check the site again before publishing it to GitHub Pages.
- Contributing, security, versioning, and conduct documents, with issue and pull request templates.

[Unreleased]: https://github.com/dileepadev/ai-snippets/compare/v0.1.0...main
[0.1.0]: https://github.com/dileepadev/ai-snippets/releases/tag/v0.1.0
