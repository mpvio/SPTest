const characterIds: Record<number, string> = {
    101: "Cinderella",
    102: "Red Rose",
    103: "Snow White",
    10: "Alice",
    11: "Rapunzel",
    12: "Aurora",
    20: "Belle",
    21: "Jasmine",
    22: "Mulan"
}

export function getCharacterNameById(id: number): string {
    return characterIds[id] || "Unknown Character";
}