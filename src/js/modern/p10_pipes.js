//Solving the backpressure problem, pipes
import csv from 'csvtojson';
import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

//Instantiate a read and a write stream
const readStream = createReadStream('./fakerdataII.csv', { encoding: 'utf8' });
const writeStream = createWriteStream('./fdcopy.csv', { encoding: 'utf8' });
/*
//Move the source data to the consumer using a pipe, any backpressure
//issues will be dealt with automatically
readStream.pipe(writeStream);
*/
/*
//Echo the contents of the csv file as JSON objects
readStream
   .pipe(
      csv( { delimiter: ',' }, { objectMode: true } ) 
   )
   .on('data', data => console.log(data));
*/

//Read the contents of the csv file as JSON objects and define
//a transform
class objTransform extends Transform {
   constructor(options = {}) {
      //Pass objectMode: true to the parent class
      super({ ...options, objectMode: true });
   }

   _transform(obj, encoding, callback) {
      //Slim down the object
      const newFake = {
         name: obj.name,
         country: obj.country.toUpperCase()
      };

      //Push the modified object down the pipeline
      this.push(newFake);

      //Signal that we are done with this chunk
      callback();
   }
}

//Instantiate a transform object
const transformer = new objTransform();

readStream
   .pipe(
      csv( { delimiter: ',' }, { objectMode: true } ) 
   )
   .pipe(transformer)
   .on('data', data => console.log(data));
