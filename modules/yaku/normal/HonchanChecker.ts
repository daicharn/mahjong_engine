import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { IMentsu } from '../../domain/IMentsu.js';

export class HonchanChecker implements IYakuChecker {
    readonly name: string = "混全帯么九";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 1;

    check(context: YakuContext): boolean {
        const allMentsu: readonly IMentsu[] = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray()).getAll();
        const allYaochu = allMentsu.every(mentsu => (mentsu.hasRoutouHai() || mentsu.hasJihai()));
        const hasShuntsu = allMentsu.some(mentsu => mentsu.isShuntsu());
        const hasJihai = allMentsu.some(mentsu => mentsu.hasJihai());

        return allYaochu && hasShuntsu && hasJihai;
    }
}