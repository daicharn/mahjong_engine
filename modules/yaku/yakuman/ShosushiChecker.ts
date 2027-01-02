import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ShosushiChecker implements IYakuChecker {
    readonly name: string = "小四喜";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const { foundTargets, mentsuCount, jantoCount } = context.countTargetBlocks([28, 29, 30, 31]);
        if (foundTargets.size !== 4) return false;
        return mentsuCount === 3 && jantoCount === 1;
    }
}