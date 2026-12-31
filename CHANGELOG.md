# Changelog

All notable changes to this project are documented in this file.

Changes are organized into the following categories:

- **Added:** New features or functionality introduced to the project.
- **Changed:** Modifications to existing functionality that do not add new features.
- **Fixed:** Bug fixes that resolve issues or correct unintended behavior.
- **Removed:** Features or components that have been removed from the project.

Individual snippet additions and re-checks are in the git history and in each snippet's `verified` date. See [VERSIONING.md](VERSIONING.md) for how versions are chosen.

## [Unreleased]

- Changes for the next release are available in development branches.

## [v0.1.0] - 2026-12-31

### Added - v0.1.0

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

<!-- e.g., -->
<!-- Unreleased -->
<!-- v2.0.0 -->
<!-- v0.1.0 -->
<!-- v0.0.1 -->

[Unreleased]: https://github.com/dileepadev/ai-snippets/branches
[v0.1.0]: https://github.com/dileepadev/ai-snippets/releases/tag/v0.1.0
