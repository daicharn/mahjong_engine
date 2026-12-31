import { DiscardDetail } from "../../modules";
import { UkeireDetail } from "../../modules/efficiency/UkeireDetail";
import { DiscardCase } from "../_helpers/testConsts";

const discard = (
    hai: number,
    shanten: number,
    ukeireCount: number,
    ukeireDetails: [number, number][]
) => new DiscardDetail(
    hai,
    shanten,
    ukeireCount,
    ukeireDetails.map(([hai, count]) => new UkeireDetail(hai, count))
);

export const casesNormalDiscard: DiscardCase[] = [
    {
        name: "agari_1",
        hais: [1, 1, 2, 2, 3, 3, 4, 4, 4, 4, 5, 6, 7, 7],
        expected: [
            discard(6, 0, 5, [[3, 2], [6, 3]]),
            discard(1, 0, 4, [[1, 2], [7, 2]]),
            discard(4, 0, 4, [[1, 2], [4, 0], [7, 2]]),
            discard(7, 0, 4, [[1, 2], [7, 2]]),
            discard(5, 0, 3, [[5, 3]]),
            discard(2, 0, 2, [[2, 2]]),
            discard(3, 0, 2, [[3, 2]]),
        ]
    },
    {
        name: "tenpai_1",
        hais: [1, 1, 2, 2, 3, 3, 4, 4, 4, 4, 5, 6, 7, 8],
        expected: [
            discard(6, 1, 22, [[1, 2], [2, 2], [3, 2], [5, 3], [6, 3], [7, 3], [8, 3], [9, 4]]),
            discard(1, 0, 17, [[2, 2], [3, 2], [5, 3], [6, 3], [8, 3], [9, 4]]),
            discard(4, 0, 15, [[3, 2], [5, 3], [6, 3], [8, 3], [9, 4]]),
            discard(8, 0, 5, [[1, 2], [7, 3]]),
            discard(3, 0, 4, [[1, 2], [2, 2]]),
            discard(7, 0, 3, [[8, 3]]),
            discard(2, 0, 2, [[1, 2]]),
            discard(5, 0, 2, [[1, 2]]),
        ]
    },
];