import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { Wind } from '../../domain/tileDefs.js';


export class KazehaiChecker implements IYakuChecker {
    readonly name: string;
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 1;
    private requiredWind: Wind;
    private forbiddenWind: Wind;

    constructor(yakuName: string, requiredWind: Wind, forbiddenWind: Wind) {
        this.name = `${yakuName}:${requiredWind.name}`;
        this.requiredWind = requiredWind;
        this.forbiddenWind = forbiddenWind;

    }

    check(context: YakuContext): boolean {
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        return analyzer.hasSingleWindMentsu(m => m.isKotsuOrKantsu(), this.requiredWind, this.forbiddenWind);
    }
}