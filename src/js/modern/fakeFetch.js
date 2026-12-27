//Get the ISO country codes
const txt_iso3166 = 'https://raw.githubusercontent.com/hdr1001/api_hub_rpr_ui/5814941f789d2dbc0018b0d61633f0080be4b4e3/assets/json/isoCountry.json';

//Get the raw ISO country codes
async function get_iso3166() {
    try {
        const resp = await fetch(txt_iso3166);
        const txt = await resp.text();
        return JSON.parse(txt);
    }
    catch(err) {
        return console.error(err);
    }
}

const arr_iso3166 = await get_iso3166();

if(!arr_iso3166) console.error('Unable to retrieve the ISO country codes');

//Map allows for a quick look-up
const countryToCode = new Map(
  arr_iso3166.map(elem => [elem.description.trim().toLowerCase(), elem.code])
);

//Fake fetch of country name to return a ISO country code
async function* isoCtryCode(objs) {
  for await (const obj of objs) {
    const key = typeof obj.country === 'string' ? obj.country.trim().toLowerCase() : '';

    const code = countryToCode.get(key);
    
    await new Promise(resolve => setTimeout(() => resolve(true), 50));

    yield code ? { ...obj, country: code } : obj;
  }
}

export default {
    isoCtryCode
}
