import { existsSync } from 'node:fs';
import path from 'node:path';
import { PiBarcode } from 'react-icons/pi';
import { PROJECT_ICONS } from './data';
import rows from './projects.json';

const projectAsset = (slug: string, file: string): string =>
  path.join(process.cwd(), 'public', 'projects', slug, file);

describe('projects catalogue', () => {
  it('includes Aldi UK Companion in the Companion section', () => {
    const project = rows.find((row) => row.slug === 'companion.aldi.co.uk');

    expect(project).toMatchObject({
      title: 'Aldi UK Companion',
      url: 'https://hieudoanm.github.io/companion.aldi.co.uk/',
      repo: 'https://github.com/hieudoanm/companion.aldi.co.uk',
      section: 'Companion',
    });
    expect(PROJECT_ICONS['companion.aldi.co.uk']).toBe(PiBarcode);
  });

  it('has desktop and mobile screenshots for every project', () => {
    for (const row of rows) {
      expect(existsSync(projectAsset(row.slug, 'desktop.png'))).toBe(true);
      expect(existsSync(projectAsset(row.slug, 'mobile.png'))).toBe(true);
    }
  });

  it('keeps project slugs unique and links complete', () => {
    const slugs = rows.map((row) => row.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const row of rows) {
      expect(row.title.length).toBeGreaterThan(0);
      expect(row.description.length).toBeGreaterThan(0);
      expect(row.url).toMatch(/^https:\/\//);
      expect(row.repo).toMatch(/^https:\/\/github\.com\//);
      expect(PROJECT_ICONS[row.slug]).toBeDefined();
    }
  });
});
