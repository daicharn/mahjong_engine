import { TensuuResult } from "../../modules/tensuu/TensuuResult";
import { TensuuNumCase } from "../_helpers/testConsts";

export const caseNum: TensuuNumCase[] = [
  {
    name: "hon1_fu30",
    desc: "1翻",
    honsuu: 1,
    fusuu: 30,
    expected: new TensuuResult(240, 1500, 1000, 500, {oya:500, ko:300})
  },
  {
    name: "hon1_fu40",
    desc: "1翻",
    honsuu: 1,
    fusuu: 40,
    expected: new TensuuResult(320, 2000, 1300, 700, {oya:700, ko:400})
  },
  {
    name: "hon1_fu50",
    desc: "1翻",
    honsuu: 1,
    fusuu: 50,
    expected: new TensuuResult(400, 2400, 1600, 800, {oya:800, ko:400})
  },
  {
    name: "hon1_fu60",
    desc: "1翻",
    honsuu: 1,
    fusuu: 60,
    expected: new TensuuResult(480, 2900, 2000, 1000, {oya:1000, ko:500})
  },
  {
    name: "hon1_fu70",
    desc: "1翻",
    honsuu: 1,
    fusuu: 70,
    expected: new TensuuResult(560, 3400, 2300, 1200, {oya:1200, ko:600})
  },
  {
    name: "hon1_fu80",
    desc: "1翻",
    honsuu: 1,
    fusuu: 80,
    expected: new TensuuResult(640, 3900, 2600, 1300, {oya:1300, ko:700})
  },
  {
    name: "hon1_fu90",
    desc: "1翻",
    honsuu: 1,
    fusuu: 90,
    expected: new TensuuResult(720, 4400, 2900, 1500, {oya:1500, ko:800})
  },
  {
    name: "hon1_fu100",
    desc: "1翻",
    honsuu: 1,
    fusuu: 100,
    expected: new TensuuResult(800, 4800, 3200, 1600, {oya:1600, ko:800})
  },
  {
    name: "hon1_fu110",
    desc: "1翻",
    honsuu: 1,
    fusuu: 110,
    expected: new TensuuResult(880, 5300, 3600, 1800, {oya:1800, ko:900})
  },
  {
    name: "hon2_fu20",
    desc: "2翻",
    honsuu: 2,
    fusuu: 20,
    expected: new TensuuResult(320, 2000, 1300, 700, {oya:700, ko:400})
  },
  {
    name: "hon2_fu25",
    desc: "2翻",
    honsuu: 2,
    fusuu: 25,
    expected: new TensuuResult(400, 2400, 1600, 800, {oya:800, ko:400})
  },
  {
    name: "hon2_fu30",
    desc: "2翻",
    honsuu: 2,
    fusuu: 30,
    expected: new TensuuResult(480, 2900, 2000, 1000, {oya:1000, ko:500})
  },
  {
    name: "hon2_fu40",
    desc: "2翻",
    honsuu: 2,
    fusuu: 40,
    expected: new TensuuResult(640, 3900, 2600, 1300, {oya:1300, ko:700})
  },
  {
    name: "hon2_fu50",
    desc: "2翻",
    honsuu: 2,
    fusuu: 50,
    expected: new TensuuResult(800, 4800, 3200, 1600, {oya:1600, ko:800})
  },
  {
    name: "hon2_fu60",
    desc: "2翻",
    honsuu: 2,
    fusuu: 60,
    expected: new TensuuResult(960, 5800, 3900, 2000, {oya:2000, ko:1000})
  },
  {
    name: "hon2_fu70",
    desc: "2翻",
    honsuu: 2,
    fusuu: 70,
    expected: new TensuuResult(1120, 6800, 4500, 2300, {oya:2300, ko:1200})
  },
  {
    name: "hon2_fu80",
    desc: "2翻",
    honsuu: 2,
    fusuu: 80,
    expected: new TensuuResult(1280, 7700, 5200, 2600, {oya:2600, ko:1300})
  },
  {
    name: "hon2_fu90",
    desc: "2翻",
    honsuu: 2,
    fusuu: 90,
    expected: new TensuuResult(1440, 8700, 5800, 2900, {oya:2900, ko:1500})
  },
  {
    name: "hon2_fu100",
    desc: "2翻",
    honsuu: 2,
    fusuu: 100,
    expected: new TensuuResult(1600, 9600, 6400, 3200, {oya:3200, ko:1600})
  },
  {
    name: "hon2_fu110",
    desc: "2翻",
    honsuu: 2,
    fusuu: 110,
    expected: new TensuuResult(1760, 10600, 7100, 3600, {oya:3600, ko:1800})
  },
  {
    name: "hon3_fu20",
    desc: "3翻",
    honsuu: 3,
    fusuu: 20,
    expected: new TensuuResult(640, 3900, 2600, 1300, {oya:1300, ko:700})
  },
  {
    name: "hon3_fu25",
    desc: "3翻",
    honsuu: 3,
    fusuu: 25,
    expected: new TensuuResult(800, 4800, 3200, 1600, {oya:1600, ko:800})
  },
  {
    name: "hon3_fu30",
    desc: "3翻",
    honsuu: 3,
    fusuu: 30,
    expected: new TensuuResult(960, 5800, 3900, 2000, {oya:2000, ko:1000})
  },
  {
    name: "hon3_fu40",
    desc: "3翻",
    honsuu: 3,
    fusuu: 40,
    expected: new TensuuResult(1280, 7700, 5200, 2600, {oya:2600, ko:1300})
  },
  {
    name: "hon3_fu50",
    desc: "3翻",
    honsuu: 3,
    fusuu: 50,
    expected: new TensuuResult(1600, 9600, 6400, 3200, {oya:3200, ko:1600})
  },
  {
    name: "hon3_fu60",
    desc: "3翻",
    honsuu: 3,
    fusuu: 60,
    expected: new TensuuResult(1920, 11600, 7700, 3900, {oya:3900, ko:2000})
  },
  {
    name: "hon3_fu70",
    desc: "3翻",
    honsuu: 3,
    fusuu: 70,
    expected: new TensuuResult(2000, 12000, 8000, 4000, {oya:4000, ko:2000})
  },
  {
    name: "hon4_fu20",
    desc: "4翻",
    honsuu: 4,
    fusuu: 20,
    expected: new TensuuResult(1280, 7700, 5200, 2600, {oya:2600, ko:1300})
  },
  {
    name: "hon4_fu25",
    desc: "4翻",
    honsuu: 4,
    fusuu: 25,
    expected: new TensuuResult(1600, 9600, 6400, 3200, {oya:3200, ko:1600})
  },
  {
    name: "hon4_fu30",
    desc: "4翻",
    honsuu: 4,
    fusuu: 30,
    expected: new TensuuResult(1920, 11600, 7700, 3900, {oya:3900, ko:2000})
  },
  {
    name: "hon4_fu40",
    desc: "4翻",
    honsuu: 4,
    fusuu: 40,
    expected: new TensuuResult(2000, 12000, 8000, 4000, {oya:4000, ko:2000})
  },
  {
    name: "hon5",
    desc: "5翻",
    honsuu: 5,
    fusuu: 20,
    expected: new TensuuResult(2000, 12000, 8000, 4000, {oya:4000, ko:2000})
  },
  {
    name: "hon6",
    desc: "6翻",
    honsuu: 6,
    fusuu: 20,
    expected: new TensuuResult(3000, 18000, 12000, 6000, {oya:6000, ko:3000})
  },
  {
    name: "hon7",
    desc: "7翻",
    honsuu: 7,
    fusuu: 20,
    expected: new TensuuResult(3000, 18000, 12000, 6000, {oya:6000, ko:3000})
  },
  {
    name: "hon8",
    desc: "8翻",
    honsuu: 8,
    fusuu: 20,
    expected: new TensuuResult(4000, 24000, 16000, 8000, {oya:8000, ko:4000})
  },
  {
    name: "hon9",
    desc: "9翻",
    honsuu: 9,
    fusuu: 20,
    expected: new TensuuResult(4000, 24000, 16000, 8000, {oya:8000, ko:4000})
  },
  {
    name: "hon10",
    desc: "10翻",
    honsuu: 10,
    fusuu: 20,
    expected: new TensuuResult(4000, 24000, 16000, 8000, {oya:8000, ko:4000})
  },
  {
    name: "hon11",
    desc: "11翻",
    honsuu: 11,
    fusuu: 20,
    expected: new TensuuResult(6000, 36000, 24000, 12000, {oya:12000, ko:6000})
  },
  {
    name: "hon12",
    desc: "12翻",
    honsuu: 12,
    fusuu: 20,
    expected: new TensuuResult(6000, 36000, 24000, 12000, {oya:12000, ko:6000})
  },
  {
    name: "hon13",
    desc: "13翻",
    honsuu: 13,
    fusuu: 20,
    expected: new TensuuResult(8000, 48000, 32000, 16000, {oya:16000, ko:8000})
  },
  {
    name: "hon13",
    desc: "13翻",
    honsuu: 13,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(8000, 48000, 32000, 16000, {oya:16000, ko:8000})
  },
  {
    name: "hon26",
    desc: "26翻",
    honsuu: 26,
    fusuu: 20,
    expected: new TensuuResult(8000, 48000, 32000, 16000, {oya:16000, ko:8000})
  },
  {
    name: "hon26",
    desc: "26翻",
    honsuu: 26,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(16000, 96000, 64000, 32000, {oya:32000, ko:16000})
  },
  {
    name: "hon39",
    desc: "39翻",
    honsuu: 39,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(24000, 144000, 96000, 48000, {oya:48000, ko:24000})
  },
  {
    name: "hon52",
    desc: "52翻",
    honsuu: 52,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(32000, 192000, 128000, 64000, {oya:64000, ko:32000})
  },
  {
    name: "hon65",
    desc: "65翻",
    honsuu: 65,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(40000, 240000, 160000, 80000, {oya:80000, ko:40000})
  },
  {
    name: "hon78",
    desc: "78翻",
    honsuu: 78,
    fusuu: 20,
    isYakuman: true,
    expected: new TensuuResult(48000, 288000, 192000, 96000, {oya:96000, ko:48000})
  },
];