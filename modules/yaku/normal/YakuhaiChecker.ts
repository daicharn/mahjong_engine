import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { IMentsu } from '../../domain/IMentsu.js';
import { Hai } from '../../domain/Hai.js';

export class YakuhaiChecker implements IYakuChecker {
    readonly name: string;
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 1;
    private targetHai: Hai;

    constructor(targetHai: Hai, yakuName: string) {
        this.targetHai = targetHai;
        this.name = yakuName;
    }

    check(context: YakuContext): boolean {
        const allMentsu: readonly IMentsu[] = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray()).getAll();
        return allMentsu.some(mentsu => mentsu.isKotsuOrKantsu() && mentsu.containsHai(this.targetHai.getId()));
    }
}