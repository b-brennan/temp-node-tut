// npm - global command, comes with node
// npm --version

// local dependency - use it only in this project
// npm i <package name>
// package name is the name of the package you want to install
// example: npm i express

// global dependency - use it in any project
// npm install -g <package name>
// example: npm install -g nodemon

// dev dependency - use it for development purposes
// npm install -D <package name>
// example: npm install -D nodemon

// package.json - manifest file (stores important info about the project/package)
// manual approach (create package.json in root, create properties etc)
// npm init (step by step process)
// npm init -y (yes to all questions)

const _ = require('lodash');

const items = [1,[2,[3,[4]]]];
const newItems = _.flattenDeep(items);

console.log(newItems);