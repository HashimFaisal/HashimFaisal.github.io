<div align="center">

<img src="assets/hero.svg" width="100%" alt="HASHIM FAISAL Nuvio Control Center">

# NUVIO CONTROL CENTER

**An independent hub for Nuvio plugins, catalogs, subtitles, metadata, releases, and service health.**

[Open the live website](https://hashimfaisal.github.io/) · [GitHub repository](https://github.com/HashimFaisal/HashimFaisal.github.io)

<a href="https://github.com/HashimFaisal/HashimFaisal.github.io/actions/workflows/health-validation.yml">
<img src="https://github.com/HashimFaisal/HashimFaisal.github.io/actions/workflows/health-validation.yml/badge.svg?branch=main" alt="Health report validation">
</a>

</div>

---

## About

Nuvio Control Center is an independent project that organizes useful resources for the Nuvio ecosystem. It provides searchable categories, Manifest links, Nuvio app handoff actions, release information, automated endpoint checks, and change history.

The projects and add-ons listed here are independent community resources and are not official Nuvio products unless explicitly stated by their maintainers.

## Live website

**[https://hashimfaisal.github.io/](https://hashimfaisal.github.io/)**

The site is a static page on GitHub Pages. Every merge to `main` deploys automatically. It works on phones, tablets, computers, and TV browsers, and it supports Arabic (default) and English. Use the language button in the header to switch.

## How to use

1. **Download Nuvio.** Open **Download Center**, pick your device (Mobile, TV, or Computer), and download the matching build. Most modern phones use **ARM64**. Use ARMv7 for older devices and x86 for emulators.
2. **Choose an add-on.** Open **Add-on Library** and use the category filters (Streaming Sources, Catalogs, Subtitles, Ratings & Metadata) or the search box.
3. **Install it in Nuvio.** Tap **Install in Nuvio** to open the app directly. The Manifest link is copied at the same time. You can also copy the Manifest link and paste it in Nuvio under **Settings → Add-ons**. Some add-ons need setup first. Open the setup page, create your configuration, then install the generated link.
4. **Stay up to date.** **System Status** shows automatic health-check results. **Changelog** lists every new add-on, version update, and status change. It has type filters and loads more entries on demand.

### Sections

| Section | What it is for |
|---|---|
| **Add-on Library** | Every listed add-on with its description, live status, version, and install or copy actions. |
| **Download Center** | Official and community Nuvio builds, grouped by device, linking to the original release files. |
| **System Status** | Results of the automated checks: healthy and unavailable sources, latest release, last check time. |
| **Changelog** | Dated history of additions, version updates, and status changes, with filters. |
| **Support & Contact** | Report a problem or suggest an add-on through GitHub issues. |
| **Site guide** | The home page section that explains the site, the four steps above, and common questions. |

### Shortcuts

- **Quick search:** press `Ctrl K` (`⌘ K` on Mac) or `/`, or tap the search button on phones. It finds any section, add-on, or Nuvio edition and can copy a Manifest link directly.
- **Section bar:** inside any section, the bar at the top switches between sections. The bottom of each section has previous, next, and back-to-top links.
- **TV remotes:** the arrow keys move between buttons and cards, and Enter opens them.

<div dir="rtl">

### طريقة الاستخدام (بالعربي)

رابط الموقع: **[hashimfaisal.github.io](https://hashimfaisal.github.io/)**

1. **نزّل التطبيق:** افتح **مركز التنزيلات** واختر جهازك (موبايل، تلفاز، كمبيوتر) ثم نزّل النسخة المناسبة. معظم الهواتف الحديثة تستخدم ARM64.
2. **اختر إضافة:** من **مكتبة الإضافات**، استخدم التصنيفات أو البحث.
3. **ثبّتها:** اضغط **تثبيت في Nuvio** لفتح التطبيق مباشرة، ويُنسخ رابط Manifest بنفس الوقت. أو الصق الرابط يدوياً في Nuvio من **الإعدادات ← الإضافات**.
4. **تابع التحديثات:** **حالة النظام** تعرض نتائج الفحص التلقائي، و**سجل التغييرات** يعرض كل جديد مع فلاتر حسب النوع.

للبحث السريع اضغط `Ctrl K` أو `/`. وداخل أي قسم يوجد شريط بالأعلى للتنقل بين الأقسام.

</div>

The site is a guide only. It does not host media or app files. Every link points to the original developers' sources, and add-ons should be used in line with local laws.

## Resource categories

| Category | Purpose |
|---|---|
| **Nuvio Plugins** | Plugins intended for the Nuvio plugin system. |
| **Catalogs** | Discover movies and series and view catalog metadata. Catalogs do not necessarily provide video playback. |
| **Subtitles** | Subtitle services and add-ons, including OpenSubtitles and SubDL. |
| **Ratings & Metadata** | Metadata, anime catalogs, ratings, age classifications, and poster enhancements. |

### Important installation notes

- Where a Manifest is provided, use the card's copy/open action. Supported Nuvio plugin cards can hand off to the Nuvio app.
- The **Subtitles** section includes **OpenSubtitles v3**, **TheSubtitleDB**, and **SubtitleVideo**. SubtitleVideo is configured for **English + Arabic** with a direct Manifest URL shown on its card; the card supports copying/opening the Manifest and the automatic Nuvio install handoff. Use the configuration page only if you want to change the selected languages. SubtitleVideo aggregates OpenSubtitles, SubDL, Addic7ed, and other providers, so some results may overlap with existing subtitle add-ons.
- Add-ons that require API keys or accounts are excluded from the direct-install list. SubtitleVideo is free and account-free, but generates a separate Manifest for each selected language set.
- Subtitle-addon listing does not guarantee in-app functionality. Nuvio exposes subtitle-addon startup behavior under Settings > Player; test each addon in the target Nuvio version.
- External add-on compatibility and available features depend on the add-on and the installed Nuvio version.
- **AIOMetadata** and **TMDB Discover+** require configuration first; install the generated manifest URL, not the configurator page.
- **Anime Kitsu** provides anime catalogs and metadata; **IMDb Ratings** is a stream-resource addon, not a catalog.
- **Ratings** and **Age Ratings** require their documented API setup before installing the generated manifest.
- **BetterPosters for Nuvio** includes a ready-to-install Cinemeta wrapper. Disable the original Cinemeta catalog to avoid duplicate rows; use its configurator to wrap other catalogs.
- Metadata addons should be ordered near the top of the Nuvio addon list. Endpoint health checks confirm manifest availability, not in-app feature compatibility.

## Health monitoring

The automated health workflow checks configured Manifest endpoints and selected release/download resources. Its report is published in:

- [Latest health report](https://github.com/HashimFaisal/HashimFaisal.github.io/blob/main/data/status.json)
- [Change history](https://github.com/HashimFaisal/HashimFaisal.github.io/blob/main/data/changelog.json)
- [Live updates feed](https://github.com/HashimFaisal/HashimFaisal.github.io/blob/main/data/updates.json)

A successful endpoint check confirms that the tested URL responded as expected at check time. It does **not** prove that an add-on's features work correctly inside Nuvio; in-app compatibility requires a separate functional test.

## Project structure

```text
.
├── index.html
├── app.js
├── premium-ui.js
├── nebula-ui.js        # starfield, quick search, section bar, guide links, TV navigation
├── style.css
├── premium-ui.css
├── nebula-ui.css
├── assets/
├── data/
│   ├── status.json
│   ├── changelog.json
│   └── updates.json
├── scripts/
│   └── check_links.py
└── .github/
    └── workflows/
        └── health-validation.yml
```

## Development and validation

The pull-request validation workflow checks:

- JavaScript syntax for `app.js` and `premium-ui.js`.
- Python syntax for the health-check script.
- Resource category/filter consistency and key installation wiring.
- Strict Nuvio palette allowlists across CSS, active SVG artwork, HTML, and JavaScript; computed browser colors are checked for unapproved hues.
- JSON structure and health/changelog/live-update event data.

To run the syntax checks locally:

```bash
node --check app.js
node --check premium-ui.js
node --check nebula-ui.js
python3 scripts/validate_site.py
python -m py_compile scripts/check_links.py
```

## Maintainer

**Hashim Faisal** · Independent Nuvio ecosystem projects

[GitHub profile](https://github.com/HashimFaisal)

---

<div align="center">

**Built independently for the Nuvio community.**

</div>

## Feedback and support

- [Report a website or add-on listing problem](https://github.com/HashimFaisal/HashimFaisal.github.io/issues/new?title=Website%20problem%20report)
- [Suggest an add-on](https://github.com/HashimFaisal/HashimFaisal.github.io/issues/new?title=Add-on%20suggestion)
- [Contact the maintainer on GitHub](https://github.com/HashimFaisal)

When reporting an issue, include the affected add-on, what you expected to happen, what happened instead, and the steps to reproduce it. Do not include passwords, API tokens, or other private credentials.

<!-- GITCOMMENT:START -->

<a href="https://github.com/HashimFaisal/HashimFaisal.github.io/discussions/1"><img src=".github/gitcomment/comments-dev.svg?v=607c279f16" alt="Community Messages" width="880"></a>

<sub><a href="https://github.com/HashimFaisal/HashimFaisal.github.io/discussions/1">leave a message</a></sub>

<!-- GITCOMMENT:END -->
