# Nostr Like Button Specification

## Overview

- Component: `nostr-like-button`
- Purpose: Like/unlike web pages using Nostr reactions
- Architecture: Extends `NostrBaseComponent`
- NIP: [NIP-25 External Content Reactions (kind 17)](https://github.com/nostr-protocol/nips/blob/master/25.md#external-content-reactions)

## Features

- Display like button with thumbs-up icon and like count
- Show the like count for the current or specified URL. The count is each pubkey's newest reaction.
- Click button to like and optionally unlike later
- If already liked, show confirmation dialog to unlike
- Unlike publishes kind 17 event with '-' content
- Click count to view current likers in modal
- Progressive profile loading in likers dialog
- Help icon/dialog that explain this component

## Like/Unlike Flow

### Like
1. User clicks like button
2. Ensure `window.nostr.js` is available and a signer is connected
3. Check the current user's like status
4. If not liked, create kind 17 reaction event with '+' content
5. Request user signature
6. Broadcast to relays
7. Update button state to liked
8. Refresh like count

### Unlike
1. User clicks like button (when already liked)
2. Ensure `window.nostr.js` is available and a signer is connected
3. Check the current user's like status
4. Show confirmation dialog: "You have already liked this. Do you want to unlike it?"
5. If confirmed, create kind 17 reaction event with '-' content
6. Request user signature
7. Broadcast to relays
8. Update button state to not liked
9. Refresh like count

## Limitations

### Like Count Scalability
⚠️ **1000-Event Cap**: The component queries up to 1000 reaction events (kind 17) per URL. For viral content, this may result in undercounting total likes.
Hint: Nip-45

**Impact:**
- The count is each pubkey's newest reaction and may not include every reaction
- Likers list may not show all current likers
- Performance degrades with many reactions (fetching 1000+ profiles)

## API

### Required Attributes

None - works out of the box with current page URL.

### Optional Attributes

- `url` (string) - URL to like/unlike (default: current page URL)
  - The page identity drops `utm_*`, `fbclid`, `gclid`, and `mc_cid`
  - Without this attribute, the component automatically uses the current page URL
- `text` (string, default: "Like") - Button text (max 32 chars)
- `compact` (boolean) - Render only the icon and numeric count in a 34px-tall action row; hides the text and help control
- `data-theme` (string, default: "light") - Allowed values: "light" or "dark"
- `relays` (string) - Comma-separated relay URLs

### CSS Variables

Icon:
- `--nostrc-icon-width` (default: 20px)
- `--nostrc-icon-height` (default: 20px)

Button:
- `--nostrc-like-btn-padding` (default: 8px 16px)
- `--nostrc-like-btn-border-radius` (default: 4px)
- `--nostrc-like-btn-bg` (default: #f0f2f5)
- `--nostrc-like-btn-color` (default: #65676b)
- `--nostrc-like-btn-hover-bg` (default: #e4e6eb)
- `--nostrc-like-btn-liked-bg` (default: #e7f3ff)
- `--nostrc-like-btn-liked-color` (default: #1877f2)

Count:
- `--nostrc-like-count-color` (default: #65676b)

## Wireframes

### States

Default (Not Liked):
```text
┌──────────┐
│ 👍 Like  │ 3 likes (?)
└──────────┘
```

Liked:
```text
┌──────────┐
│ 👍 Liked │ 4 likes (?)
└──────────┘
(button has blue background/text, text changes to "Liked")
```

Note: The count is each pubkey's newest reaction. A newer unlike replaces that pubkey's like and is not counted as a dislike. On load, a connected signer's cached public key is matched to those reactions, so a reload shows Liked when that pubkey's newest reaction is `+`. A failed viewer lookup is not shown as unliked.

Loading:
```text
┌──────────────┐
│ 👍 skeleton  │ [skeleton] (?)
└──────────────┘
```

Error:
```text
┌─────────────────────────────────┐
│ ⚠️  Error message here          │
└─────────────────────────────────┘
```

No Likes:
```text
┌──────────┐
│ 👍 Like  │ 0 likes (?)
└──────────┘
```

### Likers Dialog Layout

#### Initial State (with npubs in skeleton loaders)
```text
┌─────────────────────────────────────┐
│              Likers             [×] │
├─────────────────────────────────────┤
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [skeleton] npub1abc123...       │ │
│ │     2 hours ago . Liked         │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [skeleton] npub1def456...       │ │
│ │     1 day ago . Liked           │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [skeleton] npub1ghi789...       │ │
│ │     3 days ago . Liked          │ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

#### Progressive Enhancement (as profiles load)
```text
┌─────────────────────────────────────┐
│              Likers             [×] │
├─────────────────────────────────────┤
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [👤] Alice Smith                │ │
│ │     2 hours ago . Liked         │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [skeleton] npub1def456...       │ │
│ │     1 day ago . Liked           │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ [👤] Charlie Brown              │ │
│ │     3 days ago . Liked          │ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

### Responsive

- Desktop: min-width auto, max-content
- Mobile: responsive with max-width 90vw for dialog
- Button: min-height 36px

## Usage

Basic (likes current page):
```html
<nostr-like-button></nostr-like-button>
```

Specific URL:
```html
<nostr-like-button url="https://saiy2k.in/2025/04/01/nostr-components/"></nostr-like-button>
```

Custom text:
```html
<nostr-like-button text="Love it!"></nostr-like-button>
```

Dark theme:
```html
<nostr-like-button data-theme="dark"></nostr-like-button>
```

Compact action-row layout:
```html
<nostr-like-button compact></nostr-like-button>
```

Custom relays:
```html
<nostr-like-button relays="wss://relay1.com,wss://relay2.com"></nostr-like-button>
```

Custom styling:
```html
<nostr-like-button style="
  --nostrc-icon-width: 24px;
  --nostrc-like-btn-bg: #f0f0f0;
  --nostrc-like-btn-liked-color: #ff0000;
"></nostr-like-button>
```

## Likers Dialog

The component passes only current likers to the dialog, with progressive loading:
- Triggered by clicking like count
- Opens instantly with skeleton loaders showing npubs
- Profile metadata loads in background
- Each entry updates independently as data loads

The count and dialog use the same netted reaction set. The newest reaction per
pubkey is selected; only entries whose content is `+` or the empty string are
passed to the dialog. A newer `-` reaction therefore removes that pubkey from
both the like count and the likers list.

Interfaces covered by this behavior:

- `LikeDetails` — `{ authorPubkey, date, content }` for one netted reaction
- `LikeCountResult` — `totalCount`, `likedCount`, `dislikedCount`, and `likeDetails`
- `filterLikers(likeDetails)` — keeps only current like reactions
- `OpenLikersModalParams` — dialog input containing filtered `likeDetails`, optional `theme`, and optional `relays`

Each reaction entry shows:
- Author name (from profile metadata, fallback to npub)
- Profile picture (from metadata, fallback to default emoji)
- Time of reaction (relative time)
- Reaction type badge: "Liked" (blue)
- Clickable link to njump.me profile

## Help Dialog

### Content

**Header:** "What is a Like?"

**Body:**
- Like any webpage to show your appreciation
- Likes are stored on Nostr using NIP-25 kind 17 URL reactions
- Connect a Nostr signer once; there is no site-specific account to create
- Set up once with a signer such as Alby or nos2x

**Features:**
- One-click liking of any URL
- Optional unlike flow with confirmation
- View who liked your content
- See total like counts
- All data stored on Nostr relays

**Requirement:**
Requires a connected signer via `window.nostr.js` (for example an extension-backed NIP-07 signer or a NIP-46 remote signer) to sign and publish likes. The validated public key is cached for the current tab so additional components do not repeatedly request it from the signer. By default that cache lives in `sessionStorage`. When a host relay transport is present (for example the X extension), it stays in memory only so the embedding page cannot read it. Event signing still goes through the connected signer.

## NIP-25 Event Structure

### Like Event (kind 17)
```json
{
  "kind": 17,
  "content": "+",
  "tags": [
    ["k", "web"],
    ["i", "https://saiy2k.in/2025/04/01/nostr-components/"]
  ],
  "created_at": 1234567890,
  "pubkey": "user_pubkey_hex"
}
```### Unlike Event (kind 17)
```json
{
  "kind": 17,
  "content": "-",
  "tags": [
    ["k", "web"],
    ["i", "https://saiy2k.in/2025/04/01/nostr-components/"]
  ],
  "created_at": 1234567890,
  "pubkey": "user_pubkey_hex"
}
```
## Future Enhancements

- Reaction emoji support (heart, fire, etc.) beyond just like (+) /unlike (-)
- Anonymous reactions (without a connected signer)
- Bulk profile fetching optimization (NIP-45)
- Pagination for 1000+ likes
- Real-time updates via subscriptions
