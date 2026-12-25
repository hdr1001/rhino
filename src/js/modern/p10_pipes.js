//Solving the backpressure problem, pipes
import csv from 'csvtojson';
import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

//Instantiate a read stream
const readStream = createReadStream('./fakerdataII.csv');

//Unremark the code below to pipe the source data from the producer
//(a read stream) to the consumer (a write stream), any backpressure
//issues will be dealt with automatically
/*
readStream.pipe( createWriteStream('./fdpipecopy.csv') );
*/

//Unremark the code below to echo the contents of the csv file as
//JSON objects
/*
readStream
   .pipe(
      csv( { delimiter: ',' }, { objectMode: true } ) 
   )
   .on('data', obj => console.log(`${obj.name} (${obj.country})`));
*/

//Unremark the code below to read the contents of the csv file as
//JSON objects and define a filter and transformation
/*
class objTransform extends Transform {
   constructor(options = {}) {
      //Pass objectMode: true to the parent class
      super({ ...options, objectMode: true });
   }

   _transform(obj, encoding, callback) {
      //Solely include Dutch records in the stream
      if(obj.country && obj.country.toLowerCase() === 'netherlands') {
         //Push a modified object down the pipeline
         this.push({
            name: obj.name,
            country: obj.country.toUpperCase()
         });
      }

      //Signal that we are done with this chunk
      callback();
   }
}

readStream
   .pipe(
      csv( { delimiter: ',' }, { objectMode: true } ) 
   )
   .pipe(new objTransform())
   .on('data', obj => console.log(`${obj.name} (${obj.country})`));
*/

//Unremark the code below to read the contents of the csv file as
//JSON objects and define a transform (this time with error handling),
//a 2nd transform and, lastly, write the results to a text file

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
readStream
   .pipe(csv({ delimiter: ',' }, { objectMode: true })) // CSV -> Objects
//   .on('data', obj => console.log(Object.keys(obj).length))
   .on('error', err => console.error('Read Error:', err.message))
   .pipe(new ObjTransformv2())                          // Objects -> Slimmed Objects
//   .on('data', obj => console.log(Object.keys(obj).length))
   .on('error', err => console.error('Transform Error:', err.message))
   .pipe(stringifier)                                   // Slimmed Objects -> Strings
   .pipe( createWriteStream('./fdfake.txt') )           // Strings -> File
   .on('error', err => console.error('Write Error:', err.message))
   .on('finish', () => console.log('Pipeline completed successfully!'));
