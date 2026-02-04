// async approach (non-blocking) requires a callback function that will be executed after the operation is complete

const { readFile, writeFile} = require('fs');

console.log('start');
readFile('./content/first.txt', 'utf-8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }
    const first = result;
    readFile('./content/second.txt', 'utf-8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }
        const second = result;
        writeFile('./content/result-async.txt', `Here is the result: ${first}, ${second}`, (err, result) => {
            if (err) {
                console.log(err);
                return;
            }
            console.log('done with this task');
        })
    })
})

console.log('starting the next task');

// the next task will start before the previous one is complete, because the callback function is asynchronous