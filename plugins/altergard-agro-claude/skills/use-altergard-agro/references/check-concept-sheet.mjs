export const SHORT_WALK_GROUND_UNITS = 12;

export const CONCEPT_SHEET_CODES = [
  "arrival_missing",
  "destination_missing",
  "landmark_missing",
  "constant_width_region",
  "threshold_missing",
  "amount_out_of_band",
];

const ROLES = new Set([
  "arrival",
  "passage",
  "threshold",
  "room",
  "branch",
  "destination",
]);

function namedRegion(place) {
  return typeof place?.region === "string" ? place.region.trim() : "";
}

function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function sameWidth(places) {
  if (places.length === 0) return false;
  if (!places.every((place) => finiteNumber(place?.width))) return false;
  return places.every((place) => place.width === places[0].width);
}

function amountOf(places) {
  return places.reduce(
    (total, place) => total + (finiteNumber(place?.amount) ? place.amount : Number.NaN),
    0,
  );
}

function flatAndLong(places, shortWalk) {
  return sameWidth(places) && amountOf(places) > shortWalk;
}

export function checkConceptSheet(sheet, options = {}) {
  const shortWalk = options.shortWalk ?? SHORT_WALK_GROUND_UNITS;
  const codes = new Set();
  const places = Array.isArray(sheet?.places) ? sheet.places : [];

  if (places[0]?.role !== "arrival") codes.add("arrival_missing");
  if (!places.some((place) => place?.role === "destination")) codes.add("destination_missing");

  const landmark = typeof sheet?.landmark === "string" ? sheet.landmark.trim() : "";
  if (!ROLES.has(landmark)) codes.add("landmark_missing");

  const placeSum = amountOf(places);
  if (!finiteNumber(sheet?.amount) || !Number.isFinite(placeSum) || placeSum !== sheet.amount) {
    codes.add("amount_out_of_band");
  }

  const byRegion = new Map();
  for (const place of places) {
    const key = namedRegion(place);
    const group = byRegion.get(key) ?? [];
    group.push(place);
    byRegion.set(key, group);
  }
  if (
    flatAndLong(places, shortWalk)
    || [...byRegion.values()].some((group) => flatAndLong(group, shortWalk))
  ) {
    codes.add("constant_width_region");
  }

  let currentRegion = "";
  for (let index = 0; index < places.length; index += 1) {
    const region = namedRegion(places[index]);
    if (!region || region === currentRegion) continue;
    if (
      currentRegion
      && places[index]?.role !== "threshold"
      && places[index - 1]?.role !== "threshold"
    ) {
      codes.add("threshold_missing");
    }
    currentRegion = region;
  }

  return {
    accepted: codes.size === 0,
    codes: CONCEPT_SHEET_CODES.filter((code) => codes.has(code)),
  };
}
