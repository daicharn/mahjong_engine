import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { BlockType } from '../../domain/MahjongConsts.js';

export class KokushiChecker extends YakuCheckerBase{
    protected yakuName: string = "国士無双";

    protected isSatisfied(): boolean {
        if(!this.context.isMenzen()) return false;
        return this.context.block.toArray().some(b => b.getType() === BlockType.KOKUSHI);
    }

    public isKokushi(): boolean {
        return this.isSatisfied();
    }
}