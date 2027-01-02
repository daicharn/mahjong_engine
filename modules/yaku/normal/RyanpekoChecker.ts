import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';


export class RyanpekoChecker implements IYakuChecker {
    readonly name: string = "二盃口";
    readonly hanMenzen: number = 3;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        if (!context.isMenzen()) return false;
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        return analyzer.countSameShuntsuGroups() === 2;
    }
}