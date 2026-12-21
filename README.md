# Nostr Components

> [!IMPORTANT]
> ## We are not accepting outside contributions or pull requests for a while
>
> I'm busy with other projects, so this one is low priority for me right now. I like to look closely at everything that goes into this repo, and I move through that work at my own pace.
>
> Issues and bug reports are fine. Please don't open pull requests, or ask to be assigned to issues, until this notice is removed.

**Embed Nostr anywhere on the internet, a Zap Button for every webpage.**

## About the Project

Nostr Components makes it easy to embed Zap button, Nostr profiles, posts, and follow buttons in any website. Inspired by <a href="https://unpkg.com/nostr-web-components@latest/demo.html">fiatjaf's Nostr Web Components</a>, this project adds a beautiful UI, a Storybook component generator (for webmasters), and allows embedding Nostr content anywhere on the Internet.

 * **[Zap button](#1-nostr-zap)**
 * **[Follow button](#2-nostr-follow)**
 * **[Like button](#3-nostr-like)**
 * **[Profile Badge](#4-nostr-profile-badge)**
 * **[Profile](#5-nostr-profile)** 
 * **[Post](#6-nostr-post)**
 * **[Livestream](#7-nostr-livestream)**
 * **[WordPress Integration](#8-wordpress-integration)**

## Usage

### Quick Start

#### Option 1: CDN (Recommended for Quick Integration)

Add the component script to your HTML's `<head>`. Each component can be loaded individually or use the full bundle.

```html
<head>
  <!-- Load individual component (recommended for smaller bundles) -->
  <script type="module" src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-profile.es.js"></script>
  
  <!-- Or load the full bundle: ES -->
  <script type="module" src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/nostr-components.es.js"></script>

  <!-- Or load the full bundle: UMD -->
  <script src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/nostr-components.umd.js"></script>

  <!-- Optional: Dark theme -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/themes/dark.css">
</head>
<body>
  <h1> Welcome to My home page </h1>
  <nostr-zap-button nip05="saiy2k@iris.to" url="https://nostr-component.web.app/"></nostr-zap-button>
  <nostr-profile npub="npub1qsvv5ttv6mrlh38q8ydmw3gzwq360mdu8re2vr7rk68sqmhmsh4svhsft3"></nostr-profile>
  <nostr-like-button></nostr-like-button>

  <!-- For more components, see below -->
</body>
```

#### Option 2: NPM Package

Install the package via npm:

```bash
npm install nostr-components
```

Then import components in your JavaScript/TypeScript:

```javascript
// [Will update here soon for individual components]

// Or import the full bundle
import 'nostr-components';
```

<!-- Keep this shared auth/docs copy aligned with stories/Introduction.mdx and the active Like/Zap specs. -->
### Authentication

All interactive components (Follow, Like, Zap) require user authentication. Components lazily load [window.nostr.js](https://github.com/fiatjaf/window.nostr.js) on first interaction, which supports:
- **NIP-07 Browser Extensions** (Alby, nos2x, etc.)
- **NIP-46 Remote Signers** (Bunkers)

No host-page setup is required. First-time users are guided through a lightweight onboarding dialog with a quick setup path and signer install links, while already-connected users go straight into the signer approval flow.

---

## 1. Nostr Zap

A Zap button that sends sats to a Nostr user and can optionally scope those zaps to a specific URL for open-web attribution.
When `url` is provided, the component uses a deterministic `["a", "39735:<pubkey>:<normalized_url>"]` tag so relays can apply URL-specific `#a` filtering when fetching zap receipts. First-time users are guided through a quick signer onboarding flow before the zap modal opens.
What is [Zap](https://www.youtube.com/shorts/PDnrh8pkF3g)? 

**Usage:**

```html
<head>
  <script 
    type="module" 
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-zap-button.es.js">
  </script>
</head>
<body>
  <nostr-zap-button 
    npub="npub1qsvv5ttv6mrlh38q8ydmw3gzwq360mdu8re2vr7rk68sqmhmsh4svhsft3"
    data-theme="dark"
    url="https://nostr-component.web.app/"
    text="⚡ Zap Me"
  ></nostr-zap-button>
</body>
```

**Preview:**

![Preview of zap button](images/zap-preview.png)

---

## 2. Nostr Follow

A simple button that allows users to follow a Nostr profile. If the user has not connected a signer yet, the first click opens a short onboarding flow and then continues with the follow action.

**Usage:**

```html
<head>
  <script
    type="module"
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-follow-button.es.js"
  ></script>
</head>
<body>
  <nostr-follow-button
    npub="npub1qsvv5ttv6mrlh38q8ydmw3gzwq360mdu8re2vr7rk68sqmhmsh4svhsft3"
  ></nostr-follow-button>
</body>
```

**Preview:**

![Preview of follow button](images/follow-button-preview.png)

---

## 3. Nostr Like

A like button that uses NIP-25 external content reactions to like or unlike any URL on the web and display the net reaction count.
First-time users get a short onboarding flow before the like/unlike action continues. If `url` is omitted, the component automatically uses the current page URL.

**Usage:**

```html
<head>
  <script 
    type="module" 
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-like-button.es.js">
  </script>
</head>
<body>
  <!-- Like the current page URL -->
  <nostr-like-button></nostr-like-button>

  <!-- Like a specific URL with custom text -->
  <nostr-like-button 
    url="https://github.com/saiy2k/nostr-components" 
    text="❤️">
  </nostr-like-button>
</body>
```

**Preview:**

![Preview of like button](images/like-button-preview.png)

---

## 4. Nostr Profile Badge

A small badge displaying a Nostr profile with a username and avatar.

**Usage:**

```html
<head>
  <script
    type="module"
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-profile-badge.es.js"
  ></script>
</head>
<body>
  <nostr-profile-badge
    pubkey="npub180cvv07tjdrrgpa0j7j7tmnyl2yr6yr7l8j4s3evf6u64th6gkwsyjh6w6"
  ></nostr-profile-badge>
</body>
```

**Preview:**

![Preview of profile badge](images/profile-badge-preview.png)

---

## 5. Nostr Profile

A detailed profile card showing avatar, name, bio, notes count, followers, etc.

**Usage:**

```html
<head>
  <script 
    type="module" 
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-profile.es.js">
  </script>
</head>
<body>
  <nostr-profile
    pubkey="npub1a2cww4kn9wqte4ry70vyfwqyqvpswksna27rtxd8vty6c74era8sdcw83a"
  ></nostr-profile>
</body>
```

**Preview:**

![Preview of profile](images/profile-preview.png)

---

## 6. Nostr Post

Embed any Nostr post by providing a note ID, event ID, or raw hex event ID.

Use `show-stats="true"` to display like/reply counts, and `show-replies="true"` to start with the minimal replies list expanded below the post.

**Usage:**

```html
<head>
  <script 
    type="module" 
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-post.es.js"></script>
</head>
<body>
  <nostr-post
    noteid="note1t2jvt5vpusrwrxkfu8x8r7q65zzvm32xuur6y7am4zn475r8ucjqmwwhd2"
    show-stats="true"
    show-replies="true"
  ></nostr-post>
</body>
```

**Preview:**

![Preview of post](images/post-preview.png)

---

## 7. Nostr Livestream

Display Nostr livestreams (NIP-53) with video playback, participant information, and live status indicators.

**Usage:**

```html
<head>
  <script 
    type="module" 
    src="https://cdn.jsdelivr.net/npm/nostr-components@latest/dist/components/nostr-livestream.es.js">
  </script>
</head>
<body>
  <nostr-livestream
    naddr="naddr1qq8xumn8ghj7un9d3shjtnyv9khzuewd9hsz6tn0v4kx2t99wumn8ghj7mn0wvhxcmmv9uq32amnwvaz7tmwdaehgu3wvfskuctwvyhxxmmd9u3x7a3x"
    show-participants="true"
    show-participant-count="true"
    auto-play="false"
  ></nostr-livestream>
</body>
```

**Preview:**

![Preview of livestream](images/livestream-preview.png)

---

## 8. WordPress Integration

The Nostr Components WordPress plugin provides Gutenberg blocks and shortcodes for all components, making it easy to embed Nostr functionality in your WordPress site.

For more details, see the [WordPress Plugin](https://wordpress.org/plugins/saiy2k-nostr-components/).

---

## 📖 Documentation, Examples and Demo

Check out our full documentation [here](https://nostr-component.web.app).

---

## 🛠️ Development

### npm Installation Notes (Windows / newer npm versions)

If you encounter dependency resolution errors (`ERESOLVE`) when running `npm install`
with newer versions of npm, use:

````bash
npm install --legacy-peer-deps


### Storybook Setup

This project uses Storybook for component development and testing. The setup includes both public showcase stories and private testing stories.

**Development Commands:**

```bash
# Start Storybook in development mode (includes testing stories)
npm run storybook

# Build Storybook for production (excludes testing stories)
STORYBOOK_ENV=production npm run build-storybook
````

**Story Organization:**

- **Public Stories**: Showcase stories for component demos and documentation
- **Testing Stories**: Private stories for development testing (excluded from production builds)

The production build automatically excludes all testing stories to keep the public Storybook clean and focused on showcasing components.

---

## 🤝 Contributing

We are not accepting outside contributions or pull requests for a while.

Issues and bug reports are fine on [GitHub](https://github.com/saiy2k/nostr-components/issues). Please don't open pull requests, or ask to be assigned to issues, until the notice at the top of this page is removed.

---

## 📝 License

This project is licensed under the MIT License.

---

💙 **Spread Nostr Everywhere!** 🚀
