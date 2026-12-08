const { rFile } = require("./utils.js");

const applyButton = (value, button) => {
    const MAX_VALUE = 9999;
    const originalValue = value;
    let result;
    let m;

    if ((m = button.match(/^\[(\d+)\]$/))) {
        result = Number(String(value) + m[1]);                   // append
    } else if ((m = button.match(/^\[\*(\d+)\]$/))) {
        result = value * Number(m[1]);                           // multiply
    } else if ((m = button.match(/^\[\/(\d+)\]$/))) {
        result = Math.floor(value / Number(m[1]));               // divide
    } else if ((m = button.match(/^\[(\d+)->(\d+)\]$/))) {
        result = Number(String(value).replaceAll(m[1], m[2]));   // replace
    } else if (/^\[oct\]$/.test(button)) {
        result = Number(value.toString(8));                      // octal
    } else if (/^\[bksp\]$/.test(button)) {
        result = Math.floor(value / 10);                         // backspace
    } else {
        throw new Error(`Unknown button: ${button}`);
    }

    return result > MAX_VALUE ? originalValue : result;
};

const solution = () => {
    const buttons = rFile("../inputs/day5.txt", "split").split(" ");

    const STEP_SIZE = 3;
    const reachable = new Set([0]);
    let frontier = new Set([0]);

    for (let step = 0; step < STEP_SIZE; step++) {
        const next = new Set();
        for (const val of frontier) {
            for (const button of buttons) {
                const result = applyButton(val, button);
                if (!reachable.has(result)) {
                    reachable.add(result);
                    next.add(result);
                }
            }
        }
        frontier = next;
    }
    return [...reachable].reduce((sum, n) => sum + n, 0);
};

const solutionB = () => {
    const buttons = rFile("../inputs/day5.txt", "split").split(" ");

    const reachable = new Set([0]);
    let frontier = new Set([0]);

    while (frontier.size > 0) {
        const next = new Set();
        for (const val of frontier) {
            for (const button of buttons) {
                const result = applyButton(val, button);
                if (!reachable.has(result)) {
                    reachable.add(result);
                    next.add(result);
                }
            }
        }
        frontier = next;
    }
    return [...reachable].reduce((sum, n) => sum + n, 0);
};

console.log(solution());
console.log(solutionB());
