import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';
import { BlockType } from '../../domain/MahjongConsts.js';


export class ChitoitsuChecker implements IYakuChecker {
    readonly name: string = "七対子";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        if(!context.isMenzen()) return false;
        return context.block.toArray().length === 7 
            && context.block.toArray().every(block => block.getType() ===  BlockType.CHITOI);
    }
}