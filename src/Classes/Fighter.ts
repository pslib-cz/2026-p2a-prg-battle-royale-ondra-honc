import { Enemy } from "../Enemy";
import { FIGHTER_CONFIG } from "../Config/FIGHTER_CONFIG";

export class Fighter extends Enemy {
    constructor(public name: string, maxHp: number = FIGHTER_CONFIG.HP) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        opponent.recieveDamage(FIGHTER_CONFIG.ATTACK_DAMAGE);
    }

    override toString(): string {
        return `Name: ${this.name}, HP: ${this._currentHp}, Max HP: ${this._maxHp}, Status: ${this.isAlive ? "Alive" : "Dead"}`;
    }
}