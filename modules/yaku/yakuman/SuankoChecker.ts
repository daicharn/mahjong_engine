import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class SuankoChecker implements IYakuChecker {
    readonly name: string = "四暗刻";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        if (!context.isMenzen()) return false;
        return context.countAnko() === 4;
    }
}