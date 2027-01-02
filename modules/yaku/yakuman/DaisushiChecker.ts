import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class DaisushiChecker implements IYakuChecker {
    readonly name: string = "大四喜";
    readonly hanMenzen: number = 26;
    readonly hanFuro: number = 26;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const { foundTargets, mentsuCount, jantoCount } = context.countTargetBlocks([28, 29, 30, 31]);
        if (foundTargets.size !== 4) return false;
        return mentsuCount === 4 && jantoCount === 0;
    }
}