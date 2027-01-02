import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class DaisangenChecker implements IYakuChecker {
    readonly name: string = "大三元";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const { foundTargets, mentsuCount, jantoCount } = context.countTargetBlocks([32, 33, 34]);
        if (foundTargets.size !== 3) return false;
        return mentsuCount === 3 && jantoCount === 0;
    }
}