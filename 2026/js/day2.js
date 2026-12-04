const { rFile } = require("./utils.js");

const command = rFile("../inputs/day2.txt", "split");
const waypoints = "roygbv";

const solution = (command, waypoints) => {
    let distance = 0;
    for (let i = 0, pointerIndex = 0; i < command.length; i++) {
        let targetIndex = waypoints.indexOf(command[i]);
        let dist = targetIndex - pointerIndex;

        if (dist < 0) distance += (dist + waypoints.length);
        else if (dist === 0) distance += waypoints.length;
        else distance += dist;
        pointerIndex = targetIndex;
    }
    console.log(`command: ${command}`);
    console.log(`distance: ${distance}`);
    return distance;
};

const solutionB = (command, waypoints) => {
    let optimalOrder = [];
    let distance = 0;

    for (let i = 0; i < command.length; i++) {
        optimalOrder[i] = waypoints[waypoints.indexOf(command[i])];
    }
    const order = waypoints[0] + waypoints.slice(1).split("").reverse().join();
    const optimalCommand = optimalOrder.sort((a, b) => order.indexOf(a) - order.indexOf(b)).join("");
    
    distance = solution(optimalCommand, waypoints);
    console.log(`optimal distance: ${distance}`);
    return distance;
};

//solution(command, waypoints);
solutionB(command, waypoints);
