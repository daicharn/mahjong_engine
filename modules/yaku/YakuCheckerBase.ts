import { YakuContext } from './YakuContext.js';

export abstract class YakuCheckerBase {
    protected readonly context: YakuContext;
    protected hanMenzen: number;
    protected hanFuro: number;
    protected abstract yakuName: string;
    protected isYakuman: boolean;

    constructor(context: YakuContext) {
        this.context = context;
        this.hanMenzen = 13;
        this.hanFuro = 13;
        this.isYakuman = false;
    }

    protected abstract isSatisfied(): boolean;

    public check(): boolean {
        return this.isSatisfied();
    }

    public getHan(): number {
        return this.isMenzen() ? this.hanMenzen : this.hanFuro;
    }

    public getName(): string {
        return this.yakuName;
    }

    //面前かどうか
    protected isMenzen(): boolean {
        return this.context.hand.isMenzen();
    }
}