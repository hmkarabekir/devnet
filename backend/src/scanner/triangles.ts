import { START_TOKEN, TOKENS } from "./config";
import { Triangle } from "./types";

export function generateTriangles(): Triangle[] {
    const start = TOKENS.find((t) => t.symbol === START_TOKEN);
    if (!start) {
        throw new Error(`START_TOKEN bulunamadı: ${START_TOKEN}`);
    }

    const others = TOKENS.filter((t) => t.symbol !== START_TOKEN);
    const triangles: Triangle[] = [];

    for (const b of others) {
        for (const c of others) {
            if (b.symbol === c.symbol) continue;

            triangles.push({
                a: start,
                b,
                c,
            });
        }
    }

    return triangles;
}