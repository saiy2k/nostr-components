// SPDX-License-Identifier: MIT

import type { Event } from 'nostr-tools';

export interface LikeDetails {
  authorPubkey: string;
  date: Date;
  content: string;
}

export interface LikeCountResult {
  totalCount: number;
  likeDetails: LikeDetails[];
  likedCount: number;
  dislikedCount: number;
  /**
   * Viewer state when known. Null means the lookup failed.
   * A plain-page count leaves this unset; the button fills it from the details.
   */
  isLiked?: boolean | null;
  /**
   * Directory lastActivityAt for this page. Null when that row has no timestamp.
   * Omitted when the count came from relays.
   */
  activityAt?: number | null;
}

function isLikeContent(content: string): boolean {
  return content === '+' || content === '';
}

function isUnlikeContent(content: string): boolean {
  return content === '-';
}

/**
 * Keep the newest reaction per pubkey, then count current likes/unlikes.
 * Prevents a single pubkey from inflating social proof with many kind-17 events.
 */
export function netLikesByPubkey(events: Iterable<Event>): LikeCountResult {
  const latestByPubkey = new Map<string, Event>();

  for (const event of events) {
    if (!event?.pubkey) continue;
    const existing = latestByPubkey.get(event.pubkey);
    if (
      !existing ||
      event.created_at > existing.created_at ||
      (event.created_at === existing.created_at && event.id > existing.id)
    ) {
      latestByPubkey.set(event.pubkey, event);
    }
  }

  const likeDetails: LikeDetails[] = [];
  let likedCount = 0;
  let dislikedCount = 0;

  for (const event of latestByPubkey.values()) {
    likeDetails.push({
      authorPubkey: event.pubkey,
      date: new Date(event.created_at * 1000),
      content: event.content,
    });

    if (isUnlikeContent(event.content)) {
      dislikedCount++;
    } else if (isLikeContent(event.content)) {
      likedCount++;
    }
  }

  likeDetails.sort((a, b) => b.date.getTime() - a.date.getTime());

  return {
    // Social proof = number of distinct pubkeys whose latest reaction is a like
    totalCount: likedCount,
    likeDetails,
    likedCount,
    dislikedCount,
  };
}

/** True when this pubkey's newest reaction in the count sample is a like. */
export function viewerIsLiked(likeDetails: LikeDetails[], pubkey: string): boolean {
  const normalized = pubkey.toLowerCase();
  const mine = likeDetails.find(
    (detail) => detail.authorPubkey.toLowerCase() === normalized,
  );
  return !!mine && isLikeContent(mine.content);
}

/** Keep likers modal consistent with the like counter semantics. */
export function filterLikers(likeDetails: LikeDetails[]): LikeDetails[] {
  return likeDetails.filter((detail) => isLikeContent(detail.content));
}

export function buildLikersDialogOptions(params: {
  likeDetails: LikeDetails[];
  theme: string;
  relays: string[];
}) {
  return {
    likeDetails: filterLikers(params.likeDetails),
    theme: params.theme === 'dark' ? ('dark' as const) : ('light' as const),
    relays: params.relays,
  };
}
