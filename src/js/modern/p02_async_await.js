/*
Inside a function marked async or in top-level await code, it is allowed to place
the await keyword in front of an expression that returns a promise. This construct
will pause the execution of the code until the promise is resolved. Please note
that async/await is non-blocking. It only defers the processing of the code after
the await keyword while keeping the main thread or the event loop open for work
on other tasks.
*/

async function getPromise() {
   return new Promise((resolve, reject) => {
      //The promise will be pending for 0.5 seconds
      setTimeout(() => {
         //Most of the times, after waiting, the food will be available
         if(Math.random() < 0.75) {
            //Invoke function resolve to move to the status fulfilled
            resolve('Your food is ready');
         }
         else {
            //Invoke function reject to move to status rejected
            reject(new Error('The chef fell ill, please go somewhere else'));
         }
      }, 500);
   })
}

let logMsg = 'Initial value variable logMsg';
console.log(logMsg);

//Note the try/catch error handling
try {
   //Code execution is paused until the promise is resolved
   logMsg = await getPromise();
}
   catch(err) {
   logMsg = err.message;
}

//The promise is resolved, the message is updated
console.log(logMsg);
