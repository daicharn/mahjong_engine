import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';


export class DaburiiChecker implements IYakuChecker {
    readonly name: string = "ダブル立直";
    readonly hanMenzen: number = 2;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        if(!context.isMenzen()) return false;
        return context.ctx.daburii;
    }
}