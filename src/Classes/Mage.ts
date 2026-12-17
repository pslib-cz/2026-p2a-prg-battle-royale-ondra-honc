import { Enemy } from "../Enemy";
import { SPELL_CONFIG, MAGE_CONFIG } from "../Config/MAGE_CONFIG";
import { randint } from "../Helpers/randint";

class Mage extends Enemy {
    constructor(private maxMana: number = MAGE_CONFIG.MAX_MANA,maxHp: number) { super(maxHp, maxHp) };

    protected override performAttack(opponent: Enemy): void {
        const fireball = randint(1, SPELL_CONFIG.FIREBALL_CHANCE);
    }
}