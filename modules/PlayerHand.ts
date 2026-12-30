import { Hai } from './Hai.js';
import { MeldType } from './MahjongConsts.js';
import { Hais } from './Hais.js';
import { Melds } from './Melds.js';

export class PlayerHand {
    private readonly hais: Hais;
    private readonly melds: Melds;

    constructor(hais: Hais, melds: Melds) {
        this.hais = hais;
        this.melds = melds;
    }

    getTehai(): Hais {
        return this.hais;
    }

    getFuro(): Melds {
        return this.melds;
    }

    isMenzen() {
        return this.melds.toArray().every(meld => meld.getType() === MeldType.ANKAN);
    }

    getAllTiles(): Hai[] {
        const haisArray = this.hais.toArray();
        const meldHais = this.melds.toArray().flatMap(m => m.getHais());
        return [...haisArray, ...meldHais];
    }

}