import { Hai } from './Hai.js';

export class Hais {
    private readonly hais: readonly Hai[];

    constructor(hais: readonly Hai[] = []) {
        this.hais = [...hais];
    }

    static fromIds(ids: readonly number[]): Hais {
        return new Hais(ids.map(id => new Hai(id)));
    }

    add(hai: Hai): Hais {
        return new Hais([...this.hais, hai]);
    }

    removeAt(target: Hai): Hais {
        const index = this.hais.findIndex(h => h.equals(target));
        if (index === -1) return this;
        const next = [...this.hais];
        next.splice(index, 1);
        return new Hais(next);
    }

    sorted(): Hais {
        return new Hais([...this.hais].sort((a, b) => a.getId() - b.getId()));
    }

    count(target: Hai): number {
        return this.hais.filter(h => h.equals(target)).length;
    }

    getUniqueHais(): Hai[] {
        const seen = new Set<number>();
        return this.hais.filter(hai => {
            const id = hai.getId();
            if (seen.has(id)) return false;
            seen.add(id);
            return true;
        })
    }

    toArray(): readonly Hai[] {
        return [...this.hais];
    }

    get length(): number {
        return this.hais.length;
    }
}