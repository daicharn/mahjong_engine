import { Hais } from "../../modules";
import { UkeireCalculator } from "../../modules/efficiency/UkeireCalculator";
import { UkeireDetail } from "../../modules/efficiency/UkeireDetail";
import { UkeireCase } from "../_helpers/testConsts";
import { casesNoSpecial } from "./nospecial";
import { casesAll } from "./all";

const testcases: Map<string, UkeireCase[]> = new Map();
testcases.set("七対子国士なし", casesNoSpecial);
testcases.set("七対子国士あり", casesAll);

testcases.forEach((value, key) => {
    describe(key, () => {
        test.each(value)('$name', ({haiNum, includeSpecial, expected}) => {
            const hais: Hais = Hais.fromIds(haiNum);
            const ukeireCalculator = new UkeireCalculator(hais);
            const ukeire: UkeireDetail[] = includeSpecial
                ? ukeireCalculator.calcSpecial()
                : ukeireCalculator.calcNormal(); 
            const results = ukeire.map(detail => detail.hai);
            expect(results).toEqual(expected);
        });
    });
});