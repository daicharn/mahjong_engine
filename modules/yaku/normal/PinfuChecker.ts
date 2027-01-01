import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { BlockHais } from '../../block/BlockHais.js';
import { MachiType } from '../../domain/MahjongConsts.js';
import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';

export class PinfuChecker extends YakuCheckerBase{
    protected yakuName: string = "平和";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 1;
    }

    protected isSatisfied(): boolean {
        const analyzer = new MentsuAnalyzer(this.context.block.toArray(), this.context.melds.toArray());
        const pw = this.context.ctx.playerWind;
        const rw = this.context.ctx.roundWind;
        if(!this.context.isMenzen()) return false;
        if(analyzer.hasYakuhaiMentsu(m => m instanceof BlockHais && m.isJanto(), pw, rw)) return false;
        if(!analyzer.getAll().every(m => m.isShuntsu() || (m instanceof BlockHais && m.isJanto()))) return false;
        if(!this.context.block.calcMachiType(this.context.ctx.agariHai.getId()).has(MachiType.RYANMEN)) return false;
        
        return true;
    }
}