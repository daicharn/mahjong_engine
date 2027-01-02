import { IYakuChecker } from '../IYakuChecker.js';
import { YakuContext } from '../YakuContext.js';


export class MenzenTsumoChecker implements IYakuChecker {
    readonly name: string = "門前清自摸和";
    readonly hanMenzen: number = 1;
    readonly hanFuro: number = 0;

    check(context: YakuContext): boolean {
        return context.isMenzen() && context.ctx.isTsumo;
    }
}