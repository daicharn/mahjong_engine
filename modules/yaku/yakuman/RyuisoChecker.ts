import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class RyuisoChecker extends YakuCheckerBase{
    protected yakuName: string = "緑一色";
    
    protected isSatisfied(): boolean {
        const greenNums = new Set([20, 21, 22, 24, 26, 33]);

        const allTiles = [
            ...this.context.hais.toArray(),
            ...this.context.melds.toArray().flatMap(m => m.getHais())
        ];

        return allTiles.every(h => greenNums.has(h.getId()));
    }
}