import { DEMONHUNTER_CONFIG } from "../Config/DEMONHUNTER_CONFIG"
import { Enemy } from "../Enemy";

export class DemonHunter extends Enemy {
    constructor(maxHp: number = DEMONHUNTER_CONFIG.HP) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        
    }
}