import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ChinitsuChecker implements IYakuChecker {
    readonly name: string = "清一色";
    readonly hanMenzen: number = 6;
    readonly hanFuro: number = 5;

    check(context: YakuContext): boolean {
        const allTiles = context.allTiles;
        if (allTiles.length === 0) return false;
        const suitType = allTiles[0].type;

        return allTiles.every(h => h.type === suitType);
    }
}