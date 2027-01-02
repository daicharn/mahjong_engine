import { WinEvent } from '../domain/MahjongConsts.js';
import { YakuContext } from './YakuContext.js';
import { YakuDetails } from './YakuDetails.js';
import { createYakumanCheckers } from './index.js';

export class YakumanChecker {
    protected readonly context: YakuContext;

    constructor(context: YakuContext) {
        this.context = context;
    }

    //役判定
    check(): YakuDetails {
        const excludes = [
            { main: "純正九蓮宝燈", sub: "九蓮宝燈" },
            { main: "四暗刻単騎", sub: "四暗刻" },
            { main: "国士無双13面待ち", sub: "国士無双" },
        ];
        const yakuDetails: YakuDetails = new YakuDetails();
        if (this.context.ctx.event === WinEvent.TENHO) yakuDetails.add("天和", 13, true);
        if (this.context.ctx.event === WinEvent.CHIHO) yakuDetails.add("地和", 13, true);


        for(const checker of createYakumanCheckers()) {
            if(checker.check(this.context)) {
                yakuDetails.add(
                    checker.name,
                    this.context.isMenzen() ? checker.hanMenzen : checker.hanFuro,
                    true
                );
            }
        }

        for (const { main, sub } of excludes) {
            if (yakuDetails.has(main)) yakuDetails.delete(sub);
        }

        return yakuDetails;
    }
}