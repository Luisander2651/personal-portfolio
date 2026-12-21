import { describe, expect, it } from 'vitest';
import vercelJson from '../../vercel.json';

/*
 * The old production URL redirects to the official one (docs/specs/017-official-url.md, CA-4).
 * The behaviour in production is checked by hand with `curl -I` after publishing.
 */

type Redirect = {
  source: string;
  destination: string;
  permanent?: boolean;
  statusCode?: number;
  has?: { type: string; value: string }[];
};

const redirects = ((vercelJson as { redirects?: Redirect[] }).redirects ?? []) as Redirect[];

describe('redirect from the old production URL', () => {
  it('has a single redirect', () => {
    expect(redirects).toHaveLength(1);
  });

  it('sends every path of the old host to the same path on the official URL, permanently (308)', () => {
    const [redirect] = redirects;
    expect(redirect).toEqual({
      // `/(.*)` also matches `/` and paths that end in `/` (`/:path*` left `/` and `/en/` unredirected).
      source: '/(.*)',
      has: [{ type: 'host', value: 'personal-portfolio-lemon-three-51.vercel.app' }],
      destination: 'https://personal-portfolio-sander18.vercel.app/$1',
      permanent: true,
    });
  });

  it('only applies to the old host, so previews and the official URL are served normally', () => {
    for (const redirect of redirects) {
      expect(redirect.has?.map((condition) => condition.type)).toEqual(['host']);
    }
  });
});
