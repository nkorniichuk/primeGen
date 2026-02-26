export class Logger {
    static Levels = {
        DEBUG: 0,
        INFO: 1,
        WARN: 2,
        ERROR: 3,
        NONE: 4
    };

    constructor({
        prefix = '',
        level = Logger.Levels.DEBUG,
        enabled = true
    } = {}) {
        this.prefix = prefix, 
        this.level = level;
        this.enabled = enabled;
    }

    #format(levelName, message) {
        const timestamp = new Date().toISOString();
        return `${timestamp} [${this.prefix}][${levelName}] ${message}`;
    }

    debug(message, ...args) {
        if (!this.enabled || this.level > Logger.Levels.DEBUG) return;
        console.debug(this.#format('DEBUG', message), ...args);
    }

    info(message, ...args) {
        if (!this.enabled || this.level > Logger.Levels.INFO) return;
        console.info(this.#format('INFO', message), ...args);
    }

    warn(message, ...args) {
        if (!this.enabled || this.level > Logger.Levels.WARN) return;
        console.warn(this.#format('WARN', message), ...args);
    }

    error(message, ...args) {
        if (!this.enabled || this.level > Logger.Levels.ERROR) return;
        console.error(this.#format('ERROR', message), ...args);
    }
}