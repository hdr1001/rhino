//Array of LEI numbers to process
const LEIs = [
   '529900W18LQJJN6SJ336', '724500UL634GFV1KYF10', '724500973ODKK3IFQ447',
   'H1FJE8H61JGM1JSGM897', '549300L457RZXV0LZN68', '894500CXG6330CI4XE22',
   '2138004B2MB75KHN3J49', '724500QLFWTRHA3K0440', '213800CL6PEMLYIK2M55',
   '724500SNT1MK246AHP04'
];

//Create an object that implements the async iterator protocol
const leiProto = {
   [Symbol.asyncIterator]: function() {
      let index = 0;

      return {
         next: async () => {
            if (index < LEIs.length) {
               const lei = LEIs[index++];

               //Simulate network/processing delay
               await new Promise(resolve => setTimeout(resolve, 500));

               return { value: lei, done: false };
            }

            return { value: undefined, done: true };
         }
      };
   }
}

//Create an object that inherits from the async iterator prototype
const leiIter = Object.create(leiProto);

//Function to run the async iteration
async function run() {
   console.log("Starting fetch...");

   try {
      for await (const lei of leiIter) {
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
}

run();
