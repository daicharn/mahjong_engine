import { MentsuAnalyzer } from '../../block/MentsuAnalyzer.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { BlockHais } from '../../block/BlockHais.js';
import { MachiType } from '../../domain/MahjongConsts.js';

export class PinfuChecker implements IYakuChecker {
    readonly name: string = "平和";
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        const analyzer = new MentsuAnalyzer(context.block.toArray(), context.melds.toArray());
        const pw = context.ctx.playerWind;
        const rw = context.ctx.roundWind;
        if (!context.isMenzen()) return false;
        if (analyzer.hasYakuhaiMentsu(m => m instanceof BlockHais && m.isJanto(), pw, rw)) return false;
        if (!analyzer.getAll().every(m => m.isShuntsu() || (m instanceof BlockHais && m.isJanto()))) return false;
        if (!context.block.calcMachiType(context.ctx.agariHai.getId()).has(MachiType.RYANMEN)) return false;

        return true;
    }
}