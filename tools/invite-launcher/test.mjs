import assert from 'node:assert/strict';
import test from 'node:test';
import { readInvite } from './public/invite.js';

const token = 'A'.repeat(43);
const fragment = (url) => '#' + encodeURIComponent(url);
const invite = `https://media.example:8443/invite/${token}`;

test('opens only a direct HTTPS Arc invite from the fragment', () => {
  assert.equal(readInvite(fragment(invite)).href, invite);
  for (const url of [
    invite.replace('https', 'http'), invite + '?secret=1', invite + '#fragment',
    invite.replace('media.example', 'user@media.example'),
    invite.replace('media.example', 'app.arcmediaserver.org'),
    'https://media.example/', invite.slice(0, -1),
  ]) assert.equal(readInvite(fragment(url)), null);
  assert.equal(readInvite('#%FF'), null);
  assert.equal(readInvite(''), null);
});
