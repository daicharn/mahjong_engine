import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';
import { HaiType } from '../../domain/MahjongConsts.js';

export class HonitsuChecker extends YakuCheckerBase{
    protected yakuName: string = "混一色";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 3;
        this.hanFuro = 2;
    }

    protected isSatisfied(): boolean {
        const allTiles = this.context.allTiles;
        const suits = new Set(allTiles.map(h => h.type));
        return suits.size === 2 && suits.has(HaiType.JIHAI);   
    }
}