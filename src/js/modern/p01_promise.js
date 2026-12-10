/*
Think of a Promise like a restaurant buzzer.

You order food (initiate an asynchronous operation). The restaurant gives you a
buzzer (a Promise object). This buzzer doesn’t have your food yet, but it is a
promise that you will get your food eventually, or you will be informed in case
a problem occurs.

You can go do other things (your JavaScript continues running other code) while
holding onto the buzzer.

A Promise has three states:
   - Pending: You’ve ordered, but the food isn’t ready yet (the operation hasn’t
     completed yet).
   - Fulfilled: Your buzzer goes off! Your food is ready (the operation completed
     successfully, and you have the result).
   - Rejected: The waiter comes and says, “Sorry, while working on your order,
     the chef fell ill” (the operation failed, and you have an error).
*/
const promise = new Promise((resolve, reject) => {
   //The promise will be pending for 0.5 seconds
   setTimeout(() => {
      //Most of the times, after waiting, the food will be available
      if(Math.random() < 0.75) {
         //Invoke function resolve to move to the status fulfilled
         resolve("Your food is ready");
      }
      else {
         //Invoke function reject to move to status rejected
         reject(new Error("The chef fell ill, please go somewhere else"));
      }
  }, 500);
});

let logMsg = "Initial value variable logMsg";

//When the promise is fulfilled or rejected, there is a callback to either then
//or catch
promise
   .then(msg => { logMsg = msg; console.log(logMsg); })
   .catch(err => console.error(err.message));

console.log(logMsg); //If the initial value is logged the promise is still pending
