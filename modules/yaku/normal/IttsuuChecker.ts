import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class IttsuuChecker implements IYakuChecker {
    readonly name: string = "一気通貫";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 1;

    check(context: YakuContext): boolean {
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        const shuntsuGroups = analyzer.getGroupsMentsu(
            (m) => m.isShuntsu(),
            (m) => m.minHai.type.toString()
        );

        for (const group of shuntsuGroups.values()) {
            const hai123 = group.some(m => m.minHai.num === 1 && m.maxHai.num === 3);
            const hai456 = group.some(m => m.minHai.num === 4 && m.maxHai.num === 6);
            const hai789 = group.some(m => m.minHai.num === 7 && m.maxHai.num === 9);

            if (hai123 && hai456 && hai789) return true;
        }

        return false;
    }
}