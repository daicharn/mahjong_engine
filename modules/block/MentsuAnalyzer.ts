import { IMentsu } from '../domain/IMentsu.js';
import { HaiType } from '../domain/MahjongConsts.js';
import { Wind } from '../domain/tileDefs.js';

export class MentsuAnalyzer {
    private readonly allMentsu: readonly IMentsu[];
    private readonly block: readonly IMentsu[];
    private readonly melds: readonly IMentsu[];
    constructor(block: readonly IMentsu[], melds: readonly IMentsu[]){
        this.allMentsu = [...block, ...melds];
        this.block = block;
        this.melds = melds;
    }

    getAll(): readonly IMentsu[]{
        return this.allMentsu;
    }

    hasSingleWindMentsu(
        filter: (m: IMentsu) => boolean,
        requiredWind: Wind,
        forbiddenWind: Wind
    ): boolean {
        return this.allMentsu.some(m => filter(m) && m.isSingleWind(requiredWind) && !m.isSingleWind(forbiddenWind));
    }

    hasDoubleWindMentsu(
        filter: (m: IMentsu) => boolean,
        playerWind: Wind,
        roundWind: Wind
    ): boolean {
        return this.allMentsu.some(m => filter(m) && m.isDoubleWind(playerWind, roundWind));
    }

    hasYakuhaiMentsu(
        filter: (m: IMentsu) => boolean,
        playerWind: Wind,
        roundWind: Wind
    ): boolean {
        return this.allMentsu.some(m => filter(m) && m.isYakuhai(playerWind, roundWind));
    }

    getGroupsMentsu(
        filter: (m: IMentsu) => boolean,
        keySelector: (m: IMentsu) => string
    ): Map<string, IMentsu[]> {
        const mentsuList: readonly IMentsu[] = new MentsuAnalyzer(this.block, this.melds).getAll();
        const filteredMentsu = mentsuList.filter(filter);
        const groups = new Map<string, IMentsu[]>();
        for (const mentsu of filteredMentsu) {
            const key = keySelector(mentsu);
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key)?.push(mentsu);
        }
        return groups;
    }

    private hasThreeTypesInGroups(groups: Map<string, IMentsu[]>): boolean {
        for (const group of groups.values()) {
            const types = new Set(group.map(m => m.minHai.type));
            if (types.has(HaiType.MANZU) && types.has(HaiType.PINZU) && types.has(HaiType.SOUZU)) return true;
        }
        return false;
    }

    checkSanshoku(
        filter: (m: IMentsu) => boolean
    ): boolean {
        const groups = this.getGroupsMentsu(filter, (m) => `${m.minHai.num}-${m.maxHai.num}`);
        return this.hasThreeTypesInGroups(groups);
    }

    countSameShuntsuGroups(): number {
        const groups = this.getGroupsMentsu(
            (m) => m.isShuntsu(),
            (m) => `${m.minHai.getId()}-${m.maxHai.getId()}`
        );
        let count = 0;
        for (const group of groups.values()) {
            if (group.length >= 2) {
                count += Math.floor(group.length / 2);
            }
        }
        return count;
    }
}