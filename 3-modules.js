// Modules

// CommonJS, every file is a module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require('./4-names');
const sayHi = require('./5-utils');
const data = require('./6-alternative-flavor');
require('./7-mind-grenade'); // require will run the function if it's invoked in the required file even if its not exported/assigned

const { john, peter } = names;
// console.log(data);

sayHi(john);
sayHi(peter);
sayHi('susan');

