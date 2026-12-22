import { Enemy } from "./Enemy";
import { randomCombatants } from "./Helpers/randomCombatants";

const combatants: Enemy[] = randomCombatants(3);
console.log(combatants.map(c => c.toString()).join("\n") + "\n")
do {
    for (const combatant of combatants) {
        const index = combatants.indexOf(combatant);
        if (!combatant.isAlive) {
            combatants.splice(index, 1);
        }

        const enemy = combatant.pickOpponent(combatants);
        if (enemy) {
            combatant.attack(enemy);
        }
    }

    console.log(combatants.map(c => c.toString()).join("\n") + "\n")
} while (combatants.length !== 1);

console.log("Winner: " + combatants[0]);