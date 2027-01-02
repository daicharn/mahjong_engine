import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class RyuisoChecker implements IYakuChecker {
    readonly name: string = "緑一色";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const greenNums = new Set([20, 21, 22, 24, 26, 33]);
        const allTiles = [
            ...context.hais.toArray(),
            ...context.melds.toArray().flatMap(m => m.getHais())
        ];
        return allTiles.every(h => greenNums.has(h.getId()));
    }
}