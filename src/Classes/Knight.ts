import { Enemy } from "../Enemy";
import { KNIGHT_CONFIG } from "../Config/KNIGHT_CONFIG";

export class Knight extends Enemy {
    constructor(maxHp: number = KNIGHT_CONFIG.HP) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        opponent.recieveDamage(KNIGHT_CONFIG.ATTACK_DAMAGE);
    }

    override recieveDamage(amount: number): void {
        this._currentHp -= (amount - KNIGHT_CONFIG.BLOCK_VALUE);
    }

    override toString(): string {
        return `KNIGHT: HP: ${this._currentHp}, Max HP: ${this._maxHp}, Status: ${this.isAlive ? "Alive" : "Dead"}`;
    }
}