import { IYakuChecker } from '../IYakuChecker.js';
import { ChinitsuChecker } from '../normal/ChinitsuChecker.js';
import { YakuContext } from '../YakuContext.js';

export class ChurenChecker implements IYakuChecker {
    readonly name: string = "九蓮宝燈";
    readonly hanMenzen: number = 13;
    readonly hanFuro: number = 13;
    readonly isYakuman: boolean = true;

    check(context: YakuContext): boolean {
        const isChinitsu = new ChinitsuChecker().check(context);
        if (!isChinitsu) return false;
        if (!context.isMenzen()) return false;

        const count = new Array(9).fill(0);
        const hais = context.hais.toArray().map(h => h.clone());
        hais.forEach(h => count[h.num - 1]++);

        //1と9は3枚以上
        const hasEnoughTerminals = count[0] >= 3 && count[8] >= 3;
        if (!hasEnoughTerminals) return false;
        //2から8は1枚以上
        for (let i = 1; i <= 7; i++) {
            if (count[i] < 1) return false;
        }

        return true;
    }
}