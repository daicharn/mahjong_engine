import { YakuContext } from "./YakuContext.js";

export interface IYakuChecker {
    readonly name: string;
    readonly hanMenzen: number;
    readonly hanFuro: number;
    readonly isYakuman?: boolean;

    check(context: YakuContext): boolean;
}