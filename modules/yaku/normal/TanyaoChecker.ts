import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class TanyaoChecker extends YakuCheckerBase{
    protected yakuName: string = "断么九";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 1;
        this.hanFuro = 1;
    }

    protected isSatisfied(): boolean {
        const allTiles = this.context.allTiles;
        return allTiles.every(h => h.isChuchanHai()) && (this.context.ctx.kuitan || this.context.isMenzen());
    }
}