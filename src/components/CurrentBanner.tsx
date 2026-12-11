import React from 'react';
import { BannerSummon } from '../models/bannerSummon';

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
              Item: {summon.id}, Pity: {summon.pity} @ {time.toLocaleString()}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
