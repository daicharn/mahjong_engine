import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ToitoiChecker implements IYakuChecker {
    readonly name: string = "対々和";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        return context.countKotsu() === 4;
    }
}