import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';

export class IipekoChecker extends YakuCheckerBase{
    protected yakuName: string = "一盃口";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 1;
    }

    protected isSatisfied(): boolean {
        if(!this.context.isMenzen()) return false;
        const analyzer = new MentsuAnalyzer(this.context.block.toArray(), this.context.melds.toArray());
        return analyzer.countSameShuntsuGroups() === 1;
    }
}