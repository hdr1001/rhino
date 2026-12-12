import { Die } from '../die.js';

//A generator that rolls two dice until a condition is met
function* rollUntil(predicate) {
   while(true) {
      let sum = new Die() + new Die();
      yield sum; 

      if(predicate(sum)) break; //Stop if the sum meets our rule
   }
}

//Create a generator object
let twoDieGen = rollUntil(sum => sum === 12); // Roll until we get a 12

//The results of rolling two dice until we get a 12 are stored in a Map
//object which tracks the occurrences of each sum value
const twoDieResults = new Map();

//Here we go. A for-of loop is used to iterate over the generator object
//and populate the Map with the results of rolling two dice until we get
//a 12
for (const twoDie of twoDieGen) {
   twoDieResults.set(twoDie, (twoDieResults.get(twoDie) || 0) + 1);
}

//Display the results of rolling two dice until we get a 12
console.log('Two Die Results:');
for(let i = 2; i <= 12; i++) {
      console.log(`Two Die ${i} ➡️  ${twoDieResults.get(i) || 0}`)
}
