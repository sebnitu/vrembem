# Changelog

This document logs all notable changes to the Vrembem project.

**Tags:**

| Label          | Heading                    |
| :------------- | :------------------------- |
| `PR: breaking` | :fire: Breaking Changes    |
| `PR: feat`     | :tada: New Feature         |
| `PR: fix`      | :bug: Bug Fix              |
| `PR: refactor` | :house: Refactor           |
| `PR: test`     | :white_check_mark: Testing |
| `PR: docs`     | :books: Documentation      |
| `PR: chore`    | :hammer: Chore             |

Dependency updates (`PR: dep`) are not listed.

<!-- Release process: see RELEASING.md -->

## v7.1.1 (2027-01-02)

### :hammer: Chore
* [#3113](https://github.com/sebnitu/vrembem/pull/3113) Check peer dependencies in verify and drop unused npm ci from release job
* [#3112](https://github.com/sebnitu/vrembem/pull/3112) Add peer dependency check to CI and roll back Sass to 1.x
* [#3110](https://github.com/sebnitu/vrembem/pull/3110) Improve release and changelog workflow
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `flex`, `grid`, `input`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#3111](https://github.com/sebnitu/vrembem/pull/3111) Replace Lerna with native npm workspaces

## v7.1.0 (2026-12-15)

### :tada: New Feature
* `core`, `modal`
  * [#3097](https://github.com/sebnitu/vrembem/pull/3097) Enhance dark mode styles and improve backdrop visibility
* `core`
  * [#3096](https://github.com/sebnitu/vrembem/pull/3096) Allow passing a single map to tokens.set instead of requiring individual component scoped calls
  * [#3094](https://github.com/sebnitu/vrembem/pull/3094) Allow passing a single map argument to config merge calls

### :house: Refactor
* `core`
  * [#3095](https://github.com/sebnitu/vrembem/pull/3095) Resolve core tokens from the palette and skip duplicate palette output

### :hammer: Chore
* [#3093](https://github.com/sebnitu/vrembem/pull/3093) Allow to bumping all packages in a release PR using label

## v7.0.1 (2026-12-01)

### :bug: Bug Fix
* `drawer`, `popover`, `vrembem`
  * [#3084](https://github.com/sebnitu/vrembem/pull/3084) Fix type entry order

### :hammer: Chore
* [#3086](https://github.com/sebnitu/vrembem/pull/3086) Release automatically when the release PR is merged
* [#3082](https://github.com/sebnitu/vrembem/pull/3082) Improve security of github workflows

## v7.0.0 (2026-11-30)

### :fire: Breaking Changes
* `button`, `card`, `content`, `core`, `menu`, `modal`, `notice`, `utility`
  * [#3072](https://github.com/sebnitu/vrembem/pull/3072) Refactor palette and semantic color tokens and their usage

### :bug: Bug Fix
* `core`, `popover`
  * [036b045](https://github.com/sebnitu/vrembem/commit/036b0456910318341c48542e3082c6afa9de6e5c) fix: improve default styles of dark mode popovers and shadows

### :house: Refactor
* `core`, `select`
  * [#3062](https://github.com/sebnitu/vrembem/pull/3062) Update the padding of select to match inputs

### :books: Documentation
* [#3065](https://github.com/sebnitu/vrembem/pull/3065) Improve package install, usage and config documentation
* [c22bd8f](https://github.com/sebnitu/vrembem/commit/c22bd8f95) docs: match button examples with variants
* [b65c514](https://github.com/sebnitu/vrembem/commit/b65c51477) docs: rename design tokens headings to just tokens
* [1b9ea14](https://github.com/sebnitu/vrembem/commit/1b9ea1439) docs: add small button modifier to expandable code examples

### :hammer: Chore
* [#3074](https://github.com/sebnitu/vrembem/pull/3074) Add changelog script and release checks in GitHub workflow

## v6.0.0 (2026-10-28)

### :fire: Breaking Changes
* `button`, `card`, `content`, `core`, `menu`, `modal`, `notice`, `panel`, `table`, `utility`, `vrembem`
  * [#3027](https://github.com/sebnitu/vrembem/pull/3027) Audit foreground tokens
* `button`, `core`
  * [#3026](https://github.com/sebnitu/vrembem/pull/3026) Make subtle button styles the new default

### :tada: New Feature
* `core`
  * [#3037](https://github.com/sebnitu/vrembem/pull/3037) Add new primitive color palette tokens

### :house: Refactor
* `content`, `core`, `flex`, `grid`, `utility`
  * [#3060](https://github.com/sebnitu/vrembem/pull/3060) Remove spacing var calculations in favor of raw spacing values
* `core`
  * [#3059](https://github.com/sebnitu/vrembem/pull/3059) Improve dark mode default values

## v5.0.1 (2026-10-01)

### :bug: Bug Fix
* `vrembem`
  * [#3019](https://github.com/sebnitu/vrembem/pull/3019) fix: add missing src dir in pkg files

## v5.0.0 (2026-10-01)

### :fire: Breaking Changes
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `flex`, `grid`, `input`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#2972](https://github.com/sebnitu/vrembem/pull/2972) Deprecate the Section component
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#2971](https://github.com/sebnitu/vrembem/pull/2971) Deprecate the Icon component
* `content`, `core`, `section`
  * [#2970](https://github.com/sebnitu/vrembem/pull/2970) Rename the separator content module to divider

### :tada: New Feature
* `button`, `content`, `core`, `drawer`, `flex`, `grid`, `menu`, `modal`, `popover`, `table`, `utility`, `vrembem`
  * [#2987](https://github.com/sebnitu/vrembem/pull/2987) Implement package import config short-key usage
* `checkbox`, `core`, `radio`, `switch`, `vrembem`
  * [#2977](https://github.com/sebnitu/vrembem/pull/2977) Add and apply form-control choice size token
* `button`, `card`, `checkbox`, `core`, `input`, `popover`, `radio`, `switch`
  * [#2974](https://github.com/sebnitu/vrembem/pull/2974) Add new button variant modifier

### :bug: Bug Fix
* `checkbox`, `core`, `radio`, `switch`
  * [#3018](https://github.com/sebnitu/vrembem/pull/3018) Provide better positioning styles for form-control choice components
* `card`, `panel`
  * [#2973](https://github.com/sebnitu/vrembem/pull/2973) Fix content container style inconsistencies

### :house: Refactor
* `button`, `checkbox`, `core`, `input`, `radio`, `select`, `switch`, `vrembem`
  * [#2986](https://github.com/sebnitu/vrembem/pull/2986) Simplify form-control tokens and style output
* `checkbox`, `core`, `radio`, `switch`
  * [#2976](https://github.com/sebnitu/vrembem/pull/2976) Add background-color to form-control transition properties

### :books: Documentation
* `panel`, `popover`
  * [#2969](https://github.com/sebnitu/vrembem/pull/2969) Improve documentation's mobile styles
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `grid`, `icon`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`
  * [#2968](https://github.com/sebnitu/vrembem/pull/2968) Add package index page

## v4.0.0 (2026-08-20)

This release promotes the v4 prerelease cycle into a production-ready major version. This includes major updates and changes to architecture, component APIs, Sass modules, package exports, and a new docs site.

## v4.0.0-next.52 (2026-08-18)

### :bug: Bug Fix
* `core`, `notice`, `vrembem`
  * [#2960](https://github.com/sebnitu/vrembem/pull/2960) Fix remaining package configurations and exports

### :books: Documentation
* [#2959](https://github.com/sebnitu/vrembem/pull/2959) Add documentation for JavaScript entries

## v4.0.0-next.51 (2026-08-17)

### :bug: Bug Fix
* [#2958](https://github.com/sebnitu/vrembem/pull/2958) Add externals to vrembem barrel package

## v4.0.0-next.50 (2026-08-17)

### :tada: New Feature
* `drawer`, `popover`, `vrembem`
  * [#2950](https://github.com/sebnitu/vrembem/pull/2950) Implement dual-entry pattern for JS custom element definitions

## v4.0.0-next.49 (2026-08-16)

### :tada: New Feature
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#2949](https://github.com/sebnitu/vrembem/pull/2949) Add <vb-popover> custom element

### :bug: Bug Fix
* `drawer`
  * [#2947](https://github.com/sebnitu/vrembem/pull/2947) Remove setting breakpoint property from custom element
* `notice`
  * [#2946](https://github.com/sebnitu/vrembem/pull/2946) Fix notice color modifier output

### :house: Refactor
* `button`, `content`, `core`, `drawer`, `flex`, `grid`, `icon`, `menu`, `modal`, `popover`, `section`, `table`, `utility`
  * [#2945](https://github.com/sebnitu/vrembem/pull/2945) Refactor and simplify the core config module

### :hammer: Chore
* `button`, `card`, `checkbox`, `content`, `core`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `panel`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#2948](https://github.com/sebnitu/vrembem/pull/2948) Add with type for json imports and use mjs ext for vite configs

## v4.0.0-next.48 (2026-08-12)

### :tada: New Feature
* `utility`
  * [#2943](https://github.com/sebnitu/vrembem/pull/2943) Add border style utilities
* `core`, `menu`, `popover`, `vrembem`
  * [#2941](https://github.com/sebnitu/vrembem/pull/2941) Refactor and improve menu component

### :books: Documentation
* `icon`, `vrembem`
  * [#2933](https://github.com/sebnitu/vrembem/pull/2933) Update the contents of docs to better reflect JavaScript changes
* Other
  * [#2926](https://github.com/sebnitu/vrembem/pull/2926) Various improvements to documentation UI

### :hammer: Chore
* [#2942](https://github.com/sebnitu/vrembem/pull/2942) Bump nodejs version and package lock rebuild

## v4.0.0-next.47 (2026-07-21)

### :tada: New Feature
* `drawer`, `modal`, `vrembem`
  * [#2904](https://github.com/sebnitu/vrembem/pull/2904) Rewrite drawer as a custom element
* `modal`, `popover`, `vrembem`
  * [#2864](https://github.com/sebnitu/vrembem/pull/2864) Replace modal implementation with HTML's Dialog element and native API
* `core`, `drawer`, `menu`, `modal`, `popover`, `select`, `utility`, `vrembem`
  * [#2850](https://github.com/sebnitu/vrembem/pull/2850) Remove popover JS in favor of popover API and anchor position

### :house: Refactor
* `core`, `drawer`, `vrembem`
  * [#2905](https://github.com/sebnitu/vrembem/pull/2905) Remove unused JS from core package

## v4.0.0-next.46 (2026-05-26)

### :tada: New Feature
* `core`
  * [#2843](https://github.com/sebnitu/vrembem/pull/2843) Add theme output toggle and prefers-reduced-motion support
* `core`, `dialog`, `drawer`, `popover`, `select`, `utility`
  * [#2841](https://github.com/sebnitu/vrembem/pull/2841) Add new layered box-shadow tokens
* `core`, `notice`, `utility`
  * [#2839](https://github.com/sebnitu/vrembem/pull/2839) Add a new API for creating palettes, aliasing, modes, and themes

### :house: Refactor
* `card`, `content`, `dialog`, `drawer`, `modal`, `panel`, `vrembem`
  * [#2844](https://github.com/sebnitu/vrembem/pull/2844) Rename dialog to panel and update related components and docs
* `core`, `utility`
  * [#2840](https://github.com/sebnitu/vrembem/pull/2840) Refactor new palette API to use token hooks

## v4.0.0-next.45 (2026-05-20)

### :tada: New Feature
* `button`, `checkbox`, `content`, `core`, `icon`, `input`, `menu`, `radio`, `select`, `switch`, `utility`, `vrembem`
  * [#2829](https://github.com/sebnitu/vrembem/pull/2829) Add new select component with custom dropdown picker styles
* `button`, `content`, `core`, `dialog`, `input`, `section`, `table`, `utility`, `vrembem`
  * [#2807](https://github.com/sebnitu/vrembem/pull/2807) Refactor Sass modules and improve tokens API

### :house: Refactor
* `button`, `card`, `checkbox`, `content`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `select`, `switch`, `table`, `utility`, `vrembem`
  * [#2838](https://github.com/sebnitu/vrembem/pull/2838) Refactor BEM modifier naming convention to use double dash by default
* `input`, `vrembem`
  * [#2827](https://github.com/sebnitu/vrembem/pull/2827) Use appearance base-select to style the select input element
* `button`, `card`, `checkbox`, `content`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2825](https://github.com/sebnitu/vrembem/pull/2825) Refactor how form-controls are styled using appearance none

### :books: Documentation
* `content`, `core`, `drawer`, `popover`, `select`
  * [#2837](https://github.com/sebnitu/vrembem/pull/2837) Add content for philosophy and why pages
* Other
  * [#2826](https://github.com/sebnitu/vrembem/pull/2826) Add the option to set navi groups to collapsed
* `core`
  * [#2821](https://github.com/sebnitu/vrembem/pull/2821) Remove the packages collection in favor of a universal pages
  * [#2809](https://github.com/sebnitu/vrembem/pull/2809) Build new navigation module for rendering drawer sidebar navigation
* `drawer`, `modal`, `popover`
  * [#2805](https://github.com/sebnitu/vrembem/pull/2805) Refactor documentation layout components

## v4.0.0-next.44 (2026-05-03)

### :bug: Bug Fix
* `dialog`, `drawer`
  * [#2797](https://github.com/sebnitu/vrembem/pull/2797) Fix restore inline state when drawer switches to inline mode

### :house: Refactor
* `base`, `content`, `core`, `vrembem`
  * [#2795](https://github.com/sebnitu/vrembem/pull/2795) Rename base package to content and create layer entries

### :books: Documentation
* [#2796](https://github.com/sebnitu/vrembem/pull/2796) Add documentation for the get started guide page

## v4.0.0-next.43 (2026-04-29)

### :bug: Bug Fix
* `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#2793](https://github.com/sebnitu/vrembem/pull/2793) Update umd ext from .cjs to .js

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2794](https://github.com/sebnitu/vrembem/pull/2794) Refactor package entries and remove UMD bundle

## v4.0.0-next.42 (2026-04-27)

### :house: Refactor
* `drawer`, `modal`, `popover`, `vrembem`
  * [#2782](https://github.com/sebnitu/vrembem/pull/2782) Refactor the JS exports and rename collection classes
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2779](https://github.com/sebnitu/vrembem/pull/2779) Rename the css module to tokens

### :books: Documentation
* `core`, `utility`
  * [#2781](https://github.com/sebnitu/vrembem/pull/2781) Improve the Vrembem docs Astro theme

## v4.0.0-next.41 (2026-04-21)

### :tada: New Feature
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2778](https://github.com/sebnitu/vrembem/pull/2778) Implement CSS @layer for cascade layers
  * [#2771](https://github.com/sebnitu/vrembem/pull/2771) Migrate from using HSL to OKLCH color space

## v4.0.0-next.40 (2026-04-12)

### :tada: New Feature
* `checkbox`, `core`, `radio`, `switch`, `table`
  * [#2759](https://github.com/sebnitu/vrembem/pull/2759) Add custom element style support to form-control choice components
* `button`, `checkbox`, `core`, `input`, `radio`, `switch`, `table`
  * [#2758](https://github.com/sebnitu/vrembem/pull/2758) Add disabled styles to form-control choice components

## v4.0.0-next.39 (2026-04-09)

### :bug: Bug Fix
* `button`, `menu`
  * [#2749](https://github.com/sebnitu/vrembem/pull/2749) Remove font inherit since it's already being set by the reset
  * [#2748](https://github.com/sebnitu/vrembem/pull/2748) Fix text alignment of button and menu action base styles

### :house: Refactor
* `table`
  * [#2757](https://github.com/sebnitu/vrembem/pull/2757) Improve the table component and config module integration
* `base`, `core`, `section`, `vrembem`
  * [#2756](https://github.com/sebnitu/vrembem/pull/2756) Improve the section component and config module integration
* `card`
  * [#2750](https://github.com/sebnitu/vrembem/pull/2750) Remove card specific theme variable definitions

## v4.0.0-next.38 (2026-04-06)

### :tada: New Feature
* `base`, `core`
  * [#2747](https://github.com/sebnitu/vrembem/pull/2747) Add reset mixin, entry and build to core
* `base`, `core`, `dialog`, `drawer`, `modal`, `table`, `vrembem`
  * [#2726](https://github.com/sebnitu/vrembem/pull/2726) Improve the modal component and config module integration

### :bug: Bug Fix
* Other
  * [#2728](https://github.com/sebnitu/vrembem/pull/2728) Add missing filter event handling on reference table component
* `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#2721](https://github.com/sebnitu/vrembem/pull/2721) Fix order of default root exports

### :house: Refactor
* `core`, `drawer`, `modal`, `notice`, `popover`
  * [#2744](https://github.com/sebnitu/vrembem/pull/2744) Improve the popover component and config module integration
* `core`, `notice`
  * [#2741](https://github.com/sebnitu/vrembem/pull/2741) Improve the notice component and config module integration
* `core`, `vrembem`
  * [#2740](https://github.com/sebnitu/vrembem/pull/2740) Refactor themeStore module and update documentation
* `drawer`
  * [#2730](https://github.com/sebnitu/vrembem/pull/2730) Remove style based config options from Drawer component
* `button`, `icon`, `input`, `menu`, `table`, `utility`
  * [#2723](https://github.com/sebnitu/vrembem/pull/2723) Apply config module integration to Menu component
* `core`, `icon`
  * [#2722](https://github.com/sebnitu/vrembem/pull/2722) Refactor the icon component to match new CSS var pattern and apply config module
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2711](https://github.com/sebnitu/vrembem/pull/2711) Refactor vrembem entries and fix package issues

### :books: Documentation
* `core`
  * [#2724](https://github.com/sebnitu/vrembem/pull/2724) Refactor documentation layout component
* `popover`
  * [#2710](https://github.com/sebnitu/vrembem/pull/2710) Improve documentation UI and general docs bug fixes

### :hammer: Chore
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`
  * [#2743](https://github.com/sebnitu/vrembem/pull/2743) Implement stylelint-config-clean-order in place of alphabetical order

## v4.0.0-next.37 (2026-03-23)

### :bug: Bug Fix
* `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#2721](https://github.com/sebnitu/vrembem/pull/2721) Fix order of default root exports

## v4.0.0-next.36 (2026-03-23)

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2711](https://github.com/sebnitu/vrembem/pull/2711) Refactor vrembem entries and fix package issues

### :books: Documentation
* `popover`
  * [#2710](https://github.com/sebnitu/vrembem/pull/2710) Improve documentation UI and general docs bug fixes

## v4.0.0-next.35 (2026-03-20)

### :tada: New Feature
* `core`, `drawer`, `modal`, `popover`, `utility`
  * [#2705](https://github.com/sebnitu/vrembem/pull/2705) Improve the drawer component and config module integration
* `switch`, `vrembem`
  * [#2687](https://github.com/sebnitu/vrembem/pull/2687) Improve the switch component and config module integration
* `radio`, `vrembem`
  * [#2686](https://github.com/sebnitu/vrembem/pull/2686) Improve the radio component and config module integration
* `checkbox`, `core`, `input`, `vrembem`
  * [#2685](https://github.com/sebnitu/vrembem/pull/2685) Improve the input component and config module integration
* `button`, `checkbox`, `core`, `input`, `menu`, `radio`, `switch`, `vrembem`
  * [#2682](https://github.com/sebnitu/vrembem/pull/2682) Improve the checkbox component and config module integration
* `button`, `core`, `dialog`, `flex`, `grid`, `input`, `menu`, `vrembem`
  * [#2672](https://github.com/sebnitu/vrembem/pull/2672) Improve the button component and config module integration
* `base`, `core`, `flex`, `grid`, `utility`
  * [#2671](https://github.com/sebnitu/vrembem/pull/2671) Add ability to toggle breakpoint variants output
* `core`, `flex`, `grid`, `vrembem`
  * [#2665](https://github.com/sebnitu/vrembem/pull/2665) Add new modifier config options to Flex and Grid components
* `base`, `button`, `core`, `flex`, `grid`, `popover`, `section`, `table`, `utility`
  * [#2654](https://github.com/sebnitu/vrembem/pull/2654) Improve the utility package and config integration
* `base`, `core`, `utility`
  * [#2648](https://github.com/sebnitu/vrembem/pull/2648) Config module expansion and watchers
* `base`, `core`
  * [#2647](https://github.com/sebnitu/vrembem/pull/2647) Refactor base variables to use core config module instead
* `core`, `modal`
  * [#2621](https://github.com/sebnitu/vrembem/pull/2621) Add new proxyEntry lifecycle hook

### :bug: Bug Fix
* `core`
  * [#2708](https://github.com/sebnitu/vrembem/pull/2708) Fix partials importing in package exports field

### :house: Refactor
* `card`, `core`, `dialog`
  * [#2689](https://github.com/sebnitu/vrembem/pull/2689) Refactor the dialog component to match new CSS var pattern
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2688](https://github.com/sebnitu/vrembem/pull/2688) Create and apply new build flow
* `flex`, `grid`, `utility`
  * [#2669](https://github.com/sebnitu/vrembem/pull/2669) Move flex utilities to the utility component
* `card`, `core`, `input`, `notice`, `section`, `table`
  * [#2663](https://github.com/sebnitu/vrembem/pull/2663) Improve how CSS modules handle map flattening
* `core`, `flex`, `grid`, `popover`, `vrembem`
  * [#2662](https://github.com/sebnitu/vrembem/pull/2662) Apply config module integration to Flex and Grid components
* `base`, `core`
  * [#2646](https://github.com/sebnitu/vrembem/pull/2646) Refactor and add documentation for base component
* `core`, `switch`
  * [#2637](https://github.com/sebnitu/vrembem/pull/2637) Add documentation for core Sass utilities
* `core`, `input`, `table`
  * [#2629](https://github.com/sebnitu/vrembem/pull/2629) Add documentation for core CSS variables
* `core`, `drawer`, `modal`
  * [#2620](https://github.com/sebnitu/vrembem/pull/2620) Refactor propStore plugin and add documentation
* `core`
  * [#2619](https://github.com/sebnitu/vrembem/pull/2619) Refactor and add documentation for the mediaQuery plugin
* `core`, `modal`
  * [#2609](https://github.com/sebnitu/vrembem/pull/2609) Add documentation for focusTrap plugin
* `core`, `drawer`, `modal`, `popover`
  * [#2606](https://github.com/sebnitu/vrembem/pull/2606) General core refactors and idiomatic improvements

### :books: Documentation
* Other
  * [#2673](https://github.com/sebnitu/vrembem/pull/2673) Add categories to package documentation
* `base`, `core`
  * [#2646](https://github.com/sebnitu/vrembem/pull/2646) Refactor and add documentation for base component
* `core`, `switch`
  * [#2637](https://github.com/sebnitu/vrembem/pull/2637) Add documentation for core Sass utilities
* `core`, `input`, `table`
  * [#2629](https://github.com/sebnitu/vrembem/pull/2629) Add documentation for core CSS variables
* `core`
  * [#2623](https://github.com/sebnitu/vrembem/pull/2623) Add documentation for writing custom plugins
  * [#2622](https://github.com/sebnitu/vrembem/pull/2622) Add documentation for the teleport plugin
  * [#2619](https://github.com/sebnitu/vrembem/pull/2619) Refactor and add documentation for the mediaQuery plugin
* `core`, `drawer`, `modal`
  * [#2620](https://github.com/sebnitu/vrembem/pull/2620) Refactor propStore plugin and add documentation
* `core`, `modal`
  * [#2609](https://github.com/sebnitu/vrembem/pull/2609) Add documentation for focusTrap plugin
* `core`, `drawer`, `modal`, `popover`
  * [#2606](https://github.com/sebnitu/vrembem/pull/2606) General core refactors and idiomatic improvements

## v4.0.0-next.34 (2026-01-02)

### :house: Refactor
* `card`, `core`
  * [#2599](https://github.com/sebnitu/vrembem/pull/2599) Simplify card styles
* `core`, `drawer`, `modal`, `popover`
  * [#2598](https://github.com/sebnitu/vrembem/pull/2598) Refactor and add documentation for Collection and CollectionEntry API
  * [#2583](https://github.com/sebnitu/vrembem/pull/2583) Create new ConfigManager module along with complimentary plugins
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2582](https://github.com/sebnitu/vrembem/pull/2582) Add documentation for the core component

### :books: Documentation
* `core`, `drawer`, `modal`, `popover`
  * [#2598](https://github.com/sebnitu/vrembem/pull/2598) Refactor and add documentation for Collection and CollectionEntry API
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2582](https://github.com/sebnitu/vrembem/pull/2582) Add documentation for the core component

### :hammer: Chore
* [#2605](https://github.com/sebnitu/vrembem/pull/2605) Bump year to 2026

## v4.0.0-next.33 (2025-11-24)

### :bug: Bug Fix
* `core`, `drawer`, `modal`
  * [#2419](https://github.com/sebnitu/vrembem/pull/2419) Remove aria-hidden from setGlobalState module

### :house: Refactor
* `core`, `drawer`, `modal`, `popover`
  * [#2554](https://github.com/sebnitu/vrembem/pull/2554) Removed usage module and simplify custom property management
  * [#2411](https://github.com/sebnitu/vrembem/pull/2411) Create new getOrThrow method on base Collection class

### :books: Documentation
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2553](https://github.com/sebnitu/vrembem/pull/2553) Create component demo pages for each package

## v4.0.0-next.32 (2025-07-17)

### :tada: New Feature
* `core`, `drawer`, `modal`, `popover`
  * [#2377](https://github.com/sebnitu/vrembem/pull/2377) Convert the popover package to typescript
  * [#2374](https://github.com/sebnitu/vrembem/pull/2374) Convert the drawer package to TypeScript
* `core`, `drawer`, `modal`
  * [#2375](https://github.com/sebnitu/vrembem/pull/2375) Convert the modal package to TypeScript
* `core`
  * [#2365](https://github.com/sebnitu/vrembem/pull/2365) Fully convert the core package to TypeScript

### :hammer: Chore
* [#2376](https://github.com/sebnitu/vrembem/pull/2376) Remove lerna-changelog as a package dependency

## v4.0.0-next.31 (2025-05-14)

### :tada: New Feature
* `core`, `flex`, `grid`
  * [#2135](https://github.com/sebnitu/vrembem/pull/2135) Add breakpoint modifier support to bem function
* `core`, `utility`, `vrembem`
  * [#2133](https://github.com/sebnitu/vrembem/pull/2133) Refactor utilities and improve output and naming customization
* `core`, `drawer`, `modal`
  * [#2129](https://github.com/sebnitu/vrembem/pull/2129) Create new focusTrap plugin
  * [#2081](https://github.com/sebnitu/vrembem/pull/2081) Create new propStore plugin
* `core`, `drawer`
  * [#2125](https://github.com/sebnitu/vrembem/pull/2125) Create the ability to add plugin presets for specific modules
  * [#2067](https://github.com/sebnitu/vrembem/pull/2067) Create new mediaQuery plugin to replace Breakpoint class
* `core`, `drawer`, `modal`, `popover`
  * [#2099](https://github.com/sebnitu/vrembem/pull/2099) Add event emitter to core Collection and refactor lifecycle hooks
* `core`
  * [#2068](https://github.com/sebnitu/vrembem/pull/2068) Add a get method to pluginsArray
* `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#2056](https://github.com/sebnitu/vrembem/pull/2056) Create a plugin system for collections and entries

### :bug: Bug Fix
* `button`, `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#2145](https://github.com/sebnitu/vrembem/pull/2145) Fix export order of packages
* `utility`
  * [#2134](https://github.com/sebnitu/vrembem/pull/2134) Use CSS variables for the values of border-radius
* `popover`
  * [#2132](https://github.com/sebnitu/vrembem/pull/2132) Fix closing popovers when tabbing into them

### :house: Refactor
* `core`, `drawer`, `modal`
  * [#2152](https://github.com/sebnitu/vrembem/pull/2152) Initial implementation and migration to TypeScript
  * [#2090](https://github.com/sebnitu/vrembem/pull/2090) Provide context object as an argument in lifecycle hooks
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2147](https://github.com/sebnitu/vrembem/pull/2147) Add prettier and simplify linting rules
* `base`, `button`, `table`, `utility`
  * [#2146](https://github.com/sebnitu/vrembem/pull/2146) Apply new breakpoint modifier methodology to all components
* `base`, `button`, `core`, `utility`, `vrembem`
  * [#2144](https://github.com/sebnitu/vrembem/pull/2144) Refactor and standardize base component
* `core`, `modal`
  * [#2131](https://github.com/sebnitu/vrembem/pull/2131) General collection refactor and cleanup
  * [#2128](https://github.com/sebnitu/vrembem/pull/2128) Refactor modal stack into StackArray class that extends Array
* `core`, `drawer`
  * [#2126](https://github.com/sebnitu/vrembem/pull/2126) Refactor and simplify PluginsArray and decouple from Collections logic
  * [#2123](https://github.com/sebnitu/vrembem/pull/2123) Better handle multiple calls to mount
* `core`
  * [#2124](https://github.com/sebnitu/vrembem/pull/2124) Move entry destroy logic into collection entry class
* `core`, `drawer`, `modal`, `popover`
  * [#2055](https://github.com/sebnitu/vrembem/pull/2055) Refactor collection and entry props

### :books: Documentation
* [#2130](https://github.com/sebnitu/vrembem/pull/2130) Use Astro.url.pathname instead of Astro.request.url

### :hammer: Chore
* `core`
  * [#2211](https://github.com/sebnitu/vrembem/pull/2211) Bump vitest and coverage dependencies
* Other
  * [#2166](https://github.com/sebnitu/vrembem/pull/2166) Bump year to 2025

## v4.0.0-next.30 (2024-09-30)

### :house: Refactor
* `core`, `drawer`, `modal`, `popover`
  * [#2051](https://github.com/sebnitu/vrembem/pull/2051) Refactor which custom properties are queried for in collection entries

### :white_check_mark: Testing
* [#2050](https://github.com/sebnitu/vrembem/pull/2050) Create page for better testing of Vrembem usage and CSS output

## v4.0.0-next.29 (2024-09-27)

### :bug: Bug Fix
* `drawer`, `modal`
  * [#2049](https://github.com/sebnitu/vrembem/pull/2049) Use custom property refs when applying screen variables

## v4.0.0-next.28 (2024-09-27)

### :bug: Bug Fix
* `core`
  * [#2048](https://github.com/sebnitu/vrembem/pull/2048) Add missing space argument in get-hs function

## v4.0.0-next.27 (2024-09-27)

### :house: Refactor
* `core`
  * [#2047](https://github.com/sebnitu/vrembem/pull/2047) Enable Sass modern API and fix legacy color function calls
* `core`, `drawer`, `modal`, `popover`
  * [#2046](https://github.com/sebnitu/vrembem/pull/2046) Create new CollectionEntry class and add lifecycle hooks to Collections API

## v4.0.0-next.26 (2024-09-22)

### :fire: Breaking Changes
* `drawer`, `modal`, `popover`, `vrembem`
  * [#2035](https://github.com/sebnitu/vrembem/pull/2035) Remove the option to auto mount on component constructor

### :tada: New Feature
* `core`, `popover`
  * [#2033](https://github.com/sebnitu/vrembem/pull/2033) Allow setting popover open and close hover delay using the toggle-delay option
  * [#2020](https://github.com/sebnitu/vrembem/pull/2020) Allow passing popover config via data attribute
* `popover`
  * [#2028](https://github.com/sebnitu/vrembem/pull/2028) Add popover teleport functionality
* `drawer`, `modal`
  * [#2008](https://github.com/sebnitu/vrembem/pull/2008) Refactor drawer and add custom properties support
* `core`, `modal`
  * [#2007](https://github.com/sebnitu/vrembem/pull/2007) Add custom properties support to modals

### :bug: Bug Fix
* `core`, `popover`
  * [#2032](https://github.com/sebnitu/vrembem/pull/2032) Fix hover event on non-tooltip popovers by tracking hover state
* `popover`
  * [#2031](https://github.com/sebnitu/vrembem/pull/2031) Fix base position styles for popover

### :house: Refactor
* `core`, `drawer`, `modal`, `popover`
  * [#2036](https://github.com/sebnitu/vrembem/pull/2036) Use inherited properties when creating collection entries
  * [#2034](https://github.com/sebnitu/vrembem/pull/2034) Apply getSetting changes to modal and drawer components
* `button`, `card`, `checkbox`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#2030](https://github.com/sebnitu/vrembem/pull/2030) Migrate from using Popper JS to Floating UI
* `popover`
  * [#2029](https://github.com/sebnitu/vrembem/pull/2029) Rename popover option hoverToggleDelay to toggleDelay
* `core`, `dialog`, `drawer`, `modal`, `vrembem`
  * [#2018](https://github.com/sebnitu/vrembem/pull/2018) Apply dialog custom property overrides to modal and drawer components

### :books: Documentation
* [#2019](https://github.com/sebnitu/vrembem/pull/2019) Fix code block copy button popover

## v4.0.0-next.25 (2024-08-24)

### :tada: New Feature
* `popover`
  * [#1992](https://github.com/sebnitu/vrembem/pull/1992) Add and apply handleTooltipClick to focus event popovers

## v4.0.0-next.24 (2024-08-24)

### :tada: New Feature
* `popover`, `utility`
  * [#1991](https://github.com/sebnitu/vrembem/pull/1991) Add basic transition utilities
* `core`, `popover`, `vrembem`
  * [#1990](https://github.com/sebnitu/vrembem/pull/1990) Improve support for multiple popovers on a single trigger

## v4.0.0-next.23 (2024-08-04)

### :bug: Bug Fix
* `popover`
  * [#1969](https://github.com/sebnitu/vrembem/pull/1969) Apply inert attribute on popovers when they're closed

## v4.0.0-next.22 (2024-08-04)

### :bug: Bug Fix
* `popover`
  * [#1968](https://github.com/sebnitu/vrembem/pull/1968) Update popover check to avoid false positive with empty object

## v4.0.0-next.21 (2024-08-03)

### :bug: Bug Fix
* `popover`
  * [#1967](https://github.com/sebnitu/vrembem/pull/1967) Fix bug where popover tries to open when it no longer exists

## v4.0.0-next.20 (2024-08-03)

### :tada: New Feature
* `popover`, `vrembem`
  * [#1966](https://github.com/sebnitu/vrembem/pull/1966) Refactor popover and add custom properties support
* `button`, `core`, `input`, `menu`
  * [#1965](https://github.com/sebnitu/vrembem/pull/1965) Add focus-ring variables and apply to form-controls

## v4.0.0-next.19 (2024-08-01)

### :house: Refactor
* `button`, `checkbox`, `core`, `menu`, `radio`, `switch`
  * [#1964](https://github.com/sebnitu/vrembem/pull/1964) Refactor how form-controls handle size calculations

## v4.0.0-next.18 (2024-07-31)

### :hammer: Chore
* `drawer`, `modal`, `popover`
  * [#1963](https://github.com/sebnitu/vrembem/pull/1963) Add missing root.scss value in package.json "files" property

## v4.0.0-next.17 (2024-07-31)

### :tada: New Feature
* `checkbox`, `core`, `radio`, `switch`
  * [#1962](https://github.com/sebnitu/vrembem/pull/1962) Add css.defer function to better manage dependent custom property values and output

## v4.0.0-next.16 (2024-07-30)

### :tada: New Feature
* `button`, `checkbox`, `core`, `input`, `menu`, `radio`, `switch`, `vrembem`
  * [#1961](https://github.com/sebnitu/vrembem/pull/1961) Apply form-control appearance variables to create a more consistent style language
* `core`, `vrembem`
  * [#1951](https://github.com/sebnitu/vrembem/pull/1951) Add new themeStore core module for managing theme state
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `input`, `menu`, `notice`, `radio`, `switch`, `utility`, `vrembem`
  * [#1950](https://github.com/sebnitu/vrembem/pull/1950) Apply form-control variables to create consistent scaling

## v4.0.0-next.15 (2024-07-13)

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1928](https://github.com/sebnitu/vrembem/pull/1928) Refactor theme module as an extension of the css module

## v4.0.0-next.14 (2024-07-11)

### :tada: New Feature
* `checkbox`, `radio`, `switch`
  * [#1927](https://github.com/sebnitu/vrembem/pull/1927) Add background color property to form-controls
* `core`
  * [#1924](https://github.com/sebnitu/vrembem/pull/1924) Improve creating and maintaining themes

### :house: Refactor
* `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `vrembem`
  * [#1926](https://github.com/sebnitu/vrembem/pull/1926) Refactor build flow to separate base and root output in components
* `button`, `card`, `checkbox`, `core`, `drawer`, `input`, `menu`, `modal`, `radio`, `switch`
  * [#1925](https://github.com/sebnitu/vrembem/pull/1925) Add "form-control" and "transition" modules back in the "core" css module

### :books: Documentation
* [#1923](https://github.com/sebnitu/vrembem/pull/1923) Fix theme classes not overriding system preference

## v4.0.0-next.13 (2024-07-06)

### :tada: New Feature
* `core`
  * [#1917](https://github.com/sebnitu/vrembem/pull/1917) Allow passing maps to config.set mixin

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1918](https://github.com/sebnitu/vrembem/pull/1918) Improve package exports for better entry paths

## v4.0.0-next.12 (2024-07-05)

### :bug: Bug Fix
* `core`
  * [#1916](https://github.com/sebnitu/vrembem/pull/1916) Fix param parsing in css.set

### :house: Refactor
* `vrembem`
  * [#1915](https://github.com/sebnitu/vrembem/pull/1915) Create better build entries into the Vrembem package

## v4.0.0-next.11 (2024-07-05)

### :tada: New Feature
* `core`, `drawer`, `modal`
  * [#1914](https://github.com/sebnitu/vrembem/pull/1914) Add usage flags and conditional output

## v4.0.0-next.10 (2024-07-04)

### :tada: New Feature
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1913](https://github.com/sebnitu/vrembem/pull/1913) Add new usage module and configuration to only output CSS vars when used

## v4.0.0-next.9 (2024-06-25)

### :tada: New Feature
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1897](https://github.com/sebnitu/vrembem/pull/1897) Refactor grid and flexbox layout components
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`
  * [#1883](https://github.com/sebnitu/vrembem/pull/1883) Add CSS module for managing custom properties
* `grid`, `menu`, `utility`
  * [#1881](https://github.com/sebnitu/vrembem/pull/1881) Migrate the menu component to custom property methods
* `core`, `grid`
  * [#1865](https://github.com/sebnitu/vrembem/pull/1865) Add css function fallback parameter

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `flex`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1897](https://github.com/sebnitu/vrembem/pull/1897) Refactor grid and flexbox layout components
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `switch`, `table`, `utility`, `vrembem`
  * [#1882](https://github.com/sebnitu/vrembem/pull/1882) Refactor core into a more defined library
* `grid`, `menu`, `utility`
  * [#1881](https://github.com/sebnitu/vrembem/pull/1881) Migrate the menu component to custom property methods
* `media`
  * [#1879](https://github.com/sebnitu/vrembem/pull/1879) Migrate the media component to custom property methods
* `level`
  * [#1878](https://github.com/sebnitu/vrembem/pull/1878) Migrate the level component to custom property methods
* `core`, `input`
  * [#1877](https://github.com/sebnitu/vrembem/pull/1877) Migrate the input component to custom property methods
* `icon`
  * [#1875](https://github.com/sebnitu/vrembem/pull/1875) Migrate the icon component to custom property methods
* `notice`
  * [#1866](https://github.com/sebnitu/vrembem/pull/1866) Migrate the notice component to custom property methods
* `base`, `core`, `grid`
  * [#1864](https://github.com/sebnitu/vrembem/pull/1864) Migrate the grid component to custom property methods

### :books: Documentation
* `button`
  * [#1894](https://github.com/sebnitu/vrembem/pull/1894) Update the DocBlock contents to reflect new CSS var output
* `grid`, `menu`, `utility`
  * [#1881](https://github.com/sebnitu/vrembem/pull/1881) Migrate the menu component to custom property methods
* `media`
  * [#1879](https://github.com/sebnitu/vrembem/pull/1879) Migrate the media component to custom property methods
* `level`
  * [#1878](https://github.com/sebnitu/vrembem/pull/1878) Migrate the level component to custom property methods
* `core`, `input`
  * [#1877](https://github.com/sebnitu/vrembem/pull/1877) Migrate the input component to custom property methods
* `icon`
  * [#1875](https://github.com/sebnitu/vrembem/pull/1875) Migrate the icon component to custom property methods
* Other
  * [#1867](https://github.com/sebnitu/vrembem/pull/1867) Add the ability to reset code examples
* `notice`
  * [#1866](https://github.com/sebnitu/vrembem/pull/1866) Migrate the notice component to custom property methods
* `base`, `core`, `grid`
  * [#1864](https://github.com/sebnitu/vrembem/pull/1864) Migrate the grid component to custom property methods

## v4.0.0-next.8 (2024-06-06)

### :tada: New Feature
* `core`, `section`, `table`
  * [#1848](https://github.com/sebnitu/vrembem/pull/1848) Migrate the section component to new theme method
* `base`
  * [#1847](https://github.com/sebnitu/vrembem/pull/1847) Add sr-only class to base module
* `checkbox`, `core`, `radio`, `switch`
  * [#1817](https://github.com/sebnitu/vrembem/pull/1817) Apply CSS Variables to Checkbox, Radio and Switch form controls
* `button`, `checkbox`, `core`, `input`, `table`
  * [#1809](https://github.com/sebnitu/vrembem/pull/1809) Refactor palette get function to support hsl with alpha returns

### :bug: Bug Fix
* Other
  * [#1838](https://github.com/sebnitu/vrembem/pull/1838) Fix error on Get Started page by adding drawer element conditional check
* `button`
  * [#1835](https://github.com/sebnitu/vrembem/pull/1835) Add light and dark themes to default button styles
  * [#1781](https://github.com/sebnitu/vrembem/pull/1781) Button variable fixes and documentation update
* `checkbox`, `core`
  * [#1788](https://github.com/sebnitu/vrembem/pull/1788) Update checkbox documentation and expanded documentation features

### :house: Refactor
* `drawer`, `modal`
  * [#1863](https://github.com/sebnitu/vrembem/pull/1863) Improve error messages on modal and drawer event handlers
* `core`, `drawer`, `modal`, `popover`, `vrembem`
  * [#1862](https://github.com/sebnitu/vrembem/pull/1862) Rename init and destroy methods to mount and unmount
  * [#1827](https://github.com/sebnitu/vrembem/pull/1827) Convert to using double quotes instead of single for JS formatting
* `core`, `drawer`, `modal`, `popover`
  * [#1861](https://github.com/sebnitu/vrembem/pull/1861) Refactor cssVar core function to not require the double dash
* `core`, `section`, `table`
  * [#1848](https://github.com/sebnitu/vrembem/pull/1848) Migrate the section component to new theme method
* `dialog`, `table`
  * [#1839](https://github.com/sebnitu/vrembem/pull/1839) Migrate the table component to new theme method
* `card`, `checkbox`, `core`, `dialog`, `notice`, `radio`, `switch`
  * [#1834](https://github.com/sebnitu/vrembem/pull/1834) Update the mixin names for outputting a theme's CSS variables
* `base`, `core`
  * [#1833](https://github.com/sebnitu/vrembem/pull/1833) Improve inline code styles
* `dialog`
  * [#1832](https://github.com/sebnitu/vrembem/pull/1832) Migrate the dialog component to new theme method
* `button`, `card`, `checkbox`, `core`, `radio`, `switch`
  * [#1819](https://github.com/sebnitu/vrembem/pull/1819) Apply new BEM and CSS Variable functions/mixins to components
* `button`, `checkbox`, `core`, `input`, `table`
  * [#1809](https://github.com/sebnitu/vrembem/pull/1809) Refactor palette get function to support hsl with alpha returns
* `base`, `card`, `core`
  * [#1769](https://github.com/sebnitu/vrembem/pull/1769) Refactor card component and apply new docs format

### :books: Documentation
* Other
  * [#1849](https://github.com/sebnitu/vrembem/pull/1849) Migrate drawer, modal and popover documentation to new format
  * [#1838](https://github.com/sebnitu/vrembem/pull/1838) Fix error on Get Started page by adding drawer element conditional check
  * [#1836](https://github.com/sebnitu/vrembem/pull/1836) Add skip to main content link in navibar
  * [#1820](https://github.com/sebnitu/vrembem/pull/1820) Package documentation state
  * [#1818](https://github.com/sebnitu/vrembem/pull/1818) Minor improvements to documentation UI
  * [#1810](https://github.com/sebnitu/vrembem/pull/1810) Update docs UI to improve DocBlock
  * [#1780](https://github.com/sebnitu/vrembem/pull/1780) Fix Astro hydration mismatch and remove Vue from docs
  * [#1771](https://github.com/sebnitu/vrembem/pull/1771) Add missing component value in astro directive
  * [#1770](https://github.com/sebnitu/vrembem/pull/1770) Add documentation for packages index
* `base`
  * [#1847](https://github.com/sebnitu/vrembem/pull/1847) Add sr-only class to base module
* `checkbox`, `core`, `radio`, `switch`
  * [#1817](https://github.com/sebnitu/vrembem/pull/1817) Apply CSS Variables to Checkbox, Radio and Switch form controls
* `checkbox`, `core`
  * [#1788](https://github.com/sebnitu/vrembem/pull/1788) Update checkbox documentation and expanded documentation features
* `button`
  * [#1781](https://github.com/sebnitu/vrembem/pull/1781) Button variable fixes and documentation update

### :hammer: Chore
* `modal`
  * [#1768](https://github.com/sebnitu/vrembem/pull/1768) Improve ESlint config

## v4.0.0-next.7 (2024-04-07)

### :books: Documentation
* `button`, `core`, `notice`, `table`, `utility`
  * [#1537](https://github.com/sebnitu/vrembem/pull/1537) Improve customization documentation

### :hammer: Chore
* [#1694](https://github.com/sebnitu/vrembem/pull/1694) Correctly update the version of Astro being used

## v4.0.0-next.6 (2024-02-01)

### :tada: New Feature
* `button`, `core`
  * [#1538](https://github.com/sebnitu/vrembem/pull/1538) Add CSS variable support to button component

### :hammer: Chore
* [#1693](https://github.com/sebnitu/vrembem/pull/1693) Bump to current year 2024

## v4.0.0-next.5 (2023-10-03)

### :house: Refactor
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`
  * [#1485](https://github.com/sebnitu/vrembem/pull/1485) Refactor level component to use gap property

### :books: Documentation
* [#1484](https://github.com/sebnitu/vrembem/pull/1484) Update code example markup and styles
* [#1466](https://github.com/sebnitu/vrembem/pull/1466) Add "Suggest changes to this page" link to bottom of content
* [#1465](https://github.com/sebnitu/vrembem/pull/1465) Add page navigation to docs

## v4.0.0-next.4 (2023-09-09)

### :tada: New Feature
* `core`, `notice`, `vrembem`
  * [#1455](https://github.com/sebnitu/vrembem/pull/1455) Add component theming support
* `utility`
  * [#1453](https://github.com/sebnitu/vrembem/pull/1453) Add new overflow utility
* `base`, `core`
  * [#1443](https://github.com/sebnitu/vrembem/pull/1443) Improve the typography and default styles of the type module
* `core`
  * [#1432](https://github.com/sebnitu/vrembem/pull/1432) Create new theme API for better light/dark mode support
* `core`, `drawer`, `modal`, `popover`
  * [#1379](https://github.com/sebnitu/vrembem/pull/1379) Add transition function for using css var transition duration
* `drawer`, `modal`
  * [#1374](https://github.com/sebnitu/vrembem/pull/1374) Introduction of indeterminate state for better handling of inline state.
  * [#1365](https://github.com/sebnitu/vrembem/pull/1365) Add the ability to set a custom screen for modals and modal drawers

### :bug: Bug Fix
* `dialog`, `popover`
  * [#1433](https://github.com/sebnitu/vrembem/pull/1433) Add background and foreground theme to popover and dialog components
* `core`, `drawer`, `icon`, `modal`, `popover`, `utility`, `vrembem`
  * [#1358](https://github.com/sebnitu/vrembem/pull/1358) Updated templates and components for new Astro docs

### :house: Refactor
* `drawer`, `modal`, `popover`
  * [#1363](https://github.com/sebnitu/vrembem/pull/1363) Refactor the register and deregister functionality

### :books: Documentation
* `docs`
  * [#1454](https://github.com/sebnitu/vrembem/pull/1454) Bump astro to 3.0 and migrate templates as needed
  * [#1448](https://github.com/sebnitu/vrembem/pull/1448) Refactor layout state to use props instead of global state module
  * [#1434](https://github.com/sebnitu/vrembem/pull/1434) Add shared state using layout store
  * [#1431](https://github.com/sebnitu/vrembem/pull/1431) Add theme switcher for dark and light modes
  * [#1430](https://github.com/sebnitu/vrembem/pull/1430) Add styles for toolbar and improve mobile styles
  * [#1414](https://github.com/sebnitu/vrembem/pull/1414) Add "Back to top" button and scroll spy module
  * [#1413](https://github.com/sebnitu/vrembem/pull/1413) Add active state to "on this page" menu based on scroll position
  * [#1412](https://github.com/sebnitu/vrembem/pull/1412) Add header anchors to page content
  * [#1393](https://github.com/sebnitu/vrembem/pull/1393) Add active states to navigation (navibar, drawer, aside) menus
* `core`, `popover`
  * [#1380](https://github.com/sebnitu/vrembem/pull/1380) Add a "on this page" section to packages collection
* `core`, `drawer`, `icon`, `modal`, `popover`, `utility`, `vrembem`
  * [#1358](https://github.com/sebnitu/vrembem/pull/1358) Updated templates and components for new Astro docs

### :hammer: Chore
* `core`
  * [#1364](https://github.com/sebnitu/vrembem/pull/1364) Remove deprecated event listeners IE11 support

## v4.0.0-next.3 (2023-07-27)

### :hammer: Chore
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1344](https://github.com/sebnitu/vrembem/pull/1344) Add back lerna-changelog and remove changesets

## v4.0.0-next.2 (2023-07-22)

### :fire: Breaking Changes
* `checkbox`, `icon-action`
  * [#1328](https://github.com/sebnitu/vrembem/pull/1328) Removes the icon-action component and checkbox component JavaScript

### :books: Documentation
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1328](https://github.com/sebnitu/vrembem/pull/1328) Added vite index templates to all packages and a root index for running a multi-page dev server. This update also:
    * Removes the icon-action component
    * Removes the checkbox component JavaScript

### :bug: Bug Fix
* `core`, `modal`, `drawer`
  * [#1330](https://github.com/sebnitu/vrembem/pull/1330) Fix transition bug when child elements transition event bubbles

## v4.0.0-next.1 (2023-07-20)

### :hammer: Chore
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1323](https://github.com/sebnitu/vrembem/pull/1323) Added exports map for SCSS files. These are used when importing SCSS files within the context of JavaScript.

## v4.0.0-next.0 (2023-04-20)

### :hammer: Chore
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1192](https://github.com/sebnitu/vrembem/pull/1192) Remove the coveralls dependency

## v4.0.0-alpha.0 (2023-02-17)

### :tada: New Feature
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#891](https://github.com/sebnitu/vrembem/pull/891) New palette and theme modules

### :house: Refactor
* `card`, `modal`, `section`
  * [#900](https://github.com/sebnitu/vrembem/pull/900) Refactor modal screen styles and how they are applied
* `base`
  * [#899](https://github.com/sebnitu/vrembem/pull/899) Rename base module to normalize
* `button-group`, `vrembem`
  * [#898](https://github.com/sebnitu/vrembem/pull/898) Deprecate button-group
* `breadcrumb`, `drawer`, `grid`, `input`, `modal`, `popover`, `vrembem`
  * [#897](https://github.com/sebnitu/vrembem/pull/897) Deprecate breadcrumb

### :books: Documentation
* `base`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#1107](https://github.com/sebnitu/vrembem/pull/1107) Migrate docs from Jekyll to Astro

### :hammer: Chore
* `core`
  * [#944](https://github.com/sebnitu/vrembem/pull/944) Add palette, theme and root manifest to npm files field

## v3.0.14 (2023-07-22)

### :bug: Bug Fix
* `core`
  * [#1334](https://github.com/sebnitu/vrembem/pull/1334) Fix transition bug when child elements transition event bubbles

## v3.0.13 (2023-07-11)

### :hammer: Chore
* Dependency bumps
* [#1193](https://github.com/sebnitu/vrembem/pull/1193) Remove the coveralls dependency

## v3.0.12 (2023-01-02)

### :hammer: Chore
* [#1080](https://github.com/sebnitu/vrembem/pull/1080) Bump to current year

## v3.0.11 (2022-12-20)

### :bug: Bug Fix
* `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#1075](https://github.com/sebnitu/vrembem/pull/1075) Remove touchend events from modal and drawer click handling

## v3.0.10 (2022-07-10)

### :bug: Bug Fix
* `core`
  * [#943](https://github.com/sebnitu/vrembem/pull/943) Add core root.scss to the NPM files field

## v3.0.9 (2022-07-10)

### :bug: Bug Fix
* `core`, `vrembem`
  * [#942](https://github.com/sebnitu/vrembem/pull/942) Fix core Sass module order and move root manifest

## v3.0.8 (2022-05-01)

### :house: Refactor
* `core`, `drawer`, `modal`
  * [#895](https://github.com/sebnitu/vrembem/pull/895) Remove the use of proxies in favor of modules

## v3.0.7 (2022-04-28)

### :hammer: Chore
* `core`
  * [#894](https://github.com/sebnitu/vrembem/pull/894) Remove console log

## v3.0.6 (2022-04-28)

### :bug: Bug Fix
* `core`, `drawer`
  * [#893](https://github.com/sebnitu/vrembem/pull/893) Fix support for proxy polyfill and available traps

## v3.0.5 (2022-04-22)

### :house: Refactor
* `base`, `card`, `core`, `dialog`, `drawer`, `modal`, `notice`, `popover`, `table`, `utility`
  * [#890](https://github.com/sebnitu/vrembem/pull/890) Refactor core module, theme variables and removal of unused functions and mixins
* `popover`
  * [#888](https://github.com/sebnitu/vrembem/pull/888) Refactor custom properties output in popover component

### :books: Documentation
* `drawer`, `grid`, `input`, `modal`, `popover`, `utility`
  * [#889](https://github.com/sebnitu/vrembem/pull/889) Update example templates

## v3.0.4 (2022-04-21)

### :bug: Bug Fix
* `popover`
  * [#886](https://github.com/sebnitu/vrembem/pull/886) Fix missing aria-describedby check in close and handler functions

## v3.0.3 (2022-04-21)

### :bug: Bug Fix
* `drawer`
  * [#884](https://github.com/sebnitu/vrembem/pull/884) Fix drawer class variables default

### :house: Refactor
* `core`, `drawer`, `popover`, `vrembem`
  * [#883](https://github.com/sebnitu/vrembem/pull/883) Update custom property output methodology

### :books: Documentation
* [#885](https://github.com/sebnitu/vrembem/pull/885) Update docs css dir to scss

## v3.0.2 (2022-04-21)

### :house: Refactor
* `checkbox`, `core`, `drawer`, `modal`, `popover`
  * [#881](https://github.com/sebnitu/vrembem/pull/881) Rename css directories to scss

### :hammer: Chore
* [#882](https://github.com/sebnitu/vrembem/pull/882) Run build on push to main branch

## v3.0.1 (2022-04-21)

### :bug: Bug Fix
* `core`, `drawer`, `popover`
  * [#880](https://github.com/sebnitu/vrembem/pull/880) Trim custom property values and create getPrefix module

## v3.0.0 (2022-04-06)

### :tada: New Feature
* `core`, `drawer`, `modal`, `popover`
  * [#866](https://github.com/sebnitu/vrembem/pull/866) Refactor and improve the drawer JS module
    * Better alignment of drawer component with the BEM methodology. Specifically in regards to required structure elements who's naming implies them being elements of the drawer block, they're now their own class definitions. These classes can now also be customized using the `$class-frame` and `$class-main` variables.
    * `Breakpoint` has been refactored and made into a core module. This module creates and tracks a media query list object and runs a passed handler anytime the match property changes.
    * `FocusTrap` has been refactored and has a more coherent API. This module creates and handles focus trap implementations.
    * You can now pass custom configurations to a specific drawer using the `data-drawer-config` data attribute. Takes a JSON object as its value.
    * Drawer local storage feature has been refactored and now uses the new `localStore` module which handles creating and updating a `localStorage` object using a proxy that is tracked as a global drawer property.
    * Refactored and now shared `updateGlobalState` module that handles setting overflow and inert states.
    * Styles for drawers have been updated to now slide in from the left by default. To switch positioning to the right of the viewport, apply the `drawer_switch` modifier. This replaced the use of `drawer_pos_[key]` modifiers. Non-positioned drawers are no longer supported.
    * Added support for multi-attribute triggers with space separated ID lists as the value. This allows for better management of multi-drawer apps/websites that open from the same side.
    * Better handling of initial state of drawers.
    * Better handling of focus management. Each drawer trigger is now tracked on a per-drawer basis.
    * Drawer mode is now handled using the collection entry API `entry.mode` property to more easily track and switch drawer modes between `'inline'` and `'modal'`.

### :fire: Breaking Changes
* `core`, `drawer`, `modal`, `popover`
  * [#866](https://github.com/sebnitu/vrembem/pull/866) Refactor and improve the drawer JS module
    * **Class changes**
      * `drawer__wrapper` => `drawer-frame`
      * `drawer__main` => `drawer-main`
      * `drawer_pos_left` => deprecated: Drawers are now positioned left by default.
      * `drawer_pos_right` => `drawer_switch`
    * **CSS variable changes**
      * `$wrapper-height: 100%;` => `$frame-height: 100vh;`
    * **Option changes**
      * `dataDrawer` => `selectorDrawer`: Takes a valid CSS selector string.
      * `dataDialog` => `selectorDialog`: Takes a valid CSS selector string.
      * `dataFocus` => `selectorFocus`: Takes a valid CSS selector string (defaults to`[data-focus]`).
      * `stateSave` => `store`
      * `stateKey` => `storeKey`: Default value has been changed from `'DrawerState'` => `'VB:DrawerState'`
    * **API changes**
      * `setTabindex()` => deprecated. Tabindex is now managed on drawer registration.
      * `stateSet()` => deprecated
      * `stateSave()` => deprecated
      * `stateClear()` => deprecated
      * `switchToDefault()` => deprecated
      * `switchToModal()` => deprecated
    * **Events**
      * `drawer:toDefault` and `drawer:toModal` events have been deprecated in favor of `drawer:switchMode` which is emitted whenever a drawer's mode changes. To check the mode state, use `event.target` and check for the `drawer_modal` class, or get the collection entry and check `entry.mode` property for current state.

## v2.0.0 (2022-03-17)

### :tada: New Feature
* `core`, `drawer`, `modal`, `popover`
  * [#853](https://github.com/sebnitu/vrembem/pull/853) Refactor and improve the modal JS module
    * Modal stacking: multiple modals can now be open at the same time. Use `data-modal-replace` trigger or `modals.replace()` method for support of close to open functionality between modals.
    * Teleport: moveModal has been removed in favor of a teleport and teleportReturn API that are now attached to each collection entries modal object.
    * Better handling of accessibility attributes for modals (`role` and `aria-modal`).
    * Better handling of modal specific configurations.
    * Better handling of modal initial and document global states.

### :fire: Breaking Changes
* `core`, `drawer`, `modal`, `popover`
  * [#853](https://github.com/sebnitu/vrembem/pull/853) Refactor and improve the modal JS module
    * Modals now require an `id` attribute instead of the `data-modal` data attribute. The dialog data attribute `data-modal-dialog` has also been deprecated and is no longer required.
    * **Option changes**
      * `moveModals.ref` => `teleport`: Takes a valid CSS selector string.
      * `moveModals.type` => `teleportMethod`: Method options include `'after'`, `'before'`, `'append'` and `'prepend'`.
      * `dataModal` => `selectorModal`: Takes a valid CSS selector string.
      * `dataDialog` => `selectorDialog`: Takes a valid CSS selector string.
      * `dataRequired` => `selectorRequired`: Takes a valid CSS selector string.
      * `dataFocus` => `selectorFocus`: Takes a valid CSS selector string (defaults to`[data-focus]`).

## v1.42.1 (2022-03-09)

### :tada: New Feature
* `modal`
  * [#857](https://github.com/sebnitu/vrembem/pull/857) Allow configuring a modal on a per-modal basis

## v1.42.0 (2022-02-25)

### :tada: New Feature
* `popover`
  * [#852](https://github.com/sebnitu/vrembem/pull/852) Accessible popover tooltip support using aria-describedby

### :books: Documentation
* [#850](https://github.com/sebnitu/vrembem/pull/850) Update docs popover implementation

## v1.41.0 (2022-02-25)

### :tada: New Feature
* `popover`
  * [#838](https://github.com/sebnitu/vrembem/pull/838) Further refactor Popover JS module and improve a11y

### :hammer: Chore
* [#849](https://github.com/sebnitu/vrembem/pull/849) Add lint, test and coveralls to deploy workflow
* [#845](https://github.com/sebnitu/vrembem/pull/845) Refactor gh-actions and add new deploy flow

## v1.40.3 (2022-02-25)

### :bug: Bug Fix
* `drawer`
  * [#844](https://github.com/sebnitu/vrembem/pull/844) Add IE11 mediaQueryList event listener support

## v1.40.2 (2022-02-21)

### :house: Refactor
* `checkbox`, `core`, `drawer`, `modal`, `popover`
  * [#832](https://github.com/sebnitu/vrembem/pull/832) Refactor JS modules

## v1.40.1 (2022-02-18)

### :bug: Bug Fix
* `core`, `drawer`
  * [#831](https://github.com/sebnitu/vrembem/pull/831) Add option to disable core root output and update docs for drawer breakpoints

## v1.40.0 (2022-02-18)

### :tada: New Feature
* `popover`
  * [#830](https://github.com/sebnitu/vrembem/pull/830) Add trigger memory support for popover component

## v1.39.0 (2022-02-16)

### :tada: New Feature
* `core`, `drawer`, `popover`
  * [#815](https://github.com/sebnitu/vrembem/pull/815) Use custom properties for sharing values between CSS and JavaScript

### :hammer: Chore
* [#824](https://github.com/sebnitu/vrembem/pull/824) Bump node js to the most current version
* [#822](https://github.com/sebnitu/vrembem/pull/822) Update github workflows build node versions to match tool-version

## v1.38.0 (2022-02-05)

### :tada: New Feature
* `popover`, `tooltip`, `vrembem`
  * [#788](https://github.com/sebnitu/vrembem/pull/788) Merge tooltip into the popover component as a modifier

## v1.37.0 (2021-11-29)

### :tada: New Feature
* `drawer`, `modal`
  * [#771](https://github.com/sebnitu/vrembem/pull/771) Attach a components module to custom events detail
* `core`
  * [#770](https://github.com/sebnitu/vrembem/pull/770) Add refresh functionality to the focus trap module

## v1.36.1 (2021-09-25)

### :house: Refactor
* `core`
  * [#713](https://github.com/sebnitu/vrembem/pull/713) Move focusable selectors into array and join when needed

## v1.36.0 (2021-07-29)

### :tada: New Feature
* `grid`, `level`
  * [#684](https://github.com/sebnitu/vrembem/pull/684) Add new level nowrap modifier

## v1.35.2 (2021-07-29)

### :bug: Bug Fix
* `level`
  * [#683](https://github.com/sebnitu/vrembem/pull/683) Fix max-width for children elements of the level component

## v1.35.1 (2021-07-27)

### :house: Refactor
* `modal`
  * [#681](https://github.com/sebnitu/vrembem/pull/681) Update modal size scale to more usable values

## v1.35.0 (2021-07-27)

### :tada: New Feature
* `modal`
  * [#680](https://github.com/sebnitu/vrembem/pull/680) Add more size modifiers to modal component

## v1.34.2 (2021-07-19)

### :house: Refactor
* `button`, `icon-action`, `input`
  * [#668](https://github.com/sebnitu/vrembem/pull/668) Use box-shadows instead of outline on form control components

## v1.34.1 (2021-07-15)

### :house: Refactor
* `button`, `icon-action`
  * [#667](https://github.com/sebnitu/vrembem/pull/667) Update the subtle button and icon-action styles

## v1.34.0 (2021-07-15)

### :tada: New Feature
* `button`, `checkbox`, `core`, `icon-action`, `input`, `radio`, `switch`
  * [#665](https://github.com/sebnitu/vrembem/pull/665) Improve focus states and internal variant generation logic on form-control components

### :house: Refactor
* `popover`
  * [#666](https://github.com/sebnitu/vrembem/pull/666) Update popover arrow size default and fix missing docs argument

## v1.33.2 (2021-07-13)

### :tada: New Feature
* `base`, `button`, `checkbox`, `core`, `icon-action`, `menu`, `radio`, `switch`
  * [#664](https://github.com/sebnitu/vrembem/pull/664) Improve focus and focus-visible styles of form-control components

## v1.33.1 (2021-07-12)

### :house: Refactor
* `button`, `icon-action`
  * [#660](https://github.com/sebnitu/vrembem/pull/660) Update button and icon-action styles and deprecate `button_outline_[value]` modifier

## v1.33.0 (2021-07-10)

### :tada: New Feature
* `button`
  * [#657](https://github.com/sebnitu/vrembem/pull/657) Add new state modifier to button component
* `utility`
  * [#656](https://github.com/sebnitu/vrembem/pull/656) Add the position module to utilities

## v1.32.2 (2021-06-27)

### :hammer: Chore
* `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `popover`, `radio`, `section`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#642](https://github.com/sebnitu/vrembem/pull/642) Add homepage value to package json files

## v1.32.1 (2021-06-26)

### :bug: Bug Fix
* `dialog`, `drawer`, `modal`
  * [#640](https://github.com/sebnitu/vrembem/pull/640) Change z-index variable names to z-index

### :books: Documentation
* `drawer`, `modal`
  * [#641](https://github.com/sebnitu/vrembem/pull/641) Update modal and drawer docs to include missing JS API parameter docs

## v1.32.0 (2021-06-26)

### :fire: Breaking Changes
* `base`, `core`, `dropdown`, `popover`, `vrembem`
  * [#614](https://github.com/sebnitu/vrembem/pull/614) Refactor dropdown component, rename to popover and implement popper js

### :tada: New Feature
* `base`, `core`, `dropdown`, `popover`, `vrembem`
  * [#614](https://github.com/sebnitu/vrembem/pull/614) Refactor dropdown component, rename to popover and implement popper js

## v1.31.2 (2021-06-14)

### :bug: Bug Fix
* `menu`
  * [#624](https://github.com/sebnitu/vrembem/pull/624) Fix menu text element overflow bug

### :books: Documentation
* `drawer`, `grid`, `input`, `modal`, `utility`, `vrembem`
  * [5be1181](https://github.com/sebnitu/vrembem/commit/5be1181eed118dda6dbfb9156095071febe27e0f) Remove extra `/` from favicon href in example files

## v1.31.1 (2021-06-12)

### :bug: Bug Fix
* `menu`
  * Run build and ensure correct assets are being used in unpkg source

### :house: Refactor
* `drawer`, `modal`
  * [#621](https://github.com/sebnitu/vrembem/pull/621) Use KeyboardEvent.key instead of the deprecated KeyboardEvent.keyCode

## v1.31.0 (2021-06-01)

### :fire: Breaking Changes
* `menu`
  * [#607](https://github.com/sebnitu/vrembem/pull/607) Audit and refactor menu component
    * Menu now stacks as the default styles and removes the `menu_stack_[value]` modifier
    * Adds the new `menu_inline_[value]` modifier for making a menu inline (horizontal styles)
    * Adds new `menu_size_[value]` modifier and matches sizing scale to other form-control components
    * Refactors, renames and deprecates a number of menu variables

### :house: Refactor
* `menu`
  * [#607](https://github.com/sebnitu/vrembem/pull/607) Audit and refactor menu component

### :books: Documentation
* `input`
  * [#613](https://github.com/sebnitu/vrembem/pull/613) Add missing mixin documentation for input component

## v1.30.1 (2021-05-29)

### :tada: New Feature
* `button`, `utility`
  * [#606](https://github.com/sebnitu/vrembem/pull/606) Add background-clip-[value] utilities and border-color-transparent

## v1.30.0 (2021-05-29)

### :tada: New Feature
* `modal`
  * [#602](https://github.com/sebnitu/vrembem/pull/602) Apply init/destroy EventListeners feature to modal component

### :bug: Bug Fix
* `core`, `drawer`, `modal`
  * [#603](https://github.com/sebnitu/vrembem/pull/603) Fix setTabindex from removing tabindex attributes when set to false

### :house: Refactor
* `button`, `icon-action`
  * [#604](https://github.com/sebnitu/vrembem/pull/604) Use the color module scale method instead of darken function
* `drawer`
  * [#605](https://github.com/sebnitu/vrembem/pull/605) Update MediaQueryList to use addEventListener instead of the deprecated addListener

## v1.29.0 (2021-05-28)

### :tada: New Feature
* `base`, `checkbox`, `radio`, `switch`
  * [#600](https://github.com/sebnitu/vrembem/pull/600) Add size modifiers to checkbox, radio and switch components
* `button`, `checkbox`, `core`, `input`, `menu`, `radio`, `switch`
  * [#599](https://github.com/sebnitu/vrembem/pull/599) Add form-control size variables to core that form-control components inherit

## v1.28.0 (2021-05-26)

### :house: Refactor
* `button`, `core`, `input`, `notice`
  * [#580](https://github.com/sebnitu/vrembem/pull/580) Audit and refactor the input and button components
* `core`
  * [#594](https://github.com/sebnitu/vrembem/pull/594) Migrate the use of slash to math.div
* `icon-action`, `notice`
  * [#590](https://github.com/sebnitu/vrembem/pull/590) Rename type modifier to state to be more accurate

### :books: Documentation
* `drawer`, `grid`, `modal`, `utility`, `vrembem`
  * [#595](https://github.com/sebnitu/vrembem/pull/595) Update example templates

## v1.27.0 (2021-05-23)

### :tada: New Feature
* `drawer`
  * [#587](https://github.com/sebnitu/vrembem/pull/587) Add ability to disable event listeners on init

### :books: Documentation
* `drawer`, `modal`
  * [#579](https://github.com/sebnitu/vrembem/pull/579) Add copy about tabindex -1 to modal and fix typos

## v1.26.0 (2021-05-10)

### :house: Refactor
* `icon-action`
  * [#574](https://github.com/sebnitu/vrembem/pull/574) Audit and refactor the icon-action component
* `table`
  * [#575](https://github.com/sebnitu/vrembem/pull/575) Audit and refactor the table component

### :books: Documentation
* `card`, `dialog`
  * [#573](https://github.com/sebnitu/vrembem/pull/573) Add README docs for dialog component
* `card`
  * [#572](https://github.com/sebnitu/vrembem/pull/572) Add README docs for card component
* `base`, `breadcrumb`, `button-group`, `button`, `checkbox`, `drawer`, `grid`, `icon`, `level`, `media`, `modal`, `notice`, `radio`, `section`, `switch`
  * [#571](https://github.com/sebnitu/vrembem/pull/571) Fix copy on shared table descriptions
* `switch`
  * [#556](https://github.com/sebnitu/vrembem/pull/556) Add README docs for switch component
* `checkbox`, `radio`
  * [#555](https://github.com/sebnitu/vrembem/pull/555) Add README docs for radio component

## v1.25.2 (2021-04-17)

### :books: Documentation
* `breadcrumb`
  * [#551](https://github.com/sebnitu/vrembem/pull/551) Add breadcrumb component README documentation

## v1.25.1 (2021-04-06)

### :books: Documentation
* `button`, `grid`, `media`, `notice`
  * [#544](https://github.com/sebnitu/vrembem/pull/544) Add button readme docs

## v1.25.0 (2021-03-14)

### :tada: New Feature
* `icon`
  * [#521](https://github.com/sebnitu/vrembem/pull/521) Add new icon size modifier

### :bug: Bug Fix
* `drawer`
  * [#524](https://github.com/sebnitu/vrembem/pull/524) Fix drawer initial state when local storage returns an empty object

### :books: Documentation
* `button-group`
  * [#522](https://github.com/sebnitu/vrembem/pull/522) Fix reference links in button-group docs

## v1.24.2 (2021-02-08)

### :hammer: Chore
* [#476](https://github.com/sebnitu/vrembem/pull/476) Update sink task
* [#478](https://github.com/sebnitu/vrembem/pull/478) chore: setup initial workflow build and remove travis config

## v1.24.1 (2020-10-23)

### :house: Refactor
* `section`
  * [#434](https://github.com/sebnitu/vrembem/pull/434) Audit and refactor section component

## v1.24.0 (2020-10-19)

### :tada: New Feature
* `container`, `utility`, `vrembem`
  * [#432](https://github.com/sebnitu/vrembem/pull/432) Deprecate container component in favor of new max-width and updated margin-auto utilities

## v1.23.0 (2020-09-26)

### :tada: New Feature
* `utility`
  * [#409](https://github.com/sebnitu/vrembem/pull/409) Add default direction variants for padding and margin utilities

## v1.22.3 (2020-09-23)

### :house: Refactor
* `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `container`, `core`, `dialog`, `drawer`, `dropdown`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `radio`, `section`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#401](https://github.com/sebnitu/vrembem/pull/401) Add microbundle to output more optimal bundles

## v1.22.2 (2020-09-14)

### :house: Refactor
* `checkbox`, `core`, `drawer`, `modal`, `vrembem`
  * [#394](https://github.com/sebnitu/vrembem/pull/394) Optimize bundles

## v1.22.1 (2020-09-13)

### :house: Refactor
* `checkbox`, `core`, `drawer`, `modal`, `vrembem`
  * [#393](https://github.com/sebnitu/vrembem/pull/393) Add esm bundle and update pkg module fields

## v1.22.0 (2020-09-12)

### :tada: New Feature
* `utility`, `vrembem`
  * [#391](https://github.com/sebnitu/vrembem/pull/391) Add more flexbox utilities

## v1.21.0 (2020-09-10)

### :tada: New Feature
* `core`, `utility`, `vrembem`
  * [#390](https://github.com/sebnitu/vrembem/pull/390) Split font properties into their own utility module

## v1.20.0 (2020-09-06)

### :bug: Bug Fix
* `level`, `vrembem`
  * [#379](https://github.com/sebnitu/vrembem/pull/379) Give level children max-width of 100% to fix overflow

### :house: Refactor
* `grid`, `utility`, `vrembem`
  * [#378](https://github.com/sebnitu/vrembem/pull/378) Move span to the grid component and refactor

## v1.19.0 (2020-09-05)

### :tada: New Feature
* `base`, `button-group`, `button`, `card`, `checkbox`, `core`, `grid`, `icon-action`, `level`, `media`, `menu`, `notice`, `radio`, `section`, `switch`, `table`, `utility`, `vrembem`
  * [#370](https://github.com/sebnitu/vrembem/pull/370) Add new flex-gap and gap modules

### :house: Refactor
* `icon-action`, `notice`, `vrembem`
  * [#377](https://github.com/sebnitu/vrembem/pull/377) Refactored notice component to remove unneeded complexity

## v1.18.2 (2020-09-03)

### :tada: New Feature
* `core`
  * [#372](https://github.com/sebnitu/vrembem/pull/372) Add new gap mixin to core

## v1.18.1 (2020-09-03)

### :tada: New Feature
* `core`
  * [#371](https://github.com/sebnitu/vrembem/pull/371) Add the new gap and gap-map variables to core

## v1.18.0 (2020-08-31)

### :tada: New Feature
* `base`, `button`, `card`, `core`, `dialog`, `dropdown`, `icon-action`, `input`, `notice`, `table`, `utility`, `vrembem`
  * [#364](https://github.com/sebnitu/vrembem/pull/364) Add new heading-scale variable map and heading-levels mixin

### :house: Refactor
* `base`, `core`, `utility`
  * [#364](https://github.com/sebnitu/vrembem/pull/364) Also includes the following changes:
    * Remove the text-lead utility.
    * Adds better variable overrides to the base component.
    * Fix core line-height variable values.
    * Fix core padding-lg variable values.

## v1.17.0 (2020-08-28)

### :tada: New Feature
* `level`, `vrembem`
  * [#361](https://github.com/sebnitu/vrembem/pull/361) Add sibling selector to zero out top margins for level components
  * [#352](https://github.com/sebnitu/vrembem/pull/352) Add new x-gap and y-gap level modifiers
* `media`, `vrembem`
  * [#355](https://github.com/sebnitu/vrembem/pull/355) Add gap-x and gap-y modifiers to the media component
* `grid`, `level`, `vrembem`
  * [#354](https://github.com/sebnitu/vrembem/pull/354) Add gap-x and gap-y modifiers to grid component

### :bug: Bug Fix
* `base`, `vrembem`
  * [#358](https://github.com/sebnitu/vrembem/pull/358) Add better li element margins

### :house: Refactor
* `button-group`, `grid`, `media`, `vrembem`
  * [#362](https://github.com/sebnitu/vrembem/pull/362) Refactor the button-group component
* `notice`, `utility`, `vrembem`
  * [#359](https://github.com/sebnitu/vrembem/pull/359) Change hori and vert padding/margin class names to x/y
* `media`, `vrembem`
  * [#355](https://github.com/sebnitu/vrembem/pull/355) Add gap-x and gap-y modifiers to the media component
* `grid`, `vrembem`
  * [#353](https://github.com/sebnitu/vrembem/pull/353) Refactor grid component break modifier to stack for library consistency

## v1.16.0 (2020-08-26)

### :tada: New Feature
* `utility`, `vrembem`
  * [#351](https://github.com/sebnitu/vrembem/pull/351) Add specific side application utilities for radius

## v1.15.5 (2020-08-24)

### :house: Refactor
* `core`, `modal`, `vrembem`
  * [#339](https://github.com/sebnitu/vrembem/pull/339) Change the order or args in moveElement module

## v1.15.4 (2020-08-23)

### :house: Refactor
* `arrow`, `base`, `notice`, `vrembem`
  * [#338](https://github.com/sebnitu/vrembem/pull/338) Merge arrow component as a base module

## v1.15.3 (2020-08-22)

### :house: Refactor
* `panel`, `vrembem`
  * [#336](https://github.com/sebnitu/vrembem/pull/336) Deprecate the panel component

## v1.15.2 (2020-08-22)

### :tada: New Feature
* `base`, `core`, `grid`, `media`, `notice`, `utility`, `vrembem`
  * [#335](https://github.com/sebnitu/vrembem/pull/335) Add ability to pass map key to spacing mixin and update spacing map units from rem to em

## v1.15.1 (2020-08-20)

### :tada: New Feature
* `base`, `drawer`, `modal`, `notice`, `vrembem`
  * [#331](https://github.com/sebnitu/vrembem/pull/331) Add @vrembem/core to vrembem forwards

### :books: Documentation
* Other
  * [#328](https://github.com/sebnitu/vrembem/pull/328) Add roadmap
* `checkbox`, `drawer`, `modal`
  * [#323](https://github.com/sebnitu/vrembem/pull/323) Fix autoInit description typo in docs

## v1.15.0 (2020-08-16)

### :tada: New Feature
* `media`, `vrembem`
  * [#321](https://github.com/sebnitu/vrembem/pull/321) Add improved styles for combined media modifiers

### :bug: Bug Fix
* `core`, `drawer`, `modal`, `vrembem`
  * [#322](https://github.com/sebnitu/vrembem/pull/322) Add inner item check before storing and returning scroll position

### :house: Refactor
* `checkbox`, `core`, `drawer`, `modal`, `vrembem`
  * [#320](https://github.com/sebnitu/vrembem/pull/320) Modular component scripts

### :books: Documentation
* `core`, `drawer`, `modal`, `vrembem`
  * [#322](https://github.com/sebnitu/vrembem/pull/322) Improve styles on documentation website

## v1.14.9 (2020-08-15)

### :bug: Bug Fix
* `modal`, `vrembem`
  * [#319](https://github.com/sebnitu/vrembem/pull/319) Change the order of methods run on init

## v1.14.8 (2020-08-13)

### :bug: Bug Fix
* `checkbox`, `core`, `drawer`, `modal`, `vrembem`
  * [#312](https://github.com/sebnitu/vrembem/pull/312) Update package entries and bundle output

## v1.14.7 (2020-08-12)

### :bug: Bug Fix
* `modal`, `vrembem`
  * [#308](https://github.com/sebnitu/vrembem/pull/308) Retain scroll position when getFocusable is called

## v1.14.6 (2020-08-11)

### :bug: Bug Fix
* `checkbox`, `drawer`, `modal`, `vrembem`
  * [#302](https://github.com/sebnitu/vrembem/pull/302) Refactor constructors

## v1.14.5 (2020-08-11)

### :bug: Bug Fix
* `core`, `drawer`, `modal`, `vrembem`
  * [#301](https://github.com/sebnitu/vrembem/pull/301) Add main field to core package.json

## v1.14.4 (2020-08-09)

### :house: Refactor
* `dismissible`, `vrembem`
  * [#295](https://github.com/sebnitu/vrembem/pull/295) Deprecate the dismissible component

## v1.14.3 (2020-08-09)

### :bug: Bug Fix
* `checkbox`, `dismissible`, `drawer`, `modal`
  * [#294](https://github.com/sebnitu/vrembem/pull/294) Use consistent namespace for iife bundles

## v1.14.2 (2020-08-09)

### :bug: Bug Fix
* `checkbox`, `core`, `dismissible`, `drawer`, `modal`, `vrembem`
  * [#293](https://github.com/sebnitu/vrembem/pull/293) Fix package exports and bundles

## v1.14.1 (2020-08-07)

### :bug: Bug Fix
* `drawer`, `modal`, `vrembem`
  * [#292](https://github.com/sebnitu/vrembem/pull/292) Add touch event for modal screen

## v1.14.0 (2020-08-07)

### :tada: New Feature
* `drawer`, `modal`, `vrembem`
  * [#290](https://github.com/sebnitu/vrembem/pull/290) Improve accessibility for drawer component in modal drawer state
* `modal`, `vrembem`
  * [#289](https://github.com/sebnitu/vrembem/pull/289) Improve modal component error handling
* `dialog`, `vrembem`
  * [#288](https://github.com/sebnitu/vrembem/pull/288) Add spacing for children of header and footer dialog elements

## v1.13.1 (2020-08-02)

### :bug: Bug Fix
* `modal`, `vrembem`
  * [#280](https://github.com/sebnitu/vrembem/pull/280) Fix modal hidden focusable bug

## v1.13.0 (2020-08-01)

### :tada: New Feature
* `modal`, `vrembem`
  * [#279](https://github.com/sebnitu/vrembem/pull/279) Add modal focus trap feature

## v1.12.0 (2020-07-29)

### :tada: New Feature
* `utility`, `vrembem`
  * [#270](https://github.com/sebnitu/vrembem/pull/270) Adds left and right margin-auto utility classes

## v1.11.0 (2020-07-26)

### :tada: New Feature
* `utility`
  * [#267](https://github.com/sebnitu/vrembem/pull/267) Add output vars to utility component

## v1.10.0 (2020-07-25)

### :tada: New Feature
* `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `core`, `dialog`, `drawer`, `dropdown`, `icon-action`, `input`, `menu`, `modal`, `notice`, `panel`, `radio`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#265](https://github.com/sebnitu/vrembem/pull/265) Add output variables to better control base output

## v1.9.0 (2020-07-21)

### :tada: New Feature
* `drawer`, `vrembem`
  * [#262](https://github.com/sebnitu/vrembem/pull/262) Add data drawer open

## v1.8.4 (2020-07-17)

### :books: Documentation
* [#249](https://github.com/sebnitu/vrembem/pull/249) Improve root README with CDN usage documentation

### :tada: New Feature
* `modal`, `vrembem`
  * [#255](https://github.com/sebnitu/vrembem/pull/255) Improve modal component by adding toggleOverflow and transition options

## v1.8.3 (2020-07-12)

### :white_check_mark: Testing
* `checkbox`, `core`, `dismissible`, `drawer`, `modal`, `vrembem`
  * [#242](https://github.com/sebnitu/vrembem/pull/242) Improve test coverage

## v1.8.2 (2020-07-07)

### :house: Refactor
* `drawer`, `vrembem`
  * [#238](https://github.com/sebnitu/vrembem/pull/238) Refactor drawer breakpoint methods

## v1.8.1 (2020-07-05)

### :books: Documentation
* `vrembem`
  * [#234](https://github.com/sebnitu/vrembem/pull/234) Add scroll-stash to docs and cleanup imports

## v1.8.0 (2020-06-27)

### :tada: New Feature
* `drawer`, `vrembem`
  * [#228](https://github.com/sebnitu/vrembem/pull/228) Add width and max-width variables to Drawer component

## v1.7.3 (2020-06-21)

### :bug: Bug Fix
* `menu`, `vrembem`
  * [#211](https://github.com/sebnitu/vrembem/pull/211) Remove relative positioning from menu items

### :house: Refactor
* `arrow`, `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `container`, `core`, `dialog`, `dismissible`, `drawer`, `dropdown`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `panel`, `radio`, `section`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#207](https://github.com/sebnitu/vrembem/pull/207) Update deprecated rollup plugins

## v1.7.2 (2020-06-16)

### :tada: New Feature
* `checkbox`, `core`, `dismissible`, `drawer`, `modal`, `vrembem`
  * [#206](https://github.com/sebnitu/vrembem/pull/206) New drawer breakpoint API and custom events

## v1.7.1 (2020-06-14)

### :house: Refactor
* `grid`, `utility`
  * [#201](https://github.com/sebnitu/vrembem/pull/201) Add readme docs
  * [6d959b6](https://github.com/sebnitu/vrembem/commit/6d959b629de5fec7c5cab87c56a4057b3cd33f3b) imp: remove redundant prefix vars from utility
  * [3739fb4](https://github.com/sebnitu/vrembem/commit/3739fb46d041d40460aa9b2d9794a29d8a96e81f) imp: add optional corner variants to radius utility and update docs

### :books: Documentation
* `grid`, `table`, `utility`, `vrembem`
  * [#201](https://github.com/sebnitu/vrembem/pull/201) Add readme docs

## v1.7.0 (2020-06-13)

### :fire: Breaking Changes
* `dismissible`, `span`, `utility`, `vrembem`
  * [#200](https://github.com/sebnitu/vrembem/pull/200) Convert span to a utility and remove span package
* `base`, `dismissible`, `dropdown`, `menu`, `notice`, `span`, `utility`, `vrembem`
  * [#199](https://github.com/sebnitu/vrembem/pull/199) Remove utility naming convention from utility classes

### :house: Refactor
* `dismissible`, `span`, `utility`, `vrembem`
  * [#200](https://github.com/sebnitu/vrembem/pull/200) Convert span to a utility and remove span package
* `base`, `dismissible`, `dropdown`, `menu`, `notice`, `span`, `utility`, `vrembem`
  * [#199](https://github.com/sebnitu/vrembem/pull/199) Remove utility naming convention from utility classes

## v1.6.0 (2020-06-12)

### :fire: Breaking Changes
* `checkbox`, `dismissible`, `drawer`, `modal`, `vrembem`
  * [#196](https://github.com/sebnitu/vrembem/pull/196) Add drawer and modal custom events

### :tada: New Feature
* `checkbox`, `dismissible`, `drawer`, `modal`, `vrembem`
  * [#196](https://github.com/sebnitu/vrembem/pull/196) Add drawer and modal custom events

### :bug: Bug Fix
* `input`, `vrembem`
  * [#195](https://github.com/sebnitu/vrembem/pull/195) fix: add appearance none to root input component

## v1.5.4 (2020-06-10)

### :books: Documentation
* Other
  * [#194](https://github.com/sebnitu/vrembem/pull/194) Improve UX of docs drawer menu
* `core`, `drawer`, `vrembem`
  * [#191](https://github.com/sebnitu/vrembem/pull/191) Update documentation for drawer component

### :bug: Bug Fix
* `core`, `drawer`, `vrembem`
  * [#189](https://github.com/sebnitu/vrembem/pull/189) Use the same variable name for breakpoints in both Sass and JS

### :house: Refactor
* `table`, `vrembem`
  * [#193](https://github.com/sebnitu/vrembem/pull/193) Make mobile-label styles less heavy

## v1.5.3 (2020-06-08)

### :books: Documentation
* `arrow`, `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `container`, `core`, `dialog`, `dismissible`, `drawer`, `dropdown`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `panel`, `radio`, `section`, `span`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#185](https://github.com/sebnitu/vrembem/pull/185) Add links between readme and web documentation

## v1.5.2 (2020-06-07)

### :bug: Bug Fix
* `vrembem`
  * [#184](https://github.com/sebnitu/vrembem/pull/184) Fix repository directory value

## v1.5.1 (2020-06-07)

### :books: Documentation
* [#176](https://github.com/sebnitu/vrembem/pull/176) Add changelog

### :tada: New Feature
* `core`, `table`, `vrembem`
  * [#177](https://github.com/sebnitu/vrembem/pull/177) Add responsive table modifier

### :house: Refactor
* `button-group`, `button`, `core`, `grid`, `media`, `menu`, `span`, `table`, `utility`, `vrembem`
  * [#182](https://github.com/sebnitu/vrembem/pull/182) Make component breakpoints override-able on a per component basis

### :house: Refactor
* `core`
  * [#181](https://github.com/sebnitu/vrembem/pull/181) Core functions to use built-in modules
* `base`, `button-group`, `button`, `card`, `checkbox`, `core`, `grid`, `icon-action`, `media`, `menu`, `radio`, `section`, `span`, `switch`, `table`, `utility`, `vrembem`
  * [#180](https://github.com/sebnitu/vrembem/pull/180) Use sass:map in core mixins

## v1.5.0 (2020-06-06)

### :tada: New Feature
* `arrow`, `base`, `breadcrumb`, `button-group`, `button`, `card`, `checkbox`, `container`, `core`, `dialog`, `drawer`, `dropdown`, `grid`, `icon-action`, `icon`, `input`, `level`, `media`, `menu`, `modal`, `notice`, `panel`, `radio`, `section`, `span`, `switch`, `table`, `tooltip`, `utility`, `vrembem`
  * [#173](https://github.com/sebnitu/vrembem/pull/173) Add custom prefix support to BEM class naming

## v1.4.0 (2020-06-01)

### :tada: New Feature
* `button-group`, `vrembem`
  * [#167](https://github.com/sebnitu/vrembem/pull/167) Add breakpoint modifiers to button-group component and more other improvements
