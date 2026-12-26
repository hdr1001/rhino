//Solving the backpressure problem, a pipeline
import csv from 'csvtojson';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline, Transform } from 'node:stream';

//Instantiate a read stream
const readStream = createReadStream('./fakerdataII.csv');

//The p10_pipes code was based on .pipe(). The code below is based on pipeline().
//Using pipeline simplifies:
// - Error handling. It can be implemented in a single error handler catches any
//   error in the chain.
// - Cleanup. In case a stream fails all streams in the chain will be destroyed
//   automatically.
// - Syntax. Pipeline allows for a single function call with an array of streams.
// - Complexity. Cleaner, more declarative code.
//
//As before, the contents of the csv file is read and, because objectMode is 
//used JSON objects are created. Next a transformation is applied, the results
//are stringified and, lastly, the strings are streamed to a file.

class ObjTransformv2 extends Transform {
   constructor(options = {}) {
      super({ ...options, objectMode: true });
   }

   _transform(obj, encoding, callback) {
      try {
         //Push a slimmed down object down the pipeline
         this.push({
            name: obj.name,
            country: obj.country ? obj.country.toUpperCase() : 'N/A'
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

//Put together the pipeline
pipeline(
   readStream,
   csv({ delimiter: ',' }, { objectMode: true }),
   new ObjTransformv2(),
   stringifier,
   createWriteStream('./fdfake.txt'),
   err => {
      if (err) {
      console.error('Pipeline failed:', err.message);
      }
      else {
         console.log('Pipeline completed successfully!');
      }
   }
);
