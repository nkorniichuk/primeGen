import { Logger } from '/js/logger.js';
import { initUi } from '/js/ui.js';

const log = new Logger({
    prefix: 'main',
    level: Logger.Levels.DEBUG
});

initUi();
