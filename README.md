# The 2027 Chaos Forecast Open

Entry for the make.fun bounty **"The 2027 Chaos Forecast Open"**
(`u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b`).

## The entry

`main.ts` writes a single forecast line to `/output/entry.txt`:

> By March 2027, eggs hit $14 a dozen, and a dad in the checkout line tells his son, 'Put it back. Cereal is dinner again.'

121 characters, one line, UTF-8. A concrete scene (a checkout line),
a number ($14 a dozen), and a sentence a parent would say out loud
when the 2027 economic crisis bites.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later (TypeScript runs natively). No dependencies,
no network, no secrets.

The program itself enforces the contract: it throws unless the line is
1–140 characters and a single line, so a bad line can never be written.
