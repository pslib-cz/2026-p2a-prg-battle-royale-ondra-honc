import { Enemy } from "../Enemy";
import { FIGHTER_CONFIG } from "../Config/FIGHTER_CONFIG";

class Fighter extends Enemy {
    constructor(public name: string, maxHp: number) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        opponent.recieveDamage(FIGHTER_CONFIG.ATTACK_DAMAGE);
    }
    
}