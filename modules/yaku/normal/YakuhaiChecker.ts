import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { IMentsu } from '../../domain/IMentsu.js';
import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';

export class YakuhaiChecker extends YakuCheckerBase {
    protected yakuName: string;
    private targetHai: number;

    constructor(context: YakuContext, targetHai: number, yakuName: string) {
        super(context);
        this.targetHai = targetHai;
        this.yakuName = yakuName;
        this.hanMenzen = 1;
        this.hanFuro = 1;
    }

    protected isSatisfied(): boolean {
        const allMentsu: readonly IMentsu[] = new MentsuAnalyzer(this.context.block.toArray(), this.context.melds.toArray()).getAll();
        return allMentsu.some(mentsu => mentsu.isKotsuOrKantsu() && mentsu.containsHai(this.targetHai));
    }
}