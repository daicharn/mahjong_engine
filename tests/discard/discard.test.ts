import { DiscardDetail, Hais } from "../../modules";
import { DiscardEvaluator } from "../../modules/efficiency/DiscardEvaluator";
import { casesNormalDiscard } from "./normal";
import { DiscardCase } from "../_helpers/testConsts";

//const haiNum = [1,1,2,2,3,3,4,5,6,10,11,12,13,28];
//const haiNum = [4,5,5,5,6,6,6,7,7,8,8,8,8,9];
//const haiNum = [2,3,3,3,4,5,5,5,6,6,7,7,8,9];
//const haiNum = [2,3,3,4,5,5,5,6,7,7,8,8,9,9];
//const haiNum = [1,9,10,18,19,27,28,28,28,29,29,29,30,30];
//const haiNum = [1,9,10,18,19,27,28,28,28,29,29,29,30,31];
//const haiNum = [1,1,2,2,5,5,10,10,12,12,12,15,16,17];
//const haiNum = [1,1,2,2,5,5,10,10,12,12,12,15,17,18];


const testcases: Map<string, DiscardCase[]> = new Map();
testcases.set("通常", casesNormalDiscard);

testcases.forEach((value, key) => {
    describe(key, () => {
        test.each(value)('$name', ({hais, expected}) => {
            const evaluator = new DiscardEvaluator(Hais.fromIds(hais))
            const results = evaluator.evalSpecial();
            expect(results).toEqual(expected);
        });
    });
});

const formatExpectedCord = (name: string, hais: number[], results: DiscardDetail[]): string => {
    const expectedLines = results.map(d => {
        const ukeireStr = d.ukeireDetails
            .map(u => `[${u.hai}, ${u.count}]`)
            .join(", ");
        return `            discard(${d.haiId}, ${d.shanten}, ${d.ukeireCount}, [${ukeireStr}]),`;
    });

    return `{
        name: "${name}",
        hais: [${hais.join(", ")}],
        expected: [
    ${expectedLines.join("\n")}
        ]
    },`;
};

const hais = [1,1,1,1,2,2,3,3,4,4,5,5,6,6];
const actualResults = new DiscardEvaluator(Hais.fromIds(hais)).evalSpecial();
//console.log(formatExpectedCord("tenpai_1", hais, actualResults));
 
/*
test("test_1", () => {
    const hais = haiNum.map(id => new Hai(id));
    const start = performance.now();
    const evaluator = new DiscardEvaluator(hais, false).evaluate();
    const end = performance.now() - start;
    console.table(
    evaluator.map(detail => ({
        discard: detail.haiId,
        shanten: detail.shanten,
        ukeireCount: detail.ukeireCount,
        ukeire: detail.ukeireDetails
            .map(u => `${u.hai}(${u.count})`)
            .join(", ")
        }))
    );
    console.log(`${Math.floor(end * 100) / 100}ms`);
});
*/