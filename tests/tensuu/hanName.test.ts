import { hanNameCase } from "../_helpers/testConsts";
import { casesHanName } from './hanName';
import { BlockHaisList, Hai, Hais, Melds, PlayerContext, PlayerHand, ScoreResolver, TILE, YakuContext } from "../../modules";
import { YakuDetails } from "../../modules/yaku/YakuDetails";

const testcases: hanNameCase[] = casesHanName;

testcases.forEach(testcase => {
    describe(testcase.desc, () => {
        test(testcase.name, () => {
            const contextStub = new YakuContext(
                new PlayerHand(new Hais([]), new Melds([])),
                new PlayerContext({agariHai: new Hai(TILE.BACK), isTsumo: false, playerWind: TILE.WIND.EAST, roundWind: TILE.WIND.EAST}),
                new BlockHaisList());
            const result = new ScoreResolver(contextStub, new YakuDetails()).hanName(testcase.han, testcase.isYakuman);
            expect(result).toEqual(testcase.expected);
        });
    });
});