import React from 'react';
import { BannerSummon } from '../models/bannerSummon';
import { getBannerById } from '../models/bannerIds';
import { getCharacterNameById } from '../models/itemIds';

interface CurrentBannerProps {
  summons: BannerSummon[] | null;
}

export function CurrentBanner({ summons }: CurrentBannerProps) {
  if (!summons) {
    return null;
  }

  return (
    <div>
      <h3>Current Banner</h3>
      <ul>
        {summons.map((summon, index) => {
          const time = summon.time instanceof Date
            ? summon.time
            : new Date(summon.time);

          return (
            <li key={index}>
              Banner: {(getBannerById(summon.banner_id)?.name || "Unknown Banner").padEnd(40, ' ')},
              Item: {(getCharacterNameById(summon.id)).padEnd(40, ' ')},
              5* Pity: {summon.pity5star},
              4* Pity: {summon.pity4star}
              @ {time.toLocaleString()}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
