import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class SankantsuChecker implements IYakuChecker {
    readonly name: string = "三槓子";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        return context.countKantsu() === 3;
    }
}