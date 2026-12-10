const { rFile } = require("./utils.js");

const getOrCreate = (nodeMap, id) => {
    if (!nodeMap.has(id)) {
        nodeMap.set(id, { node: id, neighbours: new Set() });
    }
    return nodeMap.get(id);
};

const parseLine = (line) => {
    const [head, rest] = line.split("-");
    const node = Number(head);
    const neighbours = rest ? rest.split(",").map(Number) : [];
    return { node, neighbours };
};

const buildGraph = (lines) => {
    const nodeMap = new Map();

    for (const line of lines) {
        const { node, neighbours } = parseLine(line);
        const current = getOrCreate(nodeMap, node);

        for (const nb of neighbours) {
            current.neighbours.add(nb);
            getOrCreate(nodeMap, nb).neighbours.add(node);
        }
    }
    return nodeMap;
};

const solution = () => {
    const lines = rFile("../inputs/day6.txt", "split")
        .split("\n")
        .map(l => l.trim())
        .filter(l => l.length > 0);

    const nodeMap = buildGraph(lines);
    console.log(nodeMap);
};

solution();
