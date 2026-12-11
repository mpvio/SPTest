export interface Banner {
    name: string;
    focus5Unit: number;
    focus4Units: number[];
}

export function bannerHistory(): Banner[] {
    return [
        {
            name: "Cinderella",
            focus5Unit: 101,
            focus4Units: [10, 11, 12]
        },
        {
            name: "Red Rose",
            focus5Unit: 102,
            focus4Units: [20, 21, 22]
        }
    ]
}