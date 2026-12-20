//Import the ReadableStream class from the Node.js fs/promises module
import { createReadStream } from 'node:fs';

const stream = createReadStream('./fakerdata.csv', { encoding: 'utf8' });

for await (const chunk of stream) {
   console.log(chunk);
}
