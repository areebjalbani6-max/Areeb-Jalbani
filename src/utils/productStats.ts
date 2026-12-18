export interface ProductStats {
  views: number;
  bought: number;
  ratingSum: number;
  ratingCount: number;
  myRating?: number;
}

const STORAGE_KEY = 'hma_product_stats_v1';

export function loadAllProductStats(): Record<string, ProductStats> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<ProductStats>>;
    const normalized: Record<string, ProductStats> = {};
    for (const [id, entry] of Object.entries(parsed)) {
      const ratingCount =
        typeof entry?.ratingCount === 'number' && entry.ratingCount >= 0 ? entry.ratingCount : 0;
      const ratingSum =
        typeof entry?.ratingSum === 'number' && entry.ratingSum >= 0 ? entry.ratingSum : 0;
      const myRating =
        typeof entry?.myRating === 'number' && entry.myRating >= 1 && entry.myRating <= 5
          ? entry.myRating
          : undefined;

      normalized[id] = {
        views: typeof entry?.views === 'number' && entry.views >= 0 ? entry.views : 0,
        bought: typeof entry?.bought === 'number' && entry.bought >= 0 ? entry.bought : 0,
        ratingSum,
        ratingCount,
        myRating,
      };
    }
    return normalized;
  } catch {
    return {};
  }
}

export function saveAllProductStats(stats: Record<string, ProductStats>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function getStatsForProduct(
  allStats: Record<string, ProductStats>,
  productId: string,
): ProductStats {
  return (
    allStats[productId] ?? {
      views: 0,
      bought: 0,
      ratingSum: 0,
      ratingCount: 0,
    }
  );
}

export function getAverageRating(stats: ProductStats): number {
  if (stats.ratingCount <= 0) return 0;
  return stats.ratingSum / stats.ratingCount;
}
