import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { HaiType } from '../../domain/MahjongConsts.js';

export class HonitsuChecker implements IYakuChecker {
    readonly name: string = "混一色";
    readonly hanMenzen: number = 3;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        const allTiles = context.allTiles;
        const suits = new Set(allTiles.map(h => h.type));
        return suits.size === 2 && suits.has(HaiType.JIHAI);
    }
}