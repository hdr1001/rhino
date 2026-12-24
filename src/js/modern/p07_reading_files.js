//Import the RateLimiter class from John Hurliman's limiter package.
//https://github.com/jhurliman/node-rate-limiter (npm i limiter)
import { RateLimiter } from 'limiter';

//Import the readFile and opendir functions from the Node.js fs/promises module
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

//Instantiate an iterator object from the async generator function
const iterFilePaths = generateFilePaths('../../assets/test');

//Instantiate a RateLimiter object to limit the number of take-offs
//from the airport to one per second (i.e. the airport's capacity)
const limiter = new RateLimiter({ tokensPerInterval: 1, interval: 1000 });

for await (const filePath of iterFilePaths) {
   //Read the file specified in the filePath asynchronously. The
   //file contains (simulated) JSON data representing flight info.
   readFile( filePath ) //In this case no need for parameter ", { encoding: 'utf8' }"
      .then(data => { //File read successfully
         let oFlight = null;

         //Parse the JSON data from the file
         try {
            oFlight = JSON.parse(data) //Buffer is automatically coerced to a string 
         }
         catch (err) {
            console.error(`Error parsing JSON data from file ${filePath}`);
            console.error(err.message);

            return; //Skip this file and move to the next one
         }

         //Log the parsed flight data to the console
         console.log(`Fight: ${oFlight.flight} to ${oFlight.destination}, asking clearance for take-off.`);

         //Take-offs from the airport are limited to one per second.
         limiter.removeTokens(1)
            .then(() => {
               console.log(`Flight ${oFlight.flight} cleared for take-off.`);
            })
            .catch(() => console.error(`Flight ${oFlight.flight} please return to the gate.`));
      })
      .catch(err => console.error(`Error reading file ${filePath}: `, err));
}
