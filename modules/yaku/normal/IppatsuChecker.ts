import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class IppatsuChecker implements IYakuChecker {
    readonly name: string = "一発";
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        return context.isMenzen() && context.ctx.ippatsu;
    }
}