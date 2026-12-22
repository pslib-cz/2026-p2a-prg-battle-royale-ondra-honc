import { CharacterClasses, type CharacterClassName } from "../Classes";
import { randint } from "./randint";
import { Enemy } from "../Enemy";

export function randomCombatants(count: number): Enemy[] {
    const combatants: Enemy[] = [];    
    const classPool = Object.values(CharacterClasses);
    
    for (let i: number = 0; i < count; i++) {
        const randomIndex = randint(0, classPool.length - 1);
        const selectedClass = classPool[randomIndex];
        combatants.push(new selectedClass());
    }

    return combatants;
}