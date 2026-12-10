import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import nextConfig from '../../next.config';

const migration = readFileSync(
  resolve(process.cwd(), 'supabase/migrations/20260505_sprint1_init.sql'),
  'utf8'
);

describe('public events configuration', () => {
  it('enables RLS and permits anonymous and authenticated event reads', () => {
    expect(migration).toMatch(/alter table public\.events enable row level security;/i);
    expect(migration).toMatch(
      /create policy events_select_public[\s\S]*?for select[\s\S]*?to anon,\s*authenticated[\s\S]*?using\s*\(true\)/i
    );
  });

  it('allows HTTPS event images from the configured Unsplash host', () => {
    expect(nextConfig.images?.remotePatterns).toContainEqual({
      protocol: 'https',
      hostname: 'images.unsplash.com',
    });
  });
});
