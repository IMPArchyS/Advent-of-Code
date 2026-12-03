const fs = require("node:fs");

const commons = 3;
const nums = fs
  .readFileSync("../inputs/day1.txt", "utf8")
  .split("\n")
  .filter(l => l.trim() !== "")
  .map(Number);

function GetMaxPair(map) {
    return [...map.entries()].reduce((max, current) => current[1] > max[1] ? current : max);
}

function GetMinPair(map) {
    return [...map.entries()].reduce((min, current) => current[1] > min[1] ? min : current);
}

function solution(nums, goForMax = true) {
    let counts = new Map();

    for (const n of nums) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
    }

    let pairs = []; 
    for (let i = 0; i < commons; i++) {
        let pair;
        if (goForMax)
            pair = GetMaxPair(counts);
        else 
            pair = GetMinPair(counts);

        pairs.push(pair)
        counts.delete(pair[0]);
    }

    let mults = 1;
    pairs.forEach(pair => {
        mults *= pair[0];
    });
    console.log(mults);
}

solution(nums, false);