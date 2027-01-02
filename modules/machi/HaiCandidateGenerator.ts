import { Hai } from "../domain/Hai.js";
import { Hais } from "../domain/Hais.js";
import { PAI_TYPE_NUM } from "../domain/MahjongConsts.js";
import { ShantenCalculator } from "./ShantenCalculator.js";

export class HaiCandidateGenerator {
    private readonly hais: Hais;
    private readonly distance: 1 | 2;

    constructor(hais: Hais, distance: 1 | 2) {
        this.hais = hais.sorted();
        this.distance = distance;
    }

    static generateAll() {
        return Array.from({ length: PAI_TYPE_NUM }, (_, i) => i + 1);
    }

    private calcCandidate(hais: Hais): Hai[] {
        const candidate = new Set<number>();

        for (const hai of hais.toArray()) {
            const id = hai.getId();
            candidate.add(id);

            if (hai.isNumberHai()) {
                const num = hai.num;

                for(let d = 1; d <= this.distance; d++) {
                    if (num - d >= 1) candidate.add(id - d);
                    if (num + d <= 9) candidate.add(id + d);
                }
            }
        }
        return [...candidate].sort((a, b) => a - b).map(n => new Hai(n));
    }

    private genAllCandidates(): Hai[] {
        const candidate: Hai[] = [];

        for (let i = 1; i <= PAI_TYPE_NUM; i++) {
            candidate.push(new Hai(i));
        }

        return candidate;
    }

    calcNormal(): Hai[] {
        return this.calcCandidate(this.hais);
    }

    calcSpecial(): Hai[] {
        const shantenNormal = new ShantenCalculator(this.hais).calculateNormal();
        const shantenChitoitsu = new ShantenCalculator(this.hais).calculateChitoitsu();
        const shantenKokushi = new ShantenCalculator(this.hais).calculateKokushi();
        const isChitoitsu = shantenNormal >= shantenChitoitsu;
        const isKokushi = shantenNormal >= shantenKokushi;
        const candidate: Hai[] = isChitoitsu || isKokushi ? this.genAllCandidates() : this.calcCandidate(this.hais);

        return candidate;
    }
}