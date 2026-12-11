import React from 'react';
import { BannerSummon } from '../models/bannerSummon';
import { bannerTypes } from '../models/profile';

interface BannerManagerProps {
  summonId: string;
  selectedBannerType: string;
  currentBanner: BannerSummon[] | null;
  onSummonIdChange: (id: string) => void;
  onAddSummon: () => void;
  onBannerTypeChange: (bannerType: string) => void;
}

export function BannerManager({
  summonId,
  selectedBannerType,
  currentBanner,
  onSummonIdChange,
  onAddSummon,
  onBannerTypeChange,
}: BannerManagerProps) {
  return (
    <>
      <p />

      <input
        type="number"
        placeholder="Enter summon ID"
        value={summonId}
        onChange={(event) => onSummonIdChange(event.target.value)}
      />

      <button type="button" onClick={onAddSummon}>
        Add Summon
      </button>

      <p>Current Banner: {currentBanner ? currentBanner.length : 'N/A'} items</p>

      <select
        value={selectedBannerType}
        onChange={(event) => onBannerTypeChange(event.target.value)}
      >
        <option value="">Select Banner</option>
        {bannerTypes.map((bannerType) => (
          <option key={bannerType} value={bannerType}>
            {bannerType}
          </option>
        ))}
      </select>
    </>
  );
}
