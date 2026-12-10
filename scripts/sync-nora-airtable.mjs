/**
 * Editorial content export: Airtable -> checked-in JSON used by the app.
 * Run with AIRTABLE_PAT set in a trusted server/CI environment. Never expose
 * Airtable credentials in VITE_* variables, browser code or committed files.
 * This fetches localized strings only; user answers are never sent to Airtable.
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const token = process.env.AIRTABLE_PAT;
if (!token) throw new Error("AIRTABLE_PAT is required in the server/CI environment.");
const base = "app4RbPWug3PUcwoo";
const table = "tblTr8LgJC6ohF1YW";
const dict = {};
let offset;
do {
  const url = new URL(`https://api.airtable.com/v0/${base}/${table}`);
  url.searchParams.set("pageSize","100");
  if (offset) url.searchParams.set("offset",offset);
  const response = await fetch(url,{headers:{Authorization:`Bearer ${token}`}});
  if (!response.ok) throw new Error(`Airtable sync failed: HTTP ${response.status}`);
  const data = await response.json();
  for (const record of data.records??[]) {
    const f=record.fields??{};
    if (!f["String Key"] || typeof f["String Key"]!=="string") continue;
    const values={en:f.English,pt:f.Portuguese,es:f.Spanish,de:f.German};
    dict[f["String Key"]]=Object.fromEntries(Object.entries(values).filter(([,v])=>typeof v==="string"&&v.trim()));
  }
  offset=data.offset;
} while (offset);
const dir=dirname(fileURLToPath(import.meta.url));
await writeFile(resolve(dir,"../src/nora/airtable-copy.json"),JSON.stringify(Object.fromEntries(Object.entries(dict).sort(([a],[b])=>a.localeCompare(b))),null,2)+"\n","utf8");
console.log(`Synced ${Object.keys(dict).length} localized strings. Review the diff before committing.`);
