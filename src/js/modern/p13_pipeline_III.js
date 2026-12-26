//Solving the backpressure problem, an async pipeline
import fs from 'fs';
import { pipeline } from 'stream/promises';
import { EOL } from 'node:os';
import { Transform } from 'node:stream';
import readline from 'readline';
import { RateLimiter } from 'limiter';

//Create a rate limiter set to one token per second
const limiter = new RateLimiter({ tokensPerInterval: 1, interval: 1000 });

const inputFile = '../../assets/data/listLEIs.txt';
const outputFile = '../../assets/data/leiNames.txt';

//Process the input file line by line
async function* processLines() {
   //Open the input file to be read line by line
   const fileStream = fs.createReadStream(inputFile);
   const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

   //Read the lines of the input file one-by-one (asynchronously)
   for await (const line of rl) {
      const key = line.trim();
      if(!key.length) continue; //Skip empty lines

      //Bottleneck the API calls
      await limiter.removeTokens(1);

      try {
         //Execute the actual API call
         const resp = await fetch(
            `https://api.gleif.org/api/v1/lei-records/${key}`,
            { method: 'GET', headers: { 'Accept': 'application/vnd.api+json' } }
         );

         if(!resp.ok) {
            throw new Error(`HTTP error! status: ${resp.status}`);
         }

         //Yield an object
         yield await resp.json();
      }
      catch(err) {
         console.error(`Error fetching LEI ${key}:`, err.message);
      }
   }
}

//Create a "Stringifier" Transform. A writeStream expects strings/buffers,
//not objects
const stringifier = new Transform({
   writableObjectMode: true,

   transform(obj, enc, cb) {
      //Push the LEI name with a concatenated \n into the stream
      this.push(`${obj?.data?.attributes?.entity?.legalName?.name}${EOL}`);

      cb();
   }
});

//Pipeline wrapper function
async function execPipeline() {
   try {
      //The pipeline implementation
      await pipeline(
         processLines(),
         stringifier,
         fs.createWriteStream(outputFile)
      )

      //Congratulations
      console.log('Processing complete.');
   }
   catch(err) {
      console.error('Pipeline failed: ', err.message);
   }
}

execPipeline();
