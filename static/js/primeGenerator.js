import { Logger } from '/js/logger.js';

const log = new Logger({
    prefix: 'primeGenerator',
    level: Logger.Levels.DEBUG
});

export class primeGenerator {
    #instance;

    constructor(Module) {
        log.debug("primeGenerator::constructor");
        this.#instance = new Module.PrimeGenerator();
    }

    setLimit(limit) {
        log.debug("primeGenerator::setLimit::", limit);
        this.#instance.SetLimit(limit);
    }

    generate() {
        log.debug("primeGenerator::generate");
        const vec = this.#instance.Generate();
        
        const primes = [];
        for (let i = 0; i < vec.size(); i++)
            primes.push(vec.get(i));

        vec.delete();
        return primes;
    }

    destroy() {
        log.debug("primeGenerator::destructor");
        if (this.#instance) {
            this.#instance.delete();
            this.#instance = null;
        }
    }
}