import { IYakuChecker } from './IYakuChecker.js';
import { YakuContext } from './YakuContext.js';
import { Hai } from '../domain/Hai.js';
import { TILE } from '../domain/tileDefs.js';

import { TsuisoChecker } from './yakuman/TsuisoChecker.js';
import { ChinrotoChecker } from './yakuman/ChinrotoChecker.js';
import { RyuisoChecker } from './yakuman/RyuisoChecker.js';
import { SukantsuChecker } from './yakuman/SukantsuChecker.js';
import { ChurenChecker } from './yakuman/ChurenChecker.js';
import { Churen9Checker } from './yakuman/Churen9Checker.js';
import { SuankoChecker } from './yakuman/SuankoChecker.js';
import { SuankoTankiChecker } from './yakuman/SuankoTankiChecker.js';
import { KokushiChecker } from './yakuman/KokushiChecker.js';
import { Kokushi13Checker } from './yakuman/Kokushi13Checker.js';
import { DaisushiChecker } from './yakuman/DaisushiChecker.js';
import { ShosushiChecker } from './yakuman/ShosushiChecker.js';
import { DaisangenChecker } from './yakuman/DaisangenChecker.js';

import { ChinitsuChecker } from './normal/ChinitsuChecker.js';
import { HonitsuChecker } from './normal/HonitsuChecker.js';
import { JunchanChecker } from './normal/JunchanChecker.js';
import { HonchanChecker } from './normal/HonchanChecker.js';
import { HonrotoChecker } from './normal/HonrotoChecker.js';
import { RyanpekoChecker } from './normal/RyanpekoChecker.js';
import { ChitoitsuChecker } from './normal/ChitoitsuChecker.js';
import { SanankoChecker } from './normal/SanankoChecker.js';
import { ToitoiChecker } from './normal/ToitoiChecker.js';
import { IipekoChecker } from './normal/IipekoChecker.js';
import { ShosangenChecker } from './normal/ShosangenChecker.js';
import { SanshokuChecker } from './normal/SanshokuChecker.js';
import { DoukouChecker } from './normal/DoukouChecker.js';
import { IttsuuChecker } from './normal/IttsuuChecker.js';
import { TanyaoChecker } from './normal/TanyaoChecker.js';
import { SankantsuChecker } from './normal/SankantsuChecker.js';
import { MenzenTsumoChecker } from './normal/MenzenTsumoChecker.js';
import { PinfuChecker } from './normal/PinfuChecker.js';
import { RenpuuhaiChecker } from './normal/RenpuuhaiChecker.js';
import { YakuhaiChecker } from './normal/YakuhaiChecker.js';
import { KazehaiChecker } from './normal/KazehaiChecker.js';
import { RiichiChecker } from './normal/RiichiChecker.js';
import { DaburiiChecker } from './normal/DaburiiChecker.js';
import { IppatsuChecker } from './normal/IppatsuChecker.js';

export function createYakumanCheckers(): IYakuChecker[] {
    return [
        new DaisangenChecker(),
        new SuankoChecker(),
        new TsuisoChecker(),
        new RyuisoChecker(),
        new ChinrotoChecker(),
        new KokushiChecker(),
        new ShosushiChecker(),
        new SukantsuChecker(),
        new ChurenChecker(),

        new SuankoTankiChecker(),
        new Kokushi13Checker(),
        new Churen9Checker(),
        new DaisushiChecker()
    ];
}

export function createNormalYakuCheckers(context: YakuContext): IYakuChecker[] {
    return [
        new RiichiChecker(),
        new DaburiiChecker(),
        new IppatsuChecker(),
        new MenzenTsumoChecker(),
        new PinfuChecker(),
        new TanyaoChecker(),

        new ChinitsuChecker(),
        new HonitsuChecker(),
        new JunchanChecker(),
        new RyanpekoChecker(),
        new ChitoitsuChecker(),
        new HonchanChecker(),
        new HonrotoChecker(),
        new SanshokuChecker(),
        new DoukouChecker(),
        new SankantsuChecker(),
        new ToitoiChecker(),
        new SanankoChecker(),
        new ShosangenChecker(),
        new IttsuuChecker(),
        new IipekoChecker(),

        new RenpuuhaiChecker(context.ctx.playerWind),
        new KazehaiChecker("自風牌", context.ctx.playerWind, context.ctx.roundWind),
        new KazehaiChecker("場風牌", context.ctx.roundWind, context.ctx.playerWind),
        new YakuhaiChecker(new Hai(TILE.DRAGON.WHITE.id), TILE.DRAGON.WHITE.name),
        new YakuhaiChecker(new Hai(TILE.DRAGON.GREEN.id), TILE.DRAGON.GREEN.name),
        new YakuhaiChecker(new Hai(TILE.DRAGON.RED.id), TILE.DRAGON.RED.name)
    ]
}