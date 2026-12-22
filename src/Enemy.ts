import { CONFIG } from "./Config/GLOBAL_CONFIG";
import { randint } from "./Helpers/randint";

export abstract class Enemy {
    constructor(protected _currentHp: number, protected _maxHp: number) {};
    get hp(): number { return this._currentHp };
    get maxHp(): number { return this._maxHp };
    get isAlive(): boolean { return this._currentHp > 0 };

    recieveDamage(amount: number): void {
        if (Number.isNaN(amount)) throw new Error("Number mustn't be of type NaN");
        if (amount <= 0) throw new Error("Number musnt't be 0 or negative")
        this._currentHp -= amount;
    };

    pickOpponent(combatants: Enemy[]): Enemy | null {
        const valid = combatants.filter((combatant) => combatant !== this);
        if (valid.length === 0) return null;
        const randomIndex = Math.floor(Math.random() * valid.length);
        return valid[randomIndex];
    }

    attack(opponent: Enemy): void {
        const miss = randint(1, CONFIG.MISS_CHANCE);
        if (miss === 1) return;
        

        this.performAttack(opponent);
    }

    protected abstract performAttack(opponent: Enemy): void;

    toString(): string {
        return `HP: ${this._currentHp}, Max HP: ${this._maxHp}, Status: ${this.isAlive ? "Alive" : "Dead"}`;
    }
}