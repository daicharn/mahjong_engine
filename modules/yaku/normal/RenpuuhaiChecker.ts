import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { Wind } from '../../domain/tileDefs.js';

export class RenpuuhaiChecker implements IYakuChecker {
    readonly name: string;
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    constructor(playerWind: Wind) {
        this.name = `連風牌:${playerWind.name}`;
        this.hanMenzen = 2;
        this.hanFuro = 2;
    }

    check(context: YakuContext): boolean {
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        const pw = context.ctx.playerWind;
        const rw = context.ctx.roundWind;
        return analyzer.hasDoubleWindMentsu(m => m.isKotsuOrKantsu(), pw, rw);
    }
}