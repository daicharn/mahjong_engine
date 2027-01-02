import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class TanyaoChecker implements IYakuChecker {
    readonly name: string = "断么九";
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 1;

    check(context: YakuContext): boolean {
        const allTiles = context.allTiles;
        return allTiles.every(h => h.isChuchanHai()) && (context.ctx.kuitan || context.isMenzen());
    }
}