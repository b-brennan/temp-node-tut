const { readFileSync, writeFileSync} = require('fs');
console.log('start');

const first = readFileSync('./content/first.txt', 'utf-8'); // utf-8 is default (utf8?)
const second = readFileSync('./content/second.txt', 'utf-8');

// console.log(first, second);

// if no file exists it will create a new one, if it exists it will overwrite it (flag: 'a' appends to the file)
writeFileSync('./content/result-sync.txt',
    `Here is the result: ${first}, ${second}`,
    {flag: 'a'}
); 
console.log('done with this task');
console.log('starting the next one');

// things happen in order, the next one will not start until the previous one is complete