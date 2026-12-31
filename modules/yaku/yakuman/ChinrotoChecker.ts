import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class ChinrotoChecker extends YakuCheckerBase{
    protected yakuName: string = "清老頭";

    protected isSatisfied(): boolean {
        const allTiles = this.context.allTiles;
        return allTiles.every(h => h.isRoutouHai());
    }
}