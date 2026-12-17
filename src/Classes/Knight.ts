import { Enemy } from "../Enemy";
import { KNIGHT_CONFIG } from "../Config/KNIGHT_CONFIG";

class Knight extends Enemy {
    constructor(public name: string, maxHp: number) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        opponent.recieveDamage(KNIGHT_CONFIG.ATTACK_DAMAGE);
    }

    override recieveDamage(amount: number): void {
        this._currentHp -= (amount - KNIGHT_CONFIG.BLOCK_VALUE);
    }
}