import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { BlockType } from '../../domain/MahjongConsts.js';

export class ChitoitsuChecker extends YakuCheckerBase{
    protected yakuName: string = "七対子";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 2;
    }

    protected isSatisfied(): boolean {
        if(!this.context.isMenzen()) return false;

        return this.context.block.toArray().length === 7 
            && this.context.block.toArray().every(block => block.getType() ===  BlockType.CHITOI);
    }
}