import type { SitePage } from "@/lib/types";
import { pillarAndTier1 } from "./pillar-tier1";
import { tier2 } from "./tier2";
import { areas } from "./areas";
import { guides } from "./guides";
import { supportPages } from "./support";

/**
 * All pages in the topical map: 1 pillar + 10 Tier 1 + 32 Tier 2
 * (including 10 area pages) + 14 Tier 3 guides = 57 topical pages,
 * plus 3 support pages (guides index, about, reviews).
 *
 * This file is the data source today. When a backend/CMS is added,
 * lib/content.ts is the only file that changes.
 */
export const allPages: SitePage[] = [
  ...pillarAndTier1,
  ...tier2,
  ...areas,
  ...guides,
  ...supportPages,
];
