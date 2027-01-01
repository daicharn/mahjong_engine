import { PlayerHand } from '../domain/PlayerHand.js';
import { PlayerContext } from '../domain/PlayerContext.js';
import { BlockHaisList } from '../block/BlockHaisList.js';
import { Hais } from '../domain/Hais.js';
import { Melds } from '../domain/Melds.js';
import { BlockType, MeldType } from '../domain/MahjongConsts.js';
import { IMentsu } from '../domain/IMentsu.js';
import { MachiCalculator } from '../machi/MachiCalculator.js';
import { Hai } from '../domain/Hai.js';

export class YakuContext {
    readonly hand: PlayerHand;
    readonly block: BlockHaisList;
    readonly ctx: PlayerContext;

    constructor(hand: PlayerHand, ctx: PlayerContext, block: BlockHaisList) {
        this.hand = hand;
        this.ctx = ctx;
        this.block = block;
    }

    isMenzen(): boolean {
        return this.hand.isMenzen();
    }

    countAnko(): number {
        let ankoCount = 0;
        for (const blockhais of this.block.toArray()) {
            if (blockhais.getType() === BlockType.KOTSU) {
                //ロンであり刻子にアガリ牌が含まれている場合暗刻として認めない
                if (!this.ctx.isTsumo && blockhais.getHais().some(h => h.getId() == this.ctx.agariHai.getId())) continue;
                ankoCount++;
            }
        }
        for (const meld of this.melds.toArray()) {
            if (meld.getType() === MeldType.ANKAN) ankoCount++;
        }

        return ankoCount;
    }

    countKotsu(): number {
        let kotsuCount = 0;
        const allMentsu: IMentsu[] = [...this.block.toArray(), ...this.melds.toArray()];

        allMentsu.forEach(mentsu => {
            if (mentsu.isKotsuOrKantsu()) kotsuCount++;
        });

        return kotsuCount;
    }

    countKantsu(): number {
        let kantsuCount = 0;
        for (const meld of this.melds.toArray()) {
            if (meld.isKantsu()) kantsuCount++;
        }

        return kantsuCount;
    }

    countTargetBlocks(target: number[]) {
        const targetNums = new Set(target);
        const foundTargets = new Set<number>();
        let mentsuCount = 0;
        let jantoCount = 0;
        for (const blockhais of this.block.toArray()) {
            const id = blockhais.getHais()[0].getId();
            if (targetNums.has(id)) {
                foundTargets.add(id);
                if (blockhais.getType() === BlockType.KOTSU) mentsuCount++;
                if (blockhais.getType() === BlockType.JANTO) jantoCount++;
            }
        }

        for (const meld of this.melds.toArray()) {
            const id = meld.getHais()[0].getId();
            if (targetNums.has(id)) {
                if (meld.getType() !== MeldType.CHI) {
                    foundTargets.add(id);
                    mentsuCount++;
                }
            }
        }

        return { foundTargets, mentsuCount, jantoCount };
    }

    getHaisWithoutAgariHai(): Hais {
        const hais = this.hais
        const agariHai = this.ctx.agariHai;
        return hais.removeAt(agariHai);
    }

    calculateMachiCount(): number {
        const haisWithoutAgari = this.getHaisWithoutAgariHai();
        const machi = new MachiCalculator(haisWithoutAgari).calculate();
        return machi.length;
    }

    get allTiles(): Hai[] {
        return this.hand.getAllTiles();
    }

    get hais(): Hais {
        return this.hand.getTehai();
    }

    get melds(): Melds {
        return this.hand.getFuro();
    }
}