# onlyoffice-react-ui-kit

This repository contains the ONLYOFFICE [React](https://react.dev/) components, designed for seamless integration into [Next.js](https://nextjs.org/) projects.

## Features

The `onlyoffice-react-ui-kit` package includes the following React components:

- **onlyoffice-react-ui-kit/advent-announce**: Displays the current banner, providing users with important announcements and updates.
- **onlyoffice-react-ui-kit/header**: Renders the current header, allowing users to navigate easily throughout the application.
- **onlyoffice-react-ui-kit/footer**: Displays the current menu in the footer, providing navigation links to different sections of the site and ensuring users have access to important information at the bottom of the page.

## Installation

Add onlyoffice-react-ui-kit to your project by executing `npm install onlyoffice-react-ui-kit` or `yarn add onlyoffice-react-ui-kit`.

## Usage

Here's an example of basic usage for each component:

### OOAdventAnnounce

```jsx
import React from "react";
import { OOAdventAnnounce } from "onlyoffice-react-ui-kit/advent-announce";
import "onlyoffice-react-ui-kit/advent-announce/css";

function MyApp() {
  return (
    <div>
      <OOAdventAnnounce locale="en" />
    </div>
  );
}
```

**API**
**Props**
| Name | Description | Type | Default |
| ------------- | ------------- | ------------- | ------------- |
| `locale` | Locale that should be used. Supported values: `"en"`, `"fr"`, `"de"`, `"es"`, `"pt"`, `"pt-br"`, `"it"`, `"cs"`, `"ja"`, `"zh"`, `"zh-hans"`, `"el"`, `"hi"`, `"ar"`, `"sr"`, `"hy"`, `"ru"`, `"nl"`. | `string` | `"en"` |
| `closable` | Shows a close button. A closed announcement stays hidden (in `localStorage`) until its English text changes, i.e. the next campaign. Server-rendered pages never paint a closed one. | `boolean` | `false` |
| `onClose` | Called after the visitor closes it. | `function` | — |

### OOHeader

```jsx
import React, { useState } from "react";
import { OOHeader } from "onlyoffice-react-ui-kit/header";
import "onlyoffice-react-ui-kit/header/css";

function MyApp() {
  return (
    <div>
      <OOHeader
        locale="en"
        languages={[
          { key: "en", shortKey: "en", name: "English", href: "/" },
          { key: "fr", shortKey: "fr", name: "Français", href: "/" },
          { key: "de", shortKey: "de", name: "Deutsch", href: "/" },
          { key: "es", shortKey: "es", name: "Español", href: "/" },
          { key: "pt", shortKey: "pt", name: "Português", href: "/" },
          { key: "it", shortKey: "it", name: "Italiano", href: "/" },
          { key: "cs", shortKey: "cs", name: "Čeština", href: "/" },
          { key: "nl", shortKey: "nl", name: "Nederlands", href: "/" },
          { key: "ja", shortKey: "ja", key: "ja", name: "日本語", href: "/" },
          { key: "zh", shortKey: "zh", name: "中文", href: "/" },
          { key: "ru", shortKey: "ru", name: "Русский", href: "/" },
          { key: "sr", shortKey: "sr", name: "Srpski", href: "/" },
        ]}
        base={{
          url: "https://www.onlyoffice.com",
          withAspx: true,
          localePathMap: { "zh-hans": "zh", "pt-br": "pt" },
        }}
        theme="white"
        borderColor="transparent"
        backgroundColor="#444444"
        search={{
          show: true,
          variant: "main",
          value: "",
          onSubmit: () => {},
          onChange: () => {},
        }}
        phone={{
          show: true,
          country: "US",
        }}
        highlight={{
          buttonId: "oo-menu-item-btn-resources",
          linkId: "oo-menu-link-blog",
        }}
      />
    </div>
  );
}
```

**API**
**Props**
| Name | Description | Type | Default |
| ------------- | ------------- | ------------- | ------------- |
| `locale` | Locale that should be used. Supported values: `"en"`, `"fr"`, `"de"`, `"es"`, `"pt"`, `"pt-br"`, `"it"`, `"cs"`, `"ja"`, `"zh"`, `"zh-hans"`, `"el"`, `"hi"`, `"ar"`, `"sr"`, `"hy"`, `"ru"`, `"nl"`. | `string` | `"en"` |
| `languages` | Controls the visibility and content of the language selector. Should contain { languages: [ [key: string, shortKey: string, name: string, href: string], ... ] }. | `object` | `undefined` |
| `search` | Enables and configures a search input in the header. Should be an object like { show: boolean, variant: "main" | "blog", value: string, onChange: () => void;, onSubmit: () => void; }. | `object` | `undefined` |
| `phone` | Enables and configures a phone selector in the header. Should be an object like { show: boolean, country: string }. | `object` | `undefined` |
| `highlight` | Highlights specific menu elements. Should be an object like { buttonId: string, linkId: string }, where values are DOM element IDs to apply highlight styles to. | `object` | `undefined` |
| `borderColor` | Sets the bottom border color of the header. | `string` | `transparent` |
| `backgroundColor` | Sets the background color of the header. | `string` | `transparent` |
| `theme` | Applies a predefined visual theme. | `white`, `white-secondary`, `white-tertiary` | `undefined` |
| `base` | Base configuration for internal links. Should be an object like { url: string, withAspx: boolean, localePathMap: object }. | `object` | `undefined` |

### OOFooter

```jsx
import React from "react";
import { OOFooter } from "onlyoffice-react-ui-kit/footer";
import "onlyoffice-react-ui-kit/footer/css";

function MyApp() {
  return (
    <div>
      <OOFooter
        locale="en"
        languages={[
          { key: "en", shortKey: "en", name: "English", href: "/" },
          { key: "fr", shortKey: "fr", name: "Français", href: "/" },
          { key: "de", shortKey: "de", name: "Deutsch", href: "/" },
          { key: "es", shortKey: "es", name: "Español", href: "/" },
          { key: "pt", shortKey: "pt", name: "Português", href: "/" },
          { key: "it", shortKey: "it", name: "Italiano", href: "/" },
          { key: "cs", shortKey: "cs", name: "Čeština", href: "/" },
          { key: "nl", shortKey: "nl", name: "Nederlands", href: "/" },
          { key: "ja", shortKey: "ja", key: "ja", name: "日本語", href: "/" },
          { key: "zh", shortKey: "zh", name: "中文", href: "/" },
          { key: "ru", shortKey: "ru", name: "Русский", href: "/" },
          { key: "sr", shortKey: "sr", name: "Srpski", href: "/" },
        ]}
        base={{
          url: "https://www.onlyoffice.com",
          withAspx: true,
          localePathMap: { "zh-hans": "zh", "pt-br": "pt" },
        }}
        mailApiUrl="/api/subscribe"
        mailApiType="Common"
      />
    </div>
  );
}
```

**API**
**Props**
| Name | Description | Type | Default |
| ------------- | ------------- | ------------- | ------------- |
| `locale` | Locale that should be used. Supported values: `"en"`, `"fr"`, `"de"`, `"es"`, `"pt"`, `"pt-br"`, `"it"`, `"cs"`, `"ja"`, `"zh"`, `"zh-hans"`, `"el"`, `"hi"`, `"ar"`, `"sr"`, `"hy"`, `"ru"`, `"nl"`. | `string` | `"en"` |
| `languages` | Controls the visibility and content of the language selector. Should contain { languages: [ [key: string, shortKey: string, name: string, href: string], ... ] }. | `object` | `undefined` |
| `base` | Base configuration for internal links. Should be an object like { url: string, withAspx: boolean, localePathMap: object }. | `object` | `undefined` |
| `mailApiUrl` | The URL for the email subscription API endpoint. Required for submitting the form data from the modal. | `string` | `null` |
| `mailApiType` | Type identifier for the email API | `string` | `""` |

## Storybook

### Build Storybook:

```
npm run build-storybook
```

### Start Storybook:

```
npm run storybook
```

## Feedback and support

In case you have any issues, questions, or suggestions for the onlyoffice-react-ui-kit package, please refer to the [Issues](https://github.com/ONLYOFFICE/onlyoffice-react-ui-kit/issues) section.

Official project website: [www.onlyoffice.com](https://www.onlyoffice.com/).

Support forum: [community.onlyoffice.com](https://community.onlyoffice.com).
