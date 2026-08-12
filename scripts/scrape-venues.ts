import { loadAllEvents } from "../src/lib/scrapers";

async function main() {
  const result = await loadAllEvents();
  console.log("source:", result.source);
  for (const s of result.sources) {
    console.log(
      `${s.sourceId}: ok=${s.ok} count=${s.events.length}${
        s.error ? ` error=${s.error}` : ""
      }`
    );
  }
  const byCity = new Map<string, number>();
  for (const e of result.events) {
    byCity.set(e.city, (byCity.get(e.city) ?? 0) + 1);
  }
  console.log("cities:", Object.fromEntries(byCity));
  console.log(
    "sample upcoming:",
    result.events
      .filter((e) => e.status === "upcoming")
      .slice(0, 8)
      .map((e) => `${e.startTime.slice(0, 10)} ${e.city} ${e.name}`)
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
