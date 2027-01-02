import { WinEvent } from '../domain/MahjongConsts.js';
import { YakuContext } from './YakuContext.js';
import { YakuDetails } from './YakuDetails.js';
import { createNormalYakuCheckers } from './index.js';

export class NormalYakuChecker{
    protected readonly context: YakuContext;

    constructor(context: YakuContext){
        this.context = context;
    }

    //役判定
    check(): YakuDetails {
        const yakuDetails: YakuDetails = new YakuDetails();
        for(const checker of createNormalYakuCheckers(this.context)) {
            if(checker.check(this.context)) {
                yakuDetails.add(
                    checker.name,
                    this.context.isMenzen() ? checker.hanMenzen : checker.hanFuro
                );
            }
        }
        
        if(this.context.ctx.event === WinEvent.RINSHAN) yakuDetails.add("嶺上開花", 1);
        if(this.context.ctx.event === WinEvent.CHANKAN) yakuDetails.add("槍槓", 1);
        if(this.context.ctx.event === WinEvent.HAITEI) yakuDetails.add("海底摸月", 1);
        if(this.context.ctx.event === WinEvent.HOUTEI) yakuDetails.add("河底撈魚", 1);

        if(yakuDetails.length > 0 && this.context.ctx.dora > 0){
            yakuDetails.add("ドラ", this.context.ctx.dora);
        }
        
        return yakuDetails;
    }
}