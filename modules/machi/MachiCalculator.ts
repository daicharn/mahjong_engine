import { Hai } from '../domain/Hai.js';
import { BlockDivider } from '../block/BlockDivider.js';
import { HaiCandidateGenerator } from './HaiCandidateGenerator.js';
import { Hais } from '../domain/Hais.js';

export class MachiCalculator{
    private readonly hais: Hais;

    constructor(hais: Hais){
        this.hais = hais.sorted();
    }

    calculate(): Hai[] {
        const machi: Hai[] = [];
        const candidateHai: Hai[] = new HaiCandidateGenerator(this.hais, 1, true).calculate();

        for(const hai of candidateHai){
            const newHais = this.hais.add(hai);
            const divided = new BlockDivider(newHais).divide();
            if(divided.length > 0){
                machi.push(hai);
            }
        }

        return machi;
    }
}