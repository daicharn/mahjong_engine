import { YakuContext } from '../YakuContext.js';
import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class SankantsuChecker extends YakuCheckerBase{
    protected yakuName: string = "三槓子";

    constructor(context: YakuContext){
        super(context);
        this.hanMenzen = 2;
        this.hanFuro = 2;
    }
    
    protected isSatisfied(): boolean {
        return this.context.countKantsu() === 3;
    }
}