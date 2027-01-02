import { YakuContext } from '../YakuContext.js';
import { KokushiChecker } from './KokushiChecker.js';
import { IYakuChecker } from '../IYakuChecker.js';

export class Kokushi13Checker implements IYakuChecker {
    readonly name: string = "国士無双13面待ち";
    readonly hanMenzen: number = 26;
    readonly hanFuro: number = 26;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const requiredMachiCount = 13;
        const isKokushi = new KokushiChecker().check(context);
        if (!isKokushi) return false;
        return context.calculateMachiCount() === requiredMachiCount;
    }
}