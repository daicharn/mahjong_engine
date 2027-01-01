import { Meld } from "./Meld.js";

export class Melds {
    private readonly melds: Meld[];

    constructor(melds: readonly Meld[] = []) {
        this.melds = [...melds];
    }

    static fromMeld(meld: readonly Meld[]): Melds {
        return new Melds(meld);
    }

    toArray(): Meld[] {
        return [...this.melds];
    }

    get length() {
        return this.melds.length;
    }
}