const { rFile } = require("./utils.js");

const map = rFile("../inputs/day3.txt", "split").split("\n");

const findTrees = (map) => {
    let trees = [];
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] === '#') trees.push({x : x, y : y });
        }
    }
    return trees;
};

const findSquares = (trees) => {
    let squares = 0;
    const treeSet = new Set(trees.map(t => `${t.x},${t.y}`));
    for (const treeA of trees) {
        for (const treeB of trees) {
            if (treeA === treeB) continue;

            const distX = treeB.x - treeA.x;
            const distY = treeB.y - treeA.y;

            const treeC = `${treeB.x - distY},${treeB.y + distX}`;
            const treeD = `${treeA.x - distY},${treeA.y + distX}`;
            if (treeSet.has(treeC) && treeSet.has(treeD)) squares++;
        }
    }
    return squares / 4;
}

const solution = (map) => {
    let trees = findTrees(map);
    let squares = findSquares(trees);
    console.log(squares);
};

solution(map);
