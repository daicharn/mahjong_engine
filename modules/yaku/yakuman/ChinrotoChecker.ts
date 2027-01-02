import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ChinrotoChecker implements IYakuChecker {
    readonly name: string = "清老頭";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const allTiles = context.allTiles;
        return allTiles.every(h => h.isRoutouHai());
    }
}