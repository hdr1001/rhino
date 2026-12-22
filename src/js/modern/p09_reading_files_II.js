//Import the create read & write stream factory functions from
//the Node.js fs module
import { createReadStream, createWriteStream } from 'node:fs';

//A helper function to create a delay in the script
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

//Instantiate read stream I
const readStreamI = createReadStream('./fakerdata.csv', { encoding: 'utf8' });

//Create a callback on readStreamI's end event
readStreamI.on('end', () => console.log('end'));

//Iterate over the read stream
for await (const str of readStreamI) {
   console.log(str)
}

//Immediately after looping over the stream contents (end is fired first)
console.log('About to instantiate read stream II, note the high water mark');

//Pause to check if the end or the console.log cam first
await delay(5000);

//Instantiate read stream II with a high water mark
const readStreamII = createReadStream('./fakerdata.csv', { encoding: 'utf8', highWaterMark: 32 });

//Iterate over the read stream
for await (const str of readStreamII) {
   console.log(str)
}

//Create a copy of the input file transferring the data read to a write stream.
//This will work just fine if the read and write streams operate at the same
//speed or if the write stream can process data quicker than the read stream.
//However, things can go catastrophically wrong if the speed of the read stream
//is higher than the speed of the write stream. It is therefore better to use
//pipes
const readStreamIII = createReadStream('./fakerdata.csv', { encoding: 'utf8' });
const writeStream = createWriteStream('./fdcopy.csv', { encoding: 'utf8' });

readStreamIII.on('end', () => writeStream.end())

//Iterate over the read stream
for await (const str of readStreamIII) {
   writeStream.write(str)
}

console.log('End of the script');
