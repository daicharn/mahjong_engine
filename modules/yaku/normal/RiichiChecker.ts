import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';


export class RiichiChecker implements IYakuChecker {
    readonly name: string = "立直";
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        if (!context.isMenzen()) return false;
        return context.ctx.riichi;
    }
}