import { Hais } from "../../modules";
import { BlockDivider } from "../../modules/block/BlockDivider";
import { BlockHaisList } from "../../modules/block/BlockHaisList";
import { Hai } from "../../modules/domain/Hai";
import { WinEvent } from "../../modules/domain/MahjongConsts";
import { Meld } from "../../modules/domain/Meld";
import { Melds } from "../../modules/domain/Melds";
import { PlayerContext } from "../../modules/domain/PlayerContext";
import { PlayerHand } from "../../modules/domain/PlayerHand";
import { TILE } from "../../modules/domain/tileDefs";
import { TehaiCase } from "./testConsts";

export class TehaiCaseRunner<T> {
    private readonly testCase: TehaiCase<T>;
    private readonly hais: Hais;
    private readonly melds: Melds;
    public readonly hand: PlayerHand;
    public readonly ctx: PlayerContext;
    public readonly blocks: BlockHaisList[];

    constructor(testcase: TehaiCase<T>){
        this.testCase = testcase;
        this.hais = Hais.fromIds(this.testCase.hais);
        this.melds = this.makeMelds();
        this.hand = this.makeHand();
        this.ctx = this.makeContext();
        this.blocks = this.divideBlocks();
    }

    private makeContext(): PlayerContext{
        const ctx = new PlayerContext({agariHai: new Hai(this.testCase.agariHai), 
            isTsumo: this.testCase.isTsumo, 
            playerWind: this.testCase.playerWind ?? TILE.WIND.EAST,
            roundWind: this.testCase.roundWind ?? TILE.WIND.EAST,
            event: this.testCase.event ?? WinEvent.NONE,
            riichi: this.testCase.riichi ?? false,
            daburii: this.testCase.daburii ?? false,
            ippatsu: this.testCase.ippatsu ?? false,
            kuitan: this.testCase.kuitan ?? false,
            dora: this.testCase.dora ?? 0
        });

        return ctx;
    }

    private makeMelds(): Melds{
        const melds: Meld[] = [];
        this.testCase.melds.forEach(m => melds.push(Meld.fromHaiId(m.hai, m.type)));
        return Melds.fromMeld(melds);
    }

    private makeHand(): PlayerHand{
        return new PlayerHand(this.hais, this.melds);
    }

    private divideBlocks(): BlockHaisList[]{
        return new BlockDivider(this.hais).divide();
    }
}