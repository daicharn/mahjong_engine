import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class SanshokuChecker implements IYakuChecker {
    readonly name: string = "三色同順";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 1;

    check(context: YakuContext): boolean {
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        return analyzer.checkSanshoku(m => m.isShuntsu());
    }
}