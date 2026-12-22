import { Knight } from "./Knight";
import { Mage } from "./Mage";
import { Fighter } from "./Fighter";
import { DemonHunter } from "./DemonHunter";

export const CharacterClasses = {
    DemonHunter,
    Fighter,
    Knight,
    Mage,
} as const;

export type CharacterClassName = keyof typeof CharacterClasses;