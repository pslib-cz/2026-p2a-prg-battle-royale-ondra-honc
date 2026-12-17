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
}