import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ShosangenChecker implements IYakuChecker {
    readonly name: string = "小三元";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        const { foundTargets, mentsuCount, jantoCount } = context.countTargetBlocks([32, 33, 34]);
        if (foundTargets.size !== 3) return false;
        return mentsuCount === 2 && jantoCount === 1;
    }
}