import { UkeireCase } from "../_helpers/testConsts";

export const casesAll: UkeireCase[] = [
  {
    name: "shanten_3_1",
    haiNum: [1,9,10,18,19,27,28,28,28,29,29,29,30],
    includeSpecial: true,
    expected: [31,32,33,34]
  },
  {
    name: "shanten_1_1",
    haiNum: [1,1,1,4,4,7,7,11,11,13,13,21,21],
    includeSpecial: true,
    expected: [2,3,5,6,8,9,10,12,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,34]
  },
];