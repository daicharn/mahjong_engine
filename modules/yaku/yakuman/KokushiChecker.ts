import { BlockType } from '../../domain/MahjongConsts.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class KokushiChecker implements IYakuChecker {
    readonly name: string = "国士無双";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        if (!context.isMenzen()) return false;
        return context.block.toArray().some(b => b.getType() === BlockType.KOKUSHI);
    }
}