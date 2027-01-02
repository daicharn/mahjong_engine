import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class TsuisoChecker implements IYakuChecker {
    readonly name: string = "字一色";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const allTiles = context.allTiles;
        return allTiles.every(h => h.isJihai());
    }
}