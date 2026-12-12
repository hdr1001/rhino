import { LEIs } from '../../assets/data/LEIs.js';

console.log(`Is variable LEIs of type array? ➡️  ${Array.isArray(LEIs) ? 'yes' : 'no'}`);

console.log(`Does this array expose an iterator? ➡️  ${LEIs[Symbol.iterator] ? 'yes' : 'no'}`);

//The ... for of ... loop uses the iterator to loop over its elements
for ( const lei of LEIs ) {
   const leiData = lei.data;
   if(!leiData) continue;

   const { id, attributes } = leiData;
   if(!id || !attributes) continue;

   const entity = attributes.entity;
   if(!entity) continue;

   console.log(`LEI ${id} ➡️  ${entity.legalName?.name}, ${entity.legalAddress?.city} (${entity.legalAddress?.country})`);
}

//Invoke method Symbol.iterator to extract the iterator.
const iterLEIs = LEIs[Symbol.iterator]();

//Method next will return an object with a value and done property
let iterStep = iterLEIs.next();

//The value property will contain the current element of the array and
//the done property will be true when the iterator has reached the end
//of the array (else false).
while( !iterStep.done ) {
   console.log(`${iterStep.value?.data?.id}`);

   iterStep = iterLEIs.next();
}
