import { Banner } from "../components/Banner";

const banners: Banner[] = [
        {
            id: 1,
            name: "Cinderella",
            focus5Unit: 101,
            focus4Units: [10, 11, 12]
        },
        {
            id: 2,
            name: "Red Rose",
            focus5Unit: 102,
            focus4Units: [20, 21, 22]
        }
    ]

export function bannerHistory(): Banner[] {
    return banners;
}

export function getBannerById(bannerId: number): Banner | undefined {
    return banners.find(banner => banner.id === bannerId);
}