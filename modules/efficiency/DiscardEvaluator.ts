import { Hai } from "../domain/Hai.js";
import { Hais } from "../domain/Hais.js";
import { ShantenCalculator } from "../machi/ShantenCalculator.js";
import { DiscardDetail } from "./DiscardDetail.js";
import { UkeireCalculator } from "./UkeireCalculator.js";

export class DiscardEvaluator {
    private readonly hais: Hais;

    constructor(hais: Hais) {
        this.hais = hais;
    }

    private evaluate(includeSpecial: boolean): DiscardDetail[] {
        const candidates: {
            hai: Hai;
            newHais: Hais;
            shanten: number;
        }[] = [];

        const uniqueHais = this.hais.getUniqueHais();
        for (const hai of uniqueHais) {
            const newHais = this.hais.removeAt(hai);
            const calculator = new ShantenCalculator(newHais);
            const shanten = includeSpecial ? calculator.calculate() : calculator.calculateNormal();
            candidates.push({ hai, newHais, shanten });
        }

        return candidates
            .map(c => {
                const ukeireCalculator = new UkeireCalculator(c.newHais, c.shanten);
                const ukeire = includeSpecial
                    ? ukeireCalculator.calcSpecial(c.hai)
                    : ukeireCalculator.calcNormal(c.hai);

                const ukeireCount = ukeire.reduce((sum, detail) => sum + detail.count, 0);

                return new DiscardDetail(c.hai.getId(), c.shanten, ukeireCount, ukeire);
            })
            .sort((a, b) => b.ukeireCount - a.ukeireCount);

    }

    evalNormal(): DiscardDetail[] {
        return this.evaluate(false);
    }
    evalSpecial(): DiscardDetail[] {
        return this.evaluate(true);
    }
}