/**
 * Local provenance dump for verified-only fight data.
 * Run: npm run report:sources
 */
import { buildLiveEvents } from "../src/lib/events-data";
import { resolveBoutSource, resolveEventSource } from "../src/lib/bout-sources";

const events = buildLiveEvents("local-report");
const counts = {
  verified: 0,
  card_pending_results: 0,
  schedule_tba: 0,
};

console.log("RINGCARD verified bout source report");
console.log(`Generated: ${new Date().toISOString()}`);
console.log(`Events: ${events.length}`);
console.log("=".repeat(88));

for (const event of events.sort(
  (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
)) {
  const evSrc = resolveEventSource(event);
  console.log("");
  console.log(`EVENT  ${event.name}`);
  console.log(`  id        ${event.id}`);
  console.log(`  when      ${event.startTime}`);
  console.log(`  venue     ${event.venue}, ${event.city}`);
  console.log(`  status    ${event.status}`);
  console.log(`  main      ${event.mainCardSummary}`);
  console.log(`  eventSrc  [${evSrc.confidence}] ${evSrc.note}`);
  for (const url of evSrc.urls) console.log(`             url: ${url}`);
  console.log("-".repeat(88));

  if (event.bouts.length === 0) {
    counts.schedule_tba += 1;
    console.log("  (no bouts — fight card TBA)");
    continue;
  }

  for (const bout of [...event.bouts].sort((a, b) => a.order - b.order)) {
    const src = resolveBoutSource(event, bout);
    counts[src.confidence] += 1;
    const tag =
      src.confidence === "verified"
        ? "[VERIFIED ]"
        : "[CARD/WAIT]";

    console.log(
      `  ${tag} #${bout.order}  ${bout.red.name}  vs  ${bout.blue.name}`
    );
    console.log(
      `             ${bout.discipline} · ${bout.weightClass} · result=${bout.result}` +
        (bout.resultDetail ? ` (${bout.resultDetail})` : "") +
        (bout.cardSection ? ` · ${bout.cardSection}` : "")
    );
    console.log(`             note: ${src.note}`);
    for (const url of src.urls) console.log(`             url:  ${url}`);
  }
}

const boutTotal = counts.verified + counts.card_pending_results;
console.log("");
console.log("=".repeat(88));
console.log("SUMMARY");
console.log(`  verified bouts            ${counts.verified}`);
console.log(
  `  card listed, result wait  ${counts.card_pending_results}  (LSC Jul 11)`
);
console.log(
  `  schedule TBA events       ${counts.schedule_tba}  (date only, no invented bouts)`
);
console.log(`  total bouts               ${boutTotal}`);
