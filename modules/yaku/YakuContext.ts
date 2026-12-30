import { PlayerHand } from '../PlayerHand.js';
import { PlayerContext } from '../PlayerContext.js';
import { BlockHaisList } from '../BlockHaisList.js';
import { Hais } from '../Hais.js';
import { Melds } from '../Melds.js';

export class YakuContext {
    readonly hand: PlayerHand;
    readonly block: BlockHaisList;
    readonly ctx: PlayerContext;

    constructor(hand: PlayerHand, ctx: PlayerContext, block: BlockHaisList){
        this.hand = hand;
        this.ctx = ctx;
        this.block = block;
    }

    get hais(): Hais{
        return this.hand.getTehai();
    }

    get melds(): Melds{
        return this.hand.getFuro();
    }
}