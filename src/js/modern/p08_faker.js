//Faker is a popular library that generates fake (but reasonable) data
//https://fakerjs.dev (npm install @faker-js/faker --save-dev)
import { faker } from '@faker-js/faker';

let mockCompany, arr = [];

for(let i = 0; i < 10000; i++) {
   mockCompany= {
      id: faker.string.uuid(),
      name: faker.company.name(),
      tagline: faker.company.catchPhrase(),
      mission: faker.company.buzzPhrase(),
      industry: faker.commerce.department(),
      website: faker.internet.url(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      country: faker.location.country(),
   };

   arr.push(mockCompany);
}

const out = arr.reduce((acc, curr) => {
   let strCompany = '';
   Object.keys(curr).forEach(key => strCompany += `"${curr[key]}",`);
   acc.push(strCompany.slice(0, -1)); // Remove trailing comma
   return acc;
}, []);

console.log(out.join('\n'));
