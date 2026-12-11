import React from 'react';
import { BannerSummon } from '../models/bannerSummon';
import { bannerTypes } from '../models/profile';
import { Banner } from './Banner';
import { bannerHistory } from '../models/bannerIds';

interface BannerManagerProps {
  summonId: string;
  selectedBannerType: string;
  currentBanner: Banner | null;
  currentBannerPulls: BannerSummon[] | null;
  onSummonIdChange: (id: string) => void;
  onAddSummon: () => void;
  onBannerTypeChange: (bannerType: string) => void;
  onBannerChange: (banner: Banner | null) => void;
}

export function BannerManager({
  summonId,
  selectedBannerType,
  currentBanner,
  currentBannerPulls,
  onSummonIdChange,
  onAddSummon,
  onBannerTypeChange,
  onBannerChange,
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

      <p>Current Banner: {currentBanner ? currentBanner.name : 'N/A'}</p>
      <p>Current Banner Pulls: {currentBannerPulls ? currentBannerPulls.length : 'N/A'} items</p>

      <select
        aria-label="Select Banner"
        value={currentBanner?.name || ''}
        onChange={(event) => {
          const selectedBanner = bannerHistory().find(
            (banner) => banner.name === event.target.value
          );
          onBannerChange(selectedBanner || null);
        }}
      >
        <option value="">Select Banner</option>
        {bannerHistory().map((banner) => (
          <option key={banner.name} value={banner.name}>
            {banner.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Select Banner Type"
        value={selectedBannerType}
        onChange={(event) => onBannerTypeChange(event.target.value)}
      >
        <option value="">Select Banner Type</option>
        {bannerTypes.map((bannerType) => (
          <option key={bannerType} value={bannerType}>
            {bannerType}
          </option>
        ))}
      </select>
    </>
  );
}
