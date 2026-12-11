export interface BannerSummon {
    time: Date;
    banner_id: number;
    id: number;
    rarity: number;
    pity4star: number;
    pity5star: number;
}

export function getLastPity(banner: BannerSummon[], rarity: number): number {
    if (banner.length === 0) {
        return 0;
    } else if (rarity === 4) {
        return banner[banner.length - 1].pity4star ? banner[banner.length - 1].pity4star : 0;
    } else {
        return banner[banner.length - 1].pity5star ? banner[banner.length - 1].pity5star : 0;
    }
}