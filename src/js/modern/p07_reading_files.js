import { readFile, opendir } from 'node:fs/promises';
import path from 'node:path';

//Generator function to yield file paths
async function* generateFilePaths(dir) {
   //Open the directory using the Node.js opendir function, which returns a directory handle.
   //The handle is an async iterable that yields Dirent objects representing the entries in
   //the directory. The for-await-of loop is used to iterate over the entries and check if
   //they are files with a .json extension. If so, the full path is yielded using path.join.
   const fsDir = await opendir(dir);

   for await (const entry of fsDir) {
      if (entry.isFile() && entry.name.endsWith('.json')) yield path.join(dir, entry.name);
   }
}

const iterFilePaths = generateFilePaths('../../assets/test');

for await (const filePath of iterFilePaths) {
   readFile( filePath, { encoding: 'utf8' } )
      .then(data => {
         const oFlight = JSON.parse(data);
         console.log(`Parsed data for: ${oFlight.flight} to ${oFlight.destination}`);
      })
      .catch(err => {
         console.error(`Error reading file ${filePath}:`, err);
      });
}

/*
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
*/