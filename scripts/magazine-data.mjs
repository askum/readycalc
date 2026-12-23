import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { visibility } from './search-visibility.mjs';

const root = resolve(import.meta.dirname, '..');
const files = ['magazine.json', 'magazine-more.json', 'magazine-more-2.json', 'magazine-life.json', 'magazine-curated-a.json', 'magazine-curated-b.json', 'magazine-added-20261109.json', 'magazine-curated-20261129.json', 'magazine-curated-first-home-acquisition-tax-reduction.json', 'magazine-curated-winter-heating-electric-blanket-cost.json', 'magazine-curated-group-dinner-expense-splitting-guide.json', 'magazine-curated-first-100m-compound-interest-vs-inflation.json', 'magazine-curated-lease-brokerage-fee-jeonse-monthly-guide.json', 'magazine-curated-freelancer-invoice-vat-and-withholding-tax-guide.json', 'magazine-curated-parcel-box-size-post-office-vs-convenience-store.json', 'magazine-curated-winter-overseas-travel-packing-and-carry-on-rules.json', 'magazine-curated-year-end-home-party-meat-portion-guide.json', 'magazine-curated-2027-move-home-contract-hidden-costs-guide.json', 'magazine-curated-reduce-photo-size-under-1mb.json'];

export async function loadMagazineArticles() {
  const groups = await Promise.all(files.map(async (file) => {
    const data = JSON.parse(await readFile(resolve(root, 'content', file), 'utf8'));
    if (!Array.isArray(data.articles)) throw new Error(`${file}: articles 배열이 없습니다.`);
    return data.articles;
  }));
  return groups.flat().filter((article) => visibility.indexable.some((slug) => article.tool?.href === `/${slug}/`));
}
