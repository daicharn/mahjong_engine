import { DiscardDetail, Hai } from "../../modules";
import { IMentsu } from "../../modules/domain/IMentsu";
import { MachiType, MeldType, WinEvent } from "../../modules/domain/MahjongConsts";
import { TensuuResult } from "../../modules/tensuu/TensuuResult";
import { Wind } from "../../modules/domain/tileDefs";

export type FuSpec = {
    readonly name: string;
    readonly fu: number;
    readonly mentsu?: IMentsu;
    readonly machiType?: MachiType;
}

export type MeldSpec = {
    hai: number,
    type: MeldType;
};

export type TehaiCase<TExpected> = {
    name: string,
    desc: string,
    agariHai: number,
    isTsumo: boolean,
    melds: MeldSpec[],
    hais: number[],
    event?: WinEvent,
    playerWind?: Wind,
    roundWind?: Wind,
    riichi?: boolean,
    daburii?: boolean,
    ippatsu?: boolean,
    kuitan?: boolean,
    dora?: number,
    expected: TExpected
}

export type TensuuNumCase = {
    name: string,
    desc: string,
    honsuu: number,
    fusuu: number,
    isYakuman?: boolean,
    expected: TensuuResult;
}

export type hanNameCase = {
    name: string,
    desc: string,
    han: number,
    isYakuman: boolean,
    expected: string
}

export type UkeireCase = {
    name: string,
    haiNum: number[],
    includeSpecial: boolean,
    expected: number[]
}

export type DiscardCase = {
    name: string,
    hais: number[],
    expected: DiscardDetail[]
}

export type Score = {han: number, fuBasic: number, fuCeiled: number};