import { Logger } from '/js/logger.js';

const log = new Logger({
    prefix: 'ui',
    level: Logger.Levels.DEBUG
});

const worker = new Worker("/js/primeWorker.js", { type: "module" });
const MAX_LIMIT = 50_000_000;

const limitEl = document.getElementById("limit");
const runBtn = document.getElementById("runBtn");
const resultEl = document.getElementById("result");
const controlsEl = document.getElementById("controls");

function setBusy(isBusy) {
    limitEl.disabled = isBusy;
    runBtn.disabled = isBusy;
    controlsEl.classList.toggle("disabledHint", isBusy);
    runBtn.textContent = isBusy ? "Working…" : "Run";
}

let nextId = 1;
function generatePrimesAsync(limit) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
        const handler = (e) => {
            if (e.data.id !== id) return;
            worker.removeEventListener("message", handler);
        e.data.ok ? resolve(e.data.primes) : reject(new Error(e.data.error));
    };
    
    worker.addEventListener("message", handler);
        worker.postMessage({ id, limit });
    });
}

async function runOnClick() {
    log.debug("OnClick");

    const limit = Number(limitEl.value);
    if (!Number.isFinite(limit) || limit < 1) {
        resultEl.textContent = "Please enter a valid limit (>= 1).";
        return;
    }
    if (limit > MAX_LIMIT) {
        resultEl.textContent = `Please enter a limit <= ${MAX_LIMIT}.`;
        return;
    }
    log.debug("Limit is set to: ", limit);
    
    setBusy(true);
    resultEl.textContent = "Running…";

    try {
        const value = await generatePrimesAsync(limit);
        resultEl.textContent = `Result: ${value}`;
    } catch (err) {
        resultEl.textContent = `Error: ${err && err.message ? err.message : String(err)}`;
    } finally {
        setBusy(false);
    }
}

export function initUi() {
    limitEl.max = String(MAX_LIMIT);
    runBtn.addEventListener("click", runOnClick);
}
