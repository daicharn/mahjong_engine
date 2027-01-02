import { YakuContext } from '../YakuContext.js';
import { ChurenChecker } from './ChurenChecker.js';
import { IYakuChecker } from '../IYakuChecker.js';

export class Churen9Checker implements IYakuChecker {
    readonly name: string = "純正九蓮宝燈";
    readonly hanMenzen: number = 26;
    readonly hanFuro: number = 26;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const requiredMachiCount = 9;
        const isChuren = new ChurenChecker().check(context);
        if (!isChuren) return false;
        return context.calculateMachiCount() === requiredMachiCount;
    }
}