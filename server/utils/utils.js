const fs = require('fs');

const ReadFile = (path) => {
    return JSON.parse(fs.readFileSync(path))
}

const WriteFile = (path, data) => {
    return fs.writeFileSync(path, JSON.stringify(data, null, 2))
}

module.exports = { ReadFile, WriteFile }