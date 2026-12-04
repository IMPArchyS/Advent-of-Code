const fs = require("node:fs");

const rFile = (path, opts) => {
    let fileContents = fs.readFileSync(path, "utf-8");
    let splitOpts = opts.split(".");
    if (splitOpts.includes("split")) {
        fileContents.split("\n");
    }
    return fileContents.trim();
}

module.exports = { rFile };
