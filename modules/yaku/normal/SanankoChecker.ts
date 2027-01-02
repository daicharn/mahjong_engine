import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class SanankoChecker implements IYakuChecker {
    readonly name: string = "三暗刻";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 2;

    check(context: YakuContext): boolean {
        return context.countAnko() === 3;
    }
}