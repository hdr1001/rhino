//Array of LEI numbers to process
const LEIs = [
   '529900W18LQJJN6SJ336', '724500UL634GFV1KYF10', '724500973ODKK3IFQ447',
   'H1FJE8H61JGM1JSGM897', '549300L457RZXV0LZN68', '894500CXG6330CI4XE22',
   '2138004B2MB75KHN3J49', '724500QLFWTRHA3K0440', '213800CL6PEMLYIK2M55',
   '724500SNT1MK246AHP04'
];

//Array LEIs has an async iterator that yields each LEI with a delay
//The async iterator references a async generator function that yields
//each LEI after a forced delay of 500ms
LEIs[Symbol.asyncIterator] = async function* () {
   for (const lei of LEIs) {
      //Simulate network/processing delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      yield lei;
   }
}

//Top level await is allowed in modules, so we can use it here to pause
//the execution of the code until the async iterator is done
console.log("Starting fetch...");

try {
   //The for await...of loop will pause the execution of the code until
   //the async iterator yields the next value.
   for await (const lei of LEIs) {
      console.log(`Fetching: ${lei}`);
      
      const response = await fetch(
         `https://api.gleif.org/api/v1/lei-records/${lei}`,
         { method: 'GET', headers: { 'Accept': 'application/vnd.api+json' } }
      );

      if (!response.ok) {
         console.warn(`Warning: ${response.status} for ${lei}`);
         continue; // Skip this one and move to next
      }

      const leiRec = await response.json();

      const name = leiRec.data?.attributes?.entity?.legalName?.name || 'No data';
      console.log(`Received data for: ${name}`);
   }
}
catch (err) {
   console.error("A fatal error occurred during iteration:", err.message);
}

console.log("Done!");
