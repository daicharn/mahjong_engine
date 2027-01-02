import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { IMentsu } from '../../domain/IMentsu.js';

export class JunchanChecker implements IYakuChecker {
    readonly name: string = "純全帯么九";
    readonly hanMenzen: number = 3;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        const allMentsu: readonly IMentsu[] = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray()).getAll();
        return allMentsu.every(mentsu => mentsu.hasRoutouHai());
    }
}