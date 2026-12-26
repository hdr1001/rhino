//Solving the backpressure problem, an async pipeline
import csv from 'csvtojson';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline, Transform } from 'node:stream';

//Instantiate a read stream
const readStream = createReadStream('./fakerdataII.csv');

async function runPipeline() {
  try {
    await pipeline(
      readStream,                                // Source
      csv({ delimiter: ',' }, { objectMode: true }), // Parser
      new ObjTransformv2(),                      // Transformer
      stringifier,                               // Stringifier
      createWriteStream('./fdfake.txt')          // Destination
    );
    console.log('Pipeline completed successfully!');
  } catch (err) {
    console.error('Pipeline failed:', err.message);
  }
}

runPipeline();
