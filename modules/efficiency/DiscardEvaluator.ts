import { Hai } from "../domain/Hai.js";
import { Hais } from "../domain/Hais.js";
import { ShantenCalculator } from "../machi/ShantenCalculator.js";
import { DiscardDetail } from "./DiscardDetail.js";
import { UkeireCalculator } from "./UkeireCalculator.js";

export class DiscardEvaluator{
    private readonly hais: Hais;
    private readonly includeSpecial: boolean;

    constructor(hais: Hais, includeSpecial: boolean){
        this.hais = hais;
        this.includeSpecial = includeSpecial;
    }

    private calcShanten(hais: Hais): number {
        const calculator = new ShantenCalculator(hais);

        return this.includeSpecial
            ? calculator.calculate()
            : calculator.calculateNormal();
    }

    evaluate(): DiscardDetail[]{
        const candidates: {
            hai: Hai;
            hand: Hais;
            shanten: number;
        }[] = [];

        const uniqueHais = this.hais.getUniqueHais();
        for(const hai of uniqueHais){
            const hand = this.hais.removeAt(hai)
            const shanten = this.calcShanten(hand);
            candidates.push({hai, hand, shanten});
        }

        return candidates
            .map(c => {
                const ukeire = new UkeireCalculator(
                    c.hand,
                    this.includeSpecial,
                    c.shanten
                ).calculate(c.hai);
                
                const ukeireCount = ukeire.reduce((sum, detail) => sum + detail.count, 0);

                return new DiscardDetail(c.hai.getId(), c.shanten, ukeireCount, ukeire);
            })
            .sort((a, b) => b.ukeireCount - a.ukeireCount);

    }
}