import { Enemy } from "../Enemy";
import { SPELL_CONFIG, MAGE_CONFIG } from "../Config/MAGE_CONFIG";
import { randint } from "../Helpers/randint";

export class Mage extends Enemy {
    constructor(private _maxMana: number = MAGE_CONFIG.MAX_MANA, private _currentMana = _maxMana, maxHp: number = MAGE_CONFIG.HP) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        const fireball = randint(1, SPELL_CONFIG.FIREBALL_CHANCE);
        let dmg: number = MAGE_CONFIG.ATTACK_DAMAGE; 
        if (fireball === 1 && this._currentMana >= SPELL_CONFIG.FIREBALL_COST) {
            dmg = SPELL_CONFIG.FIREBALL_DAMAGE;
            this._currentMana -= SPELL_CONFIG.FIREBALL_COST;
            console.log("Mage casted: fireball");
        }
        opponent.recieveDamage(dmg);
    }

    override toString(): string {
        return `MAGE: Max Mana: ${this._maxMana}, Current Mana: ${this._currentMana}, HP: ${this._currentHp}, Max HP: ${this._maxHp}, Status: ${this.isAlive ? "Alive" : "Dead"}`;
    }
}