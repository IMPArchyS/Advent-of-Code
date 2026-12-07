const { rFile } = require("./utils.js");

const getValidBarcode = (barcode) => {
    for (let p = 1; p <= barcode.length; p++) {
        let groups = new Array(p).fill(null);
        let ok = true;

        for (let i = 0; i < barcode.length; i++) {
            if (barcode[i] === '?') continue;
            
            const group = i % p;
            if (groups[group] === null) groups[group] = barcode[i];
            else if (groups[group] !== barcode[i]) {
                ok = false;
                break;
            }
        }
        if (ok) return p;
    }
};

const solution = () => {
    const barcodes = rFile("../inputs/day4.txt", "split").split("\n");
    let sum = 0;
    for (let barcode of barcodes) {
        barcode = barcode.trim();
        if (barcode === "") continue;
        sum += getValidBarcode(barcode);
    }
    console.log(sum);
};

const solutionB = () => {
    let barcode = rFile("../inputs/day4.txt", "split")
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(l => l !== "")
        .join("");
   const sum = getValidBarcode(barcode);
    console.log(sum);
};

solution();
solutionB();
