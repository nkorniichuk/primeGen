
import { Logger } from '/js/logger.js';
import { primeGenerator } from "/js/primeGenerator.js"

import createModule from '/primeGen/primeGen.js';

const log = new Logger({
    prefix: 'primeWorker',
    level: Logger.Levels.DEBUG
});

let ModulePromise = null;
async function  getModule() {
    if (!ModulePromise) {
        ModulePromise = createModule();
    }
    return ModulePromise;
}

self.onmessage = async (e) => {
    log.debug('message received: ', e.data);
    const { id, limit } = e.data;

    try {
        const module = await getModule();

        const gen = new primeGenerator(module);
        gen.setLimit(limit);

        const primes = gen.generate();

        gen.destroy();

        log.debug('primes generated::', primes.length);
        self.postMessage({ id, ok: true, primes });
    } catch (err) {
        const errMsg = String(err?.message ?? err);
        log.debug('error occured::', errMsg);
        self.postMessage({ id, ok: false, error: errMsg });
    }
}