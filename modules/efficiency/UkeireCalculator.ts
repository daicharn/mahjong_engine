import { Hai } from "../domain/Hai.js";
import { HaiCandidateGenerator } from "../machi/HaiCandidateGenerator.js";
import { Hais } from "../domain/Hais.js";
import { PAI_TYPE_NUM } from "../domain/MahjongConsts.js";
import { ShantenCalculator } from "../machi/ShantenCalculator.js";
import { UkeireDetail } from "./UkeireDetail.js";

export class UkeireCalculator {
    private readonly hais: Hais;
    private readonly currentShanten?: number;

    constructor(hais: Hais, currentShanten?: number) {
        this.hais = hais.sorted();
        this.currentShanten = currentShanten;
    }

    private calcShanten(hais: Hais, includeSpecial: boolean): number {
        const calculator = new ShantenCalculator(hais);

        return includeSpecial ? calculator.calculate() : calculator.calculateNormal();
    }

    private calculate(includeSpecial: boolean, discardHai?: Hai): UkeireDetail[] {
        const counts: number[] = new Array(PAI_TYPE_NUM).fill(0);
        this.hais.toArray().forEach(h => counts[h.getId() - 1]++);
        const currentShanten = this.currentShanten ?? this.calcShanten(this.hais, includeSpecial);
        const generator = new HaiCandidateGenerator(this.hais, 2);
        const tiles = includeSpecial ? generator.calcSpecial() : generator.calcNormal();
        const details: UkeireDetail[] = [];
        for (const tile of tiles) {
            let remaining = 4 - counts[tile.getId() - 1]
            if (discardHai !== undefined && discardHai.equals(tile)) {
                remaining--;
                if (remaining < 0) continue;
            } else {
                if (remaining <= 0) continue;
            }

            const nextHais: Hais = this.hais.add(tile);
            const nextShanten: number = this.calcShanten(nextHais, includeSpecial);

            if (nextShanten < currentShanten) {
                details.push(new UkeireDetail(tile.getId(), remaining));
            }
        }

        return details;
    }

    calcNormal(discardHai?: Hai): UkeireDetail[] {
        return this.calculate(false, discardHai);
    }

    calcSpecial(discardHai?: Hai): UkeireDetail[] {
        return this.calculate(true, discardHai);
    }
}