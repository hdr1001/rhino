//Solving the backpressure problem, an async pipeline
import csv from 'csvtojson';
import { pipeline } from 'stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';
import fakeFetch from './fakeFetch.js';

//Instantiate a read stream
const readStream = createReadStream('./fakerdataII.csv');

class ObjTransformv2 extends Transform {
   constructor(options = {}) {
      super({ ...options, objectMode: true });
   }

  _transform(obj, encoding, callback) {
      try {
         //Push a slimmed down object down the pipeline
         this.push({
            name: obj.name,
            country: obj.country
         });

         callback();
      }
      catch(err) {
         // If a specific row fails, pass the error to the callback
         callback(err);
      }
   }
}

//Create a "Stringifier" Transform. A writeStream expects strings/
//buffers, not objects
const stringifier = new Transform({
   writableObjectMode: true,

   transform(obj, enc, cb) {
      // Convert object to a string: name (COUNTRY)\n
      this.push(`${obj.name} (${obj.country})\n`);

      cb();
   }
});

async function execPipeline() {
  try {
    await pipeline(
      readStream,                                // Source
      csv(                                       // Parser
        { delimiter: ',' }, { objectMode: true }
      ), 
      new ObjTransformv2(),                      // Transformer      
      fakeFetch.isoCtryCode,                     // Country name to country code
      stringifier,                               // Stringifier
      createWriteStream('./fdfake.txt')          // Destination
    );

    console.log('Pipeline completed successfully!');

    }
    catch (err) {
      console.error('Pipeline failed:', err.message);
  }
}

execPipeline();
