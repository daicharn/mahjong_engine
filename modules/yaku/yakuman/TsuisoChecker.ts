import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class TsuisoChecker extends YakuCheckerBase{
    protected yakuName: string = "字一色";

    protected isSatisfied(): boolean {
        const allTiles = this.context.allTiles;
        return allTiles.every(h => h.isJihai());
    }
}