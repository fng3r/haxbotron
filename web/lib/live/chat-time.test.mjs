import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatChatTimestamp, isOlderThanTwelveHours } from './chat-time.ts';

test('chat timestamps include day and month only for prior days older than 12 hours', () => {
  const now = new Date(2026, 10, 27, 13, 0).getTime();
  const recentPreviousDay = new Date(2026, 10, 27, 2, 0).getTime();
  const olderPreviousDay = new Date(2026, 10, 26, 23, 30).getTime();
  const olderCurrentDay = new Date(2026, 10, 27, 0, 30).getTime();
  assert.equal(isOlderThanTwelveHours(recentPreviousDay, now), false);
  assert.equal(isOlderThanTwelveHours(olderPreviousDay, now), true);
  assert.equal(formatChatTimestamp(recentPreviousDay, now, 'en-GB'), '02:00');
  assert.equal(formatChatTimestamp(olderPreviousDay, now, 'en-GB'), '26 Nov · 23:30');
  assert.equal(formatChatTimestamp(olderCurrentDay, now, 'en-GB'), '00:30');
  assert.equal(formatChatTimestamp(Number.NaN, now, 'en-GB'), '');
});
