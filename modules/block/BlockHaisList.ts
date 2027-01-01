import { BlockHais } from './BlockHais.js';
import { BlockType, MachiType } from '../domain/MahjongConsts.js';

export class BlockHaisList {
    private readonly blocks: BlockHais[] = [];

    constructor(blocks: BlockHais[] = []) {
        this.blocks = blocks;
    }

    push(b: BlockHais) {
        this.blocks.push(b);
    }
    pop() {
        return this.blocks.pop();
    }

    countByType(type: BlockType): number {
        return this.blocks.filter(b => b.getType() == type).length;
    }

    isStandardHand(mentsu: number) {
        return this.countByType(BlockType.JANTO) === 1 && (this.countByType(BlockType.KOTSU) + this.countByType(BlockType.SHUNTSU)) === mentsu;
    }

    blockToString(): string {
        return this.blocks.map(b => `[${b.getHais().map(h => h.getId()).join(",")}]`).join(",");
    }

    sorted(): BlockHaisList {
        const copied = [...this.blocks].sort((a, b) => {
            //JANTOのみを先頭に移動する
            if (a.getType() === BlockType.JANTO && b.getType() !== BlockType.JANTO) return -1;
            if (b.getType() === BlockType.JANTO && a.getType() !== BlockType.JANTO) return 1;

            //JANTO以外は辞書順でソート
            const aIds = a.getHais().map(h => h.getId()).sort((x, y) => x - y);
            const bIds = b.getHais().map(h => h.getId()).sort((x, y) => x - y);

            const len = Math.min(aIds.length, bIds.length);
            for (let i = 0; i < len; i++) {
                const diff = aIds[i] - bIds[i];
                if (diff !== 0) return diff;
            }

            return aIds.length - bIds.length;
        });

        return new BlockHaisList(copied);
    }

    private calcShuntsuMachiType(block: BlockHais, haiId: number): MachiType {
        const minId = block.minHai.getId()
        const distance = haiId - minId;

        const isPenchan = (distance === 0 && block.minHai.num === 7) || (distance === 2 && block.minHai.num === 1);
        if (isPenchan) return MachiType.PENCHAN;
        if (distance === 1) return MachiType.KANCHAN;

        return MachiType.RYANMEN;
    }

    calcMachiType(haiId: number): Map<MachiType, BlockHais> {
        const machiTypeSet = new Map<MachiType, BlockHais>();
        for (const block of this.blocks) {
            if (!block.containsHai(haiId)) continue;

            switch (block.getType()) {

                case BlockType.JANTO:
                    machiTypeSet.set(MachiType.TANKI, block);
                    break;

                case BlockType.KOTSU:
                    machiTypeSet.set(MachiType.SHANPON, block);
                    break;

                case BlockType.SHUNTSU:
                    machiTypeSet.set(this.calcShuntsuMachiType(block, haiId), block);
                    break;
            }
        }
        return machiTypeSet;
    }

    toArray(): readonly BlockHais[] {
        return this.blocks;
    }

    clone(): BlockHaisList {
        return new BlockHaisList(this.blocks.map(b => b.clone()));
    }

    get length() {
        return this.blocks.length;
    }
}