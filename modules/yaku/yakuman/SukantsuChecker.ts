import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class SukantsuChecker implements IYakuChecker {
    readonly name: string = "四槓子";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        return context.countKantsu() === 4;
    }
}