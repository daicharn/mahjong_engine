import { YakuCheckerBase } from '../YakuCheckerBase.js';

export class SuankoChecker extends YakuCheckerBase{
    protected yakuName: string = "四暗刻";

    protected isSatisfied(): boolean {
        if(!this.context.isMenzen()) return false;
        return this.context.countAnko() === 4;
    }

    public isSuanko(): boolean {
        return this.isSatisfied();
    }
}