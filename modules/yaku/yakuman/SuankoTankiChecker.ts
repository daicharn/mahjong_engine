import { BlockType } from '../../domain/MahjongConsts.js';
import { SuankoChecker } from './SuankoChecker.js';
import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';


export class SuankoTankiChecker implements IYakuChecker {
    readonly name: string = "四暗刻単騎";
    readonly hanMenzen: number = 26;
    readonly hanFuro: number = 26;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const isSuanko = new SuankoChecker().check(context);
        if(!isSuanko) return false;

        for(const blockhais of context.block.toArray()){
            if(blockhais.getType() === BlockType.JANTO){
                if(blockhais.getHais().some(h => h.getId() == context.ctx.agariHai.getId())) return true;
            }
        }

        return false;
    }
}