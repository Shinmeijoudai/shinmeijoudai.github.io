# Website regression checks

From the website repository:

```sh
npm install --prefix tests
npm --prefix tests test
```

Node.js 20 or later. JSDOM is a development-only dependency. Tests mock media/YouTube callbacks and verify document, filter, history and player lifecycle behavior; they do not certify native-device layout or uninterrupted YouTube streaming. Use the live review harness for responsive visual QA.
