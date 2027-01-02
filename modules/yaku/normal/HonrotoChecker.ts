import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { IMentsu } from '../../domain/IMentsu.js';

export class HonrotoChecker implements IYakuChecker {
    readonly name: string = "混老頭";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        const allMentsu: readonly IMentsu[] = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray()).getAll();
        const allYaochu = allMentsu.every(mentsu => (mentsu.hasRoutouHai() || mentsu.hasJihai()));
        const allNotShuntsu = allMentsu.every(mentsu => !mentsu.isShuntsu());
        return allYaochu && allNotShuntsu;
    }
}