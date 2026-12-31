import { TensuuNumCase } from '../_helpers/testConsts';
import { TensuuCalculator } from "../../modules/tensuu/TensuuCalculator";
import { caseNum } from './tensuuNum';

const testcases: TensuuNumCase[] = [];
caseNum.forEach(casenum => testcases.push(casenum));

testcases.forEach(testcase => {
    describe(testcase.desc, () => {
        test(testcase.name, () => {
            const expected = TensuuCalculator.calcTensuu(testcase.honsuu, testcase.fusuu, testcase.isYakuman ?? false);
            expect(testcase.expected).toEqual(expected);
        });
    });
});