const stockLengths = [8, 10, 12, 16, 18, 20];
const postPackingStockLengths = [8, 10, 12];
const postSingleStockLengths = [8, 10, 12, 16, 20];
const zFlashingLength = 8;

const actualWidth = {
  "2x8": 1.5,
  "2x10": 1.5,
  "2x12": 1.5
};

const actualDepth = {
  "2x8": 7.25,
  "2x10": 9.25,
  "2x12": 11.25
};

const hangerMap = {
  "2x8": "Simpson LUS28Z",
  "2x10": "Simpson LUS210Z",
  "2x12": "Simpson LUS212Z"
};

const doubleHangerMap = {
  "2x8": "Simpson LUS28-2",
  "2x10": "Simpson LUS210-2",
  "2x12": "Simpson LUS212-2"
};

const connectorNailSchedule = {
  "Simpson LUS28Z": { oneAndHalf: 6, threeInch: 4 },
  "Simpson LUS210Z": { oneAndHalf: 8, threeInch: 4 },
  "Simpson LUS212Z": { oneAndHalf: 10, threeInch: 6 },
  "Simpson LUS28-2": { oneAndHalf: 8, threeInch: 4 },
  "Simpson LUS210-2": { oneAndHalf: 8, threeInch: 4 },
  "Simpson LUS212-2": { oneAndHalf: 10, threeInch: 6 }
};

const hurricaneTieModel = "Simpson H2.5AZ Hurricane Tie";
const hurricaneTieOneAndHalfNailsEach = 10;
const beamDoubleHardware = { hexLagEach: 2, washerEach: 4, hexNutEach: 2 };
const lpc6zModel = "Simpson LPC6Z Adjustable Post Cap";
const lpc6zQtyPerTripleBeamPostConnection = 2;
const lpc6zNailsEach = 16;

// Porch roof (Category 2) constants. Stock-table and nail-count defaults are
// web-researched plausible values shown on warning cards WC-04/WC-05 — see
// PORCH-TAKEOFF-PLAN.md section 7 (client validates via hosted trial).
const LVL_STOCK_LENGTHS = [8, 10, 12, 14, 16, 18, 20, 24];
const PORCH_PITCH_PLACEHOLDER = 6; // most common US residential pitch; only behind WC-06
const LATERAL_TIE_RATINGS = {
  dtt1z: { model: "Simpson DTT1Z Deck Tension Tie", ratingLb: 750 },
  dtt2z: { model: "Simpson DTT2Z Deck Tension Tie", ratingLb: 1500 }
};
const PORCH_NAIL_DEFAULTS = {
  lru28zHeaderNails: 6,
  lru28zJoistNails: 5,
  h1zNailsEach: 10,
  msta15zNailsEach: 12,
  bc40zNailsEach: 8,
  lpc4zNailsPerConnection: 16
};
const beamFramingNailsEveryInches = 16;
const beamFramingNailSchedule = {
  "2x8": 3,
  "2x10": 4,
  "2x12": 5
};

const stairLru28zNailsEach = 10;
const stairLscNailsEach = 12;
let stairTakeoffDebugRows = [];
const supportPostLaserOffsets = {};

const vinylRailKitLengths = [72, 96, 120];
const vinylRailDefaultKitLengths = [72, 96];
const vinylRailMaxOcInches = 96;
const vinylRailPostWidthInchesDefault = 3.5;
const vinylRailBracketBiteInchesDefault = 0.75;
const vinylRailMaxSharedCutInches = 48;
const vinylRailPriceConfig = {
  level: {
    kitPrices: { 72: 82.3935, 96: 115.3563, 120: 149.3375 },
    kitCodes: { 72: "126LSW", 96: "128LSW", 120: "120LSW" },
    bracketPrice: 14.2226,
    bracketCode: "1LBPW",
    bracketItem: "1000 Series Level Bracket Pack"
  },
  stair: {
    kitPrices: { 96: 119.2276 },
    kitCodes: { 96: "128SSW" },
    bracketPrice: 16.0041,
    bracketCode: "1SBPW",
    bracketItem: "1000 Series Stair Bracket Pack"
  }
};

let ledgerSectionCounter = 0;
let rimJoistSectionCounter = 0;
let joistSectionCounter = 0;
let beamSectionCounter = 0;
let miscPostGroupCounter = 0;
let railingRunCounter = 0;
let railingLineCounter = 0;
const connectedSharedStairPostIds = new Set();
const approvedBeamSignatures = {};
const approvedRimJoistSignatures = {};
const selectedRimJoistStockOptions = {};
const approvedLedgerSignatures = {};
const selectedLedgerStockOptions = {};
const approvedJoistStockSignatures = {};
const selectedJoistStockOptions = {};
const approvedVinylRailShareSignatures = {};
const approvedProjectOptimizationSignatures = {};
const warningConfirmed = {}; // WC-xx card ids -> true (project state, not takeoff qty)
const approvedPorchSignatures = {};
let currentPorchLongSignature = "";
let lastPorchState = null;

let fasciaRunCounter = 0;
let approvedFasciaHeightSignature = null;
let approvedFasciaStockSignature = null;

let approvedStairRailShareSignature = null;
let compositeFieldZoneCounter = 0;
let compositeAccentSectionCounter = 0;
let compositePictureFrameSectionCounter = 0;
const selectedCompositeLongBoardOptions = {};
const approvedCompositeLongBoardSignatures = {};


function getNumber(id) {
  return Number(document.getElementById(id)?.value) || 0;
}

function getValue(id) {
  return document.getElementById(id)?.value || "";
}

function feetInchesToFeet(ft, inches) {
  return (Number(ft) || 0) + ((Number(inches) || 0) / 12);
}

function feetToInchesTotal(feet) {
  return Math.round((Number(feet) || 0) * 12);
}

function inchesToFeetDecimal(inches) {
  return (Number(inches) || 0) / 12;
}

function formatFeetInchesFromInches(totalInches) {
  const sign = totalInches < 0 ? "-" : "";
  const abs = Math.abs(Math.round(totalInches));
  const ft = Math.floor(abs / 12);
  const inches = abs % 12;
  return `${sign}${ft}' ${inches}"`;
}

function formatFeetInchesFromFeet(feet) {
  return formatFeetInchesFromInches(feetToInchesTotal(feet));
}

function formatLengthForTakeoff(feet) {
  return formatFeetInchesFromFeet(feet);
}

function formatTakeoffText(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/(\d+\.\d{3,})'(?=\s|$|[,.;])/g, (_, number) => formatFeetInchesFromFeet(Number(number)))
    .replace(/(\d+\.\d{3,})\s*(ft|lf)\b/g, (_, number) => `${formatFeetInchesFromFeet(Number(number))}`)
    .replace(/(\d+\.\d{3,})\s*LF\b/g, (_, number) => `${formatFeetInchesFromFeet(Number(number))}`)
    .replace(/(\d+\.\d{3,})/g, (_, number) => Number(number).toFixed(2));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function splitTakeoffNoteLines(notes) {
  const rawNotes = Array.isArray(notes) ? notes : [notes];
  return rawNotes
    .flatMap(note => String(note ?? "").split(/;\s*/g))
    .map(note => formatTakeoffText(note).trim())
    .filter(Boolean);
}

function renderTakeoffNotes(notes) {
  const rawLines = splitTakeoffNoteLines(notes);
  const counts = new Map();

  rawLines.forEach(line => {
    const clean = String(line || "").trim();
    if (!clean) return;
    counts.set(clean, (counts.get(clean) || 0) + 1);
  });

  const lines = Array.from(counts.entries()).map(([line, qty]) =>
    qty > 1 ? `${qty} × ${line}` : line
  );

  if (lines.length === 0) return "";
  return lines
    .map(line => `<div class="takeoff-note-line">${escapeHtml(line)}</div>`)
    .join("");
}

function addItem(items, bucket, item, qty, unit, notes = "", options = {}) {
  items.push({ bucket, item, qty, unit, notes, delivery: options.delivery || 1 });
}

function inferWorkPhaseFromSource(source = "") {
  const text = String(source).toLowerCase();
  if (text.includes("ledger")) return "Ledger";
  if (text.includes("rim joist")) return "Rim Joists";
  if (text.includes("joist section") || text.includes("joist")) return "Joists";
  if (text.includes("support post") || text.includes("misc post") || text.includes("post")) return "Support Posts";
  if (text.includes("beam")) return "Beams";
  if (text.includes("stair")) return "Stairs";
  return "General";
}

function addCut(cuts, size, length, qty, source, forceSinglePiece = false, options = {}) {
  if (qty <= 0 || length <= 0) return;
  cuts.push({
    size,
    length,
    qty,
    source,
    forceSinglePiece,
    packingStockLengths: options.packingStockLengths || null,
    singleStockLengths: options.singleStockLengths || null,
    materialLabel: options.materialLabel || null,
    materialBucket: options.materialBucket || "Lumber",
    workPhase: options.workPhase || inferWorkPhaseFromSource(source),
    optimizationGroup: options.optimizationGroup || options.workPhase || inferWorkPhaseFromSource(source),
    delivery: options.delivery || 1,
    compositeProduct: options.compositeProduct || null,
    compositeProfileEligibility: options.compositeProfileEligibility || null,
    profileDecisionKey: options.profileDecisionKey || null,
    profileSourceType: options.profileSourceType || null
  });
}

function createFramingSectionCard(options) {
  const {
    containerId,
    cardType,
    cardId,
    title,
    removeFunctionName,
    lengthInputId,
    sizeSelectId,
    defaultLength,
    defaultSize,
    defaultInches = 0,
    rimPosition = "front"
  } = options;

  const container = document.getElementById(containerId);
  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = cardType;
  card.dataset.cardId = cardId;

  const duplicateButton = cardType === "ledger"
    ? `<button class="small-btn" type="button" onclick="duplicateLedgerSection(${cardId})">Duplicate</button>`
    : cardType === "rimJoist"
      ? `<button class="small-btn" type="button" onclick="duplicateRimJoistSection(${cardId})">Duplicate</button>`
      : "";

  const ledgerExtraFields = cardType === "ledger"
    ? `
      <div>
        <label>Ledger Type</label>
        <select id="ledgerType_${cardId}" onchange="toggleLedgerType(${cardId}); calculate();">
          <option value="standard" selected>Standard Ledger</option>
          <option value="fireplace">Fireplace Bumpout</option>
        </select>
      </div>

      <div class="ledger-fireplace-field-${cardId}" style="display:none;">
        <label>Fireplace Width - Feet</label>
        <div class="unit-input">
          <input id="ledgerFireplaceWidthFt_${cardId}" type="number" value="4" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      <div class="ledger-fireplace-field-${cardId}" style="display:none;">
        <label>Fireplace Width - Inches</label>
        <div class="unit-input">
          <input id="ledgerFireplaceWidthIn_${cardId}" type="number" value="0" min="0" max="11" step="1">
          <span>inches</span>
        </div>
      </div>
    `
    : "";

  const rimJoistExtraFields = cardType === "rimJoist"
    ? `
      <div>
        <label>Rim Joist Location</label>
        <select id="rimJoistPosition_${cardId}">
          <option value="front" ${rimPosition === "front" ? "selected" : ""}>Front Rim Joist</option>
          <option value="left" ${rimPosition === "left" ? "selected" : ""}>Left Rim Joist</option>
          <option value="right" ${rimPosition === "right" ? "selected" : ""}>Right Rim Joist</option>
        </select>
      </div>

      <div>
        <label>Rim Joist Ply</label>
        <select id="rimJoistPly_${cardId}">
          <option value="1" selected>Single</option>
          <option value="2">Double</option>
          <option value="3">Triple</option>
        </select>
      </div>
    `
    : "";

  card.innerHTML = `
    <div class="framing-card-header">
      <h4>${title} ${cardId}</h4>
      <div class="card-actions">
        ${duplicateButton}
        <button class="remove-btn" type="button" onclick="${removeFunctionName}(${cardId})">Remove</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <label>${title} Length - Feet</label>
        <div class="unit-input">
          <input id="${lengthInputId}_${cardId}" type="number" value="${defaultLength}" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      ${cardType === "ledger" || cardType === "rimJoist" ? `
        <div>
          <label>${title} Length - Inches</label>
          <div class="unit-input">
            <input id="${lengthInputId}In_${cardId}" type="number" value="${defaultInches}" min="0" max="11" step="1">
            <span>inches</span>
          </div>
        </div>
      ` : ""}

      <div>
        <label>${title} Lumber Size</label>
        <select id="${sizeSelectId}_${cardId}">
          <option value="2x8" ${defaultSize === "2x8" ? "selected" : ""}>2x8 Treated</option>
          <option value="2x10" ${defaultSize === "2x10" ? "selected" : ""}>2x10 Treated</option>
          <option value="2x12" ${defaultSize === "2x12" ? "selected" : ""}>2x12 Treated</option>
        </select>
      </div>
      ${ledgerExtraFields}
      ${rimJoistExtraFields}
    </div>

    ${cardType === "ledger" ? `<div id="ledgerApproval_${cardId}" class="approval-panel" style="display:none;"></div>` : ""}
    ${cardType === "rimJoist" ? `<div id="rimJoistApproval_${cardId}" class="approval-panel" style="display:none;"></div>` : ""}
  `;

  container.appendChild(card);
}

function createJoistSectionCard(cardId, defaultWidth = 16, defaultLength = 12, defaultSize = "2x10") {
  const container = document.getElementById("joistSections");
  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = "joist";
  card.dataset.cardId = cardId;

  card.innerHTML = `
    <div class="framing-card-header">
      <h4>Joist Section ${cardId}</h4>
      <button class="remove-btn" type="button" onclick="removeJoistSection(${cardId})">Remove</button>
    </div>

    <div class="grid">
      <div>
        <label>Calculation Mode</label>
        <select id="joistMode_${cardId}" onchange="toggleJoistMode(${cardId})">
          <option value="estimator">Estimator - Calculate From Width</option>
          <option value="manual" selected>Manual - Enter Joist Quantity</option>
          <option value="sistered">Sistered Joists - Two Member Lengths</option>
        </select>
      </div>

      <div class="joist-estimator-field-${cardId}" style="display:none;">
        <label>Joist Layout Width (ft)</label>
        <input id="joistLayoutWidth_${cardId}" type="number" value="${defaultWidth}" min="0" step="0.01">
      </div>

      <div class="joist-estimator-field-${cardId}" style="display:none;">
        <label>Joist Spacing</label>
        <select id="joistSpacing_${cardId}">
          <option value="12">12 OC</option>
          <option value="16" selected>16 OC</option>
        </select>
      </div>

      <div class="joist-manual-field-${cardId}">
        <label>Manual Joist Quantity</label>
        <input id="manualJoistQty_${cardId}" type="number" value="10" min="0" step="1">
      </div>

      <div class="joist-standard-length-field-${cardId}">
        <label>Joist Length (ft)</label>
        <input id="joistLength_${cardId}" type="number" value="${defaultLength}" min="0" step="0.01">
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Sistered Joist Assembly Quantity</label>
        <input id="sisteredJoistQty_${cardId}" type="number" value="1" min="0" step="1">
        <p class="small-note">Each assembly contains one member of Length 1 and one member of Length 2.</p>
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Sistered Member 1 Length - Feet</label>
        <div class="unit-input">
          <input id="sisteredJoistLength1Ft_${cardId}" type="number" value="${defaultLength}" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Sistered Member 1 Length - Inches</label>
        <div class="unit-input">
          <input id="sisteredJoistLength1In_${cardId}" type="number" value="0" min="0" max="11" step="1">
          <span>inches</span>
        </div>
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Sistered Member 2 Length - Feet</label>
        <div class="unit-input">
          <input id="sisteredJoistLength2Ft_${cardId}" type="number" value="${defaultLength}" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Sistered Member 2 Length - Inches</label>
        <div class="unit-input">
          <input id="sisteredJoistLength2In_${cardId}" type="number" value="0" min="0" max="11" step="1">
          <span>inches</span>
        </div>
      </div>

      <div>
        <label>Joist Lumber Size</label>
        <select id="joistSize_${cardId}">
          <option value="2x8" ${defaultSize === "2x8" ? "selected" : ""}>2x8 Treated</option>
          <option value="2x10" ${defaultSize === "2x10" ? "selected" : ""}>2x10 Treated</option>
          <option value="2x12" ${defaultSize === "2x12" ? "selected" : ""}>2x12 Treated</option>
        </select>
      </div>

      <div>
        <label>Hurricane Ties Per Joist</label>
        <input id="hurricaneTiesPerJoist_${cardId}" type="number" value="1" min="0" step="1">
      </div>

      <div class="joist-sistered-field-${cardId}" style="display:none;">
        <label>Hangers Per Sistered Joist Assembly</label>
        <input id="hangersPerSisteredJoist_${cardId}" type="number" value="1" min="0" step="1">
      </div>

      <div>
        <label>Beam Nail Points Per Joist</label>
        <input id="beamNailPointsPerJoist_${cardId}" type="number" value="1" min="0" step="1">
      </div>
    </div>

    <div id="joistApproval_${cardId}" class="approval-panel" style="display:none;"></div>
  `;

  container.appendChild(card);
}
function toggleJoistMode(id) {
  const mode = getValue(`joistMode_${id}`);

  document.querySelectorAll(`.joist-estimator-field-${id}`).forEach(el => {
    el.style.display = mode === "estimator" ? "block" : "none";
  });

  document.querySelectorAll(`.joist-manual-field-${id}`).forEach(el => {
    el.style.display = mode === "manual" ? "block" : "none";
  });

  document.querySelectorAll(`.joist-standard-length-field-${id}`).forEach(el => {
    el.style.display = mode === "sistered" ? "none" : "block";
  });

  document.querySelectorAll(`.joist-sistered-field-${id}`).forEach(el => {
    el.style.display = mode === "sistered" ? "block" : "none";
  });

  calculate();
}

function addLedgerSection(defaultLength = 16, defaultSize = "2x10", defaultInches = 0) {
  ledgerSectionCounter += 1;

  createFramingSectionCard({
    containerId: "ledgerSections",
    cardType: "ledger",
    cardId: ledgerSectionCounter,
    title: "Ledger",
    removeFunctionName: "removeLedgerSection",
    lengthInputId: "ledgerLength",
    sizeSelectId: "ledgerSize",
    defaultLength,
    defaultSize,
    defaultInches
  });

  toggleLedgerType(ledgerSectionCounter);
  calculate();
}

function toggleLedgerType(id) {
  const type = getValue(`ledgerType_${id}`) || "standard";
  document.querySelectorAll(`.ledger-fireplace-field-${id}`).forEach(el => {
    el.style.display = type === "fireplace" ? "block" : "none";
  });
}

function duplicateLedgerSection(id) {
  const sourceCard = document.querySelector(`[data-card-type="ledger"][data-card-id="${id}"]`);
  if (!sourceCard) return;

  const length = getNumber(`ledgerLength_${id}`);
  const lengthInches = getNumber(`ledgerLengthIn_${id}`);
  const size = getValue(`ledgerSize_${id}`) || "2x10";
  const type = getValue(`ledgerType_${id}`) || "standard";
  const fireplaceFt = getNumber(`ledgerFireplaceWidthFt_${id}`);
  const fireplaceIn = getNumber(`ledgerFireplaceWidthIn_${id}`);

  addLedgerSection(length, size, lengthInches);
  const newId = ledgerSectionCounter;
  setInputValue(`ledgerType_${newId}`, type);
  setInputValue(`ledgerFireplaceWidthFt_${newId}`, fireplaceFt);
  setInputValue(`ledgerFireplaceWidthIn_${newId}`, fireplaceIn);
  toggleLedgerType(newId);
  delete approvedLedgerSignatures[newId];
  delete selectedLedgerStockOptions[newId];
  calculate();
}

function removeLedgerSection(id) {
  const card = document.querySelector(`[data-card-type="ledger"][data-card-id="${id}"]`);
  if (card) card.remove();
  delete approvedLedgerSignatures[id];
  delete selectedLedgerStockOptions[id];
  calculate();
}

function addRimJoistSection(defaultLength = 16, defaultSize = "2x8", rimPosition = "front", defaultInches = 0, defaultPly = 1) {
  rimJoistSectionCounter += 1;

  createFramingSectionCard({
    containerId: "rimJoistSections",
    cardType: "rimJoist",
    cardId: rimJoistSectionCounter,
    title: "Rim Joist",
    removeFunctionName: "removeRimJoistSection",
    lengthInputId: "rimJoistLength",
    sizeSelectId: "rimJoistSize",
    defaultLength,
    defaultSize,
    defaultInches,
    rimPosition
  });

  setInputValue(`rimJoistPly_${rimJoistSectionCounter}`, Math.max(1, Number(defaultPly) || 1));
  calculate();
}

function duplicateRimJoistSection(id) {
  const sourceCard = document.querySelector(`[data-card-type="rimJoist"][data-card-id="${id}"]`);
  if (!sourceCard) return;

  const length = getNumber(`rimJoistLength_${id}`);
  const inches = getNumber(`rimJoistLengthIn_${id}`);
  const size = getValue(`rimJoistSize_${id}`) || "2x8";
  const position = getValue(`rimJoistPosition_${id}`) || "front";
  const ply = Math.max(1, getNumber(`rimJoistPly_${id}`) || 1);

  addRimJoistSection(length, size, position, inches, ply);
  delete approvedRimJoistSignatures[rimJoistSectionCounter];
  delete selectedRimJoistStockOptions[rimJoistSectionCounter];
}

function removeRimJoistSection(id) {
  const card = document.querySelector(`[data-card-type="rimJoist"][data-card-id="${id}"]`);
  if (card) card.remove();
  delete approvedRimJoistSignatures[id];
  delete selectedRimJoistStockOptions[id];
  calculate();
}

function addJoistSection(defaultWidth = 16, defaultLength = 12, defaultSize = "2x10") {
  joistSectionCounter += 1;
  createJoistSectionCard(joistSectionCounter, defaultWidth, defaultLength, defaultSize);
  toggleJoistMode(joistSectionCounter);
  calculate();
}

function removeJoistSection(id) {
  const card = document.querySelector(`[data-card-type="joist"][data-card-id="${id}"]`);
  if (card) card.remove();

  Object.keys(approvedJoistStockSignatures)
    .filter(key => key.startsWith(`${id}:`))
    .forEach(key => delete approvedJoistStockSignatures[key]);

  Object.keys(selectedJoistStockOptions)
    .filter(key => key.startsWith(`${id}:`))
    .forEach(key => delete selectedJoistStockOptions[key]);

  calculate();
}


function createBeamSectionCard(cardId, defaultTotalFt = 18, defaultTotalIn = 0, defaultSize = "2x10", defaultPly = 2) {
  const container = document.getElementById("beamSections");
  const displayNumber = container
    ? container.querySelectorAll(`[data-card-type="beam"]`).length + 1
    : 1;
  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = "beam";
  card.dataset.cardId = cardId;

  card.innerHTML = `
    <div class="framing-card-header">
      <h4 class="beam-section-display-title">Beam Section ${displayNumber}</h4>
      <div class="card-actions">
        <button class="small-btn" type="button" onclick="duplicateBeamSection(${cardId})">Duplicate</button>
        <button class="remove-btn" type="button" onclick="removeBeamSection(${cardId})">Remove</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <label>Beam Name</label>
        <input id="beamName_${cardId}" type="text" value="Beam ${displayNumber}">
      </div>

      <div>
        <label>Beam Lumber Size</label>
        <select id="beamSize_${cardId}">
          <option value="2x8" ${defaultSize === "2x8" ? "selected" : ""}>2x8 Treated</option>
          <option value="2x10" ${defaultSize === "2x10" ? "selected" : ""}>2x10 Treated</option>
          <option value="2x12" ${defaultSize === "2x12" ? "selected" : ""}>2x12 Treated</option>
        </select>
      </div>

      <div>
        <label>Beam Ply</label>
        <select id="beamPly_${cardId}">
          <option value="1" ${defaultPly === 1 ? "selected" : ""}>Single</option>
          <option value="2" ${defaultPly === 2 ? "selected" : ""}>Double</option>
          <option value="3" ${defaultPly === 3 ? "selected" : ""}>Triple</option>
        </select>
      </div>

      <div>
        <label>Force Single Piece Beam</label>
        <select id="beamForceSingle_${cardId}" onchange="calculate()">
          <option value="no">No - Optimize Split</option>
          <option value="yes" selected>Yes - Max 20'</option>
        </select>
      </div>

      <div>
        <label>Beam-to-Post Connection</label>
        <select id="beamPostConnection_${cardId}" onchange="calculate()">
          <option value="lag" selected>Hex Lag Bolts</option>
          <option value="through">Through-Bolts 1/2"×12" (2 per post)</option>
        </select>
      </div>

      <div>
        <label>Total Beam Span - Feet</label>
        <div class="unit-input">
          <input id="beamTotalFt_${cardId}" type="number" value="${defaultTotalFt}" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      <div>
        <label>Total Beam Span - Inches</label>
        <div class="unit-input">
          <input id="beamTotalIn_${cardId}" type="number" value="${defaultTotalIn}" min="0" max="11" step="1">
          <span>inches</span>
        </div>
      </div>

      <div>
        <label>Span/Cantilever Segments</label>
        <select id="beamSegmentCount_${cardId}" onchange="renderBeamSegmentInputs(${cardId})">
          <option value="1">1 segment</option>
          <option value="2">2 segments</option>
          <option value="3">3 segments</option>
          <option value="4" selected>4 segments</option>
          <option value="5">5 segments</option>
          <option value="6">6 segments</option>
          <option value="7">7 segments</option>
          <option value="8">8 segments</option>
        </select>
      </div>
    </div>

    <div class="subsection beam-builder">
      <h5>Manual Span Builder</h5>
      <p class="small-note">Enter plan dimensions from center-to-center: cantilever 1, span 1, span 2, etc., and cantilever 2.</p>
      <div id="beamSegmentInputs_${cardId}" class="section-input-row"></div>
    </div>

    <div id="beamApproval_${cardId}" class="approval-panel"></div>
  `;

  container.appendChild(card);
  renderBeamSegmentInputs(cardId);
}

function getDefaultBeamSegmentLabel(count, index) {
  if (count === 1) return "Span 1";
  if (index === 1) return "Cantilever 1";
  if (index === count) return "Cantilever 2";
  return `Span ${index - 1}`;
}

function getDefaultBeamSegmentFeet(count, index) {
  if (index === 1 || index === count) return 1;
  if (count === 4) return index === 2 ? 8 : 8;
  return 6;
}

function renderBeamSegmentInputs(cardId) {
  const container = document.getElementById(`beamSegmentInputs_${cardId}`);
  if (!container) return;

  const count = Math.max(1, getNumber(`beamSegmentCount_${cardId}`));
  const existingValues = {};

  Array.from(container.querySelectorAll("input, select")).forEach(input => {
    existingValues[input.id] = input.value;
  });

  container.innerHTML = "";

  for (let i = 1; i <= count; i++) {
    const wrapper = document.createElement("div");
    wrapper.className = "beam-segment-input";

    wrapper.innerHTML = `
      <label>Segment ${i} Type</label>
      <input id="beamSegmentLabel_${cardId}_${i}" type="text" value="${existingValues[`beamSegmentLabel_${cardId}_${i}`] || getDefaultBeamSegmentLabel(count, i)}">
      <label>Feet</label>
      <div class="unit-input">
        <input id="beamSegmentFt_${cardId}_${i}" type="number" value="${existingValues[`beamSegmentFt_${cardId}_${i}`] || getDefaultBeamSegmentFeet(count, i)}" min="0" step="1">
        <span>feet</span>
      </div>
      <label>Inches</label>
      <div class="unit-input">
        <input id="beamSegmentIn_${cardId}_${i}" type="number" value="${existingValues[`beamSegmentIn_${cardId}_${i}`] || 0}" min="0" max="11" step="1">
        <span>inches</span>
      </div>
    `;

    container.appendChild(wrapper);
  }

  calculate();
}

function refreshBeamSectionDisplayNames() {
  const cards = Array.from(
    document.querySelectorAll(`[data-card-type="beam"]`)
  );

  cards.forEach((card, index) => {
    const displayNumber = index + 1;
    const cardId = card.dataset.cardId;
    const title = card.querySelector(".beam-section-display-title");
    const nameInput = document.getElementById(`beamName_${cardId}`);

    if (title) {
      title.textContent = `Beam Section ${displayNumber}`;
    }

    if (nameInput) {
      const currentName = String(nameInput.value || "").trim();

      // Renumber only blank or automatically generated beam names.
      // User-entered names such as "Deck Back" remain unchanged.
      if (!currentName || /^Beam \d+$/.test(currentName)) {
        nameInput.value = `Beam ${displayNumber}`;
      }
    }
  });
}

function addBeamSection(defaultTotalFt = 18, defaultTotalIn = 0, defaultSize = "2x10", defaultPly = 2) {
  beamSectionCounter += 1;
  createBeamSectionCard(beamSectionCounter, defaultTotalFt, defaultTotalIn, defaultSize, defaultPly);
  refreshBeamSectionDisplayNames();
  calculate();
}

function duplicateBeamSection(id) {
  const sourceCard = document.querySelector(`[data-card-type="beam"][data-card-id="${id}"]`);
  if (!sourceCard) return;

  const newId = beamSectionCounter + 1;
  const totalFt = getNumber(`beamTotalFt_${id}`);
  const totalIn = getNumber(`beamTotalIn_${id}`);
  const size = getValue(`beamSize_${id}`) || "2x10";
  const ply = Math.max(1, getNumber(`beamPly_${id}`));
  const forceSingle = getValue(`beamForceSingle_${id}`);
  const postConnection = getValue(`beamPostConnection_${id}`) || "lag";
  const segmentCount = Math.max(1, getNumber(`beamSegmentCount_${id}`));

  addBeamSection(totalFt, totalIn, size, ply);

  setInputValue(`beamForceSingle_${newId}`, forceSingle);
  setInputValue(`beamPostConnection_${newId}`, postConnection);
  setInputValue(`beamSegmentCount_${newId}`, segmentCount);
  renderBeamSegmentInputs(newId);

  for (let i = 1; i <= segmentCount; i++) {
    setInputValue(`beamSegmentLabel_${newId}_${i}`, getValue(`beamSegmentLabel_${id}_${i}`));
    setInputValue(`beamSegmentFt_${newId}_${i}`, getNumber(`beamSegmentFt_${id}_${i}`));
    setInputValue(`beamSegmentIn_${newId}_${i}`, getNumber(`beamSegmentIn_${id}_${i}`));
  }

  delete approvedBeamSignatures[newId];
  refreshBeamSectionDisplayNames();
  calculate();
}

function setInputValue(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value;
}

function removeBeamSection(id) {
  const card = document.querySelector(`[data-card-type="beam"][data-card-id="${id}"]`);
  if (card) card.remove();
  delete approvedBeamSignatures[id];
  refreshBeamSectionDisplayNames();
  calculate();
}

function getBeamSections() {
  return Array.from(document.querySelectorAll(`[data-card-type="beam"]`)).map(card => {
    const id = card.dataset.cardId;
    const segmentCount = Math.max(1, getNumber(`beamSegmentCount_${id}`));
    const segments = [];

    for (let i = 1; i <= segmentCount; i++) {
      const label = getValue(`beamSegmentLabel_${id}_${i}`) || getDefaultBeamSegmentLabel(segmentCount, i);
      const ft = getNumber(`beamSegmentFt_${id}_${i}`);
      const inches = getNumber(`beamSegmentIn_${id}_${i}`);
      const length = feetInchesToFeet(ft, inches);
      if (length > 0) segments.push({ index: i, label, ft, inches, length, inchesTotal: feetToInchesTotal(length) });
    }

    return {
      id,
      name: getValue(`beamName_${id}`) || `Beam ${id}`,
      size: getValue(`beamSize_${id}`),
      ply: Math.max(1, getNumber(`beamPly_${id}`)),
      forceSingle: getValue(`beamForceSingle_${id}`) === "yes",
      postConnection: getValue(`beamPostConnection_${id}`) || "lag",
      totalLength: feetInchesToFeet(getNumber(`beamTotalFt_${id}`), getNumber(`beamTotalIn_${id}`)),
      totalInches: feetToInchesTotal(feetInchesToFeet(getNumber(`beamTotalFt_${id}`), getNumber(`beamTotalIn_${id}`))),
      segments
    };
  }).filter(section => section.totalLength > 0 || section.segments.length > 0);
}

function createBeamSignature(section, recommendation) {
  return JSON.stringify({
    name: section.name,
    size: section.size,
    ply: section.ply,
    forceSingle: section.forceSingle,
    totalInches: section.totalInches,
    segments: section.segments.map(segment => ({ label: segment.label, inches: segment.inchesTotal })),
    recommendation: recommendation.pieces.map(piece => ({ stockLength: piece.stockLength, cutInches: piece.cutInches }))
  });
}

function getBeamStockLengthsForSize(size) {
  return size === "2x12"
    ? [8, 10, 12, 14, 16, 18, 20]
    : stockLengths;
}

function optimizeBeamBySegments(section) {
  const beamStockLengths = getBeamStockLengthsForSize(section.size);
  const segmentLengths = section.segments.map(segment => segment.inchesTotal);
  const declaredTotal = section.totalInches;
  const enteredTotal = segmentLengths.reduce((sum, value) => sum + value, 0);
  const targetTotal = declaredTotal > 0 ? declaredTotal : enteredTotal;

  if (targetTotal <= 0) {
    return { pieces: [], wasteInches: 0, method: "No beam length entered", valid: false, enteredTotal, declaredTotal, targetTotal };
  }

  if (section.forceSingle) {
    if (targetTotal > 240) {
      return {
        pieces: [],
        wasteInches: 0,
        method: "Force single piece beam is only allowed up to 20'. Turn off force single piece or reduce beam length.",
        valid: false,
        enteredTotal,
        declaredTotal,
        targetTotal
      };
    }

    const stock = beamStockLengths.find(stockLength => stockLength * 12 >= targetTotal) || 20;
    return {
      pieces: [{ stockLength: stock, cutInches: targetTotal, segmentStart: 1, segmentEnd: section.segments.length || 1 }],
      wasteInches: (stock * 12) - targetTotal,
      method: "Single piece beam forced and accepted because beam length is 20' or less.",
      valid: true,
      enteredTotal,
      declaredTotal,
      targetTotal
    };
  }

  if (segmentLengths.length === 0) {
    const stock = beamStockLengths.find(stockLength => stockLength * 12 >= targetTotal);
    if (stock) {
      return {
        pieces: [{ stockLength: stock, cutInches: targetTotal, segmentStart: 1, segmentEnd: 1 }],
        wasteInches: (stock * 12) - targetTotal,
        method: "Optimized from declared total only. No span break points entered.",
        valid: true,
        enteredTotal,
        declaredTotal,
        targetTotal
      };
    }
  }

  const n = segmentLengths.length;
  const prefix = [0];
  for (let i = 0; i < n; i++) prefix.push(prefix[i] + segmentLengths[i]);

  const dp = Array(n + 1).fill(null);
  dp[0] = { wasteInches: 0, pieces: [], pieceCount: 0 };

  for (let i = 0; i < n; i++) {
    if (!dp[i]) continue;

    for (let j = i + 1; j <= n; j++) {
      const cutInches = prefix[j] - prefix[i];
      if (cutInches <= 0 || cutInches > 240) continue;

      const stock = beamStockLengths.find(stockLength => stockLength * 12 >= cutInches);
      if (!stock) continue;

      const wasteInches = (stock * 12) - cutInches;
      const candidate = {
        wasteInches: dp[i].wasteInches + wasteInches,
        pieceCount: dp[i].pieceCount + 1,
        pieces: [
          ...dp[i].pieces,
          { stockLength: stock, cutInches, segmentStart: i + 1, segmentEnd: j }
        ]
      };

      const current = dp[j];
      if (
        !current ||
        candidate.wasteInches < current.wasteInches ||
        (candidate.wasteInches === current.wasteInches && candidate.pieceCount < current.pieceCount) ||
        (candidate.wasteInches === current.wasteInches && candidate.pieceCount === current.pieceCount && candidate.pieces.some((p, idx) => p.stockLength < (current.pieces[idx]?.stockLength || Infinity)))
      ) {
        dp[j] = candidate;
      }
    }
  }

  if (dp[n]) {
    return {
      pieces: dp[n].pieces,
      wasteInches: dp[n].wasteInches,
      method: "Optimized split using only entered span/cantilever break points. Each splice lands on a segment boundary.",
      valid: true,
      enteredTotal,
      declaredTotal,
      targetTotal
    };
  }

  const fallback = optimizePiecesForSingleCut(inchesToFeetDecimal(targetTotal), beamStockLengths);
  return {
    pieces: fallback.pieces.map(pieceLength => ({ stockLength: pieceLength, cutInches: Math.min(pieceLength * 12, targetTotal), segmentStart: 1, segmentEnd: n || 1 })),
    wasteInches: feetToInchesTotal(fallback.waste),
    method: "No span-boundary split found. Fallback used general lumber optimizer. Review manually before approving.",
    valid: fallback.pieces.length > 0,
    enteredTotal,
    declaredTotal,
    targetTotal
  };
}

function approveBeamSplit(id) {
  const section = getBeamSections().find(beam => String(beam.id) === String(id));
  if (!section) return;

  const recommendation = optimizeBeamBySegments(section);
  if (!recommendation.valid) return;

  approvedBeamSignatures[id] = createBeamSignature(section, recommendation);
  calculate();
}

function clearBeamApproval(id) {
  delete approvedBeamSignatures[id];
  calculate();
}

function renderBeamApproval(section, recommendation, isApproved, isTotalMatch) {
  const panel = document.getElementById(`beamApproval_${section.id}`);
  if (!panel) return;

  const approvalLabel = isApproved ? "APPROVED" : "NEEDS APPROVAL";
  const approvalNote = isApproved ? "Included in takeoff" : "Not included in takeoff";
  const statusClass = isApproved ? "approved" : "pending";
  const totalCheckText = isTotalMatch
    ? "Matches"
    : `Mismatch by ${formatFeetInchesFromInches(recommendation.enteredTotal - recommendation.declaredTotal)}`;
  const totalCheckClass = isTotalMatch ? "approval-ok" : "approval-warning";

  const splitRows = recommendation.pieces.length > 0
    ? recommendation.pieces.map((piece, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${piece.segmentStart === piece.segmentEnd ? `Segment ${piece.segmentStart}` : `Segments ${piece.segmentStart}-${piece.segmentEnd}`}</td>
        <td>${formatFeetInchesFromInches(piece.cutInches)}</td>
        <td>${section.size}x${piece.stockLength}'</td>
        <td>${section.ply}</td>
      </tr>
    `).join("")
    : `
      <tr>
        <td colspan="5">No valid recommendation yet.</td>
      </tr>
    `;

  panel.className = `approval-panel ${statusClass}`;
  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>${section.name} Beam Approval</h5>
        <p>${section.ply}-ply ${section.size} beam</p>
      </div>
      <div class="approval-status ${statusClass}">
        <strong>${approvalLabel}</strong>
        <span>${approvalNote}</span>
      </div>
    </div>

    <table class="beam-approval-summary-table">
      <tbody>
        <tr>
          <th>Total Beam Length</th>
          <td>${formatFeetInchesFromInches(recommendation.targetTotal)}</td>
          <th>Total Check</th>
          <td class="${totalCheckClass}">${totalCheckText}</td>
        </tr>
        <tr>
          <th>Declared Total</th>
          <td>${formatFeetInchesFromInches(recommendation.declaredTotal)}</td>
          <th>Segments Total</th>
          <td>${formatFeetInchesFromInches(recommendation.enteredTotal)}</td>
        </tr>
        <tr>
          <th>Waste Per Ply</th>
          <td>${formatFeetInchesFromInches(recommendation.wasteInches)}</td>
          <th>Total Waste</th>
          <td>${formatFeetInchesFromInches(recommendation.wasteInches * section.ply)}</td>
        </tr>
      </tbody>
    </table>

    <table class="beam-approval-split-table">
      <thead>
        <tr>
          <th>Piece</th>
          <th>Plan Area</th>
          <th>Cut Length</th>
          <th>Buy Length</th>
          <th>Qty</th>
        </tr>
      </thead>
      <tbody>${splitRows}</tbody>
    </table>

    <div class="beam-approval-method">
      ${recommendation.method}
    </div>

    <div class="approval-actions">
      <button class="small-btn" type="button" onclick="approveBeamSplit(${section.id})" ${recommendation.valid ? "" : "disabled"}>Approve Split</button>
      <button class="remove-btn" type="button" onclick="clearBeamApproval(${section.id})">Clear Approval</button>
    </div>
  `;
}


function isBeamCantileverSegment(segment) {
  const label = String(segment?.label || "").trim().toLowerCase();
  return label.includes("cantilever");
}

function getBeamSupportConnectionCount(section) {
  if (!section || !Array.isArray(section.segments) || section.segments.length === 0) {
    return 0;
  }

  const segments = section.segments;
  const internalSupportCount = Math.max(0, segments.length - 1);
  const startEndpointSupport = isBeamCantileverSegment(segments[0]) ? 0 : 1;
  const endEndpointSupport = isBeamCantileverSegment(segments[segments.length - 1]) ? 0 : 1;

  return internalSupportCount + startEndpointSupport + endEndpointSupport;
}

function getBeamSupportConnectionExplanation(section) {
  if (!section || !Array.isArray(section.segments) || section.segments.length === 0) {
    return "No entered beam segments.";
  }

  const internalSupportCount = Math.max(0, section.segments.length - 1);
  const startEndpointSupport = isBeamCantileverSegment(section.segments[0]) ? 0 : 1;
  const endEndpointSupport = isBeamCantileverSegment(section.segments[section.segments.length - 1]) ? 0 : 1;

  return `${internalSupportCount} internal segment boundary support(s) + ${startEndpointSupport} supported starting endpoint + ${endEndpointSupport} supported ending endpoint. Cantilever endpoints do not create posts.`;
}

function getBeamSpliceCount(recommendation) {
  if (!recommendation || !recommendation.pieces) return 0;
  return Math.max(0, recommendation.pieces.length - 1);
}

function calculateBeamFramingNails(section, recommendation) {
  const nailsPerInterval = beamFramingNailSchedule[section.size] || 0;
  if (nailsPerInterval <= 0 || section.ply < 2) return 0;

  const intervalCount = Math.ceil((recommendation.targetTotal || 0) / beamFramingNailsEveryInches);
  const multiplier = section.ply === 3 ? 2 : 1;
  return intervalCount * nailsPerInterval * multiplier;
}

function addApprovedBeamHardware(items, section, recommendation) {
  const supportConnections = getBeamSupportConnectionCount(section);
  const spliceConnections = getBeamSpliceCount(recommendation);
  const framingNails = calculateBeamFramingNails(section, recommendation);

  addItem(
    items,
    "Math / Logic",
    `${section.name} beam post connection count`,
    supportConnections,
    "post connections",
    `${section.segments.length} segment(s) create ${supportConnections} support/post connection(s). ${getBeamSupportConnectionExplanation(section)} Splices are counted separately when needed.`
  );

  if (spliceConnections > 0) {
    addItem(
      items,
      "Math / Logic",
      `${section.name} beam splice count`,
      spliceConnections,
      "splice(s)",
      `${recommendation.pieces.length} approved beam piece(s) per ply creates ${spliceConnections} splice location(s).`
    );
  }

  if (section.ply === 2 && section.postConnection === "through") {
    const equivalentDoubleConnections = supportConnections + spliceConnections;
    const boltQty = equivalentDoubleConnections * 2;
    const washerQty = equivalentDoubleConnections * beamDoubleHardware.washerEach;
    const nutQty = equivalentDoubleConnections * beamDoubleHardware.hexNutEach;

    addItem(
      items,
      "Hardware",
      `1/2" x 12" Through Bolt`,
      boltQty,
      "pcs",
      `${section.name}: ${supportConnections} post connection(s) + ${spliceConnections} splice connection(s) = ${equivalentDoubleConnections} equivalent double-beam connection set(s) x 2 through-bolts (per plan, w/ washers)`
    );
    addItem(
      items,
      "Hardware",
      "1/2\" Galvanized Washer",
      washerQty,
      "pcs",
      `${section.name}: ${equivalentDoubleConnections} equivalent double-beam connection set(s) x ${beamDoubleHardware.washerEach}`
    );
    addItem(
      items,
      "Hardware",
      "1/2\" Galvanized Hex Nut",
      nutQty,
      "pcs",
      `${section.name}: ${equivalentDoubleConnections} equivalent double-beam connection set(s) x ${beamDoubleHardware.hexNutEach}`
    );
  } else if (section.ply === 2) {
    const equivalentDoubleConnections = supportConnections + spliceConnections;
    const lagQty = equivalentDoubleConnections * beamDoubleHardware.hexLagEach;
    const washerQty = equivalentDoubleConnections * beamDoubleHardware.washerEach;
    const nutQty = equivalentDoubleConnections * beamDoubleHardware.hexNutEach;

    addItem(
      items,
      "Hardware",
      `1/2" x 7" Galvanized Hex Lag Bolt`,
      lagQty,
      "pcs",
      `${section.name}: ${supportConnections} post connection(s) + ${spliceConnections} splice connection(s) = ${equivalentDoubleConnections} equivalent double-beam connection set(s) x ${beamDoubleHardware.hexLagEach}`
    );
    addItem(
      items,
      "Hardware",
      "1/2\" Galvanized Washer",
      washerQty,
      "pcs",
      `${section.name}: ${equivalentDoubleConnections} equivalent double-beam connection set(s) x ${beamDoubleHardware.washerEach}`
    );
    addItem(
      items,
      "Hardware",
      "1/2\" Galvanized Hex Nut",
      nutQty,
      "pcs",
      `${section.name}: ${equivalentDoubleConnections} equivalent double-beam connection set(s) x ${beamDoubleHardware.hexNutEach}`
    );
  }

  if (section.ply === 3) {
    const lpcQty = supportConnections * lpc6zQtyPerTripleBeamPostConnection;
    const lpcNails = lpcQty * lpc6zNailsEach;

    addItem(
      items,
      "Hardware",
      lpc6zModel,
      lpcQty,
      "pcs",
      `${section.name}: ${supportConnections} post connection(s) x ${lpc6zQtyPerTripleBeamPostConnection} LPC6Z connectors. Shared splice posts do not double LPC connectors.`
    );
    addItem(
      items,
      "Hardware",
      `1.5" connector nails`,
      lpcNails,
      "pcs",
      `${section.name}: ${lpcQty} LPC6Z connector(s) x ${lpc6zNailsEach} nails each`
    );
  }

  if (framingNails > 0) {
    const intervalCount = Math.ceil((recommendation.targetTotal || 0) / beamFramingNailsEveryInches);
    const nailsPerInterval = beamFramingNailSchedule[section.size] || 0;
    const multiplier = section.ply === 3 ? 2 : 1;

    addItem(
      items,
      "Hardware",
      `3" Framing Nails`,
      framingNails,
      "pcs",
      `${section.name}: ${formatFeetInchesFromInches(recommendation.targetTotal)} beam length = ${intervalCount} interval(s) of 16". ${section.size} uses ${nailsPerInterval} nails per interval for double beam; ${section.ply}-ply multiplier ${multiplier}.`
    );
  }
}

function getBeamPlyLabel(ply) {
  const labels = {
    1: "Single",
    2: "Double",
    3: "Triple"
  };

  return labels[Number(ply)] || `${ply}-Ply`;
}

function getBeamSpliceLocations(recommendation) {
  if (
    !recommendation ||
    !Array.isArray(recommendation.pieces) ||
    recommendation.pieces.length <= 1
  ) {
    return [];
  }

  let cumulativeInches = 0;

  return recommendation.pieces
    .slice(0, -1)
    .map(piece => {
      cumulativeInches += piece.cutInches;

      return {
        positionInches: cumulativeInches,
        afterSegment: piece.segmentEnd
      };
    });
}

function renderBeamForemanSummary(sections) {
  const container = document.getElementById("beamForemanSummary");
  if (!container) return;

  if (!sections.length) {
    container.innerHTML = `
      <div class="post-empty-state">
        No beam sections entered.
      </div>
    `;
    return;
  }

  const rows = sections.map(section => {
    const recommendation = optimizeBeamBySegments(section);
    const signature = createBeamSignature(section, recommendation);
    const isApproved =
      recommendation.valid &&
      approvedBeamSignatures[section.id] === signature;

    const pieceLayout = recommendation.pieces.length
      ? recommendation.pieces
          .map(piece => formatFeetInchesFromInches(piece.cutInches))
          .join(" + ")
      : "No valid piece layout";

    const purchaseLayout = recommendation.pieces.length
      ? recommendation.pieces
          .map(piece => `${section.size} × ${piece.stockLength}'`)
          .join(" + ")
      : "—";

    const spliceLocations =
      getBeamSpliceLocations(recommendation);

    const spliceText = spliceLocations.length
      ? spliceLocations
          .map(splice =>
            `${formatFeetInchesFromInches(splice.positionInches)} from start`
          )
          .join(", ")
      : "No splice";

    const statusText = isApproved
      ? "Approved"
      : recommendation.valid
        ? "Approval Required"
        : "Invalid Layout";

    const statusClass = isApproved
      ? "approved"
      : "pending";

    return `
      <tr class="${isApproved ? "" : "beam-summary-unapproved"}">
        <td>
          <strong>${escapeHtml(section.name)}</strong>
          <span class="beam-summary-status ${statusClass}">
            ${statusText}
          </span>
        </td>
        <td>
          ${getBeamPlyLabel(section.ply)} ${escapeHtml(section.size)}
        </td>
        <td>
          ${formatFeetInchesFromInches(recommendation.targetTotal)}
        </td>
        <td>
          <strong>${pieceLayout}</strong>
          <span class="beam-summary-buy-line">
            Buy per ply: ${purchaseLayout}
          </span>
        </td>
        <td>
          ${spliceText}
        </td>
      </tr>
    `;
  }).join("");

  const approvedCount = sections.filter(section => {
    const recommendation = optimizeBeamBySegments(section);
    return (
      recommendation.valid &&
      approvedBeamSignatures[section.id] ===
        createBeamSignature(section, recommendation)
    );
  }).length;

  container.innerHTML = `
    <div class="beam-foreman-summary-meta">
      <strong>${sections.length} beam${sections.length === 1 ? "" : "s"}</strong>
      <span>${approvedCount} approved</span>
      <span>${sections.length - approvedCount} requiring review</span>
    </div>

    <div class="beam-foreman-table-wrap">
      <table class="beam-foreman-table">
        <thead>
          <tr>
            <th>Beam</th>
            <th>Size</th>
            <th>Total Length</th>
            <th>Piece Layout Per Ply</th>
            <th>Splice Location(s)</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>

    <div class="beam-foreman-note">
      Splice distances are measured from the beginning of each named beam.
      Only rows marked Approved should be used as final field instructions.
    </div>
  `;
}

function calculateBeams(items, cuts) {
  const sections = getBeamSections();

  renderBeamForemanSummary(sections);

  if (sections.length === 0) {
    addItem(items, "Math / Logic", "No beam sections entered", 1, "note", "Add at least one beam section if needed.");
    return;
  }

  sections.forEach(section => {
    const recommendation = optimizeBeamBySegments(section);
    const isTotalMatch = recommendation.declaredTotal === 0 || recommendation.enteredTotal === 0 || recommendation.declaredTotal === recommendation.enteredTotal;
    const signature = createBeamSignature(section, recommendation);
    const isApproved = approvedBeamSignatures[section.id] === signature;

    renderBeamApproval(section, recommendation, isApproved, isTotalMatch);

    addItem(
      items,
      "Math / Logic",
      `${section.name} beam total check`,
      formatFeetInchesFromInches(recommendation.targetTotal),
      "beam",
      `Declared: ${formatFeetInchesFromInches(recommendation.declaredTotal)}. Segments total: ${formatFeetInchesFromInches(recommendation.enteredTotal)}. ${isTotalMatch ? "Matches." : "Does not match."}`
    );

    addItem(
      items,
      "Math / Logic",
      `${section.name} recommended beam split`,
      recommendation.pieces.length,
      "piece(s) per ply",
      recommendation.pieces.map(piece => `${section.size}x${piece.stockLength}' cut to ${formatFeetInchesFromInches(piece.cutInches)}`).join(" + ") || recommendation.method
    );

    if (!recommendation.valid) {
      addItem(items, "Math / Logic", `${section.name} beam not ready`, 1, "warning", recommendation.method);
      return;
    }

    if (!isApproved) {
      addItem(items, "Math / Logic", `${section.name} pending approval`, 1, "note", "Recommended beam split is not included in the takeoff until approved.");
      return;
    }

    recommendation.pieces.forEach((piece, index) => {
      addCut(
        cuts,
        section.size,
        inchesToFeetDecimal(piece.cutInches),
        section.ply,
        `${section.name} approved beam piece ${index + 1}`,
        true,
        {
          workPhase: "Beams",
          optimizationGroup: "Beams",
          singleStockLengths: [piece.stockLength]
        }
      );
    });

    addApprovedBeamHardware(items, section, recommendation);

    addItem(
      items,
      "Math / Logic",
      `${section.name} approved beam split`,
      1,
      "approved",
      `${section.ply}-ply ${section.size}. ${recommendation.method}`
    );
  });
}

function getFramingSections(cardType, lengthInputPrefix, sizeSelectPrefix) {
  return Array.from(document.querySelectorAll(`[data-card-type="${cardType}"]`)).map(card => {
    const id = card.dataset.cardId;
    return {
      id,
      length: getNumber(`${lengthInputPrefix}_${id}`),
      size: getValue(`${sizeSelectPrefix}_${id}`)
    };
  }).filter(section => section.length > 0);
}

function getLedgerSections() {
  return Array.from(document.querySelectorAll(`[data-card-type="ledger"]`)).map(card => {
    const id = card.dataset.cardId;
    const fireplaceWidth = feetInchesToFeet(
      getNumber(`ledgerFireplaceWidthFt_${id}`),
      getNumber(`ledgerFireplaceWidthIn_${id}`)
    );
    return {
      id,
      length: feetInchesToFeet(
        getNumber(`ledgerLength_${id}`),
        getNumber(`ledgerLengthIn_${id}`)
      ),
      size: getValue(`ledgerSize_${id}`),
      type: getValue(`ledgerType_${id}`) || "standard",
      fireplaceWidth
    };
  }).filter(section => section.length > 0);
}

function getRimJoistSections() {
  return Array.from(document.querySelectorAll(`[data-card-type="rimJoist"]`)).map(card => {
    const id = card.dataset.cardId;
    return {
      id,
      length: feetInchesToFeet(
        getNumber(`rimJoistLength_${id}`),
        getNumber(`rimJoistLengthIn_${id}`)
      ),
      size: getValue(`rimJoistSize_${id}`),
      position: getValue(`rimJoistPosition_${id}`) || "front",
      ply: Math.max(1, Math.round(getNumber(`rimJoistPly_${id}`) || 1))
    };
  }).filter(section => section.length > 0);
}

function getJoistSections() {
  return Array.from(document.querySelectorAll(`[data-card-type="joist"]`)).map(card => {
    const id = card.dataset.cardId;
    const mode = getValue(`joistMode_${id}`) || "manual";
    const sisteredLength1 = feetInchesToFeet(
      getNumber(`sisteredJoistLength1Ft_${id}`),
      getNumber(`sisteredJoistLength1In_${id}`)
    );
    const sisteredLength2 = feetInchesToFeet(
      getNumber(`sisteredJoistLength2Ft_${id}`),
      getNumber(`sisteredJoistLength2In_${id}`)
    );

    return {
      id,
      mode,
      layoutWidth: getNumber(`joistLayoutWidth_${id}`),
      manualJoistQty: getNumber(`manualJoistQty_${id}`),
      length: getNumber(`joistLength_${id}`),
      sisteredJoistQty: Math.max(0, Math.round(getNumber(`sisteredJoistQty_${id}`))),
      sisteredLength1,
      sisteredLength2,
      size: getValue(`joistSize_${id}`),
      spacing: getNumber(`joistSpacing_${id}`),
      hurricaneTiesPerJoist: Math.max(0, getNumber(`hurricaneTiesPerJoist_${id}`)),
      hangersPerSisteredJoist: Math.max(0, getNumber(`hangersPerSisteredJoist_${id}`)),
      beamNailPointsPerJoist: Math.max(0, getNumber(`beamNailPointsPerJoist_${id}`))
    };
  }).filter(section => {
    if (section.mode === "sistered") {
      return section.sisteredJoistQty > 0 && section.sisteredLength1 > 0 && section.sisteredLength2 > 0;
    }
    return section.length > 0;
  });
}

function optimizePiecesForSingleCut(lengthFt, availableStockLengths = stockLengths) {
  if (lengthFt <= 0) {
    return { pieces: [], waste: 0, method: "No length entered" };
  }

  const sortedStockLengths = [...availableStockLengths].sort((a, b) => a - b);
  const maxStockLength = Math.max(...sortedStockLengths);

  if (lengthFt <= maxStockLength) {
    const stock = sortedStockLengths.find(stockLength => stockLength >= lengthFt) || maxStockLength;
    return {
      pieces: [stock],
      waste: stock - lengthFt,
      method: "Single piece forced because section is 20 ft or less"
    };
  }

  let best = null;

  sortedStockLengths.forEach(first => {
    sortedStockLengths.forEach(second => {
      const total = first + second;
      if (total < lengthFt) return;

      const candidate = {
        pieces: [first, second],
        waste: total - lengthFt,
        method: "Two-piece split because section is over 20 ft"
      };

      if (!best || candidate.waste < best.waste) {
        best = candidate;
      }
    });
  });

  return best || {
    pieces: [maxStockLength, maxStockLength],
    waste: (maxStockLength * 2) - lengthFt,
    method: "Over 40 ft. Review manually or split into another section."
  };
}

// Packs repeat short cuts into larger stock boards by material size.
// Example: four 4' cuts become one 16' board, not four 8' boards.
function packCutsIntoStock(cuts) {
  const byWorkGroup = {};

  cuts.forEach(cut => {
    const workPhase = cut.workPhase || inferWorkPhaseFromSource(cut.source);
    const optimizationGroup = cut.optimizationGroup || workPhase;
    const groupKey = [
      cut.size,
      cut.materialLabel || "",
      cut.materialBucket || "Lumber",
      workPhase,
      optimizationGroup,
      cut.delivery || 1
    ].join("|");

    if (!byWorkGroup[groupKey]) byWorkGroup[groupKey] = [];

    for (let i = 0; i < cut.qty; i++) {
      byWorkGroup[groupKey].push({
        length: cut.length,
        source: cut.source,
        forceSinglePiece: cut.forceSinglePiece,
        packingStockLengths: cut.packingStockLengths || null,
        singleStockLengths: cut.singleStockLengths || null,
        materialLabel: cut.materialLabel || null,
        materialBucket: cut.materialBucket || "Lumber",
        workPhase,
        optimizationGroup: cut.optimizationGroup || workPhase,
        delivery: cut.delivery || 1,
        compositeProduct: cut.compositeProduct || null,
        compositeProfileEligibility: cut.compositeProfileEligibility || null,
        profileDecisionKey: cut.profileDecisionKey || null,
        profileSourceType: cut.profileSourceType || null
      });
    }
  });

  const allocations = [];

  Object.keys(byWorkGroup).forEach(groupKey => {
    const size = groupKey.split("|")[0];
    const forced = byWorkGroup[groupKey].filter(c => {
      const maxPackingLength = c.packingStockLengths ? Math.max(...c.packingStockLengths) : 20;
      return c.forceSinglePiece || c.length > 20 || c.length > maxPackingLength;
    });
    const packable = byWorkGroup[groupKey].filter(c => {
      const maxPackingLength = c.packingStockLengths ? Math.max(...c.packingStockLengths) : 20;
      return !c.forceSinglePiece && c.length <= 20 && c.length <= maxPackingLength;
    });

    // Forced pieces are allocated independently.
    forced.forEach(cut => {
      const optimized = optimizePiecesForSingleCut(cut.length, cut.singleStockLengths || stockLengths);
      optimized.pieces.forEach(stockLength => {
        allocations.push({
          size,
          materialLabel: cut.materialLabel || null,
          materialBucket: cut.materialBucket || "Lumber",
          workPhase: cut.workPhase || "General",
          optimizationGroup: cut.optimizationGroup || cut.workPhase || "General",
          delivery: cut.delivery || 1,
          stockLength,
          cuts: [{ length: Math.min(cut.length, stockLength), source: cut.source, materialLabel: cut.materialLabel || null }],
          used: Math.min(cut.length, stockLength),
          waste: stockLength - Math.min(cut.length, stockLength),
          method: optimized.method
        });
      });
    });

    // Sort largest cuts first for better packing.
    packable.sort((a, b) => b.length - a.length);

    while (packable.length > 0) {
      let bestBoard = null;

      const candidateStockLengths = [...new Set(packable.flatMap(c => c.packingStockLengths || stockLengths))].sort((a, b) => a - b);

      candidateStockLengths.forEach(stockLength => {
        const remainingCuts = [...packable];
        const boardCuts = [];
        let used = 0;

        for (let i = 0; i < remainingCuts.length; i++) {
          const allowedPackingLengths = remainingCuts[i].packingStockLengths || stockLengths;
          if (allowedPackingLengths.includes(stockLength) && used + remainingCuts[i].length <= stockLength + 0.0001) {
            boardCuts.push(remainingCuts[i]);
            used += remainingCuts[i].length;
            remainingCuts.splice(i, 1);
            i--;
          }
        }

        if (boardCuts.length === 0) return;

        const waste = stockLength - used;
        const candidate = { stockLength, cuts: boardCuts, used, waste };

        if (
          !bestBoard ||
          candidate.waste < bestBoard.waste ||
          (candidate.waste === bestBoard.waste && candidate.cuts.length > bestBoard.cuts.length) ||
          (candidate.waste === bestBoard.waste && candidate.cuts.length === bestBoard.cuts.length && candidate.stockLength < bestBoard.stockLength)
        ) {
          bestBoard = candidate;
        }
      });

      if (!bestBoard) {
        const cut = packable.shift();
        const optimized = optimizePiecesForSingleCut(cut.length, cut.singleStockLengths || stockLengths);
        allocations.push({
          size,
          materialLabel: cut.materialLabel || null,
          materialBucket: cut.materialBucket || "Lumber",
          workPhase: cut.workPhase || "General",
          optimizationGroup: cut.optimizationGroup || cut.workPhase || "General",
          delivery: cut.delivery || 1,
          stockLength: optimized.pieces[0],
          cuts: [cut],
          used: cut.length,
          waste: optimized.pieces[0] - cut.length,
          method: optimized.method
        });
        continue;
      }

      bestBoard.cuts.forEach(usedCut => {
        const idx = packable.findIndex(c => c.length === usedCut.length && c.source === usedCut.source);
        if (idx >= 0) packable.splice(idx, 1);
      });

      allocations.push({
        size,
        materialLabel: bestBoard.cuts[0]?.materialLabel || null,
        materialBucket: bestBoard.cuts[0]?.materialBucket || "Lumber",
        workPhase: bestBoard.cuts[0]?.workPhase || "General",
        optimizationGroup: bestBoard.cuts[0]?.optimizationGroup || bestBoard.cuts[0]?.workPhase || "General",
        delivery: bestBoard.cuts[0]?.delivery || 1,
        stockLength: bestBoard.stockLength,
        cuts: bestBoard.cuts,
        used: bestBoard.used,
        waste: bestBoard.waste,
        method: "Combined cut optimization"
      });
    }
  });

  return allocations;
}

function getLagSpacingInches() {
  return Number(getValue("lagSpacingInches")) || 18;
}

function calculateLagHardwareForLedger(lengthFt, spacingInches = 18) {
  const spacing = Number(spacingInches) > 0 ? Number(spacingInches) : 18;
  const baseAtSpacing = Math.ceil((lengthFt * 12) / spacing);
  const extraEndFasteners = 2;
  return baseAtSpacing + extraEndFasteners;
}

function calculateTotalLagHardware(sections, spacingInches = 18) {
  return sections.reduce((sum, section) => {
    return sum + calculateLagHardwareForLedger(section.length, spacingInches);
  }, 0);
}

function calculateLateralTies(items) {
  // Deck ledger lateral (tension) ties — Delivery 1. Off unless the project
  // explicitly enables them (recommended preset), so legacy projects are
  // unchanged. Default requirement 3,000 lb: 4x DTT1Z @750 lb or 2x DTT2Z
  // @1,500 lb, engineer override by manual qty/model.
  const enabledEl = document.getElementById("lateralTiesEnabled");
  if (!enabledEl?.checked) return;

  const requiredLoadLb = getNumber("lateralLoadLb") || 3000;
  const tieType = getValue("lateralTieType") || "dtt1z";
  let model;
  let qty;
  let logicNote;

  if (tieType === "engineer") {
    qty = Math.max(1, Math.round(getNumber("lateralManualQty") || 1));
    model = getValue("lateralManualModel") || "Engineer-specified lateral tie";
    logicNote = `Engineer-specified: ${qty} x ${model} for ${requiredLoadLb} lb required lateral load.`;
  } else {
    const spec = LATERAL_TIE_RATINGS[tieType] || LATERAL_TIE_RATINGS.dtt1z;
    qty = Math.max(1, Math.ceil(requiredLoadLb / spec.ratingLb));
    model = spec.model;
    logicNote = `Ceil(${requiredLoadLb} lb / ${spec.ratingLb} lb per tie) = ${qty} tie(s). ${
      tieType === "dtt2z"
        ? "DTT2Z requires an unfinished ceiling and access inside the home."
        : "DTT1Z installs from outside with SD connector screws or nails."
    }`;
  }

  addItem(
    items,
    "Math / Logic",
    "Deck ledger lateral load logic",
    qty,
    "ties",
    `${logicNote} Applied once per house-attached deck; space ties along the main ledger near ends and beam connections per plan.`
  );

  addItem(
    items,
    "Hardware",
    model,
    qty,
    "pcs",
    `Deck ledger lateral ties: ${requiredLoadLb} lb required total. Fasten to joist with SD connector screws or nails per Simpson install guide; anchor to house framing with 3/8" lag/rod and washer (next line).`
  );

  addItem(
    items,
    "Hardware",
    `3/8" x 5" Lag Screw w/ Washer (lateral tie anchor)`,
    qty,
    "pcs",
    `One anchor set per lateral tie (${model}).`
  );
}

function calculateZFlashingPieces(totalLedgerLength) {
  return Math.ceil(totalLedgerLength / zFlashingLength);
}

function calculateJoistQty(section) {
  if (section.mode === "manual") {
    const totalJoists = Math.max(0, Math.round(section.manualJoistQty));
    return {
      mode: "manual",
      interiorJoists: totalJoists,
      totalJoists,
      rawInteriorJoists: totalJoists
    };
  }

  const joistWidth = actualWidth[section.size] || 1.5;
  const layoutWidthInches = section.layoutWidth * 12;
  const remainingLayoutSpace = layoutWidthInches - joistWidth - joistWidth;
  const interiorJoists = Math.max(0, Math.floor(remainingLayoutSpace / section.spacing));
  const totalJoists = interiorJoists + 2;

  return {
    mode: "estimator",
    interiorJoists,
    totalJoists,
    rawInteriorJoists: interiorJoists
  };
}


function buildSectionStockOption(stockPiecesInches, targetInches) {
  const ordered = [...stockPiecesInches].sort((a, b) => b - a);
  let remaining = targetInches;

  const pieces = ordered.map(stockInches => {
    const cutInches = Math.min(stockInches, remaining);
    remaining -= cutInches;
    return {
      stockLength: stockInches / 12,
      cutInches
    };
  });

  const totalStockInches = ordered.reduce((sum, value) => sum + value, 0);

  return {
    key: ordered.join("-"),
    pieces,
    pieceCount: ordered.length,
    totalStockInches,
    wasteInches: totalStockInches - targetInches
  };
}

function getSectionStockOptions(lengthFt, maxOptions = 4) {
  const targetInches = feetToInchesTotal(lengthFt);
  if (targetInches <= 0) return [];

  const available = stockLengths
    .map(length => length * 12)
    .sort((a, b) => a - b);

  if (targetInches <= Math.max(...available)) {
    const stock = available.find(value => value >= targetInches) || Math.max(...available);
    return [buildSectionStockOption([stock], targetInches)];
  }

  const maximumAllowedWaste = Math.max(...available);
  const maximumPieces = Math.ceil(targetInches / Math.min(...available)) + 1;
  const combinations = new Map();

  function search(startIndex, selected, total) {
    if (total >= targetInches) {
      if (total <= targetInches + maximumAllowedWaste) {
        const option = buildSectionStockOption(selected, targetInches);
        if (!combinations.has(option.key)) combinations.set(option.key, option);
      }
      return;
    }

    if (selected.length >= maximumPieces) return;

    for (let index = startIndex; index < available.length; index++) {
      const stock = available[index];
      const nextTotal = total + stock;
      if (nextTotal > targetInches + maximumAllowedWaste) continue;
      search(index, [...selected, stock], nextTotal);
    }
  }

  search(0, [], 0);

  return Array.from(combinations.values())
    .sort((a, b) => {
      if (a.wasteInches !== b.wasteInches) {
        return a.wasteInches - b.wasteInches;
      }

      if (a.pieceCount !== b.pieceCount) {
        return a.pieceCount - b.pieceCount;
      }

      const aLengths = a.pieces
        .map(piece => piece.stockLength)
        .sort((x, y) => y - x);
      const bLengths = b.pieces
        .map(piece => piece.stockLength)
        .sort((x, y) => y - x);

      for (let index = 0; index < Math.max(aLengths.length, bLengths.length); index++) {
        const difference = (bLengths[index] || 0) - (aLengths[index] || 0);
        if (difference !== 0) return difference;
      }

      return 0;
    })
    .slice(0, maxOptions);
}

function getSelectedSectionStockOption(options, selectedKey) {
  return options.find(option => option.key === selectedKey) || options[0] || null;
}

function createSectionStockSignature(section, option) {
  return JSON.stringify({
    lengthInches: feetToInchesTotal(section.length),
    size: section.size,
    ply: section.ply || 1,
    position: section.position || "",
    type: section.type || "",
    optionKey: option?.key || "",
    pieces: (option?.pieces || []).map(piece => ({
      stockLength: piece.stockLength,
      cutInches: piece.cutInches
    }))
  });
}

function selectLedgerStockOption(id, encodedKey) {
  selectedLedgerStockOptions[id] = decodeURIComponent(encodedKey);
  delete approvedLedgerSignatures[id];
  calculate();
}

function approveLedgerStockOption(id) {
  const section = getLedgerSections().find(item => String(item.id) === String(id));
  if (!section || section.length <= 20) return;

  const options = getSectionStockOptions(section.length, 4);
  const selected = getSelectedSectionStockOption(options, selectedLedgerStockOptions[id]);
  if (!selected) return;

  selectedLedgerStockOptions[id] = selected.key;
  approvedLedgerSignatures[id] = createSectionStockSignature(
    { ...section, ply: 1 },
    selected
  );
  calculate();
}

function clearLedgerStockApproval(id) {
  delete approvedLedgerSignatures[id];
  calculate();
}

function selectRimJoistStockOption(id, encodedKey) {
  selectedRimJoistStockOptions[id] = decodeURIComponent(encodedKey);
  delete approvedRimJoistSignatures[id];
  calculate();
}

function approveRimJoistStockOption(id) {
  const section = getRimJoistSections().find(item => String(item.id) === String(id));
  if (!section || section.length <= 20) return;

  const options = getSectionStockOptions(section.length, 4);
  const selected = getSelectedSectionStockOption(options, selectedRimJoistStockOptions[id]);
  if (!selected) return;

  selectedRimJoistStockOptions[id] = selected.key;
  approvedRimJoistSignatures[id] = createSectionStockSignature(section, selected);
  calculate();
}

function renderStockVariationCards(options, selected, sectionId, selectFunctionName) {
  const alternatives = options
    .filter(option => option.key !== selected?.key)
    .slice(0, 3);

  if (alternatives.length === 0) {
    return `<div class="post-empty-state">No additional material variations were found.</div>`;
  }

  return `
    <div class="stock-variation-list">
      ${alternatives.map((option, index) => `
        <div class="stock-variation-card">
          <div>
            <strong>Variation ${index + 1}</strong>
            <div class="small-note">
              Buy ${option.pieces.map(piece => `${piece.stockLength}'`).join(" + ")}
              · ${option.pieceCount} piece${option.pieceCount === 1 ? "" : "s"} per ply
              · ${formatFeetInchesFromInches(option.wasteInches)} waste per ply
            </div>
          </div>
          <button
            class="small-btn"
            type="button"
            onclick="${selectFunctionName}(${sectionId}, '${encodeURIComponent(option.key)}')"
          >Select Variation</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSelectableStockApproval({
  panelId,
  title,
  subtitle,
  section,
  options,
  selected,
  isApproved,
  selectFunctionName,
  approveFunctionName,
  clearFunctionName
}) {
  const panel = document.getElementById(panelId);
  if (!panel) return;

  if (section.length <= 20) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }

  panel.style.display = "block";

  const ply = section.ply || 1;
  const statusClass = isApproved ? "approved" : "pending";
  const statusLabel = isApproved ? "APPROVED" : "NEEDS APPROVAL";
  const statusNote = isApproved
    ? "Selected material plan included in takeoff"
    : "Selected material plan not included in takeoff";

  const selectedRows = selected
    ? selected.pieces.map((piece, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${formatFeetInchesFromInches(piece.cutInches)}</td>
          <td>${section.size}x${piece.stockLength}'</td>
          <td>${ply}</td>
        </tr>
      `).join("")
    : `<tr><td colspan="4">No valid material plan found.</td></tr>`;

  panel.className = `approval-panel ${statusClass}`;
  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>${title}</h5>
        <p>${subtitle}</p>
      </div>
      <div class="approval-status ${statusClass}">
        <strong>${statusLabel}</strong>
        <span>${statusNote}</span>
      </div>
    </div>

    <div class="selected-stock-plan">
      <h6>Selected Material Plan</h6>

      <table class="beam-approval-summary-table">
        <tbody>
          <tr>
            <th>Total Required Length</th>
            <td>${formatLengthForTakeoff(section.length)}</td>
            <th>Pieces Per Ply</th>
            <td>${selected?.pieceCount || 0}</td>
          </tr>
          <tr>
            <th>Waste Per Ply</th>
            <td>${formatFeetInchesFromInches(selected?.wasteInches || 0)}</td>
            <th>Total Waste</th>
            <td>${formatFeetInchesFromInches((selected?.wasteInches || 0) * ply)}</td>
          </tr>
        </tbody>
      </table>

      <table class="beam-approval-split-table">
        <thead>
          <tr>
            <th>Piece</th>
            <th>Cut Length</th>
            <th>Buy Length</th>
            <th>Qty</th>
          </tr>
        </thead>
        <tbody>${selectedRows}</tbody>
      </table>
    </div>

    <div class="stock-variation-section">
      <h6>Other Low-Waste Variations</h6>
      <p class="small-note">
        Variations are ordered by lowest waste, then by the fewest purchased pieces.
        Selecting another plan moves the current selection back into this list.
      </p>

      ${renderStockVariationCards(
        options,
        selected,
        section.id,
        selectFunctionName
      )}
    </div>

    <div class="approval-actions">
      <button
        class="small-btn"
        type="button"
        onclick="${approveFunctionName}(${section.id})"
        ${selected ? "" : "disabled"}
      >Approve Selected Material</button>

      <button
        class="remove-btn"
        type="button"
        onclick="${clearFunctionName}(${section.id})"
      >Clear Approval</button>
    </div>
  `;
}

function renderLedgerStockApproval(section, options, selected, isApproved) {
  renderSelectableStockApproval({
    panelId: `ledgerApproval_${section.id}`,
    title: `Ledger ${section.id} Material Approval`,
    subtitle: `${section.size} ledger · ${formatLengthForTakeoff(section.length)}`,
    section: { ...section, ply: 1 },
    options,
    selected,
    isApproved,
    selectFunctionName: "selectLedgerStockOption",
    approveFunctionName: "approveLedgerStockOption",
    clearFunctionName: "clearLedgerStockApproval"
  });
}

function renderRimJoistStockApproval(section, options, selected, isApproved) {
  const positionLabel =
    `${section.position.charAt(0).toUpperCase()}${section.position.slice(1)}`;

  renderSelectableStockApproval({
    panelId: `rimJoistApproval_${section.id}`,
    title: `${positionLabel} Rim Joist ${section.id} Material Approval`,
    subtitle: `${section.ply}-ply ${section.size} rim joist · ${formatLengthForTakeoff(section.length)}`,
    section,
    options,
    selected,
    isApproved,
    selectFunctionName: "selectRimJoistStockOption",
    approveFunctionName: "approveRimJoistStockOption",
    clearFunctionName: "clearRimJoistApproval"
  });
}

function calculateLedger(items, cuts) {
  const sections = getLedgerSections();
  const ledgerCondition = getValue("ledgerCondition");
  const totalLedgerLength = sections.reduce((sum, section) => sum + section.length, 0);

  if (sections.length === 0) {
    addItem(items, "Math / Logic", "No ledger sections entered", 1, "note", "Add at least one ledger section.");
    return;
  }

  addItem(
    items,
    "Math / Logic",
    "Ledger condition",
    ledgerCondition === "lagged" ? "Lagged & flashed" : "Self supported",
    "selection",
    ledgerCondition === "lagged" ? "Lag screws, washers, and z flashing included" : "Ledger lag hardware and flashing excluded"
  );

  addItem(
    items,
    "Math / Logic",
    "Total ledger length",
    formatLengthForTakeoff(totalLedgerLength),
    "length",
    `${sections.length} ledger section(s)`
  );

  sections.forEach(section => {
    const options = getSectionStockOptions(section.length, 4);
    const selected = getSelectedSectionStockOption(
      options,
      selectedLedgerStockOptions[section.id]
    );

    if (selected) selectedLedgerStockOptions[section.id] = selected.key;

    const requiresApproval = section.length > 20;
    const signature = selected
      ? createSectionStockSignature({ ...section, ply: 1 }, selected)
      : "";
    const isApproved =
      !requiresApproval ||
      approvedLedgerSignatures[section.id] === signature;

    renderLedgerStockApproval(section, options, selected, isApproved);

    if (selected) {
      addItem(
        items,
        "Math / Logic",
        `Ledger ${section.id} material logic`,
        formatLengthForTakeoff(section.length),
        "length",
        `Selected plan: ${selected.pieces
          .map(piece => `${section.size}x${piece.stockLength}' cut to ${formatFeetInchesFromInches(piece.cutInches)}`)
          .join(" + ")}. Waste per ledger: ${formatFeetInchesFromInches(selected.wasteInches)}.`
      );
    }

    if (!selected) {
      addItem(
        items,
        "Math / Logic",
        `Ledger ${section.id} material warning`,
        1,
        "warning",
        "No valid stock combination was found."
      );
    } else if (!isApproved) {
      addItem(
        items,
        "Math / Logic",
        `Ledger ${section.id} pending approval`,
        1,
        "note",
        "The selected long-ledger material plan is not included in the takeoff until approved."
      );
    } else if (requiresApproval) {
      selected.pieces.forEach((piece, index) => {
        addCut(
          cuts,
          section.size,
          inchesToFeetDecimal(piece.cutInches),
          1,
          `Ledger ${section.id} approved piece ${index + 1}`,
          true,
          {
            workPhase: "Ledger",
            optimizationGroup: "Main Ledger",
            singleStockLengths: [piece.stockLength]
          }
        );
      });
    } else {
      addCut(
        cuts,
        section.size,
        section.length,
        1,
        `Ledger ${section.id}`,
        true,
        {
          workPhase: "Ledger",
          optimizationGroup: "Main Ledger"
        }
      );
    }

    if (section.type === "fireplace") {
      const fireplaceWidth = section.fireplaceWidth || 0;
      const doubleHangerModel = doubleHangerMap[section.size];
      const doubleHangerNailSchedule = connectorNailSchedule[doubleHangerModel];

      addItem(
        items,
        "Math / Logic",
        `Ledger ${section.id} fireplace bumpout`,
        formatLengthForTakeoff(fireplaceWidth),
        "width",
        `Fireplace bumpout selected. Calculator adds a double ${section.size} joist/header across the fireplace width and two double joist hangers.`
      );

      if (fireplaceWidth > 0) {
        const fireplaceSinglePieces = fireplaceWidth > 5.25;
        addCut(
          cuts,
          section.size,
          fireplaceWidth,
          2,
          `Ledger ${section.id} fireplace bumpout double joist`,
          fireplaceSinglePieces,
          fireplaceSinglePieces
            ? {
                workPhase: "Ledger",
                optimizationGroup: "Fireplace Bumpout",
                packingStockLengths: [8],
                singleStockLengths: [8, 10, 12, 16, 18, 20]
              }
            : {
                workPhase: "Ledger",
                optimizationGroup: "Fireplace Bumpout",
                packingStockLengths: [12],
                singleStockLengths: [12]
              }
        );
      }

      if (doubleHangerModel && doubleHangerNailSchedule) {
        const doubleHangerQty = 2;
        addItem(items, "Hardware", doubleHangerModel, doubleHangerQty, "pcs", `Ledger ${section.id}: two double hangers for fireplace bumpout double ${section.size} member.`);
        addItem(items, "Hardware", `1.5" connector nails`, doubleHangerQty * doubleHangerNailSchedule.oneAndHalf, "pcs", `Ledger ${section.id}: ${doubleHangerQty} ${doubleHangerModel} x ${doubleHangerNailSchedule.oneAndHalf} face nails each.`);
        addItem(items, "Hardware", `3" connector nails`, doubleHangerQty * doubleHangerNailSchedule.threeInch, "pcs", `Ledger ${section.id}: ${doubleHangerQty} ${doubleHangerModel} x ${doubleHangerNailSchedule.threeInch} joist nails each.`);
      } else {
        addItem(items, "Math / Logic", `Ledger ${section.id} fireplace hanger warning`, 1, "warning", `No double hanger schedule found for ${section.size}. Review manually.`);
      }
    }
  });

  if (ledgerCondition === "lagged") {
    const lagSpacing = getLagSpacingInches();
    sections.forEach(section => {
      const perLedgerLagQty = calculateLagHardwareForLedger(section.length, lagSpacing);

      addItem(
        items,
        "Math / Logic",
        `Ledger ${section.id} lag screw logic`,
        perLedgerLagQty,
        "pcs",
        `Ceil(${formatLengthForTakeoff(section.length)} x 12 / ${lagSpacing}) + 2 end fasteners`
      );
    });

    const lagQty = calculateTotalLagHardware(sections, lagSpacing);
    const zFlashingQty = calculateZFlashingPieces(totalLedgerLength);
    const zFlashingWaste = (zFlashingQty * zFlashingLength) - totalLedgerLength;

    addItem(items, "PVC/Vinyl", `8' Z flashing`, zFlashingQty, "pieces", `Covers ${formatLengthForTakeoff(totalLedgerLength)} of ledger`);

    if (zFlashingWaste > 0) {
      addItem(
        items,
        "Waste",
        `Z flashing waste - ${formatLengthForTakeoff(zFlashingWaste)}`,
        1,
        "piece",
        `${zFlashingQty} pieces x 8 ft - ${formatLengthForTakeoff(totalLedgerLength)} required`
      );
    }

    addItem(items, "Hardware", `1/2\" x 5\" Galvanized Hex Lag Bolt`, lagQty, "pcs", `Calculated per ledger: 1 every ${lagSpacing} inches plus 2 extra end fasteners per ledger section.`);
    addItem(items, "Hardware", `1/2\" Galvanized Washer`, lagQty, "pcs", "One washer per lag screw");
  } else {
    addItem(items, "Math / Logic", "Ledger lag hardware excluded", 1, "note", "Self-supported deck selected");
  }

  calculateLateralTies(items);
}

function optimizeRimJoistStock(lengthFt) {
  const options = getSectionStockOptions(lengthFt, 4);
  const selected = options[0] || null;

  return {
    valid: Boolean(selected),
    requiresApproval: lengthFt > 20,
    pieces: selected?.pieces || [],
    wasteInches: selected?.wasteInches || 0,
    targetInches: feetToInchesTotal(lengthFt),
    method: lengthFt > 20
      ? "Lowest-waste stock plan selected. Approve the chosen variation before it enters the takeoff."
      : "Single stock piece used because the rim joist is 20 feet or less."
  };
}

function clearRimJoistApproval(id) {
  delete approvedRimJoistSignatures[id];
  calculate();
}

function calculateRimJoists(items, cuts) {
  const sections = getRimJoistSections();
  const totalRimJoistLength = sections.reduce(
    (sum, section) => sum + section.length,
    0
  );

  if (sections.length === 0) {
    addItem(
      items,
      "Math / Logic",
      "No rim joist sections entered",
      1,
      "note",
      "Add at least one rim joist section if needed."
    );
    return;
  }

  addItem(
    items,
    "Math / Logic",
    "Total rim joist length",
    totalRimJoistLength.toFixed(2),
    "lf",
    `${sections.length} rim joist section(s)`
  );

  let rimJoistPurchasedPieceQty = 0;

  sections.forEach(section => {
    const positionLabel =
      `${section.position.charAt(0).toUpperCase()}${section.position.slice(1)} Rim Joist`;

    const options = getSectionStockOptions(section.length, 4);
    const selected = getSelectedSectionStockOption(
      options,
      selectedRimJoistStockOptions[section.id]
    );

    if (selected) selectedRimJoistStockOptions[section.id] = selected.key;

    const requiresApproval = section.length > 20;
    const signature = selected
      ? createSectionStockSignature(section, selected)
      : "";
    const isApproved =
      !requiresApproval ||
      approvedRimJoistSignatures[section.id] === signature;

    renderRimJoistStockApproval(
      section,
      options,
      selected,
      isApproved
    );

    addItem(
      items,
      "Math / Logic",
      `${positionLabel} ${section.id} material recommendation`,
      selected?.pieceCount || 0,
      "piece(s) per ply",
      selected
        ? selected.pieces
            .map(piece =>
              `${section.size}x${piece.stockLength}' cut to ${formatFeetInchesFromInches(piece.cutInches)}`
            )
            .join(" + ")
        : "No valid stock combination was found."
    );

    if (!selected) {
      addItem(
        items,
        "Math / Logic",
        `${positionLabel} ${section.id} not ready`,
        1,
        "warning",
        "No valid stock combination was found."
      );
      return;
    }

    if (!isApproved) {
      addItem(
        items,
        "Math / Logic",
        `${positionLabel} ${section.id} pending approval`,
        1,
        "note",
        "The selected long rim-joist material plan is not included in the takeoff until approved."
      );
      return;
    }

    if (requiresApproval) {
      selected.pieces.forEach((piece, index) => {
        addCut(
          cuts,
          section.size,
          inchesToFeetDecimal(piece.cutInches),
          section.ply,
          `${positionLabel} ${section.id} approved piece ${index + 1}`,
          true,
          {
            workPhase: "Rim Joists",
            optimizationGroup: positionLabel,
            singleStockLengths: [piece.stockLength]
          }
        );
      });
    } else {
      addCut(
        cuts,
        section.size,
        section.length,
        section.ply,
        `${positionLabel} ${section.id}`,
        true,
        {
          workPhase: "Rim Joists",
          optimizationGroup: positionLabel
        }
      );
    }

    rimJoistPurchasedPieceQty += selected.pieceCount * section.ply;

    addItem(
      items,
      "Math / Logic",
      `${positionLabel} ${section.id} approved material`,
      section.ply,
      "ply",
      `${section.ply}-ply ${section.size}. ${selected.pieceCount} selected stock piece(s) per ply.`
    );
  });

  if (rimJoistPurchasedPieceQty > 0) {
    addItem(
      items,
      "Hardware",
      `3" Framing Nails`,
      rimJoistPurchasedPieceQty * 5,
      "pcs",
      `${rimJoistPurchasedPieceQty} rim-joist stock piece(s) x 5 nails each`
    );
  }
}


function getJoistStockPlanKey(sectionId, memberKey = "standard") {
  return `${sectionId}:${memberKey}`;
}

function selectJoistStockOption(sectionId, memberKey, encodedOptionKey) {
  const planKey = getJoistStockPlanKey(sectionId, memberKey);
  selectedJoistStockOptions[planKey] = decodeURIComponent(encodedOptionKey);
  delete approvedJoistStockSignatures[planKey];
  calculate();
}

function approveJoistStockOption(sectionId, memberKey) {
  const section = getJoistSections().find(
    item => String(item.id) === String(sectionId)
  );
  if (!section) return;

  const length = memberKey === "member1"
    ? section.sisteredLength1
    : memberKey === "member2"
      ? section.sisteredLength2
      : section.length;

  if (length <= 20) return;

  const options = getSectionStockOptions(length, 4);
  const planKey = getJoistStockPlanKey(sectionId, memberKey);
  const selected = getSelectedSectionStockOption(
    options,
    selectedJoistStockOptions[planKey]
  );

  if (!selected) return;

  selectedJoistStockOptions[planKey] = selected.key;
  approvedJoistStockSignatures[planKey] = JSON.stringify({
    sectionId: String(sectionId),
    memberKey,
    mode: section.mode,
    size: section.size,
    quantity: memberKey === "standard"
      ? calculateJoistQty(section).totalJoists
      : section.sisteredJoistQty,
    lengthInches: feetToInchesTotal(length),
    optionKey: selected.key,
    pieces: selected.pieces.map(piece => ({
      stockLength: piece.stockLength,
      cutInches: piece.cutInches
    }))
  });

  calculate();
}

function clearJoistStockApproval(sectionId, memberKey) {
  const planKey = getJoistStockPlanKey(sectionId, memberKey);
  delete approvedJoistStockSignatures[planKey];
  calculate();
}

function createJoistStockSignature(section, memberKey, length, quantity, selected) {
  return JSON.stringify({
    sectionId: String(section.id),
    memberKey,
    mode: section.mode,
    size: section.size,
    quantity,
    lengthInches: feetToInchesTotal(length),
    optionKey: selected?.key || "",
    pieces: (selected?.pieces || []).map(piece => ({
      stockLength: piece.stockLength,
      cutInches: piece.cutInches
    }))
  });
}

function renderJoistVariationCards(
  options,
  selected,
  sectionId,
  memberKey
) {
  const alternatives = options
    .filter(option => option.key !== selected?.key)
    .slice(0, 3);

  if (alternatives.length === 0) {
    return `<div class="post-empty-state">No additional material variations were found.</div>`;
  }

  return `
    <div class="stock-variation-list">
      ${alternatives.map((option, index) => `
        <div class="stock-variation-card">
          <div>
            <strong>Variation ${index + 1}</strong>
            <div class="small-note">
              Buy ${option.pieces.map(piece => `${piece.stockLength}'`).join(" + ")}
              · ${option.pieceCount} piece${option.pieceCount === 1 ? "" : "s"} per joist
              · ${formatFeetInchesFromInches(option.wasteInches)} waste per joist
            </div>
          </div>

          <button
            class="small-btn"
            type="button"
            onclick="selectJoistStockOption(${sectionId}, '${memberKey}', '${encodeURIComponent(option.key)}')"
          >Select Variation</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSingleJoistStockApproval({
  section,
  memberKey,
  memberLabel,
  length,
  quantity,
  options,
  selected,
  isApproved
}) {
  const statusClass = isApproved ? "approved" : "pending";
  const statusLabel = isApproved ? "APPROVED" : "NEEDS APPROVAL";
  const statusNote = isApproved
    ? "Selected material plan included in takeoff"
    : "Selected material plan not included in takeoff";

  const selectedRows = selected
    ? selected.pieces.map((piece, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${formatFeetInchesFromInches(piece.cutInches)}</td>
          <td>${section.size}x${piece.stockLength}'</td>
          <td>${quantity}</td>
        </tr>
      `).join("")
    : `<tr><td colspan="4">No valid material plan found.</td></tr>`;

  return `
    <div class="joist-stock-plan approval-panel ${statusClass}">
      <div class="approval-table-header">
        <div>
          <h5>${memberLabel}</h5>
          <p>${quantity} joist${quantity === 1 ? "" : "s"} · ${section.size} · ${formatLengthForTakeoff(length)} each</p>
        </div>

        <div class="approval-status ${statusClass}">
          <strong>${statusLabel}</strong>
          <span>${statusNote}</span>
        </div>
      </div>

      <div class="selected-stock-plan">
        <h6>Selected Material Plan</h6>

        <table class="beam-approval-summary-table">
          <tbody>
            <tr>
              <th>Required Joist Length</th>
              <td>${formatLengthForTakeoff(length)}</td>
              <th>Pieces Per Joist</th>
              <td>${selected?.pieceCount || 0}</td>
            </tr>
            <tr>
              <th>Waste Per Joist</th>
              <td>${formatFeetInchesFromInches(selected?.wasteInches || 0)}</td>
              <th>Total Waste</th>
              <td>${formatFeetInchesFromInches((selected?.wasteInches || 0) * quantity)}</td>
            </tr>
          </tbody>
        </table>

        <table class="beam-approval-split-table">
          <thead>
            <tr>
              <th>Piece</th>
              <th>Cut Length</th>
              <th>Buy Length</th>
              <th>Total Qty</th>
            </tr>
          </thead>
          <tbody>${selectedRows}</tbody>
        </table>
      </div>

      <div class="stock-variation-section">
        <h6>Other Low-Waste Variations</h6>
        <p class="small-note">
          Variations are ordered by lowest waste, then by the fewest purchased pieces.
          Selecting another plan moves the current selection back into this list.
        </p>

        ${renderJoistVariationCards(
          options,
          selected,
          section.id,
          memberKey
        )}
      </div>

      <div class="approval-actions">
        <button
          class="small-btn"
          type="button"
          onclick="approveJoistStockOption(${section.id}, '${memberKey}')"
          ${selected ? "" : "disabled"}
        >Approve Selected Material</button>

        <button
          class="remove-btn"
          type="button"
          onclick="clearJoistStockApproval(${section.id}, '${memberKey}')"
        >Clear Approval</button>
      </div>
    </div>
  `;
}

function renderJoistStockApprovals(section, approvalPlans) {
  const panel = document.getElementById(`joistApproval_${section.id}`);
  if (!panel) return;

  const longPlans = approvalPlans.filter(plan => plan.length > 20);

  if (longPlans.length === 0) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }

  panel.style.display = "block";
  panel.className = "joist-approval-group";
  panel.innerHTML = longPlans.map(plan =>
    renderSingleJoistStockApproval({
      section,
      memberKey: plan.memberKey,
      memberLabel: plan.memberLabel,
      length: plan.length,
      quantity: plan.quantity,
      options: plan.options,
      selected: plan.selected,
      isApproved: plan.isApproved
    })
  ).join("");
}

function addApprovedJoistStockCuts(
  cuts,
  section,
  memberKey,
  memberLabel,
  selected,
  quantity
) {
  selected.pieces.forEach((piece, pieceIndex) => {
    addCut(
      cuts,
      section.size,
      inchesToFeetDecimal(piece.cutInches),
      quantity,
      `${memberLabel} approved piece ${pieceIndex + 1}`,
      true,
      {
        workPhase: "Joists",
        optimizationGroup: memberLabel,
        singleStockLengths: [piece.stockLength]
      }
    );
  });
}

function calculateJoists(items, cuts) {
  const sections = getJoistSections();

  if (sections.length === 0) {
    addItem(
      items,
      "Math / Logic",
      "No joist sections entered",
      1,
      "note",
      "Add at least one joist section if needed."
    );
    return;
  }

  sections.forEach(section => {
    const hangerModel = hangerMap[section.size];
    const nailSchedule = connectorNailSchedule[hangerModel];
    const approvalPlans = [];

    if (section.mode === "sistered") {
      const assemblyQty = section.sisteredJoistQty;
      const physicalMemberQty = assemblyQty * 2;

      const memberDefinitions = [
        {
          memberKey: "member1",
          memberLabel: `Sistered Joist Section ${section.id} member 1`,
          length: section.sisteredLength1
        },
        {
          memberKey: "member2",
          memberLabel: `Sistered Joist Section ${section.id} member 2`,
          length: section.sisteredLength2
        }
      ];

      memberDefinitions.forEach(member => {
        const options = getSectionStockOptions(member.length, 4);
        const planKey = getJoistStockPlanKey(section.id, member.memberKey);
        const selected = getSelectedSectionStockOption(
          options,
          selectedJoistStockOptions[planKey]
        );

        if (selected) selectedJoistStockOptions[planKey] = selected.key;

        const requiresApproval = member.length > 20;
        const signature = selected
          ? createJoistStockSignature(
              section,
              member.memberKey,
              member.length,
              assemblyQty,
              selected
            )
          : "";
        const isApproved =
          !requiresApproval ||
          approvedJoistStockSignatures[planKey] === signature;

        approvalPlans.push({
          ...member,
          quantity: assemblyQty,
          options,
          selected,
          isApproved
        });

        addItem(
          items,
          "Math / Logic",
          `${member.memberLabel} material recommendation`,
          selected?.pieceCount || 0,
          "piece(s) per joist",
          selected
            ? selected.pieces
                .map(piece =>
                  `${section.size}x${piece.stockLength}' cut to ${formatFeetInchesFromInches(piece.cutInches)}`
                )
                .join(" + ")
            : "No valid stock combination was found."
        );

        if (!selected) {
          addItem(
            items,
            "Math / Logic",
            `${member.memberLabel} not ready`,
            1,
            "warning",
            "No valid stock combination was found."
          );
          return;
        }

        if (!isApproved) {
          addItem(
            items,
            "Math / Logic",
            `${member.memberLabel} pending approval`,
            1,
            "note",
            "The selected long-joist material plan is not included in the takeoff until approved."
          );
          return;
        }

        if (requiresApproval) {
          addApprovedJoistStockCuts(
            cuts,
            section,
            member.memberKey,
            member.memberLabel,
            selected,
            assemblyQty
          );
        } else {
          addCut(
            cuts,
            section.size,
            member.length,
            assemblyQty,
            member.memberLabel,
            true,
            {
              workPhase: "Joists",
              optimizationGroup: `Sistered Joist Section ${section.id}`
            }
          );
        }
      });

      renderJoistStockApprovals(section, approvalPlans);

      const hangerQty = assemblyQty * section.hangersPerSisteredJoist;
      const hangerOneAndHalfNails =
        hangerQty * (nailSchedule?.oneAndHalf || 0);
      const hangerThreeInchNails =
        hangerQty * (nailSchedule?.threeInch || 0);
      const hurricaneTieQty =
        assemblyQty * section.hurricaneTiesPerJoist;
      const hurricaneTieNails =
        hurricaneTieQty * hurricaneTieOneAndHalfNailsEach;
      const beamNails =
        assemblyQty * section.beamNailPointsPerJoist * 2;
      const joistEndNails =
        physicalMemberQty * 2 * 3;

      if (hangerQty > 0 && hangerModel && nailSchedule) {
        addItem(
          items,
          "Hardware",
          hangerModel,
          hangerQty,
          "pcs",
          `Sistered Joist Section ${section.id}: ${assemblyQty} assembly(ies) x ${section.hangersPerSisteredJoist} hanger(s) per assembly.`
        );
        addItem(
          items,
          "Hardware",
          `1.5" connector nails`,
          hangerOneAndHalfNails,
          "pcs",
          `Sistered Joist Section ${section.id}: ${hangerQty} ${hangerModel} x ${nailSchedule.oneAndHalf}.`
        );
        addItem(
          items,
          "Hardware",
          `3" connector nails`,
          hangerThreeInchNails,
          "pcs",
          `Sistered Joist Section ${section.id}: ${hangerQty} ${hangerModel} x ${nailSchedule.threeInch}.`
        );
      }

      if (hurricaneTieQty > 0) {
        addItem(
          items,
          "Hardware",
          hurricaneTieModel,
          hurricaneTieQty,
          "pcs",
          `Sistered Joist Section ${section.id}: ${assemblyQty} assembly(ies) x ${section.hurricaneTiesPerJoist} tie(s) per assembly.`
        );
        addItem(
          items,
          "Hardware",
          `1.5" connector nails`,
          hurricaneTieNails,
          "pcs",
          `Sistered Joist Section ${section.id}: ${hurricaneTieQty} ties x ${hurricaneTieOneAndHalfNailsEach}.`
        );
      }

      if (beamNails > 0) {
        addItem(
          items,
          "Hardware",
          `3" Framing Nails`,
          beamNails,
          "pcs",
          `Sistered Joist Section ${section.id}: ${assemblyQty} assembly(ies) x ${section.beamNailPointsPerJoist} beam nail point(s) x 2 nails.`
        );
      }

      addItem(
        items,
        "Hardware",
        `3" Framing Nails`,
        joistEndNails,
        "pcs",
        `Sistered Joist Section ${section.id}: ${physicalMemberQty} physical members x 2 ends x 3 nails.`
      );

      addItem(
        items,
        "Math / Logic",
        `Sistered Joist Section ${section.id} assembly count`,
        assemblyQty,
        "assemblies",
        `${assemblyQty} sistered joist assembly(ies), each using one ${formatLengthForTakeoff(section.sisteredLength1)} member and one ${formatLengthForTakeoff(section.sisteredLength2)} member.`
      );

      addItem(
        items,
        "Math / Logic",
        `Sistered Joist Section ${section.id} member count`,
        physicalMemberQty,
        "members",
        `${assemblyQty} assemblies x 2 lumber members each.`
      );

      return;
    }

    const joistCounts = calculateJoistQty(section);
    const options = getSectionStockOptions(section.length, 4);
    const planKey = getJoistStockPlanKey(section.id, "standard");
    const selected = getSelectedSectionStockOption(
      options,
      selectedJoistStockOptions[planKey]
    );

    if (selected) selectedJoistStockOptions[planKey] = selected.key;

    const requiresApproval = section.length > 20;
    const signature = selected
      ? createJoistStockSignature(
          section,
          "standard",
          section.length,
          joistCounts.totalJoists,
          selected
        )
      : "";
    const isApproved =
      !requiresApproval ||
      approvedJoistStockSignatures[planKey] === signature;

    approvalPlans.push({
      memberKey: "standard",
      memberLabel: `Joist Section ${section.id}`,
      length: section.length,
      quantity: joistCounts.totalJoists,
      options,
      selected,
      isApproved
    });

    renderJoistStockApprovals(section, approvalPlans);

    addItem(
      items,
      "Math / Logic",
      `Joist Section ${section.id} material recommendation`,
      selected?.pieceCount || 0,
      "piece(s) per joist",
      selected
        ? selected.pieces
            .map(piece =>
              `${section.size}x${piece.stockLength}' cut to ${formatFeetInchesFromInches(piece.cutInches)}`
            )
            .join(" + ")
        : "No valid stock combination was found."
    );

    if (!selected) {
      addItem(
        items,
        "Math / Logic",
        `Joist Section ${section.id} not ready`,
        1,
        "warning",
        "No valid stock combination was found."
      );
    } else if (!isApproved) {
      addItem(
        items,
        "Math / Logic",
        `Joist Section ${section.id} pending approval`,
        1,
        "note",
        "The selected long-joist material plan is not included in the takeoff until approved."
      );
    } else if (requiresApproval) {
      addApprovedJoistStockCuts(
        cuts,
        section,
        "standard",
        `Joist Section ${section.id}`,
        selected,
        joistCounts.totalJoists
      );
    } else {
      addCut(
        cuts,
        section.size,
        section.length,
        joistCounts.totalJoists,
        `Joist Section ${section.id}`,
        true
      );
    }

    const hangerQty = joistCounts.interiorJoists;
    const hangerOneAndHalfNails =
      hangerQty * nailSchedule.oneAndHalf;
    const hangerThreeInchNails =
      hangerQty * nailSchedule.threeInch;
    const hurricaneTieQty =
      joistCounts.totalJoists * section.hurricaneTiesPerJoist;
    const hurricaneTieNails =
      hurricaneTieQty * hurricaneTieOneAndHalfNailsEach;
    const beamNails =
      joistCounts.totalJoists *
      section.beamNailPointsPerJoist *
      2;
    const joistEndNails =
      joistCounts.totalJoists * 2 * 3;

    addItem(
      items,
      "Hardware",
      hangerModel,
      hangerQty,
      "pcs",
      `Joist Section ${section.id}`
    );
    addItem(
      items,
      "Hardware",
      `1.5" connector nails`,
      hangerOneAndHalfNails,
      "pcs",
      `Joist Section ${section.id}: ${hangerQty} ${hangerModel} x ${nailSchedule.oneAndHalf}`
    );
    addItem(
      items,
      "Hardware",
      `3" connector nails`,
      hangerThreeInchNails,
      "pcs",
      `Joist Section ${section.id}: ${hangerQty} ${hangerModel} x ${nailSchedule.threeInch}`
    );

    if (hurricaneTieQty > 0) {
      addItem(
        items,
        "Hardware",
        hurricaneTieModel,
        hurricaneTieQty,
        "pcs",
        `Joist Section ${section.id}: ${joistCounts.totalJoists} joists x ${section.hurricaneTiesPerJoist} tie(s) per joist`
      );
      addItem(
        items,
        "Hardware",
        `1.5" connector nails`,
        hurricaneTieNails,
        "pcs",
        `Joist Section ${section.id}: ${hurricaneTieQty} ties x ${hurricaneTieOneAndHalfNailsEach}`
      );
    }

    addItem(
      items,
      "Hardware",
      `3" Framing Nails`,
      beamNails,
      "pcs",
      `Joist Section ${section.id}: ${joistCounts.totalJoists} joists x ${section.beamNailPointsPerJoist} beam nail point(s) x 2 nails`
    );
    addItem(
      items,
      "Hardware",
      `3" Framing Nails`,
      joistEndNails,
      "pcs",
      `Joist Section ${section.id}: ${joistCounts.totalJoists} joists x 2 ends x 3 nails`
    );

    const countNote = section.mode === "manual"
      ? `Manual joist quantity entered: ${joistCounts.totalJoists}.`
      : `${section.layoutWidth.toFixed(2)} ft layout width @ ${section.spacing}" OC. Interior: ${joistCounts.interiorJoists}. Total = interior + 2 outer joists.`;

    addItem(
      items,
      "Math / Logic",
      `Joist Section ${section.id} joist count`,
      joistCounts.totalJoists,
      "joists",
      countNote
    );

    addItem(
      items,
      "Math / Logic",
      `Joist Section ${section.id} cut needed`,
      section.length.toFixed(2),
      "lf each",
      `${joistCounts.totalJoists} joist cut(s). ${
        requiresApproval
          ? "Long-joist material plan requires approval."
          : "Added to combined lumber optimizer."
      }`
    );
  });
}
function getLumberMaterialName(board) {
  if (board.materialLabel) return board.materialLabel;
  const size = String(board.size || "");
  if (/^(Trex|TimberTech|Deckorators|Fiberon)/i.test(size)) return size;
  return `${size} PT Lumber`;
}

function addLumberAllocationsToItems(items, cuts) {
  const allocations = packCutsIntoStock(cuts);
  const summary = {};

  allocations.forEach(board => {
    const materialName = getLumberMaterialName(board);
    const delivery = board.delivery || 1;
    const key = `${materialName}|${board.stockLength}|${board.materialBucket || "Lumber"}|${delivery}`;

    if (!summary[key]) {
      summary[key] = {
        item: `${materialName} x ${board.stockLength}'`,
        qty: 0,
        unit: "pieces",
        bucket: board.materialBucket || "Lumber",
        notes: [],
        delivery,
        hasStairSource: false
      };
    }

    summary[key].qty += 1;
    if (board.cuts.some(c => String(c.source || "").toLowerCase().includes("stair"))) {
      summary[key].hasStairSource = true;
    }

    const phaseLabel = board.workPhase && board.workPhase !== "General"
      ? `${board.workPhase}: `
      : "";
    const cutList = summarizeAllocatedCuts(board.cuts);

    summary[key].notes.push(`${phaseLabel}${cutList}`);

    if (board.waste > 0) {
      addItem(
        items,
        "Waste",
        `${materialName} waste - ${formatLengthForTakeoff(board.waste)}`,
        1,
        "piece",
        `${phaseLabel}${materialName} x ${board.stockLength}' board. Cuts: ${cutList}`,
        { delivery }
      );
    }

    addItem(
      items,
      "Math / Logic",
      `${materialName} x ${board.stockLength}' allocation`,
      1,
      "board",
      `${phaseLabel}${cutList}. Used ${formatLengthForTakeoff(board.used)}, waste ${formatLengthForTakeoff(board.waste)}. ${board.method}.`,
      { delivery }
    );
  });

  Object.values(summary).forEach(row => {
    const notes = [...new Set(row.notes)].join("; ");
    addItem(items, row.bucket || "Lumber", row.item, row.qty, row.unit, notes, { delivery: row.delivery || 1 });

    if (row.hasStairSource) {
      stairTakeoffDebugRows.push({
        bucket: row.bucket || "Lumber",
        item: row.item,
        qty: row.qty,
        unit: row.unit,
        notes
      });
    }
  });
}


function togglePostHeightMode() {
  const mode = getValue("postHeightMode") || "static";
  const staticPanel = document.getElementById("staticPostHeightFields");
  const laserPanel = document.getElementById("laserPostHeightFields");

  if (staticPanel) staticPanel.style.display = mode === "static" ? "block" : "none";
  if (laserPanel) laserPanel.style.display = mode === "laser" ? "block" : "none";
}

function getSupportPostLocationKey(group, postIndex) {
  return `${group.id}:post-${postIndex}`;
}

function getSupportPostLocations(groups) {
  return groups.flatMap(group =>
    Array.from({ length: group.qty }, (_, index) => ({
      key: getSupportPostLocationKey(group, index + 1),
      groupId: group.id,
      groupName: group.name,
      postNumber: index + 1,
      size: group.size,
      source: group.source,
      notes: group.notes || ""
    }))
  );
}

function saveSupportPostLaserOffset(encodedKey, value) {
  const key = decodeURIComponent(encodedKey);
  const parsed = Number(value);
  supportPostLaserOffsets[key] = Number.isFinite(parsed) ? parsed : 0;
}

function commitSupportPostLaserOffset(encodedKey, value) {
  saveSupportPostLaserOffset(encodedKey, value);
  calculate();
}

function renderSupportPostLaserOffsetEditor(groups) {
  const container = document.getElementById("postLaserOffsetEditor");
  if (!container) return;

  const locations = getSupportPostLocations(groups);

  if (locations.length === 0) {
    container.innerHTML = `<div class="post-empty-state">Approve beams or add miscellaneous post groups to enter individual offsets.</div>`;
    return;
  }

  const rows = locations.map(location => {
    const offset = Number(supportPostLaserOffsets[location.key] || 0);

    return `
      <tr>
        <td>${escapeHtml(location.groupName)}</td>
        <td>Post ${location.postNumber}</td>
        <td>${location.size}</td>
        <td>
          <div class="unit-input laser-offset-input">
            <input
              type="number"
              value="${offset}"
              step="0.25"
              data-defer-calculation="true"
              oninput="saveSupportPostLaserOffset('${encodeURIComponent(location.key)}', this.value)"
              onchange="commitSupportPostLaserOffset('${encodeURIComponent(location.key)}', this.value)"
              onkeydown="if (event.key === 'Enter') { this.blur(); }"
            >
            <span>inches</span>
          </div>
        </td>
        <td class="small-note">
          ${offset < 0
            ? `${Math.abs(offset).toFixed(2).replace(/\.00$/, "")}" below reference ground`
            : offset > 0
              ? `${offset.toFixed(2).replace(/\.00$/, "")}" above reference ground`
              : "Same elevation as reference ground"}
        </td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <table class="post-summary-table laser-offset-table">
      <thead>
        <tr>
          <th>Post Group</th>
          <th>Location</th>
          <th>Size</th>
          <th>Laser Offset</th>
          <th>Interpretation</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function createMiscPostGroupCard(cardId, defaultQty = 1, defaultSize = "") {
  const container = document.getElementById("miscPostGroups");
  if (!container) return;

  const selectedSize = defaultSize || getValue("defaultPostSize") || "6x6";
  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = "miscPostGroup";
  card.dataset.cardId = cardId;

  card.innerHTML = `
    <div class="framing-card-header">
      <h4>Misc Support Post Group ${cardId}</h4>
      <button class="remove-btn" type="button" onclick="removeMiscPostGroup(${cardId})">Remove</button>
    </div>

    <div class="post-card-grid">
      <div>
        <label>Post Group Name</label>
        <input id="miscPostName_${cardId}" type="text" value="Misc Support Posts ${cardId}">
      </div>
      <div>
        <label>Quantity</label>
        <input id="miscPostQty_${cardId}" type="number" value="${defaultQty}" min="0" step="1">
      </div>
      <div>
        <label>Post Size</label>
        <select id="miscPostSize_${cardId}">
          <option value="4x4" ${selectedSize === "4x4" ? "selected" : ""}>4x4</option>
          <option value="6x6" ${selectedSize === "6x6" ? "selected" : ""}>6x6</option>
        </select>
      </div>
      <div>
        <label>Notes</label>
        <input id="miscPostNotes_${cardId}" type="text" placeholder="Example: stair landing support">
      </div>
    </div>
  `;

  container.appendChild(card);
}

function addMiscPostGroup(defaultQty = 1, defaultSize = "") {
  miscPostGroupCounter += 1;
  createMiscPostGroupCard(miscPostGroupCounter, defaultQty, defaultSize);
  calculate();
}

function removeMiscPostGroup(id) {
  const card = document.querySelector(`[data-card-type="miscPostGroup"][data-card-id="${id}"]`);
  if (card) card.remove();
  calculate();
}

function getMiscPostGroups() {
  return Array.from(document.querySelectorAll(`[data-card-type="miscPostGroup"]`)).map(card => {
    const id = card.dataset.cardId;
    return {
      id,
      source: "Manual",
      name: getValue(`miscPostName_${id}`) || `Misc Support Posts ${id}`,
      qty: Math.max(0, Math.round(getNumber(`miscPostQty_${id}`))),
      size: getValue(`miscPostSize_${id}`) || getValue("defaultPostSize") || "6x6",
      notes: getValue(`miscPostNotes_${id}`)
    };
  }).filter(group => group.qty > 0);
}

function getApprovedBeamDerivedPostGroups() {
  return getBeamSections().map(section => {
    const recommendation = optimizeBeamBySegments(section);
    const signature = createBeamSignature(section, recommendation);
    const isApproved = approvedBeamSignatures[section.id] === signature;

    if (!isApproved || !recommendation.valid) return null;

    return {
      id: `beam-${section.id}`,
      source: "Approved Beam",
      name: `${section.name} support posts`,
      qty: getBeamSupportConnectionCount(section),
      size: getValue("defaultPostSize") || "6x6",
      notes: `${section.name}: ${section.segments.length} entered segment(s) create ${getBeamSupportConnectionCount(section)} support/post location(s). ${getBeamSupportConnectionExplanation(section)}`
    };
  }).filter(group => group && group.qty > 0);
}

function getPostFootingMath() {
  const footingDiameterIn = getNumber("postFootingDiameter");
  const footingBaseDepthIn = getNumber("postFootingBaseDepth");
  const bagsPerFooting = getNumber("postBagsPerFooting");
  const concreteBagVolumeFt3 = 0.6;

  let concreteHeightIn = 0;
  if (footingDiameterIn > 0) {
    const radiusFt = (footingDiameterIn / 12) / 2;
    const areaFt2 = Math.PI * radiusFt * radiusFt;
    const volumeFt3 = bagsPerFooting * concreteBagVolumeFt3;
    concreteHeightIn = areaFt2 > 0
      ? (volumeFt3 / areaFt2) * 12
      : 0;
  }

  const topOfConcreteRelativeToGradeIn =
    concreteHeightIn - footingBaseDepthIn;
  const concreteAboveGradeIn =
    Math.max(0, topOfConcreteRelativeToGradeIn);
  const concreteBelowGradeGapIn =
    Math.max(0, footingBaseDepthIn - concreteHeightIn);

  return {
    footingDiameterIn,
    footingBaseDepthIn,
    bagsPerFooting,
    concreteHeightIn,
    topOfConcreteRelativeToGradeIn,
    concreteAboveGradeIn,
    concreteBelowGradeGapIn
  };
}

function getPostHeightMath() {
  const mode = getValue("postHeightMode") || "static";
  const footing = getPostFootingMath();

  if (mode === "laser") {
    const laserReferenceIn = feetToInchesTotal(
      feetInchesToFeet(
        getNumber("postLaserReferenceFt"),
        getNumber("postLaserReferenceIn")
      )
    );

    return {
      mode,
      laserReferenceIn,
      ...footing
    };
  }

  const deckHeightIn = feetToInchesTotal(
    feetInchesToFeet(
      getNumber("postDeckHeightFt"),
      getNumber("postDeckHeightIn")
    )
  );
  const deckingThicknessIn = getNumber("postDeckingThickness");
  const joistSize = getValue("postJoistSize") || "2x10";
  const joistDepthIn = actualDepth[joistSize] || 0;
  const groundToJoistIn =
    deckHeightIn - deckingThicknessIn - joistDepthIn;
  const postCutHeightIn = Math.max(
    0,
    groundToJoistIn -
      footing.concreteAboveGradeIn +
      footing.concreteBelowGradeGapIn
  );

  return {
    mode,
    deckHeightIn,
    deckingThicknessIn,
    joistSize,
    joistDepthIn,
    groundToJoistIn,
    postCutHeightIn,
    ...footing
  };
}

function calculateLaserPostHeight(math, location) {
  const offsetIn = Number(supportPostLaserOffsets[location.key] || 0);
  const groundToJoistIn = math.laserReferenceIn - offsetIn;
  const postCutHeightIn = Math.max(
    0,
    groundToJoistIn -
      math.concreteAboveGradeIn +
      math.concreteBelowGradeGapIn
  );

  return {
    ...location,
    offsetIn,
    groundToJoistIn,
    postCutHeightIn
  };
}

function renderBeamDerivedPostsSummary(groups, math) {
  const container = document.getElementById("beamDerivedPostsSummary");
  if (!container) return;

  if (groups.length === 0) {
    container.innerHTML = `<div class="post-empty-state">No approved beam-derived posts yet. Approve a beam split to auto-generate support posts.</div>`;
    return;
  }

  if (math.mode === "laser") {
    const locations = getSupportPostLocations(groups)
      .map(location => calculateLaserPostHeight(math, location));

    const rows = locations.map(location => `
      <tr>
        <td>${escapeHtml(location.groupName)}</td>
        <td>Post ${location.postNumber}</td>
        <td>${location.size}</td>
        <td>${location.offsetIn}"</td>
        <td>${formatFeetInchesFromInches(location.groundToJoistIn)}</td>
        <td>${formatFeetInchesFromInches(location.postCutHeightIn)}</td>
        <td>${escapeHtml(location.notes)}</td>
      </tr>
    `).join("");

    container.innerHTML = `
      <table class="post-summary-table">
        <thead>
          <tr>
            <th>Source</th>
            <th>Location</th>
            <th>Post Size</th>
            <th>Laser Offset</th>
            <th>Ground to Joist</th>
            <th>Cut Height</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
    return;
  }

  const rows = groups.map(group => `
    <tr>
      <td>${group.name}</td>
      <td>${group.qty}</td>
      <td>${group.size}</td>
      <td>${formatFeetInchesFromInches(math.postCutHeightIn)}</td>
      <td>${group.notes}</td>
    </tr>
  `).join("");

  container.innerHTML = `
    <table class="post-summary-table">
      <thead>
        <tr>
          <th>Source</th>
          <th>Qty</th>
          <th>Post Size</th>
          <th>Cut Height</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function calculateSupportPosts(items, cuts) {
  const math = getPostHeightMath();
  const beamGroups = getApprovedBeamDerivedPostGroups();
  const miscGroups = getMiscPostGroups();
  const allGroups = [...beamGroups, ...miscGroups];

  togglePostHeightMode();
  renderSupportPostLaserOffsetEditor(allGroups);
  renderBeamDerivedPostsSummary(beamGroups, math);

  if (allGroups.length === 0) {
    addItem(
      items,
      "Math / Logic",
      "No support posts entered",
      1,
      "note",
      "Approve beam sections or add misc support post groups if support posts are needed."
    );
    return;
  }

  const totalPostQty = allGroups.reduce(
    (sum, group) => sum + group.qty,
    0
  );

  addItem(
    items,
    "Math / Logic",
    "Support post height calculation method",
    math.mode === "laser"
      ? "Laser reference"
      : "Uniform / static",
    "method",
    math.mode === "laser"
      ? `Reference measurement is ${formatFeetInchesFromInches(math.laserReferenceIn)} from ground to bottom of joist. Negative offsets increase the required post height.`
      : "One calculated cut height is applied to every support post."
  );

  addItem(
    items,
    "Math / Logic",
    "Concrete height inside support post footing",
    math.concreteHeightIn.toFixed(1),
    "in",
    `${math.bagsPerFooting} bag(s) x 0.6 cu ft in ${math.footingDiameterIn}" diameter footing with ${math.footingBaseDepthIn}" base depth`
  );

  addItem(items, "PVC/Vinyl", "80 lb concrete bags for support post footings",
    totalPostQty * math.bagsPerFooting,
    "bags",
    `${totalPostQty} support post footing(s) x ${math.bagsPerFooting} bag(s) per footing`
  );

  if (math.mode === "laser") {
    const locations = getSupportPostLocations(allGroups)
      .map(location => calculateLaserPostHeight(math, location));

    locations.forEach(location => {
      addItem(
        items,
        "Math / Logic",
        `${location.groupName} Post ${location.postNumber} height`,
        formatFeetInchesFromInches(location.postCutHeightIn),
        "cut height",
        `${formatFeetInchesFromInches(math.laserReferenceIn)} reference - (${location.offsetIn}") laser offset = ${formatFeetInchesFromInches(location.groundToJoistIn)} ground-to-joist; then - ${math.concreteAboveGradeIn.toFixed(1)}" concrete above grade + ${math.concreteBelowGradeGapIn.toFixed(1)}" below-grade embedment gap.`
      );

      addCut(
        cuts,
        location.size,
        inchesToFeetDecimal(location.postCutHeightIn),
        1,
        `${location.groupName} Post ${location.postNumber}`,
        false,
        {
          packingStockLengths: postPackingStockLengths,
          singleStockLengths: postSingleStockLengths,
          workPhase: "Support Posts",
          optimizationGroup: "Support Posts"
        }
      );
    });

    return;
  }

  addItem(
    items,
    "Math / Logic",
    "Support post cut height",
    formatFeetInchesFromInches(math.postCutHeightIn),
    "each",
    `${formatFeetInchesFromInches(math.deckHeightIn)} finished height - ${math.deckingThicknessIn}" decking - ${math.joistDepthIn}" ${math.joistSize} joist - ${math.concreteAboveGradeIn.toFixed(1)}" concrete above grade + ${math.concreteBelowGradeGapIn.toFixed(1)}" below-grade gap`
  );

  allGroups.forEach(group => {
    addItem(
      items,
      "Math / Logic",
      `${group.name} support post group`,
      group.qty,
      "posts",
      `${group.source}. ${group.size} posts cut to ${formatFeetInchesFromInches(math.postCutHeightIn)} each. ${group.notes || ""}`
    );

    addCut(
      cuts,
      group.size,
      inchesToFeetDecimal(math.postCutHeightIn),
      group.qty,
      group.name,
      false,
      {
        packingStockLengths: postPackingStockLengths,
        singleStockLengths: postSingleStockLengths,
        workPhase: "Support Posts",
        optimizationGroup: "Support Posts"
      }
    );
  });
}


function getRailEndpointTypeOptions(selected = "terminal") {
  const options = [
    ["terminal", "Terminal"],
    ["corner", "Corner"],
    ["topStair", "Top Of Stair Post"],
    ["landing", "Landing Post"]
  ];
  return options.map(([value, label]) =>
    `<option value="${value}" ${selected === value ? "selected" : ""}>${label}</option>`
  ).join("");
}

function isNamedConnectionPostType(type) {
  return type === "topStair" || type === "landing";
}

function normalizeConnectionName(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function connectionGroupKey(type, name) {
  return `${type}:${normalizeConnectionName(name).toLowerCase()}`;
}

function getExistingConnectionNames(type, excludeLineId = "", excludeSide = "") {
  const names = new Set();
  document.querySelectorAll('[data-card-type="railingLine"]').forEach(row => {
    const lineId = row.dataset.lineId;
    ["Start", "End"].forEach(side => {
      if (String(lineId) === String(excludeLineId) && side === excludeSide) return;
      if (getValue(`rail${side}PostType_${lineId}`) !== type) return;
      const mode = getValue(`rail${side}ConnectionMode_${lineId}`) || "new";
      const raw = mode === "existing"
        ? getValue(`rail${side}ExistingConnection_${lineId}`)
        : getValue(`rail${side}NewConnectionName_${lineId}`);
      const name = normalizeConnectionName(raw);
      if (name) names.add(name);
    });
  });
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}

function getEndpointConnectionName(lineId, endpoint) {
  const mode = getValue(`rail${endpoint}ConnectionMode_${lineId}`) || "new";
  const raw = mode === "existing"
    ? getValue(`rail${endpoint}ExistingConnection_${lineId}`)
    : getValue(`rail${endpoint}NewConnectionName_${lineId}`);
  return normalizeConnectionName(raw);
}

function refreshConnectionNameSelectors() {
  document.querySelectorAll('[data-card-type="railingLine"]').forEach(row => {
    const lineId = row.dataset.lineId;
    ["Start", "End"].forEach(endpoint => {
      const type = getValue(`rail${endpoint}PostType_${lineId}`);
      const select = document.getElementById(`rail${endpoint}ExistingConnection_${lineId}`);
      if (!select || !isNamedConnectionPostType(type)) return;
      const current = select.value;
      const names = getExistingConnectionNames(type, lineId, endpoint);
      select.innerHTML = `<option value="">Select existing ${type === "topStair" ? "stair" : "landing"}...</option>` +
        names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      if (names.includes(current)) select.value = current;
    });
  });
}

function toggleRailConnectionName(lineId, endpoint) {
  const type = getValue(`rail${endpoint}PostType_${lineId}`);
  const wrapper = document.getElementById(`rail${endpoint}ConnectionWrap_${lineId}`);
  if (wrapper) wrapper.style.display = isNamedConnectionPostType(type) ? "block" : "none";
  if (isNamedConnectionPostType(type)) {
    const mode = getValue(`rail${endpoint}ConnectionMode_${lineId}`) || "new";
    toggleRailConnectionMode(lineId, endpoint, mode, false);
  }
  refreshConnectionNameSelectors();
}

function toggleRailConnectionMode(lineId, endpoint, mode = "", shouldCalculate = true) {
  const selectedMode = mode || getValue(`rail${endpoint}ConnectionMode_${lineId}`) || "new";
  const newWrap = document.getElementById(`rail${endpoint}NewConnectionWrap_${lineId}`);
  const existingWrap = document.getElementById(`rail${endpoint}ExistingConnectionWrap_${lineId}`);
  if (newWrap) newWrap.style.display = selectedMode === "new" ? "block" : "none";
  if (existingWrap) existingWrap.style.display = selectedMode === "existing" ? "block" : "none";
  refreshConnectionNameSelectors();
  if (shouldCalculate) calculate();
}

function renderConnectionNameControls(lineId, endpoint) {
  const typeWord = endpoint === "Start" ? "Starting" : "Ending";
  return `
    <div id="rail${endpoint}ConnectionWrap_${lineId}" class="connection-name-panel" style="display:none;">
      <label>${typeWord} Connection</label>
      <select id="rail${endpoint}ConnectionMode_${lineId}" onchange="toggleRailConnectionMode(${lineId}, '${endpoint}')">
        <option value="new" selected>Create New Name</option>
        <option value="existing">Use Existing Name</option>
      </select>
      <div id="rail${endpoint}NewConnectionWrap_${lineId}">
        <label>${typeWord} Stair / Landing Name</label>
        <input id="rail${endpoint}NewConnectionName_${lineId}" type="text" placeholder="Example: Rear Stair" oninput="refreshConnectionNameSelectors(); calculate();">
      </div>
      <div id="rail${endpoint}ExistingConnectionWrap_${lineId}" style="display:none;">
        <label>Select Existing Name</label>
        <select id="rail${endpoint}ExistingConnection_${lineId}" onchange="calculate();">
          <option value="">Select an existing connection...</option>
        </select>
      </div>
    </div>`;
}

function createRailingRunCard(runId) {
  const container = document.getElementById("railingRuns");
  if (!container) return;
  const run = document.createElement("div");
  run.className = "railing-run-card";
  run.dataset.cardType = "railingRun";
  run.dataset.runId = runId;
  run.innerHTML = `
    <div class="railing-run-header">
      <div>
        <h4 class="railing-run-display-title">Railing Run ${document.querySelectorAll('[data-card-type="railingRun"]').length + 1}</h4>
        <p class="small-note">Every line in this run continues from the previous line and automatically shares the connecting post.</p>
      </div>
      <div class="card-actions">
        <button class="small-btn" type="button" onclick="addRailingLineToRun(${runId})">+ Add Line</button>
        <button class="remove-btn" type="button" onclick="removeRailingRun(${runId})">Remove Run</button>
      </div>
    </div>
    <div id="railingRunLines_${runId}" class="railing-run-lines"></div>
    <div id="railingRunSummary_${runId}" class="run-summary"></div>
  `;
  container.appendChild(run);
}

function refreshRailingRunDisplayNames() {
  const runCards = Array.from(
    document.querySelectorAll('[data-card-type="railingRun"]')
  );

  let globalLineNumber = 1;

  runCards.forEach((runCard, runIndex) => {
    const runDisplayNumber = runIndex + 1;
    const runTitle = runCard.querySelector(".railing-run-display-title");

    if (runTitle) {
      runTitle.textContent = `Railing Run ${runDisplayNumber}`;
    }

    const lineCards = Array.from(
      runCard.querySelectorAll('[data-card-type="railingLine"]')
    );

    lineCards.forEach((lineCard, lineIndex) => {
      const lineDisplayNumber = lineIndex + 1;
      const lineId = lineCard.dataset.lineId;
      const lineTitle = lineCard.querySelector(".railing-line-display-title");
      const lineNameInput = document.getElementById(`railLineName_${lineId}`);

      if (lineTitle) {
        lineTitle.textContent = `Line ${lineDisplayNumber}`;
      }

      if (lineNameInput) {
        const currentName = String(lineNameInput.value || "").trim();
        const isAutoGeneratedName =
          !currentName ||
          /^\d+$/.test(currentName) ||
          /^Run\s+\d+\s*-\s*Line\s+\d+$/i.test(currentName);

        // Rebuild only blank or calculator-generated names.
        // User-entered names remain unchanged.
        if (isAutoGeneratedName) {
          lineNameInput.value = `Run ${runDisplayNumber} - Line ${lineDisplayNumber}`;
        }
      }

      globalLineNumber += 1;
    });
  });
}

function addRailingRun() {
  railingRunCounter += 1;
  createRailingRunCard(railingRunCounter);
  addRailingLineToRun(railingRunCounter);
  refreshRailingRunDisplayNames();
}

function removeRailingRun(runId) {
  const run = document.querySelector(`[data-card-type="railingRun"][data-run-id="${runId}"]`);
  if (run) run.remove();
  refreshConnectionNameSelectors();
  refreshRailingRunDisplayNames();
  calculate();
}

function createRailingLineRow(runId, lineId) {
  const container = document.getElementById(`railingRunLines_${runId}`);
  if (!container) return;

  const visibleRunNumber =
    Array.from(document.querySelectorAll('[data-card-type="railingRun"]'))
      .findIndex(run => String(run.dataset.runId) === String(runId)) + 1;

  const isFirst = container.children.length === 0;
  const row = document.createElement("div");
  row.className = "railing-line-row";
  row.dataset.cardType = "railingLine";
  row.dataset.runId = runId;
  row.dataset.lineId = lineId;
  row.innerHTML = `
    <div class="railing-line-title">
      <strong class="railing-line-display-title">Line ${container.children.length + 1}</strong>
      <button class="remove-link" type="button" onclick="removeRailingLine(${lineId})">Remove</button>
    </div>
    <div class="railing-line-grid">
      <div>
        <label>Line Name</label>
        <input id="railLineName_${lineId}" type="text" value="Run ${visibleRunNumber} - Line ${container.children.length + 1}">
      </div>
      <div>
        <label>Sections</label>
        <input id="railSectionQty_${lineId}" type="number" value="1" min="1" step="1">
      </div>
      <div>
        <label>Overall Feet</label>
        <input id="railOverallFt_${lineId}" type="number" value="6" min="0" step="1">
      </div>
      <div>
        <label>Overall Inches</label>
        <input id="railOverallIn_${lineId}" type="number" value="0" min="0" max="11" step="1">
      </div>
      <div class="${isFirst ? "" : "shared-from-prior"}">
        <label>Starting Post</label>
        ${isFirst ? `
          <select id="railStartPostType_${lineId}" onchange="toggleRailConnectionName(${lineId}, 'Start'); calculate();">
            ${getRailEndpointTypeOptions("terminal")}
          </select>
          ${renderConnectionNameControls(lineId, "Start")}` : `
          <div class="shared-post-pill">Shared with previous line</div>
          <input id="railStartPostType_${lineId}" type="hidden" value="sharedPrevious">
        `}
      </div>
      <div>
        <label>Ending Post</label>
        <select id="railEndPostType_${lineId}" onchange="toggleRailConnectionName(${lineId}, 'End'); calculate();">
          ${getRailEndpointTypeOptions("terminal")}
        </select>
        ${renderConnectionNameControls(lineId, "End")}
      </div>
    </div>
    <div id="railLineSummary_${lineId}" class="rail-line-summary"></div>
  `;
  container.appendChild(row);
  refreshConnectionNameSelectors();
}

function addRailingLineToRun(runId) {
  railingLineCounter += 1;
  createRailingLineRow(runId, railingLineCounter);
  refreshRailingRunDisplayNames();
  calculate();
}

function removeRailingLine(lineId) {
  const row = document.querySelector(`[data-card-type="railingLine"][data-line-id="${lineId}"]`);
  const runId = row?.dataset.runId;
  if (row) row.remove();
  if (runId) refreshRailingRunLineLabels(runId);
  delete approvedVinylRailShareSignatures[lineId];
  refreshConnectionNameSelectors();
  refreshRailingRunDisplayNames();
  calculate();
}

function refreshRailingRunLineLabels(runId) {
  const rows = Array.from(document.querySelectorAll(`[data-card-type="railingLine"][data-run-id="${runId}"]`));
  rows.forEach((row, index) => {
    const title = row.querySelector('.railing-line-display-title');
    if (title) title.textContent = `Line ${index + 1}`;
  });
}

function addVinylRailLine() {
  const lastRun = Array.from(document.querySelectorAll('[data-card-type="railingRun"]')).pop();
  if (lastRun) addRailingLineToRun(lastRun.dataset.runId);
  else addRailingRun();
}

function getPostTypeLabel(type) {
  return ({
    terminal: "Terminal",
    corner: "Corner",
    topStair: "Top Of Stair Post",
    landing: "Landing Post",
    intermediate: "Intermediate Line Post"
  })[type] || "Post";
}

function readExplicitEndpoint(lineId, side) {
  const prefix = side === "start" ? "Start" : "End";
  const type = getValue(`rail${prefix}PostType_${lineId}`) || "terminal";
  const name = isNamedConnectionPostType(type) ? getEndpointConnectionName(lineId, prefix) : "";
  const label = isNamedConnectionPostType(type)
    ? `${getPostTypeLabel(type)}${name ? ` — ${name}` : " — NAME REQUIRED"}`
    : getPostTypeLabel(type);
  return { side, type, name, label };
}

function getSelectedRailingMaterial() {
  return getValue("railingMaterial") || "standardWhiteVinylWhite";
}

function isStandardWhiteVinylMaterial(material = getSelectedRailingMaterial()) {
  return material === "standardWhiteVinylWhite" || material === "standardWhiteVinylBlack";
}

function getSelectedVinylRailStyle() {
  return getSelectedRailingMaterial() === "standardWhiteVinylBlack"
    ? "Standard White Vinyl Rail with Black Baluster"
    : "Standard White Vinyl Rail with White Baluster";
}

function toggleRailingMaterial() {
  const material = getSelectedRailingMaterial();
  const vinyl = document.getElementById("standardWhiteVinylOptions");
  const wood = document.getElementById("ptPineRailOptions");
  if (vinyl) vinyl.style.display = isStandardWhiteVinylMaterial(material) ? "block" : "none";
  if (wood) wood.style.display = material === "ptPineWood" ? "block" : "none";
  clearAllVinylRailShareApprovals();
  calculate();
}

function getRailingRuns() {
  const postWidth = getNumber("vinylRailPostWidth") || vinylRailPostWidthInchesDefault;
  const bracketBite = getNumber("vinylRailBracketBite") || vinylRailBracketBiteInchesDefault;
  const useTenFt = getValue("vinylRailUseTenFt") !== "no";
  return Array.from(document.querySelectorAll('[data-card-type="railingRun"]')).map(runCard => {
    const runId = runCard.dataset.runId;
    const rows = Array.from(runCard.querySelectorAll('[data-card-type="railingLine"]'));
    const lines = rows.map((row, index) => {
      const id = row.dataset.lineId;
      const sectionQty = Math.max(1, Math.round(getNumber(`railSectionQty_${id}`) || 1));
      const overallInches = Math.max(0, getNumber(`railOverallFt_${id}`)) * 12 + Math.max(0, getNumber(`railOverallIn_${id}`));
      const equalOcInches = sectionQty ? Math.max(0, overallInches - postWidth) / sectionQty : 0;
      const openings = Array.from({length: sectionQty}, (_, i) => {
        const clearInches = Math.max(0, equalOcInches - postWidth);
        const requiredCutInches = clearInches + bracketBite * 2;
        return { index:i+1, ocInches:equalOcInches, clearInches, requiredCutInches,
          normalKitLength:chooseVinylRailNormalKit(requiredCutInches, 'level'), validOc: equalOcInches <= vinylRailMaxOcInches };
      });
      return {
        id, runId, runIndex:Number(runId), lineIndex:index,
        name:getValue(`railLineName_${id}`) || `Run ${runId} - Line ${index+1}`,
        sectionQty, overallInches,
        startPost:index === 0 ? readExplicitEndpoint(id,'start') : {side:'start',type:'sharedPrevious',name:'',label:'Shared with previous line'},
        endPost:readExplicitEndpoint(id,'end'),
        railType:'level', style:getSelectedVinylRailStyle(), useTenFt, postWidth, bracketBite, openings
      };
    });
    return {id:runId, lines};
  });
}

function getVinylRailLines() {
  return getRailingRuns().flatMap(run => run.lines);
}

function buildRailingPostGraph() {
  const posts = new Map();
  const invalidConnectionNames = [];
  function add(key, type, label, reference, name='') {
    if (!posts.has(key)) posts.set(key,{key,type,label,name,references:[]});
    posts.get(key).references.push(reference);
  }
  getRailingRuns().forEach(run => {
    let priorEndKey = null;
    run.lines.forEach((line,index) => {
      let startKey;
      if (index > 0) startKey = priorEndKey;
      else {
        const p=line.startPost;
        startKey=`run:${run.id}:line:${line.id}:start`;
        if (isNamedConnectionPostType(p.type) && !p.name) invalidConnectionNames.push(`${line.name} starting ${getPostTypeLabel(p.type)}`);
        add(startKey,p.type,p.label,`${line.name} starting post`,p.name);
      }
      for(let i=1;i<line.sectionQty;i++) add(`run:${run.id}:line:${line.id}:intermediate:${i}`,'intermediate','Intermediate Line Post',`${line.name} intermediate post ${i}`);
      const p=line.endPost;
      const endKey=`run:${run.id}:line:${line.id}:end`;
      if(isNamedConnectionPostType(p.type) && !p.name) invalidConnectionNames.push(`${line.name} ending ${getPostTypeLabel(p.type)}`);
      add(endKey,p.type,p.label,`${line.name} ending post`,p.name);
      priorEndKey=endKey;
    });
  });
  return {posts:Array.from(posts.values()), invalidConnectionNames};
}

function getConnectionGroups(type) {
  const groups = new Map();
  buildRailingPostGraph().posts
    .filter(post => post.type === type && post.name)
    .forEach(post => {
      const key = connectionGroupKey(type, post.name);
      if (!groups.has(key)) groups.set(key, {key, type, name:post.name, posts:[]});
      groups.get(key).posts.push(post);
    });
  return Array.from(groups.values()).sort((a,b)=>a.name.localeCompare(b.name));
}

function setStairSharedPostConnection(groupKeyEncoded, checked) {
  const key=decodeURIComponent(groupKeyEncoded);
  if(checked) connectedSharedStairPostIds.add(key); else connectedSharedStairPostIds.delete(key);
  calculate();
}

function getConnectedSharedStairPostIds() {
  const available=new Set(getConnectionGroups('topStair').map(group=>group.key));
  return Array.from(connectedSharedStairPostIds).filter(key=>available.has(key)).sort();
}

function renderStairSharedPostConnections() {
  const container=document.getElementById('stairSharedPostConnections');
  if(!container) return;
  const groups=getConnectionGroups('topStair');
  const available=new Set(groups.map(group=>group.key));
  Array.from(connectedSharedStairPostIds).forEach(key=>{if(!available.has(key)) connectedSharedStairPostIds.delete(key);});
  if(!groups.length){
    container.innerHTML=`<div class="warning-box">No named Top Of Stair Posts are defined in Section 1.9.</div>`;
    const ownershipSummary = document.getElementById("stairTopPostOwnershipSummary");
    if (ownershipSummary) {
      ownershipSummary.className = "post-empty-state";
      ownershipSummary.innerHTML = "No top stair posts are currently defined in Section 1.9.";
    }
    return;
  }
  container.innerHTML=`<p class="small-note">Select the named stair connection. Each name may include multiple physical top-of-stair posts.</p>`+
    groups.map(group=>`<label class="checkbox-row"><input type="checkbox" ${connectedSharedStairPostIds.has(group.key)?'checked':''} onchange="setStairSharedPostConnection('${encodeURIComponent(group.key)}', this.checked)">Attach stair to <strong>${escapeHtml(group.name)}</strong> (${group.posts.length} post${group.posts.length===1?'':'s'})</label>`).join('');

  const ownershipSummary = document.getElementById("stairTopPostOwnershipSummary");
  if (ownershipSummary) {
    const connectedGroups = groups.filter(group => connectedSharedStairPostIds.has(group.key));
    const connectedPostQty = connectedGroups.reduce((sum, group) => sum + group.posts.length, 0);
    ownershipSummary.className = connectedPostQty > 0 ? "approval-panel approved" : "post-empty-state";
    ownershipSummary.innerHTML = connectedPostQty > 0
      ? `<strong>${connectedPostQty} top stair post${connectedPostQty === 1 ? "" : "s"} already included</strong><div class="small-note">${connectedGroups.map(group => `${escapeHtml(group.name)} (${group.posts.length})`).join(", ")}</div>`
      : "Select a named top-of-stair connection above.";
  }
}

function renderRailingPostSummary(lines, posts, invalidConnectionNames=[]) {
  const container=document.getElementById('railPostSummary'); if(!container)return;
  const connected=new Set(getConnectedSharedStairPostIds());
  const stairGroups=getConnectionGroups('topStair');
  const landingGroups=getConnectionGroups('landing');
  const pendingStair=stairGroups.filter(group=>!connected.has(group.key));
  const counts=posts.reduce((a,p)=>(a[p.type]=(a[p.type]||0)+1,a),{});
  const rows=posts.map((post,i)=>`<tr><td>${i+1}</td><td>${escapeHtml(post.label)}</td><td>${escapeHtml(post.references.join('; '))}</td><td>${post.type==='topStair'?(post.name && connected.has(connectionGroupKey('topStair',post.name))?'Attached to stair setup':'Stair attachment required'):post.type==='landing'?'Logged for future landing setup':'Complete'}</td></tr>`).join('');
  container.innerHTML=`
    <div class="approval-status ${pendingStair.length||landingGroups.length||invalidConnectionNames.length?'pending':'approved'}"><strong>${posts.length} UNIQUE PHYSICAL POST${posts.length===1?'':'S'}</strong><span>${counts.terminal||0} terminal, ${counts.corner||0} corner, ${counts.topStair||0} top stair, ${counts.landing||0} landing, ${counts.intermediate||0} intermediate</span></div>
    ${invalidConnectionNames.length?`<div class="warning-box">Enter or select a connection name for: ${invalidConnectionNames.map(escapeHtml).join(', ')}.</div>`:''}
    ${pendingStair.length?`<div class="warning-box">Stair connection pending: ${pendingStair.map(g=>`${escapeHtml(g.name)} (${g.posts.length} post${g.posts.length===1?'':'s'})`).join(', ')}.</div>`:''}
    ${landingGroups.length?`<div class="warning-box">Landing connections logged for future setup: ${landingGroups.map(g=>`${escapeHtml(g.name)} (${g.posts.length} post${g.posts.length===1?'':'s'})`).join(', ')}.</div>`:''}
    <table class="beam-approval-summary-table"><thead><tr><th>Post</th><th>Type / Name</th><th>Used By</th><th>Status</th></tr></thead><tbody>${rows||'<tr><td colspan="4">Add a railing run to calculate posts.</td></tr>'}</tbody></table>`;
  getRailingRuns().forEach(run=>{
    const summary=document.getElementById(`railingRunSummary_${run.id}`);
    if(summary){const sections=run.lines.reduce((s,l)=>s+l.sectionQty,0); summary.innerHTML=`<strong>${sections} section${sections===1?'':'s'} · ${sections+1} physical post positions in this run</strong><span>Adjacent lines automatically share their connecting post.</span>`;}
    run.lines.forEach(line=>{const el=document.getElementById(`railLineSummary_${line.id}`);if(el)el.innerHTML=`${line.sectionQty} section${line.sectionQty===1?'':'s'} · ${formatFeetInchesFromInches(line.overallInches)} overall · ${Math.max(0,line.sectionQty-1)} generated intermediate post${line.sectionQty-1===1?'':'s'}`;});
  });
  renderStairSharedPostConnections();
}

function prepareVinylMaterialReview(lines) {
  const container = document.getElementById('vinylRailMaterialReview');
  if (!container) return;
  if (!lines.length) {
    container.innerHTML = `<div class="post-empty-state">Add railing runs above to generate vinyl rail-kit calculations.</div>`;
    return;
  }
  container.innerHTML = lines.map(line => `<div id="vinylRailApproval_${line.id}" class="approval-panel"></div>`).join('');
}

function getPriceInputValue(id, fallback) {
  const element = document.getElementById(id);
  if (!element) return fallback;
  const value = Number(element.value);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

function getVinylRailPriceConfig(railType) {
  const base = vinylRailPriceConfig[railType] || vinylRailPriceConfig.level;

  if (railType === "stair") {
    return {
      ...base,
      kitPrices: {
        96: getPriceInputValue("vinylPriceStair8", base.kitPrices[96])
      },
      bracketPrice: getPriceInputValue("vinylPriceStairBracket", base.bracketPrice)
    };
  }

  return {
    ...base,
    kitPrices: {
      72: getPriceInputValue("vinylPriceLevel6", base.kitPrices[72]),
      96: getPriceInputValue("vinylPriceLevel8", base.kitPrices[96]),
      120: getPriceInputValue("vinylPriceLevel10", base.kitPrices[120])
    },
    bracketPrice: getPriceInputValue("vinylPriceLevelBracket", base.bracketPrice)
  };
}

function getVinylRailKitLengthsForType(railType, includeTenFt) {
  const config = getVinylRailPriceConfig(railType);
  return Object.keys(config.kitPrices)
    .map(Number)
    .filter(length => includeTenFt || length <= 96)
    .sort((a, b) => a - b);
}

function chooseVinylRailNormalKit(requiredCutInches, railType) {
  const allowed = getVinylRailKitLengthsForType(railType, false);
  return allowed.find(length => requiredCutInches <= length + 0.0001) || allowed[allowed.length - 1] || 96;
}

function chooseVinylRailSharedKit(combinedCutInches, line) {
  const allowed = getVinylRailKitLengthsForType(line.railType, line.useTenFt);
  return allowed.find(length => combinedCutInches <= length + 0.0001) || null;
}

function getVinylRailKitCost(railType, length) {
  return getVinylRailPriceConfig(railType).kitPrices[length] || null;
}

function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "N/A";
  return `$${Number(value).toFixed(2)}`;
}

function buildVinylRailSharingRecommendation(line) {
  const config = getVinylRailPriceConfig(line.railType);
  const candidates = line.openings
    .filter(opening => opening.requiredCutInches > 0 && opening.requiredCutInches <= vinylRailMaxSharedCutInches && opening.validOc)
    .map(opening => ({ ...opening }));

  const possiblePairs = [];

  for (let i = 0; i < candidates.length; i++) {
    for (let j = i + 1; j < candidates.length; j++) {
      const first = candidates[i];
      const second = candidates[j];
      const combined = first.requiredCutInches + second.requiredCutInches;
      const kitLength = chooseVinylRailSharedKit(combined, line);
      if (!kitLength) continue;

      const firstNormalCost = getVinylRailKitCost(line.railType, first.normalKitLength);
      const secondNormalCost = getVinylRailKitCost(line.railType, second.normalKitLength);
      const sharedKitCost = getVinylRailKitCost(line.railType, kitLength);
      if (firstNormalCost === null || secondNormalCost === null || sharedKitCost === null) continue;

      const defaultCost = firstNormalCost + secondNormalCost;
      const sharedCost = sharedKitCost + config.bracketPrice;
      const netSavings = defaultCost - sharedCost;
      if (netSavings <= 0) continue;

      possiblePairs.push({
        openings: [first.index, second.index],
        cutInches: [first.requiredCutInches, second.requiredCutInches],
        normalKitLengths: [first.normalKitLength, second.normalKitLength],
        combinedCutInches: combined,
        kitLength,
        wasteInches: kitLength - combined,
        defaultCost,
        sharedKitCost,
        extraBracketCost: config.bracketPrice,
        sharedCost,
        netSavings
      });
    }
  }

  possiblePairs.sort((a, b) => {
    if (b.netSavings !== a.netSavings) return b.netSavings - a.netSavings;
    if (a.wasteInches !== b.wasteInches) return a.wasteInches - b.wasteInches;
    return a.kitLength - b.kitLength;
  });

  let bestPairs = [];
  let bestSavings = 0;
  let bestWaste = Infinity;

  function search(index, used, selected, totalSavings, totalWaste) {
    if (index >= possiblePairs.length) {
      if (
        totalSavings > bestSavings + 0.0001 ||
        (Math.abs(totalSavings - bestSavings) <= 0.0001 && totalWaste < bestWaste)
      ) {
        bestPairs = selected.slice();
        bestSavings = totalSavings;
        bestWaste = totalWaste;
      }
      return;
    }

    const pair = possiblePairs[index];
    search(index + 1, used, selected, totalSavings, totalWaste);

    if (!used.has(pair.openings[0]) && !used.has(pair.openings[1])) {
      used.add(pair.openings[0]);
      used.add(pair.openings[1]);
      selected.push(pair);
      search(index + 1, used, selected, totalSavings + pair.netSavings, totalWaste + pair.wasteInches);
      selected.pop();
      used.delete(pair.openings[0]);
      used.delete(pair.openings[1]);
    }
  }

  search(0, new Set(), [], 0, 0);

  bestPairs.sort((a, b) => a.openings[0] - b.openings[0]);

  return {
    pairs: bestPairs,
    allCostPositivePairs: possiblePairs,
    totalNetSavings: bestSavings,
    sharedOpeningIndexes: Array.from(new Set(bestPairs.flatMap(pair => pair.openings))).sort((a, b) => a - b)
  };
}

function createVinylRailShareSignature(line, recommendation) {
  return JSON.stringify({
    name: line.name,
    railType: line.railType,
    style: line.style,
    useTenFt: line.useTenFt,
    postWidth: line.postWidth,
    bracketBite: line.bracketBite,
    openings: line.openings.map(opening => ({ index: opening.index, oc: opening.ocInches, cut: opening.requiredCutInches })),
    pairs: recommendation.pairs.map(pair => ({ openings: pair.openings, kitLength: pair.kitLength, netSavings: Number(pair.netSavings.toFixed(2)) }))
  });
}

function approveVinylRailSharing(id) {
  const line = getVinylRailLines().find(railLine => String(railLine.id) === String(id));
  if (!line) return;
  const recommendation = buildVinylRailSharingRecommendation(line);
  if (recommendation.pairs.length === 0) return;
  approvedVinylRailShareSignatures[id] = createVinylRailShareSignature(line, recommendation);
  calculate();
}

function clearVinylRailShareApproval(id) {
  delete approvedVinylRailShareSignatures[id];
}

function clearVinylRailShareApprovalAndCalculate(id) {
  clearVinylRailShareApproval(id);
  calculate();
}

function clearAllVinylRailShareApprovals() {
  Object.keys(approvedVinylRailShareSignatures).forEach(id => {
    delete approvedVinylRailShareSignatures[id];
  });
}

function renderVinylRailApproval(line, recommendation, isApproved) {
  const panel = document.getElementById(`vinylRailApproval_${line.id}`);
  if (!panel) return;

  const hasWarnings = line.openings.some(opening => !opening.validOc);
  const statusClass = recommendation.pairs.length > 0 && isApproved ? "approved" : "pending";
  const statusLabel = recommendation.pairs.length === 0 ? "STANDARD KITS" : (isApproved ? "SHARING APPROVED" : "SHARING NEEDS APPROVAL");
  const statusNote = recommendation.pairs.length === 0 ? "No cost-positive shared-kit savings found" : (isApproved ? `Shared kits included in takeoff. Net savings ${formatCurrency(recommendation.totalNetSavings)}` : `Default takeoff uses one kit per opening. Potential net savings ${formatCurrency(recommendation.totalNetSavings)}`);

  const openingRows = line.openings.map(opening => `
    <tr>
      <td>${opening.index}</td>
      <td>${formatFeetInchesFromInches(opening.ocInches)}</td>
      <td>${formatFeetInchesFromInches(opening.clearInches)}</td>
      <td>${formatFeetInchesFromInches(opening.requiredCutInches)}</td>
      <td>${opening.normalKitLength / 12}' kit</td>
      <td class="${opening.validOc ? 'approval-ok' : 'approval-warning'}">${opening.validOc ? 'OK' : 'Over 96" OC'}</td>
    </tr>
  `).join("");

  const pairRows = recommendation.pairs.length > 0
    ? recommendation.pairs.map((pair, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>Openings ${pair.openings.join(" + ")}</td>
        <td>${pair.cutInches.map(formatFeetInchesFromInches).join(" + ")}</td>
        <td>${pair.normalKitLengths.map(length => `${length / 12}'`).join(" + ")}</td>
        <td>${pair.kitLength / 12}' shared kit + 1 bracket pack</td>
        <td>${formatCurrency(pair.defaultCost)}</td>
        <td>${formatCurrency(pair.sharedCost)}</td>
        <td>${formatCurrency(pair.netSavings)}</td>
        <td>${formatFeetInchesFromInches(pair.wasteInches)}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="9">No cost-positive shared-kit recommendation. Calculator will use one kit per opening.</td></tr>`;

  panel.className = `approval-panel ${statusClass}`;
  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>${line.name} Vinyl Rail Review</h5>
        <p>${line.railType === "stair" ? "Stair" : "Level"} rail — ${line.style}</p>
      </div>
      <div class="approval-status ${statusClass}">
        <strong>${statusLabel}</strong>
        <span>${statusNote}</span>
      </div>
    </div>

    ${hasWarnings ? `<div class="warning-box">One or more openings exceed the 96" maximum on-center vinyl rail span.</div>` : ""}

    <table class="beam-approval-summary-table">
      <thead>
        <tr>
          <th>Opening</th>
          <th>OC Spacing</th>
          <th>Clear Between Posts</th>
          <th>Rail Cut Needed</th>
          <th>Default Kit</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>${openingRows || `<tr><td colspan="6">No rail openings entered.</td></tr>`}</tbody>
    </table>

    <table class="beam-approval-split-table">
      <thead>
        <tr>
          <th>Share Option</th>
          <th>Openings</th>
          <th>Required Cuts</th>
          <th>Default Kits</th>
          <th>Buy</th>
          <th>Default Cost</th>
          <th>Shared Cost</th>
          <th>Net Savings</th>
          <th>Waste</th>
        </tr>
      </thead>
      <tbody>${pairRows}</tbody>
    </table>

    <div class="beam-approval-method">
      Sharing is only recommended when both rail cuts are 48" or less and the shared option is cheaper after adding one complete bracket pack. One bracket pack is assumed to include the required top and bottom pieces for that section.
    </div>

    <div class="approval-actions">
      <button class="small-btn" type="button" onclick="approveVinylRailSharing(${line.id})" ${recommendation.pairs.length > 0 ? "" : "disabled"}>Approve Shared Kits</button>
      <button class="remove-btn" type="button" onclick="clearVinylRailShareApprovalAndCalculate(${line.id})">Clear Sharing</button>
    </div>
  `;
}

function addVinylRailKitItems(items, line, recommendation, useSharing) {
  const config = getVinylRailPriceConfig(line.railType);
  const sharedOpenings = new Set();

  if (useSharing) {
    recommendation.pairs.forEach(pair => {
      pair.openings.forEach(index => sharedOpenings.add(index));
      const code = config.kitCodes[pair.kitLength] || "";
      addItem(items, "PVC/Vinyl", `${line.style} ${line.railType === "stair" ? "stair" : "level"} vinyl rail kit ${pair.kitLength / 12}'`, 1, "kit", `${line.name}: shared kit for openings ${pair.openings.join(" + ")}. ${code ? `Item ${code}. ` : ""}Net savings ${formatCurrency(pair.netSavings)} after one extra bracket pack.`);
    });
  }

  line.openings.forEach(opening => {
    if (!opening.validOc) {
      addItem(items, "Math / Logic", `${line.name} opening ${opening.index} over max span`, 1, "warning", `${formatFeetInchesFromInches(opening.ocInches)} OC exceeds 96" maximum`);
    }

    if (useSharing && sharedOpenings.has(opening.index)) return;

    const code = config.kitCodes[opening.normalKitLength] || "";
    addItem(items, "PVC/Vinyl", `${line.style} ${line.railType === "stair" ? "stair" : "level"} vinyl rail kit ${opening.normalKitLength / 12}'`, 1, "kit", `${line.name} opening ${opening.index}: ${formatFeetInchesFromInches(opening.requiredCutInches)} cut from ${opening.normalKitLength / 12}' kit. ${code ? `Item ${code}. ` : ""}Quote price ${formatCurrency(getVinylRailKitCost(line.railType, opening.normalKitLength))}`);
  });

  if (useSharing && recommendation.pairs.length > 0) {
    const extraQty = recommendation.pairs.length;
    addItem(items, "Hardware", config.bracketItem, extraQty, "packs", `${line.name}: one additional complete bracket pack per shared rail kit. ${config.bracketCode ? `Item ${config.bracketCode}. ` : ""}Quote price ${formatCurrency(config.bracketPrice)} each.`);
  }
}

function calculateVinylRailing(items, cuts) {
  const lines = getVinylRailLines();
  const graph = buildRailingPostGraph();
  const posts = graph.posts;
  const material = getSelectedRailingMaterial();

  renderRailingPostSummary(lines, posts, graph.invalidConnectionNames);

  if (material === "ptPineWood") {
    const review = document.getElementById("vinylRailMaterialReview");
    if (review) review.innerHTML = "";
    addItem(items, "Math / Logic", "PT Pine Wood Rail material module", 1, "pending", "The layout is logged, but PT pine material rules have not yet been configured.");
    return;
  }

  prepareVinylMaterialReview(lines);

  if (posts.length > 0) {
    addCut(
      cuts,
      "4x4",
      4,
      posts.length,
      "Standard white vinyl railing structural posts",
      false,
      {
        packingStockLengths: postPackingStockLengths,
        singleStockLengths: postSingleStockLengths,
        workPhase: "Railing",
        optimizationGroup: "Vinyl Railing Posts"
      }
    );

    addItem(items, "Math / Logic", "Vinyl railing post lumber requirement", posts.length, "48-inch post cuts", `${posts.length} unique physical railing post(s) x 48" of #2 treated 4x4 lumber each.`);

    addItem(items, "PVC/Vinyl", "39-inch white vinyl 4x4 upper-deck rail post sleeve", posts.length, "pcs", "One 39-inch sleeve per unique physical upper-deck railing post.");
    addItem(items, "PVC/Vinyl", "White vinyl rail post base / skirt", posts.length, "pcs", "One base per unique physical railing post.");
    addItem(items, "PVC/Vinyl", "New England white vinyl post cap", posts.length, "pcs", "One New England cap per unique physical railing post.");

    addItem(items, "Hardware", `1/2" x 8" Galvanized Hex Lag Bolt`, posts.length * 2, "pcs", `${posts.length} unique physical railing post(s) x 2 lag bolts each.`);
    addItem(items, "Hardware", "1/2\" Galvanized Washer", posts.length * 2, "pcs", `${posts.length} unique physical railing post(s) x 2 washers each.`);
    addItem(items, "Hardware", "1/2\" Galvanized Hex Nut", posts.length, "pcs", `${posts.length} unique physical railing post(s) x 1 nut each.`);
  }

  getConnectionGroups("topStair").forEach(group => addItem(
    items,
    "Math / Logic",
    `Top-of-stair connection — ${group.name}`,
    group.posts.length,
    "physical posts",
    connectedSharedStairPostIds.has(group.key)
      ? "Connected manually in Section 1.9."
      : "Select this named stair in Section 1.9."
  ));

  getConnectionGroups("landing").forEach(group => addItem(
    items,
    "Math / Logic",
    `Landing connection — ${group.name}`,
    group.posts.length,
    "physical posts",
    "Logged for attachment when the landing calculator is added."
  ));

  graph.invalidConnectionNames.forEach(label => addItem(
    items,
    "Math / Logic",
    `${label} missing connection name`,
    1,
    "warning",
    "Create a new name or select an existing name in Section 1.9."
  ));

  lines.forEach(line => {
    const recommendation = buildVinylRailSharingRecommendation(line);
    const signature = createVinylRailShareSignature(line, recommendation);
    const approved = approvedVinylRailShareSignatures[line.id] === signature;
    renderVinylRailApproval(line, recommendation, approved);
    addVinylRailKitItems(items, line, recommendation, approved);
  });
}
function toggleStairBoardLayout() {
  const layout = getValue("stairBoardLayout") || "pictureFrame";
  const standard = document.getElementById("standardStairBoardFields");
  const pictureFrame = document.getElementById("pictureFrameStairBoardFields");

  if (standard) standard.style.display = layout === "standard" ? "block" : "none";
  if (pictureFrame) pictureFrame.style.display = layout === "pictureFrame" ? "block" : "none";
}

function createStairRailShareSignature(recommendation) {
  return JSON.stringify({
    eligible: recommendation.eligible,
    railedSides: recommendation.railedSides,
    requiredCutInches: Math.round(recommendation.requiredCutInches * 1000) / 1000,
    kitLengthInches: recommendation.kitLengthInches,
    kitPrice: recommendation.kitPrice,
    bracketPrice: recommendation.bracketPrice
  });
}

function approveStairRailSharing() {
  const recommendation = getStairRailShareRecommendation();
  if (!recommendation.eligible) return;
  approvedStairRailShareSignature = createStairRailShareSignature(recommendation);
  calculate();
}

function clearStairRailSharing() {
  approvedStairRailShareSignature = null;
  calculate();
}

function getStairRailShareRecommendation(requiredCutInches = null, railedSides = null) {
  const sides = railedSides === null
    ? Math.max(0, Math.round(getNumber("stairRailedSideQty")))
    : railedSides;
  const cut = requiredCutInches === null ? 0 : requiredCutInches;
  const kitLengthInches = 96;
  const kitPrice = getNumber("vinylPriceStair8") || 0;
  const bracketPrice = getNumber("vinylPriceStairBracket") || 0;
  const defaultKitQty = sides;
  const sharedPairQty = Math.floor(sides / 2);
  const leftoverSideQty = sides % 2;
  const sharedKitQty = sharedPairQty + leftoverSideQty;
  const extraBracketQty = sharedPairQty;
  const defaultCost = defaultKitQty * kitPrice;
  const sharedCost = (sharedKitQty * kitPrice) + (extraBracketQty * bracketPrice);
  const savings = defaultCost - sharedCost;
  const eligible =
    sides >= 2 &&
    cut > 0 &&
    (cut * 2) <= kitLengthInches &&
    savings > 0;

  return {
    eligible,
    railedSides: sides,
    requiredCutInches: cut,
    kitLengthInches,
    kitPrice,
    bracketPrice,
    defaultKitQty,
    sharedKitQty,
    extraBracketQty,
    defaultCost,
    sharedCost,
    savings,
    wasteInches: eligible ? kitLengthInches - (cut * 2) : 0
  };
}

function renderStairRailOptimization(recommendation, approved) {
  const container = document.getElementById("stairRailOptimizationReview");
  if (!container) return;

  if (getValue("stairAddRailing") !== "yes" || recommendation.railedSides <= 0) {
    container.innerHTML = "";
    return;
  }

  if (!recommendation.eligible) {
    container.innerHTML = `
      <div class="approval-panel">
        <h5>Stair Rail Kit Review</h5>
        <p class="small-note">
          Buy one 8' angled stair rail kit per railed side. Each kit already includes its standard angled bracket pack,
          so no separate bracket pack is added.
        </p>
        <table class="beam-approval-summary-table">
          <tbody>
            <tr><th>Required Rail Cut</th><td>${formatFeetInchesFromInches(recommendation.requiredCutInches)}</td><th>Railed Sides</th><td>${recommendation.railedSides}</td></tr>
            <tr><th>Stair Kits</th><td>${recommendation.defaultKitQty}</td><th>Extra Bracket Packs</th><td>0</td></tr>
          </tbody>
        </table>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="approval-panel ${approved ? "approved" : "pending"}">
      <div class="approval-table-header">
        <div>
          <h5>Shared Stair Rail Kit Option</h5>
          <p>Two short angled rail sections fit in one 8' kit.</p>
        </div>
        <div class="approval-status ${approved ? "approved" : "pending"}">
          <strong>${approved ? "SHARING APPROVED" : "OPTION AVAILABLE"}</strong>
          <span>${approved ? "Shared kit included in takeoff" : "Default remains one kit per side"}</span>
        </div>
      </div>

      <table class="beam-approval-summary-table">
        <tbody>
          <tr><th>Required Cut Each</th><td>${formatFeetInchesFromInches(recommendation.requiredCutInches)}</td><th>Combined Cuts</th><td>${formatFeetInchesFromInches(recommendation.requiredCutInches * 2)}</td></tr>
          <tr><th>Default</th><td>${recommendation.defaultKitQty} kits</td><th>Shared Plan</th><td>${recommendation.sharedKitQty} kit + ${recommendation.extraBracketQty} extra bracket pack</td></tr>
          <tr><th>Shared Waste</th><td>${formatFeetInchesFromInches(recommendation.wasteInches)}</td><th>Estimated Savings</th><td>$${recommendation.savings.toFixed(2)}</td></tr>
        </tbody>
      </table>

      <div class="approval-actions">
        <button class="small-btn" type="button" onclick="approveStairRailSharing()">Approve Shared Kit</button>
        <button class="remove-btn" type="button" onclick="clearStairRailSharing()">Use Standard Kits</button>
      </div>
    </div>
  `;
}

function renderStairSummary(summary) {
  const container = document.getElementById("stairSummaryWindow");
  if (!container) return;

  if (!summary || !summary.enabled) {
    container.innerHTML = `<div class="stair-viewer-empty">Stair calculator is off or missing required geometry.</div>`;
    return;
  }

  container.innerHTML = `
    <div class="stair-viewer-card">
      <div class="stair-viewer-status">Steps Needed: <strong>${summary.treadQty}</strong></div>
      <table class="stair-viewer-table">
        <tr><th>Input / Result</th><th>Value</th><th>Math</th></tr>
        <tr><td>Stair Width</td><td>${summary.stairWidthLabel}</td><td>Entered width</td></tr>
        <tr><td>Total Rise</td><td>${summary.totalRiseLabel}</td><td>Entered rise</td></tr>
        <tr><td>Top Step Type</td><td>${summary.stairTopType === "drop" ? "Drop step" : "Flush step"}</td><td>${summary.stairTopType === "drop" ? "Treads = risers - 1" : "Treads = risers"}</td></tr>
        <tr><td>Riser Count</td><td>${summary.riserQty}</td><td>Ceil(${summary.totalRiseInches}" / ${summary.maxRiserInches}")</td></tr>
        <tr><td>Actual Riser Height</td><td>${summary.actualRiserHeight}"</td><td>${summary.totalRiseInches}" / ${summary.riserQty}</td></tr>
        <tr><td>Tread Count</td><td>${summary.treadQty}</td><td>${summary.stairTopType === "drop" ? `${summary.riserQty} risers - 1 top deck landing` : `${summary.riserQty} risers / flush top tread`}</td></tr>
        <tr><td>Tread Depth</td><td>${summary.treadDepthInches}"</td><td>Entered tread depth</td></tr>
        <tr><td>Total Run</td><td>${summary.totalRunLabel}</td><td>${summary.treadQty} treads x ${summary.treadDepthInches}"</td></tr>
        <tr><td>Stringer Length</td><td>${summary.stringerLengthLabel}</td><td>Square root of rise² + run²</td></tr>
        <tr><td>Stringer Count</td><td>${summary.stringerQty}</td><td>Ceil(${summary.stairWidthInches}" / ${summary.maxStringerSpacing}") + 1</td></tr>
        <tr><td>Board Layout</td><td>${summary.boardLayout === "pictureFrame" ? "Picture-framed / two-tone" : "Standard square-edge"}</td><td>Square-edge stair boards</td></tr>
        <tr><td>Deck Boards Per Tread</td><td>${summary.boardsPerTread}</td><td>Base tread-depth calculation before picture-frame separation</td></tr>
      </table>
    </div>
  `;
}

function renderStairDebug(rows) {
  const container = document.getElementById("stairDebugRows");
  if (!container) return;

  if (!rows || rows.length === 0) {
    container.innerHTML = `<div class="stair-viewer-empty">No stair materials currently being added.</div>`;
    return;
  }

  const takeoffRows = rows.filter(row => row.bucket !== "Math / Logic" && row.bucket !== "Waste");

  if (takeoffRows.length === 0) {
    container.innerHTML = `<div class="stair-viewer-empty">No stair takeoff items currently being added.</div>`;
    return;
  }

  let html = `<table class="stair-viewer-table"><tr><th>Bucket</th><th>Item</th><th>Qty</th><th>Unit</th><th>Notes</th></tr>`;
  takeoffRows.forEach(row => {
    html += `
      <tr>
        <td>${row.bucket}</td>
        <td>${formatTakeoffText(row.item)}</td>
        <td>${row.qty}</td>
        <td>${row.unit}</td>
        <td>${renderTakeoffNotes(row.notes)}</td>
      </tr>
    `;
  });
  html += `</table>`;
  container.innerHTML = html;
}

function toggleFasciaJoistSource() {
  const wrapper = document.getElementById("fasciaManualJoistWrap");
  if (!wrapper) return;

  wrapper.style.display = getValue("fasciaJoistSource") === "manual"
    ? "block"
    : "none";
}

function getFasciaAutoJoistSize() {
  const rimCards = Array.from(
    document.querySelectorAll('[data-card-type="rimJoist"]')
  );

  const sizes = rimCards
    .map(card => getValue(`rimJoistSize_${card.dataset.cardId}`))
    .filter(Boolean);

  const uniqueSizes = [...new Set(sizes)];

  return {
    size: uniqueSizes[0] || "2x8",
    mixed: uniqueSizes.length > 1,
    allSizes: uniqueSizes
  };
}

function getFasciaHeightState() {
  const source = getValue("fasciaJoistSource") || "auto";
  const auto = getFasciaAutoJoistSize();

  const joistSize = source === "manual"
    ? (getValue("fasciaManualJoistSize") || "2x8")
    : auto.size;

  const joistDepth = actualDepth[joistSize] || 7.25;
  const edgeCondition =
    getValue("fasciaEdgeCondition") || "pictureFrame";
  const deckingThickness = Math.max(
    0,
    getNumber("fasciaDeckingThickness") || 0
  );
  const extraCoverage = Math.max(
    0,
    getNumber("fasciaExtraCoverage") || 1
  );

  const minimumCoverage =
    joistDepth +
    (edgeCondition === "exposedDecking"
      ? deckingThickness
      : 0);

  const recommendedHeight =
    minimumCoverage + extraCoverage;

  const selectedHeight = Math.max(
    0,
    getNumber("fasciaSelectedHeight") || recommendedHeight
  );

  return {
    source,
    joistSize,
    joistDepth,
    mixedJoists: source === "auto" && auto.mixed,
    allJoistSizes: auto.allSizes,
    edgeCondition,
    deckingThickness,
    extraCoverage,
    minimumCoverage,
    recommendedHeight,
    selectedHeight
  };
}

function createFasciaHeightSignature(state) {
  return JSON.stringify({
    source: state.source,
    joistSize: state.joistSize,
    edgeCondition: state.edgeCondition,
    deckingThickness: state.deckingThickness,
    extraCoverage: state.extraCoverage,
    minimumCoverage: state.minimumCoverage,
    selectedHeight: state.selectedHeight
  });
}

function approveFasciaHeight() {
  const state = getFasciaHeightState();

  if (state.selectedHeight < state.minimumCoverage) {
    return;
  }

  approvedFasciaHeightSignature =
    createFasciaHeightSignature(state);

  calculate();
}

function clearFasciaHeightApproval() {
  approvedFasciaHeightSignature = null;
}

function useRecommendedFasciaHeight() {
  const state = getFasciaHeightState();

  setInputValue(
    "fasciaSelectedHeight",
    Math.round(state.recommendedHeight * 1000) / 1000
  );

  clearFasciaHeightApproval();
  calculate();
}

function renderFasciaHeightApproval(state, approved) {
  const panel = document.getElementById(
    "fasciaHeightApproval"
  );

  if (!panel) return;

  const selectedIsAdequate =
    state.selectedHeight >= state.minimumCoverage;

  const conditionLabel =
    state.edgeCondition === "pictureFrame"
      ? "Picture frame present: fascia covers rim joist only"
      : "No picture frame: fascia covers rim joist plus exposed deck board";

  panel.className =
    `approval-panel ${approved ? "approved" : "pending"}`;

  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>Deck Fascia Height Approval</h5>
        <p>${conditionLabel}</p>
      </div>

      <div class="approval-status ${approved ? "approved" : "pending"}">
        <strong>${approved ? "APPROVED" : "NEEDS APPROVAL"}</strong>
        <span>${approved ? "Fascia runs included in takeoff" : "Fascia excluded until height is approved"}</span>
      </div>
    </div>

    <table class="beam-approval-summary-table">
      <tbody>
        <tr>
          <th>Joist / Rim Size</th>
          <td>${state.joistSize}${state.mixedJoists ? " — mixed rim sizes detected" : ""}</td>
          <th>Actual Joist Depth</th>
          <td>${state.joistDepth.toFixed(2)}"</td>
        </tr>

        <tr>
          <th>Minimum Coverage</th>
          <td>${state.minimumCoverage.toFixed(2)}"</td>
          <th>Default Recommendation</th>
          <td>${state.recommendedHeight.toFixed(2)}"</td>
        </tr>

        <tr>
          <th>Selected Fascia Height</th>
          <td>${state.selectedHeight.toFixed(2)}"</td>
          <th>Status</th>
          <td>${selectedIsAdequate ? "Adequate coverage" : "Too short"}</td>
        </tr>
      </tbody>
    </table>

    ${state.mixedJoists ? `
      <div class="post-warning">
        Auto mode found multiple rim-joist sizes:
        ${state.allJoistSizes.join(", ")}.
        Confirm the controlling edge or use Manual Override.
      </div>
    ` : ""}

    <div class="approval-actions">
      <button class="small-btn" type="button" onclick="useRecommendedFasciaHeight()">Use Recommended Height</button>
      <button class="small-btn" type="button" onclick="approveFasciaHeight()" ${selectedIsAdequate ? "" : "disabled"}>Approve Fascia Height</button>
      <button class="remove-btn" type="button" onclick="clearFasciaHeightApproval(); calculate();">Clear Approval</button>
    </div>
  `;
}

function addFasciaRun(defaults = {}) {
  fasciaRunCounter += 1;

  const id = fasciaRunCounter;
  const container = document.getElementById("fasciaRuns");

  if (!container) return;

  const visibleNumber =
    container.querySelectorAll(
      '[data-card-type="fasciaRun"]'
    ).length + 1;

  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = "fasciaRun";
  card.dataset.cardId = id;

  card.innerHTML = `
    <div class="framing-card-header">
      <h5>Fascia Run ${visibleNumber}</h5>

      <div class="card-actions">
        <button class="small-btn" type="button" onclick="duplicateFasciaRun(${id})">Duplicate</button>
        <button class="remove-btn" type="button" onclick="removeFasciaRun(${id})">Remove</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <label>Run Name</label>
        <input id="fasciaRunName_${id}" type="text" value="${escapeHtml(defaults.name || `Fascia Run ${visibleNumber}`)}">
      </div>

      <div>
        <label>Run Length - Feet</label>
        <div class="unit-input">
          <input id="fasciaRunFt_${id}" type="number" value="${defaults.feet ?? 0}" min="0" step="1">
          <span>feet</span>
        </div>
      </div>

      <div>
        <label>Run Length - Inches</label>
        <div class="unit-input">
          <input id="fasciaRunIn_${id}" type="number" value="${defaults.inches ?? 0}" min="0" max="11" step="1">
          <span>inches</span>
        </div>
      </div>

      <div>
        <label>Identical Run Quantity</label>
        <input id="fasciaRunQty_${id}" type="number" value="${defaults.qty ?? 1}" min="0" step="1">
      </div>
    </div>

    <div id="fasciaRunReview_${id}" class="material-rule-panel"></div>
  `;

  container.appendChild(card);
  approvedFasciaStockSignature = null;
  calculate();
}

function getFasciaRun(id) {
  return {
    id,
    name:
      getValue(`fasciaRunName_${id}`) ||
      `Fascia Run ${id}`,
    lengthInches: feetToInchesTotal(
      feetInchesToFeet(
        getNumber(`fasciaRunFt_${id}`),
        getNumber(`fasciaRunIn_${id}`)
      )
    ),
    qty: Math.max(
      0,
      Math.round(getNumber(`fasciaRunQty_${id}`) || 0)
    )
  };
}

function duplicateFasciaRun(id) {
  const run = getFasciaRun(id);

  addFasciaRun({
    name: `${run.name} Copy`,
    feet: Math.floor(run.lengthInches / 12),
    inches: Math.round(run.lengthInches % 12),
    qty: run.qty
  });
}

function removeFasciaRun(id) {
  document
    .querySelector(
      `[data-card-type="fasciaRun"][data-card-id="${id}"]`
    )
    ?.remove();

  Array.from(
    document.querySelectorAll(
      '[data-card-type="fasciaRun"]'
    )
  ).forEach((card, index) => {
    const heading =
      card.querySelector(".framing-card-header h5");

    if (heading) {
      heading.textContent =
        `Fascia Run ${index + 1}`;
    }
  });

  calculate();
}

function getAllFasciaRunCuts() {
  const cuts = [];

  Array.from(
    document.querySelectorAll('[data-card-type="fasciaRun"]')
  ).forEach(card => {
    const run = getFasciaRun(Number(card.dataset.cardId));

    if (run.lengthInches <= 0 || run.qty <= 0) return;

    for (let copyIndex = 0; copyIndex < run.qty; copyIndex += 1) {
      cuts.push({
        runId: run.id,
        runName: run.name,
        copyNumber: copyIndex + 1,
        lengthInches: run.lengthInches
      });
    }
  });

  return cuts;
}

function splitFasciaRunsIntoStockPieces(runCuts) {
  const pieceCuts = [];

  runCuts.forEach(runCut => {
    let remaining = runCut.lengthInches;
    let pieceNumber = 1;

    while (remaining > 216) {
      pieceCuts.push({
        ...runCut,
        pieceNumber,
        lengthInches: 216
      });

      remaining -= 216;
      pieceNumber += 1;
    }

    if (remaining > 0) {
      pieceCuts.push({
        ...runCut,
        pieceNumber,
        lengthInches: remaining
      });
    }
  });

  return pieceCuts;
}

function optimizeFasciaStock(runCuts) {
  const stockLength = 216;
  const pieces = splitFasciaRunsIntoStockPieces(runCuts)
    .sort((a, b) => b.lengthInches - a.lengthInches);

  if (!pieces.length) {
    return {
      stockLength,
      boards: [],
      boardQty: 0,
      totalRequiredInches: 0,
      totalStockInches: 0,
      totalWasteInches: 0
    };
  }

  let bestBoards = null;
  let bestWaste = Infinity;

  const remainingSuffix = new Array(pieces.length + 1).fill(0);
  for (let i = pieces.length - 1; i >= 0; i -= 1) {
    remainingSuffix[i] =
      remainingSuffix[i + 1] + pieces[i].lengthInches;
  }

  function cloneBoards(boards) {
    return boards.map(board => ({
      remaining: board.remaining,
      cuts: [...board.cuts]
    }));
  }

  function search(index, boards) {
    if (index >= pieces.length) {
      const totalWaste = boards.reduce(
        (sum, board) => sum + board.remaining,
        0
      );

      if (
        !bestBoards ||
        boards.length < bestBoards.length ||
        (
          boards.length === bestBoards.length &&
          totalWaste < bestWaste
        )
      ) {
        bestBoards = cloneBoards(boards);
        bestWaste = totalWaste;
      }

      return;
    }

    if (bestBoards && boards.length > bestBoards.length) {
      return;
    }

    const minimumAdditionalBoards = Math.ceil(
      Math.max(
        0,
        remainingSuffix[index] -
          boards.reduce(
            (sum, board) => sum + board.remaining,
            0
          )
      ) / stockLength
    );

    if (
      bestBoards &&
      boards.length + minimumAdditionalBoards >
        bestBoards.length
    ) {
      return;
    }

    const piece = pieces[index];
    const triedRemainders = new Set();

    for (let boardIndex = 0; boardIndex < boards.length; boardIndex += 1) {
      const board = boards[boardIndex];

      if (board.remaining < piece.lengthInches) continue;
      if (triedRemainders.has(board.remaining)) continue;

      triedRemainders.add(board.remaining);

      board.remaining -= piece.lengthInches;
      board.cuts.push(piece);

      search(index + 1, boards);

      board.cuts.pop();
      board.remaining += piece.lengthInches;
    }

    boards.push({
      remaining: stockLength - piece.lengthInches,
      cuts: [piece]
    });

    search(index + 1, boards);
    boards.pop();
  }

  search(0, []);

  const boards = (bestBoards || []).map((board, index) => ({
    boardNumber: index + 1,
    remainingInches: board.remaining,
    cuts: board.cuts
  }));

  const totalRequiredInches = pieces.reduce(
    (sum, piece) => sum + piece.lengthInches,
    0
  );

  const totalStockInches = boards.length * stockLength;

  return {
    stockLength,
    boards,
    boardQty: boards.length,
    totalRequiredInches,
    totalStockInches,
    totalWasteInches:
      totalStockInches - totalRequiredInches
  };
}

function createFasciaStockSignature(plan, heightState) {
  return JSON.stringify({
    selectedHeight: heightState.selectedHeight,
    boardQty: plan.boardQty,
    totalRequiredInches: plan.totalRequiredInches,
    totalWasteInches: plan.totalWasteInches,
    cuts: plan.boards.map(board => ({
      remainingInches: board.remainingInches,
      cuts: board.cuts.map(cut => ({
        runId: cut.runId,
        runName: cut.runName,
        copyNumber: cut.copyNumber,
        pieceNumber: cut.pieceNumber,
        lengthInches: cut.lengthInches
      }))
    }))
  });
}

function approveFasciaStockPlan() {
  const heightState = getFasciaHeightState();
  const plan = optimizeFasciaStock(getAllFasciaRunCuts());

  if (!plan.boardQty) return;

  approvedFasciaStockSignature =
    createFasciaStockSignature(plan, heightState);

  calculate();
}

function clearFasciaStockApproval() {
  approvedFasciaStockSignature = null;
  calculate();
}

function renderFasciaStockApproval(plan, approved) {
  const panel = document.getElementById("fasciaStockApproval");
  if (!panel) return;

  if (!plan.boardQty) {
    panel.className = "approval-panel pending";
    panel.innerHTML = `
      <div class="post-empty-state">
        Enter at least one fascia run to generate a purchase plan.
      </div>
    `;
    return;
  }

  const originalRunMap = new Map();

  plan.boards.forEach(board => {
    board.cuts.forEach(cut => {
      const runKey = `${cut.runId}:${cut.copyNumber}`;
      const copyLabel = cut.copyNumber > 1
        ? ` — Copy ${cut.copyNumber}`
        : "";

      if (!originalRunMap.has(runKey)) {
        originalRunMap.set(runKey, {
          runId: cut.runId,
          runName: cut.runName,
          copyNumber: cut.copyNumber,
          displayName: `${cut.runName}${copyLabel}`,
          originalLengthInches: 0,
          pieces: []
        });
      }

      const run = originalRunMap.get(runKey);

      run.originalLengthInches += cut.lengthInches;
      run.pieces.push({
        pieceNumber: cut.pieceNumber,
        lengthInches: cut.lengthInches,
        stockBoardNumber: board.boardNumber
      });
    });
  });

  const originalRunRows = Array.from(originalRunMap.values())
    .sort((a, b) => {
      if (a.runId !== b.runId) return a.runId - b.runId;
      return a.copyNumber - b.copyNumber;
    })
    .map(run => {
      const orderedPieces = [...run.pieces]
        .sort((a, b) => a.pieceNumber - b.pieceNumber);

      const pieceBuild = orderedPieces
        .map(piece => `
          <span class="fascia-piece-pill">
            ${formatFeetInchesFromInches(piece.lengthInches)}
            from Stock Board ${piece.stockBoardNumber}
          </span>
        `)
        .join('<span class="fascia-piece-plus"> + </span>');

      const reconstructedLength = orderedPieces.reduce(
        (sum, piece) => sum + piece.lengthInches,
        0
      );

      const matchesOriginal =
        reconstructedLength === run.originalLengthInches;

      return `
        <tr>
          <td>
            <strong>${escapeHtml(run.displayName)}</strong>
          </td>
          <td>
            ${formatFeetInchesFromInches(run.originalLengthInches)}
          </td>
          <td>
            <div class="fascia-run-build">
              ${pieceBuild}
            </div>
          </td>
          <td>
            <span class="${matchesOriginal ? "approval-ok" : "approval-warning"}">
              ${matchesOriginal
                ? `Matches ${formatFeetInchesFromInches(run.originalLengthInches)}`
                : `Check: pieces total ${formatFeetInchesFromInches(reconstructedLength)}`}
            </span>
          </td>
        </tr>
      `;
    })
    .join("");

  const cutRows = plan.boards.map(board => {
    const cuts = board.cuts.map(cut => {
      const copyLabel = cut.copyNumber > 1
        ? ` copy ${cut.copyNumber}`
        : "";

      const pieceLabel = cut.pieceNumber > 1
        ? ` piece ${cut.pieceNumber}`
        : "";

      return `
        <div class="fascia-stock-cut">
          <strong>${formatFeetInchesFromInches(cut.lengthInches)}</strong>
          <span>${escapeHtml(cut.runName)}${copyLabel}${pieceLabel}</span>
        </div>
      `;
    });

    return `
      <tr>
        <td><strong>Stock Board ${board.boardNumber}</strong></td>
        <td>${cuts.join("")}</td>
        <td>${formatFeetInchesFromInches(board.remainingInches)}</td>
      </tr>
    `;
  }).join("");

  panel.className =
    `approval-panel ${approved ? "approved" : "pending"}`;

  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>Combined 18' Fascia Purchase Plan</h5>
        <p>
          Review both directions: how each original run is rebuilt from optimized pieces,
          and how each purchased 18-foot stock board is cut.
        </p>
      </div>

      <div class="approval-status ${approved ? "approved" : "pending"}">
        <strong>${approved ? "APPROVED" : "NEEDS APPROVAL"}</strong>
        <span>${approved ? "Combined plan included in takeoff" : "Fascia stock excluded until approved"}</span>
      </div>
    </div>

    <table class="beam-approval-summary-table">
      <tbody>
        <tr>
          <th>Total Required Fascia</th>
          <td>${formatFeetInchesFromInches(plan.totalRequiredInches)}</td>
          <th>18' Boards to Purchase</th>
          <td>${plan.boardQty}</td>
        </tr>

        <tr>
          <th>Total Purchased Length</th>
          <td>${formatFeetInchesFromInches(plan.totalStockInches)}</td>
          <th>Total Waste</th>
          <td>${formatFeetInchesFromInches(plan.totalWasteInches)}</td>
        </tr>
      </tbody>
    </table>

    <div class="stock-variation-section">
      <h6>Original Runs Rebuilt From Optimized Pieces</h6>
      <p class="small-note">
        This table starts with each length you entered and shows exactly which cut pieces
        and stock boards combine to recreate it.
      </p>

      <table class="beam-approval-summary-table fascia-run-rebuild-table">
        <thead>
          <tr>
            <th>Original Run</th>
            <th>Original Length</th>
            <th>Pieces That Build the Run</th>
            <th>Length Check</th>
          </tr>
        </thead>
        <tbody>
          ${originalRunRows}
        </tbody>
      </table>
    </div>

    <div class="stock-variation-section">
      <h6>18' Stock Board Cut Schedule</h6>
      <p class="small-note">
        This table shows the inverse view: every purchased stock board and all pieces cut from it.
      </p>

      <table class="beam-approval-summary-table fascia-stock-cut-table">
        <thead>
          <tr>
            <th>Stock Board</th>
            <th>Assigned Cuts</th>
            <th>Remaining Waste</th>
          </tr>
        </thead>
        <tbody>
          ${cutRows}
        </tbody>
      </table>
    </div>

    <div class="approval-actions">
      <button class="small-btn" type="button" onclick="approveFasciaStockPlan()">Approve Combined Plan</button>
      <button class="remove-btn" type="button" onclick="clearFasciaStockApproval()">Clear Approval</button>
    </div>
  `;
}

function ensureFasciaApprovalStyles() {
  if (document.getElementById("fasciaApprovalDynamicStyles")) return;

  const style = document.createElement("style");
  style.id = "fasciaApprovalDynamicStyles";
  style.textContent = `
    .fascia-run-build {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }

    .fascia-piece-pill {
      display: inline-flex;
      flex-direction: column;
      gap: 2px;
      padding: 7px 9px;
      border: 1px solid #b9b9b9;
      border-radius: 7px;
      background: #f7f7f7;
      line-height: 1.25;
    }

    .fascia-piece-pill::first-line {
      font-weight: 700;
    }

    .fascia-piece-plus {
      font-weight: 700;
      color: #555;
    }

    .fascia-stock-cut {
      display: grid;
      grid-template-columns: 90px 1fr;
      gap: 8px;
      padding: 5px 0;
      border-bottom: 1px solid #e2e2e2;
    }

    .fascia-stock-cut:last-child {
      border-bottom: 0;
    }

    .fascia-run-rebuild-table th:nth-child(1) {
      width: 20%;
    }

    .fascia-run-rebuild-table th:nth-child(2) {
      width: 14%;
    }

    .fascia-run-rebuild-table th:nth-child(4) {
      width: 16%;
    }

    @media (max-width: 800px) {
      .fascia-piece-plus {
        display: none;
      }

      .fascia-stock-cut {
        grid-template-columns: 1fr;
      }
    }
  `;

  document.head.appendChild(style);
}

function initializeDefaultFascia() {
  ensureFasciaApprovalStyles();
  toggleFasciaJoistSource();

  const container = document.getElementById("fasciaRuns");
  if (container) container.innerHTML = "";

  fasciaRunCounter = 0;
  approvedFasciaHeightSignature = null;
  approvedFasciaStockSignature = null;

  const state = getFasciaHeightState();

  setInputValue(
    "fasciaSelectedHeight",
    Math.round(state.recommendedHeight * 1000) / 1000
  );

  [
    {
      name: "Front Fascia",
      feet: 30,
      inches: 0,
      qty: 1
    },
    {
      name: "Front Fascia Copy",
      feet: 24,
      inches: 0,
      qty: 1
    },
    {
      name: "Front Fascia Copy Copy",
      feet: 14,
      inches: 0,
      qty: 1
    },
    {
      name: "Front Fascia Copy Copy",
      feet: 14,
      inches: 0,
      qty: 1
    },
    {
      name: "Front Fascia Copy Copy Copy",
      feet: 6,
      inches: 0,
      qty: 1
    }
  ].forEach(run => addFasciaRun(run));

  calculate();
}

function calculateFascia(items, cuts) {
  if (getValue("fasciaInclude") !== "yes") {
    const heightPanel =
      document.getElementById("fasciaHeightApproval");
    const stockPanel =
      document.getElementById("fasciaStockApproval");

    if (heightPanel) heightPanel.innerHTML = "";
    if (stockPanel) stockPanel.innerHTML = "";

    return;
  }

  toggleFasciaJoistSource();

  const heightState = getFasciaHeightState();
  const heightSignature =
    createFasciaHeightSignature(heightState);

  const heightApproved =
    approvedFasciaHeightSignature === heightSignature &&
    heightState.selectedHeight >=
      heightState.minimumCoverage;

  renderFasciaHeightApproval(
    heightState,
    heightApproved
  );

  const runCuts = getAllFasciaRunCuts();
  const plan = optimizeFasciaStock(runCuts);
  const stockSignature =
    createFasciaStockSignature(plan, heightState);

  const stockApproved =
    approvedFasciaStockSignature === stockSignature;

  renderFasciaStockApproval(plan, stockApproved);

  const runCards = Array.from(
    document.querySelectorAll(
      '[data-card-type="fasciaRun"]'
    )
  );

  let totalScrewQty = 0;

  runCards.forEach(card => {
    const run = getFasciaRun(
      Number(card.dataset.cardId)
    );

    const review = document.getElementById(
      `fasciaRunReview_${run.id}`
    );

    const fasteningLocationsPerRun =
      run.lengthInches > 0
        ? Math.ceil(run.lengthInches / 12) + 1
        : 0;

    const screwQty =
      fasteningLocationsPerRun * 2 * run.qty;

    totalScrewQty += screwQty;

    if (review) {
      review.innerHTML = `
        <strong>${run.qty} run${run.qty === 1 ? "" : "s"} × ${formatFeetInchesFromInches(run.lengthInches)}</strong>
        <span>${screwQty} white-head screws · 2 screws every 12" OC</span>
        <span>Stock allocation is shown in the combined fascia purchase plan below.</span>
      `;
    }
  });

  if (
    !heightApproved ||
    !stockApproved ||
    !plan.boardQty
  ) {
    return;
  }

  addItem(
    items,
    "PVC/Vinyl",
    `${getValue("fasciaColor") || "White"} deck fascia — ${heightState.selectedHeight.toFixed(2)}" height x 18'`,
    plan.boardQty,
    "pieces",
    `${formatFeetInchesFromInches(plan.totalRequiredInches)} required across all runs. Combined optimizer purchases ${plan.boardQty} boards with ${formatFeetInchesFromInches(plan.totalWasteInches)} total waste.`
  );

  addItem(
    items,
    "Hardware",
    `1-5/8" white-head fascia screw`,
    totalScrewQty,
    "pcs",
    `${runCuts.length} entered fascia run(s). Each run uses 2 screws at maximum 12" OC, including both ends.`
  );

  plan.boards.forEach(board => {
    const cutSummary = board.cuts.map(cut => {
      const copyLabel = cut.copyNumber > 1
        ? ` copy ${cut.copyNumber}`
        : "";

      const pieceLabel = cut.pieceNumber > 1
        ? ` piece ${cut.pieceNumber}`
        : "";

      return `${formatFeetInchesFromInches(cut.lengthInches)} ${cut.runName}${copyLabel}${pieceLabel}`;
    }).join(" + ");

    addItem(
      items,
      "Math / Logic",
      `Fascia stock board ${board.boardNumber}`,
      1,
      "18-ft board",
      `${cutSummary}. Remaining waste ${formatFeetInchesFromInches(board.remainingInches)}.`
    );
  });
}

function getSelectedRailingMaterialLabel() {
  const materialValue = getValue("railingMaterial");

  const labels = {
    standardWhiteVinylWhite: "Standard White Vinyl Rail with White Baluster",
    standardWhiteVinylBlack: "Standard White Vinyl Rail with Black Baluster",
    ptPineWood: "PT Pine Wood Rail"
  };

  return labels[materialValue] || "Standard White Vinyl Rail";
}

function calculateStairs(items, cuts) {

  function addStairItem(bucket, item, qty, unit, notes = "") {
    addItem(items, bucket, item, qty, unit, notes);
    if (bucket !== "Math / Logic" && bucket !== "Waste") {
      stairTakeoffDebugRows.push({ bucket, item, qty, unit, notes });
    }
  }

  function addStairCut(size, length, qty, source, forceSinglePiece = false, options = {}) {
    addCut(cuts, size, length, qty, source, forceSinglePiece, options);
  }

  toggleStairBoardLayout();

  if (getValue("stairInclude") !== "yes") {
    renderStairSummary({ enabled: false });
    renderStairDebug([]);
    renderStairRailOptimization({ railedSides: 0 }, false);
    return;
  }

  const stairWidthInches = feetToInchesTotal(feetInchesToFeet(getNumber("stairWidthFt"), getNumber("stairWidthIn")));
  const totalRiseInches = feetToInchesTotal(feetInchesToFeet(getNumber("stairTotalRiseFt"), getNumber("stairTotalRiseIn")));
  const treadDepthInches = getNumber("stairTreadDepth") || 10.5;
  const maxRiserInches = getNumber("stairMaxRiser") || 7.75;
  const maxStringerSpacing = getNumber("stairStringerSpacing") || 12;
  const stairTopType = document.getElementById("stairDropStep")?.checked ? "drop" : "flush";

  if (stairWidthInches <= 0 || totalRiseInches <= 0) {
    addStairItem("Math / Logic", "Stair calculator warning", 1, "note", "Enter stair width and total rise to calculate stairs.");
    renderStairSummary({ enabled: false });
    renderStairDebug(stairTakeoffDebugRows);
    return;
  }

  const riserQty = Math.max(1, Math.ceil(totalRiseInches / maxRiserInches));
  const actualRiserHeight = totalRiseInches / riserQty;
  const treadQty = stairTopType === "drop" ? Math.max(1, riserQty - 1) : riserQty;
  const bottomRiserBoardThicknessInches = 1.5;
  const totalRunInches = (treadQty * treadDepthInches) + bottomRiserBoardThicknessInches;
  const stringerLengthInches = Math.sqrt((totalRunInches * totalRunInches) + (totalRiseInches * totalRiseInches));
  const stringerLengthFt = inchesToFeetDecimal(stringerLengthInches);
  const stairWidthFt = inchesToFeetDecimal(stairWidthInches);
  const stringerQty = Math.max(2, Math.ceil(stairWidthInches / maxStringerSpacing) + 1);
  const insideStringerQty = Math.max(0, stringerQty - 2);

  const boardWidth = getNumber("stairDeckBoardWidth") || 5.5;
  const boardGap = getNumber("stairDeckBoardGap") || 0.25;
  const boardLayout = getValue("stairBoardLayout") || "pictureFrame";
  const boardsPerTread = Math.max(1, Math.ceil((treadDepthInches + boardGap) / (boardWidth + boardGap)));

  renderStairSummary({
    enabled: true,
    stairWidthInches,
    totalRiseInches,
    stairWidthLabel: formatFeetInchesFromInches(stairWidthInches),
    totalRiseLabel: formatFeetInchesFromInches(totalRiseInches),
    stairTopType,
    riserQty,
    actualRiserHeight: actualRiserHeight.toFixed(2),
    treadQty,
    treadDepthInches,
    totalRunLabel: formatFeetInchesFromInches(totalRunInches),
    stringerLengthLabel: formatFeetInchesFromInches(stringerLengthInches),
    stringerQty,
    maxRiserInches,
    maxStringerSpacing,
    boardWidth,
    boardGap,
    boardsPerTread,
    boardLayout
  });

  addStairItem("Math / Logic", "Stair geometry", 1, "run", `${formatFeetInchesFromInches(stairWidthInches)} wide, ${formatFeetInchesFromInches(totalRiseInches)} total rise, ${riserQty} risers @ ${actualRiserHeight.toFixed(2)}" each, ${treadQty} tread(s), ${stairTopType === "drop" ? "drop step" : "flush step"}, estimated stair slope ${formatFeetInchesFromInches(stringerLengthInches)}.`);
  addStairItem("Math / Logic", "Stair stringer count", stringerQty, "stringers", `${formatFeetInchesFromInches(stairWidthInches)} stair width @ max ${maxStringerSpacing}" OC stringer spacing.`);

  addStairCut("2x12", stringerLengthFt, stringerQty, "Stair stringers", false, {
    packingStockLengths: stockLengths,
    singleStockLengths: stockLengths
  });

  addStairCut("2x8", stairWidthFt, 1, "Stair drop header under rim", false);
  addStairCut("2x8", stairWidthFt, 1, "Bottom stair front/riser board", false);

  const bottomPostQty = Math.max(0, Math.round(getNumber("stairBottomPostQty")));
  if (bottomPostQty > 0) {
    addStairCut("4x4", 6, bottomPostQty, "Bottom stair posts into footings", false, {
      packingStockLengths: [12],
      singleStockLengths: [12],
      workPhase: "Stairs",
      optimizationGroup: "Bottom Stair Posts"
    });

    addStairItem("Math / Logic", "Top stair posts excluded from stair module", getConnectionGroups("topStair").filter(group => connectedSharedStairPostIds.has(group.key)).reduce((sum, group) => sum + group.posts.length, 0), "posts", "Top stair posts and their complete post packages are already included in Section 1.9.");
    addStairItem("PVC/Vinyl", "48-inch white vinyl 4x4 bottom stair post sleeves", bottomPostQty, "pcs", "One 48-inch sleeve per bottom stair post.");
    addStairItem("PVC/Vinyl", "New England white vinyl post cap", bottomPostQty, "pcs", "One New England cap per bottom stair post; same item used for upper railing posts.");
    addStairItem("PVC/Vinyl", "White vinyl rail post base / skirt", bottomPostQty, "pcs", "One base/skirt per bottom stair post; same item used for upper railing posts.");
  }

  const bottomPostConnectionGroups = Math.max(0, Math.ceil(bottomPostQty / 2));
  if (bottomPostConnectionGroups > 0) {
    addStairItem("Hardware", `1/2" x 8" Galvanized Hex Lag Bolt`, bottomPostConnectionGroups * 4, "pcs", `${bottomPostQty} bottom post(s), counted as ${bottomPostConnectionGroups} two-post connection group(s).`);
    addStairItem("Hardware", `1/2" Galvanized Washer`, bottomPostConnectionGroups * 8, "pcs", "Bottom two stair posts: 8 washers per two-post group.");
    addStairItem("Hardware", `1/2" Galvanized Hex Nut`, bottomPostConnectionGroups * 2, "pcs", "Bottom two stair posts: 2 nuts per two-post group.");
  }

  if (insideStringerQty > 0) {
    addStairItem("Hardware", "Simpson LRU28Z stringer hangers", insideStringerQty, "pcs", "Inside stair stringers only.");
    addStairItem("Hardware", `1.5" connector nails`, insideStringerQty * stairLru28zNailsEach, "pcs", `${insideStringerQty} LRU28Z x ${stairLru28zNailsEach} nails each.`);
  }

  addStairItem("Hardware", "Simpson LSC stair stringer connectors", 2, "pcs", "Two outside stringers.");
  addStairItem("Hardware", `1.5" connector nails`, 2 * stairLscNailsEach, "pcs", `2 LSC x ${stairLscNailsEach} nails each.`);

  const includePlugs = getValue("stairIncludeCortexPlugs") === "yes";

  if (boardLayout === "pictureFrame") {
    const pictureFrameName = getValue("stairPictureFrameBoardName") || "Trex | Transcend | Spiced Rum";
    const fieldName = getValue("stairFieldBoardName") || "Trex | Transcend | Rope Swing";
    const sideReturnLengthFt = inchesToFeetDecimal(treadDepthInches);
    const innerFieldWidthInches = Math.max(0, stairWidthInches - (boardWidth * 2));
    const innerFieldWidthFt = inchesToFeetDecimal(innerFieldWidthInches);
    const fieldDepthInches = Math.max(0, treadDepthInches - boardWidth - boardGap);
    const fieldBoardsPerTread = fieldDepthInches > 0
      ? Math.max(1, Math.ceil((fieldDepthInches + boardGap) / (boardWidth + boardGap)))
      : 0;

    const frontBorderQty = treadQty;
    const sideReturnQty = treadQty * 2;
    const fieldBoardQty = fieldBoardsPerTread * treadQty;

    addStairCut(pictureFrameName, stairWidthFt, frontBorderQty, "Picture-frame front tread borders", false, {
      packingStockLengths: getSquareEdgeStockLengths(),
      singleStockLengths: getSquareEdgeStockLengths(),
      materialLabel: `${pictureFrameName} square-edge composite board`,
      materialBucket: "Composite Decking",
      workPhase: "Stairs",
      optimizationGroup: `Composite Profile — ${pictureFrameName}`,
      compositeProduct: pictureFrameName,
      compositeProfileEligibility: "squareEdge",
      profileDecisionKey: `stairs:${pictureFrameName}`,
      profileSourceType: "Stair Picture Frame"
    });

    addStairCut(pictureFrameName, sideReturnLengthFt, sideReturnQty, "Picture-frame tread side returns", false, {
      packingStockLengths: getSquareEdgeStockLengths(),
      singleStockLengths: getSquareEdgeStockLengths(),
      materialLabel: `${pictureFrameName} square-edge composite board`,
      materialBucket: "Composite Decking",
      workPhase: "Stairs",
      optimizationGroup: `Composite Profile — ${pictureFrameName}`,
      compositeProduct: pictureFrameName,
      compositeProfileEligibility: "squareEdge",
      profileDecisionKey: `stairs:${pictureFrameName}`,
      profileSourceType: "Stair Picture Frame"
    });

    if (fieldBoardQty > 0 && innerFieldWidthFt > 0) {
      addStairCut(fieldName, innerFieldWidthFt, fieldBoardQty, "Picture-frame stair field boards", false, {
        packingStockLengths: getSquareEdgeStockLengths(),
        singleStockLengths: getSquareEdgeStockLengths(),
        materialLabel: `${fieldName} square-edge composite board`,
        materialBucket: "Composite Decking",
        workPhase: "Stairs",
        optimizationGroup: `Composite Profile — ${fieldName}`,
      compositeProduct: fieldName,
      compositeProfileEligibility: "squareEdge",
      profileDecisionKey: `stairs:${fieldName}`,
      profileSourceType: "Stair Field"
      });
    }

    const frontCortexQty = frontBorderQty * Math.max(0, Math.round(getNumber("stairPictureFrameFrontCortex") || 10));
    const sideCortexQty = sideReturnQty * Math.max(0, Math.round(getNumber("stairPictureFrameSideCortex") || 4));
    const fieldCortexQty = fieldBoardQty * Math.max(0, Math.round(getNumber("stairFieldCortexPerBoard") || 6));

    if (frontCortexQty + sideCortexQty > 0) {
      addStairItem("Hardware", "Cortex screws", frontCortexQty + sideCortexQty, "pcs", `${frontBorderQty} front borders plus ${sideReturnQty} side returns.`);
      if (includePlugs) addStairItem("Hardware", `Cortex plugs — ${pictureFrameName}`, frontCortexQty + sideCortexQty, "pcs", `One color-matched plug per Cortex screw for ${pictureFrameName}.`);
    }

    if (fieldCortexQty > 0) {
      addStairItem("Hardware", "Cortex screws", fieldCortexQty, "pcs", `${fieldBoardQty} square-edge field boards.`);
      if (includePlugs) addStairItem("Hardware", `Cortex plugs — ${fieldName}`, fieldCortexQty, "pcs", `One color-matched plug per Cortex screw for ${fieldName}.`);
    }

    const blockingLengthPerTreadFt = 2;
    const totalBlockingLengthFt = treadQty * blockingLengthPerTreadFt;

    if (treadQty > 0) {
      addStairCut(
        "2x12",
        blockingLengthPerTreadFt,
        treadQty,
        "Picture-frame stair blocking",
        false,
        {
          workPhase: "Stairs",
          optimizationGroup: "Picture Frame Stair Blocking"
        }
      );
    }

    addStairItem("Math / Logic", "Picture-frame stair board layout", treadQty, "treads", `Each tread uses 1 full-width front border, 2 side returns at ${treadDepthInches}", and ${fieldBoardsPerTread} square-edge field board(s) spanning ${formatFeetInchesFromInches(innerFieldWidthInches)}.`);
    addStairItem("Math / Logic", "Picture-frame blocking", totalBlockingLengthFt, "lf", `${treadQty} tread(s) x 2 linear feet of 2x12 treated blocking per tread.`);
  } else {
    const boardName = getValue("stairStandardBoardName") || "Trex | Transcend | Spiced Rum";
    const totalBoards = boardsPerTread * treadQty;
    addStairCut(boardName, stairWidthFt, totalBoards, "Standard square-edge stair tread boards", false, {
      packingStockLengths: getSquareEdgeStockLengths(),
      singleStockLengths: getSquareEdgeStockLengths(),
      materialLabel: `${boardName} square-edge composite board`,
      materialBucket: "Composite Decking",
      workPhase: "Stairs",
      optimizationGroup: `Composite Profile — ${boardName}`,
      compositeProduct: boardName,
      compositeProfileEligibility: "squareEdge",
      profileDecisionKey: `stairs:${boardName}`,
      profileSourceType: "Stair Boards"
    });

    const cortexPerBoard = Math.max(0, Math.round(getNumber("stairStandardCortexPerBoard") || 10));
    const cortexQty = totalBoards * cortexPerBoard;
    if (cortexQty > 0) {
      addStairItem("Hardware", "Cortex screws", cortexQty, "pcs", `${totalBoards} square-edge stair boards x ${cortexPerBoard} screws each.`);
      if (includePlugs) addStairItem("Hardware", `Cortex plugs — ${boardName}`, cortexQty, "pcs", `One color-matched plug per Cortex screw for ${boardName}.`);
    }

    addStairItem("Math / Logic", "Standard stair board layout", boardsPerTread, "boards/tread", `${treadDepthInches}" tread depth using square-edge boards only.`);
  }

  const railedSides = Math.max(0, Math.round(getNumber("stairRailedSideQty")));
  const railRecommendation = getStairRailShareRecommendation(stringerLengthInches, railedSides);
  const railShareSignature = createStairRailShareSignature(railRecommendation);
  const railSharingApproved = railRecommendation.eligible && approvedStairRailShareSignature === railShareSignature;
  renderStairRailOptimization(railRecommendation, railSharingApproved);

  if (getValue("stairAddRailing") === "yes" && railedSides > 0) {
    const kitQty = railSharingApproved
      ? railRecommendation.sharedKitQty
      : railRecommendation.defaultKitQty;
    const extraBracketQty = railSharingApproved
      ? railRecommendation.extraBracketQty
      : 0;

    const selectedRailingMaterialLabel = getSelectedRailingMaterialLabel();
    const stairRailKitName = `${selectedRailingMaterialLabel} 8' angled stair rail kit`;

    addStairItem(
      "PVC/Vinyl",
      stairRailKitName,
      kitQty,
      "kits",
      railSharingApproved
        ? "Approved shared-kit plan. Each purchased kit includes its original bracket pack."
        : "One angled stair rail kit per railed side. Each kit includes its standard bracket pack."
    );

    if (extraBracketQty > 0) {
      addStairItem("Hardware", "1000 Series stair bracket pack", extraBracketQty, "packs", "Only added for the second stair rail section cut from a shared kit.");
    }
  }

  const adaSideQty = Math.max(
    0,
    Math.min(2, Math.round(getNumber("stairAdaSideQty") || 0))
  );
  if (adaSideQty > 0) {
    const returnLengthInches = getNumber("stairAdaReturnLength") || 12;
    const adaTotalInches = (stringerLengthInches * adaSideQty) + (returnLengthInches * 2 * adaSideQty);
    addStairItem("Misc", "ADA stair handrail length", inchesToFeetDecimal(adaTotalInches).toFixed(2), "lf", `${adaSideQty} ADA side(s) x stair slope length plus 2 returns per side @ ${returnLengthInches}" each.`);
    addStairItem("Hardware", "ADA handrail returns", adaSideQty * 2, "pcs", "Two returns per ADA handrail side.");
  }

  if (getValue("stairAddFascia") === "yes") {
    const fasciaSideQty = Math.max(0, Math.round(getNumber("stairFasciaSideQty") || 2));
    if (fasciaSideQty > 0) {
      addStairCut("14in_stair_fascia", stringerLengthFt, fasciaSideQty, "Stair side fascia", true, {
        packingStockLengths: [12],
        singleStockLengths: [12, 16, 20],
        materialLabel: '14" PVC stair fascia',
        materialBucket: "PVC/Vinyl"
      });
    }
  }

  renderStairDebug(stairTakeoffDebugRows);
}

function getCompositeStockLengths() {
  // Grooved field-board availability remains unchanged.
  return [12, 16, 20];
}

function getSquareEdgeStockLengths() {
  const mode = getValue("squareEdgeAvailabilityMode") || "standard";

  if (mode !== "override") {
    return [12, 16, 20];
  }

  const selected = [
    ["squareEdgeStock12", 12],
    ["squareEdgeStock16", 16],
    ["squareEdgeStock20", 20]
  ]
    .filter(([id]) => document.getElementById(id)?.checked)
    .map(([, length]) => length);

  return selected.length ? selected : [16];
}

function toggleSquareEdgeAvailability() {
  const wrapper = document.getElementById("squareEdgeOverrideOptions");

  if (wrapper) {
    wrapper.style.display =
      getValue("squareEdgeAvailabilityMode") === "override"
        ? "block"
        : "none";
  }

  renderSquareEdgeAvailabilitySummary();
}

function clearSquareEdgeMaterialApprovals() {
  Object.keys(approvedCompositeLongBoardSignatures)
    .forEach(key => delete approvedCompositeLongBoardSignatures[key]);

  Object.keys(selectedCompositeLongBoardOptions)
    .forEach(key => delete selectedCompositeLongBoardOptions[key]);

  Object.keys(approvedProjectOptimizationSignatures)
    .forEach(key => delete approvedProjectOptimizationSignatures[key]);
}

function handleSquareEdgeAvailabilityChange() {
  if (getValue("squareEdgeAvailabilityMode") === "override") {
    const checkboxes = [
      document.getElementById("squareEdgeStock12"),
      document.getElementById("squareEdgeStock16"),
      document.getElementById("squareEdgeStock20")
    ].filter(Boolean);

    if (!checkboxes.some(checkbox => checkbox.checked)) {
      const fallback = document.getElementById("squareEdgeStock16");
      if (fallback) fallback.checked = true;
    }
  }

  clearSquareEdgeMaterialApprovals();
  renderSquareEdgeAvailabilitySummary();
  calculate();
}

function renderSquareEdgeAvailabilitySummary() {
  const container = document.getElementById(
    "squareEdgeAvailabilitySummary"
  );

  if (!container) return;

  const mode =
    getValue("squareEdgeAvailabilityMode") || "standard";
  const lengths = getSquareEdgeStockLengths();

  container.innerHTML = `
    <strong>${mode === "override"
      ? "Project-specific square-edge availability"
      : "Standard square-edge availability"}</strong>
    <span>Optimizer may purchase: ${lengths
      .map(length => `${length}'`)
      .join(", ")}</span>
    <span>Applies to accent boards, picture-frame boards, stair borders, stair returns, and square-edge stair field boards.</span>
  `;
}

function getCompositeProductInput(id) {
  return getValue(id) || "Custom / Other Composite Deck Board";
}

function createCompositeBoardInput(id, value = "") {
  return `
    <input
      id="${id}"
      type="text"
      list="compositeBoardOptions"
      value="${escapeHtml(value)}"
      placeholder="Type manufacturer, collection, or color"
    >
  `;
}

function addCompositeFieldZone(defaults = {}) {
  compositeFieldZoneCounter += 1;
  const id = compositeFieldZoneCounter;
  const container = document.getElementById("compositeFieldZones");
  if (!container) return;

  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = "compositeFieldZone";
  card.dataset.cardId = id;

  card.innerHTML = `
    <div class="framing-card-header">
      <h5>Field Zone ${container.querySelectorAll('[data-card-type="compositeFieldZone"]').length + 1}</h5>
      <div class="card-actions">
        <button class="small-btn" type="button" onclick="duplicateCompositeFieldZone(${id})">Duplicate</button>
        <button class="remove-btn" type="button" onclick="removeCompositeFieldZone(${id})">Remove</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <label>Zone Name</label>
        <input id="compositeFieldName_${id}" type="text" value="${escapeHtml(defaults.name || `Field Zone ${id}`)}">
      </div>
      <div>
        <label>Projection to Cover - Feet</label>
        <div class="unit-input"><input id="compositeFieldProjectionFt_${id}" type="number" value="${defaults.projectionFt ?? 0}" min="0" step="1"><span>feet</span></div>
      </div>
      <div>
        <label>Projection to Cover - Inches</label>
        <div class="unit-input"><input id="compositeFieldProjectionIn_${id}" type="number" value="${defaults.projectionIn ?? 0}" min="0" max="11" step="1"><span>inches</span></div>
      </div>
      <div>
        <label>Required Board Length - Feet</label>
        <div class="unit-input"><input id="compositeFieldLengthFt_${id}" type="number" value="${defaults.lengthFt ?? 0}" min="0" step="1"><span>feet</span></div>
      </div>
      <div>
        <label>Required Board Length - Inches</label>
        <div class="unit-input"><input id="compositeFieldLengthIn_${id}" type="number" value="${defaults.lengthIn ?? 0}" min="0" max="11" step="1"><span>inches</span></div>
      </div>
      <div>
        <label>Board Width</label>
        <div class="unit-input"><input id="compositeFieldBoardWidth_${id}" type="number" value="${defaults.boardWidth ?? 5.5}" min="0.1" step="0.125"><span>inches</span></div>
      </div>
      <div>
        <label>Board Gap</label>
        <div class="unit-input"><input id="compositeFieldGap_${id}" type="number" value="${defaults.gap ?? 0.25}" min="0" step="0.0625"><span>inches</span></div>
      </div>
      <div>
        <label>Composite Board</label>
        ${createCompositeBoardInput(`compositeFieldBoard_${id}`, defaults.board || "Trex | Transcend | Spiced Rum")}
      </div>
      <div>
        <label>Primary Field Fastening</label>
        <select id="compositeFieldFastener_${id}" onchange="toggleCompositeFieldFastener(${id})">
          <option value="hidden" ${(defaults.fastener || "hidden") === "hidden" ? "selected" : ""}>Hidden Fasteners</option>
          <option value="cortex" ${defaults.fastener === "cortex" ? "selected" : ""}>Full Cortex Fastening</option>
          <option value="none" ${defaults.fastener === "none" ? "selected" : ""}>No Primary Fasteners Added</option>
        </select>
      </div>

      <div class="composite-field-cortex-${id}" style="display:none;">
        <label>Full Cortex Screws Per Board</label>
        <input id="compositeFieldCortex_${id}" type="number" value="${defaults.cortexPerBoard ?? 10}" min="0" step="1">
      </div>

      <div class="composite-field-cortex-${id}" style="display:none;">
        <label>Include Matching Plugs for Full Cortex?</label>
        <select id="compositeFieldPlugs_${id}">
          <option value="yes" ${(defaults.plugs || "yes") === "yes" ? "selected" : ""}>Yes</option>
          <option value="no" ${defaults.plugs === "no" ? "selected" : ""}>No</option>
        </select>
      </div>

      <div class="composite-field-hidden-${id}">
        <label>Hidden Fasteners Per Board</label>
        <input id="compositeFieldHidden_${id}" type="number" value="${defaults.hiddenPerBoard ?? 16}" min="0" step="1">
      </div>

      <div>
        <label>Add Cortex End Screws?</label>
        <select id="compositeFieldAddEndCortex_${id}">
          <option value="yes" ${(defaults.addEndCortex || "yes") === "yes" ? "selected" : ""}>Yes — Two Screws Per End</option>
          <option value="no" ${defaults.addEndCortex === "no" ? "selected" : ""}>No</option>
        </select>
      </div>

      <div>
        <label>Include Matching Plugs for End Screws?</label>
        <select id="compositeFieldEndPlugs_${id}">
          <option value="yes" ${(defaults.endPlugs || "yes") === "yes" ? "selected" : ""}>Yes</option>
          <option value="no" ${defaults.endPlugs === "no" ? "selected" : ""}>No</option>
        </select>
      </div>
    </div>

    <div id="compositeFieldReview_${id}" class="material-rule-panel"></div>
  `;

  container.appendChild(card);
  toggleCompositeFieldFastener(id);
  calculate();
}

function toggleCompositeFieldFastener(id) {
  const method = getValue(`compositeFieldFastener_${id}`) || "cortex";
  document.querySelectorAll(`.composite-field-cortex-${id}`).forEach(element => {
    element.style.display = method === "cortex" ? "block" : "none";
  });
  document.querySelectorAll(`.composite-field-hidden-${id}`).forEach(element => {
    element.style.display = method === "hidden" ? "block" : "none";
  });
}

function getCompositeFieldZone(id) {
  return {
    id,
    name: getValue(`compositeFieldName_${id}`) || `Field Zone ${id}`,
    projectionInches: feetToInchesTotal(feetInchesToFeet(getNumber(`compositeFieldProjectionFt_${id}`), getNumber(`compositeFieldProjectionIn_${id}`))),
    boardLengthInches: feetToInchesTotal(feetInchesToFeet(getNumber(`compositeFieldLengthFt_${id}`), getNumber(`compositeFieldLengthIn_${id}`))),
    boardWidth: getNumber(`compositeFieldBoardWidth_${id}`) || 5.5,
    gap: getNumber(`compositeFieldGap_${id}`) || 0.25,
    board: getCompositeProductInput(`compositeFieldBoard_${id}`),
    fastener: getValue(`compositeFieldFastener_${id}`) || "hidden",
    cortexPerBoard: Math.max(0, Math.round(getNumber(`compositeFieldCortex_${id}`))),
    plugs: getValue(`compositeFieldPlugs_${id}`) || "yes",
    hiddenPerBoard: Math.max(0, Math.round(getNumber(`compositeFieldHidden_${id}`))),
    addEndCortex: getValue(`compositeFieldAddEndCortex_${id}`) || "yes",
    endPlugs: getValue(`compositeFieldEndPlugs_${id}`) || "yes"
  };
}

function duplicateCompositeFieldZone(id) {
  const zone = getCompositeFieldZone(id);
  addCompositeFieldZone({
    name: `${zone.name} Copy`,
    projectionFt: Math.floor(zone.projectionInches / 12),
    projectionIn: Math.round(zone.projectionInches % 12),
    lengthFt: Math.floor(zone.boardLengthInches / 12),
    lengthIn: Math.round(zone.boardLengthInches % 12),
    boardWidth: zone.boardWidth,
    gap: zone.gap,
    board: zone.board,
    fastener: zone.fastener,
    cortexPerBoard: zone.cortexPerBoard,
    plugs: zone.plugs,
    hiddenPerBoard: zone.hiddenPerBoard,
    addEndCortex: zone.addEndCortex,
    endPlugs: zone.endPlugs
  });
}

function removeCompositeFieldZone(id) {
  document.querySelector(`[data-card-type="compositeFieldZone"][data-card-id="${id}"]`)?.remove();
  calculate();
}

function createCompositeLongSectionCard(type, defaults = {}) {
  const isAccent = type === "accent";
  const containerId = isAccent ? "compositeAccentSections" : "compositePictureFrameSections";
  const counter = isAccent
    ? ++compositeAccentSectionCounter
    : ++compositePictureFrameSectionCounter;
  const container = document.getElementById(containerId);
  if (!container) return;

  const typeLabel = isAccent ? "Accent" : "Picture Frame";
  const cardType = isAccent ? "compositeAccent" : "compositePictureFrame";
  const card = document.createElement("div");
  card.className = "framing-card";
  card.dataset.cardType = cardType;
  card.dataset.cardId = counter;

  card.innerHTML = `
    <div class="framing-card-header">
      <h5>${typeLabel} Section ${container.querySelectorAll(`[data-card-type="${cardType}"]`).length + 1}</h5>
      <div class="card-actions">
        <button class="small-btn" type="button" onclick="duplicateCompositeLongSection('${type}', ${counter})">Duplicate</button>
        <button class="remove-btn" type="button" onclick="removeCompositeLongSection('${type}', ${counter})">Remove</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <label>Section Name</label>
        <input id="composite_${type}_name_${counter}" type="text" value="${escapeHtml(defaults.name || `${typeLabel} Section ${counter}`)}">
      </div>
      <div>
        <label>Required Length - Feet</label>
        <div class="unit-input"><input id="composite_${type}_lengthFt_${counter}" type="number" value="${defaults.lengthFt ?? 0}" min="0" step="1"><span>feet</span></div>
      </div>
      <div>
        <label>Required Length - Inches</label>
        <div class="unit-input"><input id="composite_${type}_lengthIn_${counter}" type="number" value="${defaults.lengthIn ?? 0}" min="0" max="11" step="1"><span>inches</span></div>
      </div>
      <div>
        <label>Identical Section Quantity</label>
        <input id="composite_${type}_qty_${counter}" type="number" value="${defaults.qty ?? 1}" min="0" step="1">
      </div>
      <div>
        <label>Composite Board</label>
        ${createCompositeBoardInput(`composite_${type}_board_${counter}`, defaults.board || "Trex | Transcend | Spiced Rum")}
      </div>
      <div>
        <label>Board Profile Requirement</label>
        <select id="composite_${type}_profile_${counter}" onchange="handleCompositeProfileChange('${type}', ${counter});">
          <option value="squareEdge" ${(defaults.profile || "squareEdge") === "squareEdge" ? "selected" : ""}>Square Edge Required</option>
          <option value="grooved" ${defaults.profile === "grooved" ? "selected" : ""}>Grooved Required</option>
          <option value="either" ${defaults.profile === "either" ? "selected" : ""}>Either Profile Allowed</option>
        </select>
        <p class="small-note composite-profile-help">
          Use Either Profile Allowed for inner picture-frame or accent pieces where a grooved board is acceptable.
        </p>
      </div>
      <div>
        <label>Cortex Fastener Spacing</label>
        <select id="composite_${type}_cortexSpacing_${counter}">
          <option value="12" ${Number(defaults.cortexSpacing || 16) === 12 ? "selected" : ""}>Two Screws Every 12" OC</option>
          <option value="18" ${Number(defaults.cortexSpacing || 16) === 18 ? "selected" : ""}>Two Screws Every 18" OC</option>
          <option value="24" ${Number(defaults.cortexSpacing || 16) === 24 ? "selected" : ""}>Two Screws Every 24" OC</option>
        </select>
      </div>
      <div>
        <label>Include Matching Plugs?</label>
        <select id="composite_${type}_plugs_${counter}">
          <option value="yes" ${(defaults.plugs || "yes") === "yes" ? "selected" : ""}>Yes</option>
          <option value="no" ${defaults.plugs === "no" ? "selected" : ""}>No</option>
        </select>
      </div>
    </div>

    <div id="composite_${type}_approval_${counter}" class="approval-panel" style="display:none;"></div>
  `;

  container.appendChild(card);
  calculate();
}

function addCompositeAccentSection(defaults = {}) {
  createCompositeLongSectionCard("accent", defaults);
}

function addCompositePictureFrameSection(defaults = {}) {
  createCompositeLongSectionCard("pictureFrame", defaults);
}

function getCompositeLongSection(type, id) {
  const typeLabel = type === "accent" ? "Accent" : "Picture Frame";
  return {
    type,
    id,
    name: getValue(`composite_${type}_name_${id}`) || `${typeLabel} Section ${id}`,
    lengthInches: feetToInchesTotal(feetInchesToFeet(getNumber(`composite_${type}_lengthFt_${id}`), getNumber(`composite_${type}_lengthIn_${id}`))),
    qty: Math.max(0, Math.round(getNumber(`composite_${type}_qty_${id}`))),
    board: getCompositeProductInput(`composite_${type}_board_${id}`),
    profile: getValue(`composite_${type}_profile_${id}`) || "squareEdge",
    cortexSpacing: Math.max(
      1,
      Math.round(getNumber(`composite_${type}_cortexSpacing_${id}`) || 18)
    ),
    plugs: getValue(`composite_${type}_plugs_${id}`) || "yes"
  };
}

function duplicateCompositeLongSection(type, id) {
  const section = getCompositeLongSection(type, id);
  createCompositeLongSectionCard(type, {
    name: `${section.name} Copy`,
    lengthFt: Math.floor(section.lengthInches / 12),
    lengthIn: Math.round(section.lengthInches % 12),
    qty: section.qty,
    board: section.board,
    profile: section.profile,
    cortexSpacing: section.cortexSpacing,
    plugs: section.plugs
  });
}

function handleCompositeProfileChange(type, id) {
  const key = `${type}:${id}`;
  delete selectedCompositeLongBoardOptions[key];
  delete approvedCompositeLongBoardSignatures[key];
  Object.keys(approvedProjectOptimizationSignatures)
    .forEach(groupKey => delete approvedProjectOptimizationSignatures[groupKey]);
  calculate();
}

function removeCompositeLongSection(type, id) {
  const cardType = type === "accent" ? "compositeAccent" : "compositePictureFrame";
  document.querySelector(`[data-card-type="${cardType}"][data-card-id="${id}"]`)?.remove();
  const key = `${type}:${id}`;
  delete selectedCompositeLongBoardOptions[key];
  delete approvedCompositeLongBoardSignatures[key];
  calculate();
}

function getCompositeLongSectionOptions(lengthInches, maxOptions = 4, profile = "squareEdge") {
  const targetInches = Math.max(0, Number(lengthInches) || 0);
  if (targetInches <= 0) return [];

  const availableLengths = profile === "grooved"
    ? getCompositeStockLengths()
    : profile === "either"
      ? [...new Set([...getSquareEdgeStockLengths(), ...getCompositeStockLengths()])]
      : getSquareEdgeStockLengths();

  const availableInches = availableLengths
    .map(length => length * 12)
    .sort((a, b) => a - b);

  const combinations = new Map();
  const maximumStockInches = Math.max(...availableInches);
  const maximumPieces = Math.ceil(targetInches / Math.min(...availableInches)) + 1;
  const maximumWasteInches = maximumStockInches;

  function recordCombination(selectedStock) {
    const ordered = [...selectedStock].sort((a, b) => b - a);
    const totalStockInches = ordered.reduce((sum, value) => sum + value, 0);
    if (totalStockInches < targetInches) return;

    let remaining = targetInches;
    const pieces = ordered.map(stockInches => {
      const cutInches = Math.min(stockInches, remaining);
      remaining -= cutInches;
      return {
        stockLength: stockInches / 12,
        cutInches
      };
    });

    const option = {
      key: ordered.join("-"),
      pieces,
      pieceCount: pieces.length,
      totalStockInches,
      wasteInches: totalStockInches - targetInches
    };

    if (!combinations.has(option.key)) {
      combinations.set(option.key, option);
    }
  }

  function search(startIndex, selected, totalInches) {
    if (totalInches >= targetInches) {
      if (totalInches <= targetInches + maximumWasteInches) {
        recordCombination(selected);
      }
      return;
    }

    if (selected.length >= maximumPieces) return;

    for (let index = startIndex; index < availableInches.length; index++) {
      const stockInches = availableInches[index];
      const nextTotal = totalInches + stockInches;

      if (nextTotal > targetInches + maximumWasteInches) continue;

      search(index, [...selected, stockInches], nextTotal);
    }
  }

  search(0, [], 0);

  return Array.from(combinations.values())
    .sort((a, b) => {
      if (a.wasteInches !== b.wasteInches) {
        return a.wasteInches - b.wasteInches;
      }

      if (a.pieceCount !== b.pieceCount) {
        return a.pieceCount - b.pieceCount;
      }

      const aLengths = a.pieces
        .map(piece => piece.stockLength)
        .sort((x, y) => y - x);
      const bLengths = b.pieces
        .map(piece => piece.stockLength)
        .sort((x, y) => y - x);

      for (let index = 0; index < Math.max(aLengths.length, bLengths.length); index++) {
        const difference = (bLengths[index] || 0) - (aLengths[index] || 0);
        if (difference !== 0) return difference;
      }

      return 0;
    })
    .slice(0, maxOptions);
}

function createCompositeLongSignature(section, selected) {
  return JSON.stringify({
    type: section.type,
    id: section.id,
    lengthInches: section.lengthInches,
    qty: section.qty,
    board: section.board,
    profile: section.profile,
    cortexSpacing: section.cortexSpacing,
    availableSquareEdgeStock: getSquareEdgeStockLengths(),
    availableGroovedStock: getCompositeStockLengths(),
    optionKey: selected?.key || ""
  });
}

function selectCompositeLongBoardOption(type, id, encodedKey) {
  const key = `${type}:${id}`;
  selectedCompositeLongBoardOptions[key] = decodeURIComponent(encodedKey);
  delete approvedCompositeLongBoardSignatures[key];
  calculate();
}

function approveCompositeLongBoardOption(type, id) {
  const section = getCompositeLongSection(type, id);
  const options = getCompositeLongSectionOptions(section.lengthInches, 4, section.profile);
  const key = `${type}:${id}`;
  const selected = getSelectedSectionStockOption(options, selectedCompositeLongBoardOptions[key]);
  if (!selected || section.lengthInches <= 240) return;

  selectedCompositeLongBoardOptions[key] = selected.key;
  approvedCompositeLongBoardSignatures[key] = createCompositeLongSignature(section, selected);
  calculate();
}

function clearCompositeLongBoardApproval(type, id) {
  delete approvedCompositeLongBoardSignatures[`${type}:${id}`];
  calculate();
}

function getCompositeProfileLabel(profile) {
  const labels = {
    squareEdge: "Square Edge Required",
    grooved: "Grooved Required",
    either: "Either Profile Allowed"
  };
  return labels[profile] || labels.squareEdge;
}

function getCompositeProfileStockLengths(profile) {
  if (profile === "grooved") return getCompositeStockLengths();
  if (profile === "either") {
    return [...new Set([...getSquareEdgeStockLengths(), ...getCompositeStockLengths()])]
      .sort((a, b) => a - b);
  }
  return getSquareEdgeStockLengths();
}

function renderCompositeLongBoardApproval(section, options, selected, approved) {
  const panel = document.getElementById(`composite_${section.type}_approval_${section.id}`);
  if (!panel) return;

  if (section.lengthInches <= 240) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }

  panel.style.display = "block";
  panel.className = `approval-panel ${approved ? "approved" : "pending"}`;

  const alternatives = options.filter(option => option.key !== selected?.key).slice(0, 3);

  panel.innerHTML = `
    <div class="approval-table-header">
      <div>
        <h5>${escapeHtml(section.name)} Material Approval</h5>
        <p>${escapeHtml(section.board)} · ${getCompositeProfileLabel(section.profile)} · ${formatFeetInchesFromInches(section.lengthInches)} required · available stock: ${getCompositeProfileStockLengths(section.profile).map(length => `${length}'`).join(", ")}</p>
      </div>
      <div class="approval-status ${approved ? "approved" : "pending"}">
        <strong>${approved ? "APPROVED" : "NEEDS APPROVAL"}</strong>
        <span>${approved ? "Selected split included in takeoff" : "Not included until approved"}</span>
      </div>
    </div>

    <table class="beam-approval-summary-table">
      <tbody>
        <tr><th>Selected Purchase Plan</th><td>${selected ? selected.pieces.map(piece => `${piece.stockLength}'`).join(" + ") : "No valid plan"}</td><th>Waste Per Section</th><td>${formatFeetInchesFromInches(selected?.wasteInches || 0)}</td></tr>
        <tr><th>Section Quantity</th><td>${section.qty}</td><th>Total Waste</th><td>${formatFeetInchesFromInches((selected?.wasteInches || 0) * section.qty)}</td></tr>
        <tr><th>Cortex Pattern</th><td>2 screws every ${section.cortexSpacing}" OC</td><th>Fastening Locations</th><td>${Math.ceil(section.lengthInches / section.cortexSpacing) + 1} per section</td></tr>
      </tbody>
    </table>

    <div class="stock-variation-section">
      <h6>Other Low-Waste Variations</h6>
      <div class="stock-variation-list">
        ${alternatives.map((option, index) => `
          <div class="stock-variation-card">
            <div>
              <strong>Variation ${index + 1}</strong>
              <div class="small-note">Buy ${option.pieces.map(piece => `${piece.stockLength}'`).join(" + ")} · ${formatFeetInchesFromInches(option.wasteInches)} waste per section</div>
            </div>
            <button class="small-btn" type="button" onclick="selectCompositeLongBoardOption('${section.type}', ${section.id}, '${encodeURIComponent(option.key)}')">Select Variation</button>
          </div>
        `).join("") || '<div class="post-empty-state">No other stock variations found.</div>'}
      </div>
    </div>

    <div class="approval-actions">
      <button class="small-btn" type="button" onclick="approveCompositeLongBoardOption('${section.type}', ${section.id})">Approve Selected Material</button>
      <button class="remove-btn" type="button" onclick="clearCompositeLongBoardApproval('${section.type}', ${section.id})">Clear Approval</button>
    </div>
  `;
}


function initializeDefaultCompositeDeckingLayout() {
  const fieldContainer = document.getElementById("compositeFieldZones");
  const accentContainer = document.getElementById("compositeAccentSections");
  const pictureFrameContainer = document.getElementById("compositePictureFrameSections");

  if (fieldContainer) fieldContainer.innerHTML = "";
  if (accentContainer) accentContainer.innerHTML = "";
  if (pictureFrameContainer) pictureFrameContainer.innerHTML = "";

  compositeFieldZoneCounter = 0;
  compositeAccentSectionCounter = 0;
  compositePictureFrameSectionCounter = 0;

  Object.keys(selectedCompositeLongBoardOptions).forEach(key => {
    delete selectedCompositeLongBoardOptions[key];
  });

  Object.keys(approvedCompositeLongBoardSignatures).forEach(key => {
    delete approvedCompositeLongBoardSignatures[key];
  });

  [
    {
      name: "Field Zone 1",
      projectionFt: 29,
      projectionIn: 10,
      lengthFt: 12,
      lengthIn: 0
    },
    {
      name: "Field Zone 1 Copy",
      projectionFt: 29,
      projectionIn: 10,
      lengthFt: 12,
      lengthIn: 0
    },
    {
      name: "Field Zone 1 Copy",
      projectionFt: 13,
      projectionIn: 10,
      lengthFt: 14,
      lengthIn: 0
    }
  ].forEach(zone => addCompositeFieldZone({
    ...zone,
    boardWidth: 5.5,
    gap: 0.25,
    board: "TimberTech Composite | Reserve | Antique Leather",
    fastener: "hidden",
    hiddenPerBoard: 12,
    addEndCortex: "yes",
    endPlugs: "yes"
  }));

  addCompositeAccentSection({
    name: "Accent Section 1",
    lengthFt: 30,
    lengthIn: 0,
    qty: 1,
    board: "TimberTech Composite | Reserve | Dark Roast",
    cortexSpacing: 12,
    plugs: "yes"
  });

  const accentId = compositeAccentSectionCounter;
  selectedCompositeLongBoardOptions[`accent:${accentId}`] = "192-192";

  [
    {
      name: "Picture Frame Section 1",
      lengthFt: 14,
      lengthIn: 0,
      qty: 2
    },
    {
      name: "Picture Frame Section 1 Copy",
      lengthFt: 20,
      lengthIn: 0,
      qty: 1
    },
    {
      name: "Picture Frame Section 1 Copy Copy",
      lengthFt: 24,
      lengthIn: 0,
      qty: 1
    },
    {
      name: "Picture Frame Section 1 Copy Copy",
      lengthFt: 30,
      lengthIn: 0,
      qty: 1
    }
  ].forEach(section => addCompositePictureFrameSection({
    ...section,
    board: "TimberTech Composite | Reserve | Dark Roast",
    cortexSpacing: 18,
    plugs: "yes"
  }));

  const pictureFrameCards = Array.from(
    document.querySelectorAll('[data-card-type="compositePictureFrame"]')
  );

  const pictureFrame24Id = Number(pictureFrameCards[2]?.dataset.cardId || 0);
  const pictureFrame30Id = Number(pictureFrameCards[3]?.dataset.cardId || 0);

  selectedCompositeLongBoardOptions[`pictureFrame:${pictureFrame24Id}`] = "144-144";
  selectedCompositeLongBoardOptions[`pictureFrame:${pictureFrame30Id}`] = "240-144";

  calculate();

  [
    { type: "accent", id: accentId, approved: true },
    { type: "pictureFrame", id: pictureFrame24Id, approved: false },
    { type: "pictureFrame", id: pictureFrame30Id, approved: true }
  ].forEach(target => {
    if (!target.id || !target.approved) return;

    const section = getCompositeLongSection(target.type, target.id);
    const options = getCompositeLongSectionOptions(section.lengthInches, 4, section.profile);
    const stateKey = `${target.type}:${target.id}`;
    const selected = getSelectedSectionStockOption(
      options,
      selectedCompositeLongBoardOptions[stateKey]
    );

    if (selected) {
      approvedCompositeLongBoardSignatures[stateKey] =
        createCompositeLongSignature(section, selected);
    }
  });

  calculate();
}

function calculateCompositeDecking(items, cuts) {
  const fieldCards = Array.from(document.querySelectorAll('[data-card-type="compositeFieldZone"]'));
  const longCards = [
    ...Array.from(document.querySelectorAll('[data-card-type="compositeAccent"]')).map(card => ({ type: "accent", id: Number(card.dataset.cardId) })),
    ...Array.from(document.querySelectorAll('[data-card-type="compositePictureFrame"]')).map(card => ({ type: "pictureFrame", id: Number(card.dataset.cardId) }))
  ];

  fieldCards.forEach(card => {
    const zone = getCompositeFieldZone(Number(card.dataset.cardId));
    const pitch = zone.boardWidth + zone.gap;
    const boardQty = pitch > 0 ? Math.ceil(zone.projectionInches / pitch) : 0;
    const review = document.getElementById(`compositeFieldReview_${zone.id}`);

    if (review) {
      const endCortexText = zone.addEndCortex === "yes"
        ? `${boardQty * 4} Cortex end screws${zone.endPlugs === "yes" ? " + matching plugs" : ""}`
        : "No separate Cortex end screws";

      review.innerHTML = `
        <strong>${boardQty} board${boardQty === 1 ? "" : "s"}</strong>
        <span>${formatFeetInchesFromInches(zone.projectionInches)} projection ÷ ${pitch.toFixed(3)}" board pitch</span>
        <span>${zone.fastener === "hidden" ? "Hidden fasteners" : zone.fastener === "cortex" ? "Full Cortex fastening" : "No primary fasteners"} · ${endCortexText}</span>
      `;
    }

    if (boardQty <= 0 || zone.boardLengthInches <= 0) return;

    if (zone.boardLengthInches > 240) {
      addItem(items, "Math / Logic", `${zone.name} field-board warning`, 1, "warning", "Field board length exceeds 20 feet. Enter the intended break as separate field zones.");
      return;
    }

    const stockLength = getCompositeStockLengths().find(length => length * 12 >= zone.boardLengthInches);
    if (!stockLength) return;

    addCut(
      cuts,
      zone.board,
      inchesToFeetDecimal(zone.boardLengthInches),
      boardQty,
      `${zone.name} field boards`,
      false,
      {
        materialLabel: `${zone.board} grooved composite board`,
        materialBucket: "Composite Decking",
        workPhase: "Composite Decking",
        optimizationGroup: `Composite Profile — ${zone.board}`,
        singleStockLengths: getCompositeStockLengths(),
        packingStockLengths: getCompositeStockLengths(),
        compositeProduct: zone.board,
        compositeProfileEligibility: "grooved",
        profileDecisionKey: `field:${zone.id}`,
        profileSourceType: "Field Zone"
      }
    );

    if (zone.fastener === "cortex") {
      const qty = boardQty * zone.cortexPerBoard;
      addItem(
        items,
        "Hardware",
        "Cortex screws",
        qty,
        "pcs",
        `${boardQty} boards x ${zone.cortexPerBoard} full-field Cortex screws per board.`
      );

      if (zone.plugs === "yes") {
        addItem(
          items,
          "Hardware",
          `Cortex plugs — ${zone.board}`,
          qty,
          "pcs",
          `One matching plug per full-field Cortex screw for ${zone.board}.`
        );
      }
    } else if (zone.fastener === "hidden") {
      addItem(
        items,
        "Hardware",
        `Hidden fasteners — ${zone.board}`,
        boardQty * zone.hiddenPerBoard,
        "pcs",
        `${boardQty} boards x ${zone.hiddenPerBoard} hidden fasteners per board.`
      );
    }

    if (zone.addEndCortex === "yes") {
      const endScrewsPerBoard = 4;
      const endCortexQty = boardQty * endScrewsPerBoard;

      addItem(
        items,
        "Hardware",
        "Cortex screws",
        endCortexQty,
        "pcs",
        `${boardQty} boards x 2 screws at each end = ${endScrewsPerBoard} Cortex end screws per board.`
      );

      if (zone.endPlugs === "yes") {
        addItem(
          items,
          "Hardware",
          `Cortex plugs — ${zone.board}`,
          endCortexQty,
          "pcs",
          `One color-matched plug per Cortex end screw for ${zone.board}.`
        );
      }
    }

    addItem(
      items,
      "Math / Logic",
      `${zone.name} board quantity`,
      boardQty,
      "boards",
      `${formatFeetInchesFromInches(zone.projectionInches)} projection ÷ (${zone.boardWidth}" board + ${zone.gap}" gap).`
    );

    addItem(
      items,
      "Math / Logic",
      `${zone.name} field fastening`,
      zone.fastener === "hidden"
        ? "Hidden fasteners + end Cortex"
        : zone.fastener === "cortex"
          ? "Full Cortex + end Cortex"
          : zone.addEndCortex === "yes"
            ? "End Cortex only"
            : "No fasteners",
      "method",
      zone.addEndCortex === "yes"
        ? "Two Cortex screws are added at each end of every field board independently from the primary fastening method."
        : "No separate Cortex end screws selected."
    );
  });

  longCards.forEach(reference => {
    const section = getCompositeLongSection(reference.type, reference.id);
    if (section.qty <= 0 || section.lengthInches <= 0) return;

    const options = getCompositeLongSectionOptions(section.lengthInches, 4, section.profile);
    const stateKey = `${section.type}:${section.id}`;
    const selected = getSelectedSectionStockOption(options, selectedCompositeLongBoardOptions[stateKey]);
    if (selected) selectedCompositeLongBoardOptions[stateKey] = selected.key;

    const requiresApproval = section.lengthInches > 240;
    const signature = selected ? createCompositeLongSignature(section, selected) : "";
    const approved = !requiresApproval || approvedCompositeLongBoardSignatures[stateKey] === signature;

    renderCompositeLongBoardApproval(section, options, selected, approved);

    if (!selected || !approved) {
      if (!approved) addItem(items, "Math / Logic", `${section.name} pending approval`, 1, "note", "Long composite-board split is excluded until approved.");
      return;
    }

    selected.pieces.forEach((piece, pieceIndex) => {
      addCut(
        cuts,
        section.board,
        inchesToFeetDecimal(piece.cutInches),
        section.qty,
        `${section.name} piece ${pieceIndex + 1}`,
        false,
        {
          materialLabel: `${section.board} composite board`,
          materialBucket: "Composite Decking",
          workPhase: "Composite Decking",
          optimizationGroup: `Composite Profile — ${section.board}`,
          singleStockLengths: getCompositeProfileStockLengths(section.profile),
          packingStockLengths: getCompositeProfileStockLengths(section.profile),
          compositeProduct: section.board,
          compositeProfileEligibility: section.profile,
          profileDecisionKey: `${section.type}:${section.id}`,
          profileSourceType: section.type === "accent" ? "Accent Board" : "Picture Frame"
        }
      );
    });

    const fasteningLocationsPerSection =
      Math.ceil(section.lengthInches / section.cortexSpacing) + 1;
    const screwsPerSection = fasteningLocationsPerSection * 2;
    const cortexQty = section.qty * screwsPerSection;

    if (cortexQty > 0) {
      const sectionTypeLabel =
        section.type === "accent"
          ? "accent"
          : "picture-frame";

      addItem(
        items,
        "Hardware",
        "Cortex screws",
        cortexQty,
        "pcs",
        `${section.qty} completed ${sectionTypeLabel} section(s) x ${fasteningLocationsPerSection} fastening locations x 2 screws. Maximum spacing ${section.cortexSpacing}" OC, including both ends.`
      );

      if (section.plugs === "yes") {
        addItem(
          items,
          "Hardware",
          `Cortex plugs — ${section.board}`,
          cortexQty,
          "pcs",
          `One color-matched plug per Cortex screw for ${section.board}.`
        );
      }

      addItem(
        items,
        "Math / Logic",
        `${section.name} Cortex fastening`,
        cortexQty,
        "screws",
        `Ceil(${section.lengthInches}" ÷ ${section.cortexSpacing}") + 1 = ${fasteningLocationsPerSection} fastening locations per section; 2 screws at each location x ${section.qty} section(s).`
      );
    }
  });
}

function summarizeAllocatedCuts(cuts) {
  const grouped = new Map();

  cuts.forEach(cut => {
    const lengthLabel = formatLengthForTakeoff(cut.length);
    const sourceLabel = String(cut.source || "").trim();
    const key = `${lengthLabel}|${sourceLabel}`;

    if (!grouped.has(key)) {
      grouped.set(key, {
        lengthLabel,
        sourceLabel,
        qty: 0
      });
    }

    grouped.get(key).qty += 1;
  });

  return Array.from(grouped.values())
    .map(group => {
      const qtyPrefix = group.qty > 1 ? `${group.qty} × ` : "";
      return `${qtyPrefix}${group.lengthLabel}${group.sourceLabel ? ` ${group.sourceLabel}` : ""}`;
    })
    .join(" + ");
}

function getLumberMaterialItemsFromCuts(cuts) {
  const localCuts = cuts.filter(
    cut => !isProjectCompositeCut(cut)
  );
  const allocations = packCutsIntoStock(localCuts);
  const summary = {};

  allocations.forEach(board => {
    const materialName = getLumberMaterialName(board);
    const delivery = board.delivery || 1;
    const key = `${materialName}|${board.stockLength}|${board.materialBucket || "Lumber"}|${delivery}`;

    if (!summary[key]) {
      summary[key] = {
        bucket: board.materialBucket || "Lumber",
        item: `${materialName} x ${board.stockLength}'`,
        qty: 0,
        unit: "pieces",
        delivery,
        notes: []
      };
    }

    summary[key].qty += 1;

    const phaseLabel = board.workPhase && board.workPhase !== "General"
      ? `${board.workPhase}: `
      : "";
    const cutList = summarizeAllocatedCuts(board.cuts);

    summary[key].notes.push(`${phaseLabel}${cutList}`);
  });

  return Object.values(summary).map(row => ({
    ...row,
    notes: [...new Set(row.notes)].join("; ")
  }));
}

function renderSectionMaterialSummary(containerId, sectionItems, sectionCuts) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const materialBuckets = new Set([
    "Lumber",
    "Composite Decking",
    "PVC/Vinyl",
    "PVC / Composite Trim",
    "Hardware",
    "Misc"
  ]);

  const materials = sectionItems
    .filter(item => materialBuckets.has(item.bucket))
    .concat(getLumberMaterialItemsFromCuts(sectionCuts));

  if (materials.length === 0) {
    container.innerHTML = `<div class="post-empty-state">No approved materials are currently being added by this section.</div>`;
    return;
  }

  const { bucketOrder, grouped } = consolidateItems(materials);
  let html = "";

  bucketOrder.forEach(bucket => {
    if (!materialBuckets.has(bucket)) return;
    const rows = Object.values(grouped[bucket] || {});
    if (!rows.length) return;

    html += `<div class="takeoff-section"><h3>${bucket}</h3>`;

    if (bucket === "Hardware") {
      const subcategories = [
        "Lag Bolts, Washers & Nuts",
        "Nails, Screws & Plugs",
        "Hangers & Other Connectors"
      ];

      subcategories.forEach(subcategory => {
        const matchingRows = rows.filter(row => inferHardwareSubcategory(row.item) === subcategory);
        if (!matchingRows.length) return;
        html += `<div class="hardware-subsection"><h4>${subcategory}</h4>${renderTakeoffTable(matchingRows)}</div>`;
      });
    } else if (bucket === "PVC/Vinyl") {
      html += renderPvcVinylSubsections(rows);
    } else {
      html += renderTakeoffTable(rows);
    }

    html += `</div>`;
  });

  container.innerHTML = html || `<div class="post-empty-state">No approved materials are currently being added by this section.</div>`;
}

function isProjectCompositeCut(cut) {
  return (
    cut.materialBucket === "Composite Decking" &&
    Boolean(cut.compositeProduct) &&
    ["squareEdge", "grooved", "either"].includes(
      cut.compositeProfileEligibility
    )
  );
}

function getProjectCompositeProductKey(cut) {
  return String(cut.compositeProduct || cut.size || "").trim();
}

function getCompositeProfileMaterialLabel(product, profile) {
  return `${product} ${profile === "grooved" ? "grooved" : "square-edge"} composite board`;
}

function getCompositeProfileStock(profile) {
  return profile === "grooved"
    ? getCompositeStockLengths()
    : getSquareEdgeStockLengths();
}

function normalizeProjectCompositeCut(cut, assignedProfile) {
  const stockLengths = getCompositeProfileStock(assignedProfile);

  return {
    ...cut,
    forceSinglePiece: false,
    materialLabel: getCompositeProfileMaterialLabel(
      getProjectCompositeProductKey(cut),
      assignedProfile
    ),
    packingStockLengths: stockLengths,
    singleStockLengths: stockLengths,
    workPhase: "Project Optimization",
    optimizationGroup:
      `Composite ${assignedProfile} — ${getProjectCompositeProductKey(cut)}`,
    assignedCompositeProfile: assignedProfile
  };
}

function groupProjectCompositeCuts(cuts) {
  const groups = new Map();

  cuts
    .filter(isProjectCompositeCut)
    .forEach(cut => {
      const key = getProjectCompositeProductKey(cut);

      if (!groups.has(key)) {
        groups.set(key, {
          key,
          product: key,
          cuts: []
        });
      }

      groups.get(key).cuts.push(cut);
    });

  return Array.from(groups.values());
}

function getFlexibleCompositeDecisionGroups(group) {
  const decisions = new Map();

  group.cuts
    .filter(cut => cut.compositeProfileEligibility === "either")
    .forEach(cut => {
      const key = cut.profileDecisionKey || cut.source;

      if (!decisions.has(key)) {
        decisions.set(key, {
          key,
          label: cut.source,
          sourceType: cut.profileSourceType || "Flexible Composite",
          cuts: []
        });
      }

      decisions.get(key).cuts.push(cut);
    });

  return Array.from(decisions.values());
}

function buildCompositeProfilePlan(group, assignmentMap) {
  const squareCuts = [];
  const groovedCuts = [];

  group.cuts.forEach(cut => {
    let profile = cut.compositeProfileEligibility;

    if (profile === "either") {
      profile = assignmentMap[
        cut.profileDecisionKey || cut.source
      ] || "squareEdge";
    }

    const normalized = normalizeProjectCompositeCut(cut, profile);

    if (profile === "grooved") {
      groovedCuts.push(normalized);
    } else {
      squareCuts.push(normalized);
    }
  });

  const squareAllocations = packCutsIntoStock(squareCuts);
  const groovedAllocations = packCutsIntoStock(groovedCuts);
  const allocations = [
    ...squareAllocations.map(board => ({ ...board, profile: "squareEdge" })),
    ...groovedAllocations.map(board => ({ ...board, profile: "grooved" }))
  ];

  const totalRequiredFeet = group.cuts.reduce(
    (sum, cut) => sum + (cut.length * cut.qty),
    0
  );
  const totalStockFeet = allocations.reduce(
    (sum, board) => sum + board.stockLength,
    0
  );

  return {
    ...group,
    assignmentMap: { ...assignmentMap },
    squareCuts,
    groovedCuts,
    allocations,
    totalRequiredFeet,
    totalStockFeet,
    totalWasteFeet: Math.max(0, totalStockFeet - totalRequiredFeet)
  };
}

function compareCompositePlans(a, b) {
  if (!b) return -1;
  if (a.totalStockFeet !== b.totalStockFeet) {
    return a.totalStockFeet - b.totalStockFeet;
  }
  if (a.totalWasteFeet !== b.totalWasteFeet) {
    return a.totalWasteFeet - b.totalWasteFeet;
  }
  return a.allocations.length - b.allocations.length;
}

function getProjectCompositeOptimizationPlan(group) {
  const flexibleGroups = getFlexibleCompositeDecisionGroups(group);
  let bestPlan = null;

  if (flexibleGroups.length <= 12) {
    const scenarioCount = 2 ** flexibleGroups.length;

    for (let scenario = 0; scenario < scenarioCount; scenario += 1) {
      const assignments = {};

      flexibleGroups.forEach((decision, index) => {
        assignments[decision.key] =
          (scenario & (1 << index)) ? "grooved" : "squareEdge";
      });

      const candidate = buildCompositeProfilePlan(group, assignments);
      if (!bestPlan || compareCompositePlans(candidate, bestPlan) < 0) {
        bestPlan = candidate;
      }
    }
  } else {
    // Safe fallback for unusually large projects: choose each flexible
    // assembly greedily without changing fixed-profile requirements.
    const assignments = {};

    flexibleGroups.forEach(decision => {
      const squareCandidate = buildCompositeProfilePlan(group, {
        ...assignments,
        [decision.key]: "squareEdge"
      });
      const groovedCandidate = buildCompositeProfilePlan(group, {
        ...assignments,
        [decision.key]: "grooved"
      });

      assignments[decision.key] =
        compareCompositePlans(groovedCandidate, squareCandidate) < 0
          ? "grooved"
          : "squareEdge";
    });

    bestPlan = buildCompositeProfilePlan(group, assignments);
  }

  return bestPlan || buildCompositeProfilePlan(group, {});
}

function createProjectOptimizationSignature(plan) {
  return JSON.stringify({
    product: plan.product,
    squareEdgeStock: getSquareEdgeStockLengths(),
    groovedStock: getCompositeStockLengths(),
    assignments: plan.assignmentMap,
    requirements: plan.cuts
      .map(cut => ({
        length: cut.length,
        qty: cut.qty,
        source: cut.source,
        eligibility: cut.compositeProfileEligibility,
        decisionKey: cut.profileDecisionKey || cut.source
      }))
      .sort((a, b) =>
        a.source.localeCompare(b.source) ||
        a.length - b.length ||
        a.qty - b.qty
      ),
    allocations: plan.allocations.map(board => ({
      profile: board.profile,
      stockLength: board.stockLength,
      cuts: board.cuts.map(cut => ({
        length: cut.length,
        source: cut.source
      }))
    }))
  });
}

function approveProjectOptimizationGroup(encodedKey) {
  const key = decodeURIComponent(encodedKey);
  const cuts = window.currentProjectOptimizationCuts || [];
  const group = groupProjectCompositeCuts(cuts)
    .find(candidate => candidate.key === key);

  if (!group) return;

  const plan = getProjectCompositeOptimizationPlan(group);
  approvedProjectOptimizationSignatures[key] =
    createProjectOptimizationSignature(plan);
  calculate();
}

function clearProjectOptimizationGroup(encodedKey) {
  const key = decodeURIComponent(encodedKey);
  delete approvedProjectOptimizationSignatures[key];
  calculate();
}

function renderProjectOptimizationDecisions(plan) {
  const decisions = Object.entries(plan.assignmentMap || {});

  if (!decisions.length) {
    return `<div class="post-empty-state">No flexible-profile pieces in this product group.</div>`;
  }

  return `
    <table class="beam-approval-summary-table">
      <thead>
        <tr>
          <th>Flexible Assembly</th>
          <th>Assigned Profile</th>
          <th>Reason</th>
        </tr>
      </thead>
      <tbody>
        ${decisions.map(([key, profile]) => {
          const cuts = plan.cuts.filter(cut =>
            (cut.profileDecisionKey || cut.source) === key
          );
          const source = cuts[0]?.source || key;
          return `
            <tr>
              <td>${escapeHtml(source)}</td>
              <td><strong>${profile === "grooved" ? "Grooved" : "Square Edge"}</strong></td>
              <td>Selected by the lowest-purchase-length comparison while preserving the finished piece requirements.</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
}

function renderProjectOptimizationAssemblyRows(plan) {
  const requirements = [];

  plan.cuts.forEach(cut => {
    const assignedProfile = cut.compositeProfileEligibility === "either"
      ? plan.assignmentMap[cut.profileDecisionKey || cut.source]
      : cut.compositeProfileEligibility;

    for (let index = 0; index < cut.qty; index += 1) {
      requirements.push({
        source: cut.source,
        length: cut.length,
        eligibility: cut.compositeProfileEligibility,
        assignedProfile
      });
    }
  });

  const assignedPieces = [];
  plan.allocations.forEach((board, boardIndex) => {
    board.cuts.forEach(cut => {
      assignedPieces.push({
        source: cut.source,
        length: cut.length,
        profile: board.profile,
        stockBoardNumber: boardIndex + 1
      });
    });
  });

  return requirements.map(requirement => {
    const matchingIndex = assignedPieces.findIndex(piece =>
      piece.source === requirement.source &&
      piece.profile === requirement.assignedProfile &&
      Math.abs(piece.length - requirement.length) < 0.0001
    );
    const assigned = matchingIndex >= 0
      ? assignedPieces.splice(matchingIndex, 1)[0]
      : null;

    return `
      <tr>
        <td>${escapeHtml(requirement.source)}</td>
        <td>${getCompositeProfileLabel(requirement.eligibility)}</td>
        <td>${requirement.assignedProfile === "grooved" ? "Grooved" : "Square Edge"}</td>
        <td>${formatLengthForTakeoff(requirement.length)}</td>
        <td>${assigned
          ? `${formatLengthForTakeoff(assigned.length)} from ${assigned.profile === "grooved" ? "Grooved" : "Square Edge"} Stock Board ${assigned.stockBoardNumber}`
          : "Assignment not found"}</td>
        <td><span class="${assigned ? "approval-ok" : "approval-warning"}">${assigned ? "Matched" : "Review"}</span></td>
      </tr>
    `;
  }).join("");
}

function renderProjectOptimizationStockRows(plan) {
  return plan.allocations.map((board, index) => {
    const cuts = board.cuts.map(cut => `
      <div class="project-optimizer-cut">
        <strong>${formatLengthForTakeoff(cut.length)}</strong>
        <span>${escapeHtml(cut.source)}</span>
      </div>
    `).join("");

    return `
      <tr>
        <td><strong>Stock Board ${index + 1}</strong></td>
        <td>${board.profile === "grooved" ? "Grooved" : "Square Edge"}</td>
        <td>${board.stockLength}'</td>
        <td>${cuts}</td>
        <td>${formatLengthForTakeoff(board.waste)}</td>
      </tr>
    `;
  }).join("");
}

function getExistingOptimizerReferenceHtml() {
  const fasciaHeightApproved = Boolean(approvedFasciaHeightSignature);
  const fasciaStockApproved = Boolean(approvedFasciaStockSignature);
  const beamSections = getBeamSections();
  const approvedBeamCount = beamSections.filter(section => {
    const recommendation = optimizeBeamBySegments(section);
    return recommendation.valid &&
      approvedBeamSignatures[section.id] ===
        createBeamSignature(section, recommendation);
  }).length;

  return `
    <div class="project-optimizer-reference-grid">
      <div class="project-optimizer-reference-card">
        <h4>Deck Fascia</h4>
        <p>Dedicated 18-foot optimizer remains in Section 1.8.</p>
        <div class="project-optimizer-reference-status">
          Height: ${fasciaHeightApproved ? "Approved" : "Approval required"} ·
          Stock plan: ${fasciaStockApproved ? "Approved" : "Approval required"}
        </div>
        <a href="#fasciaStockApproval">Review fascia optimizer</a>
      </div>
      <div class="project-optimizer-reference-card">
        <h4>Structural Beams</h4>
        <p>Beam splice layouts remain structural and are never repacked here.</p>
        <div class="project-optimizer-reference-status">
          ${approvedBeamCount} of ${beamSections.length} beam plans approved
        </div>
        <a href="#beamForemanSummary">Review beam layout summary</a>
      </div>
    </div>
  `;
}

function renderProjectMaterialOptimization(compositeCuts) {
  const container = document.getElementById("projectOptimizationSummary");
  if (!container) return;

  window.currentProjectOptimizationCuts = compositeCuts;
  const groups = groupProjectCompositeCuts(compositeCuts);
  const plans = groups.map(getProjectCompositeOptimizationPlan);
  const approvedCount = plans.filter(plan =>
    approvedProjectOptimizationSignatures[plan.key] ===
      createProjectOptimizationSignature(plan)
  ).length;

  const totalRequired = plans.reduce((sum, plan) => sum + plan.totalRequiredFeet, 0);
  const totalStock = plans.reduce((sum, plan) => sum + plan.totalStockFeet, 0);
  const totalWaste = plans.reduce((sum, plan) => sum + plan.totalWasteFeet, 0);

  const cards = plans.map(plan => {
    const signature = createProjectOptimizationSignature(plan);
    const approved = approvedProjectOptimizationSignatures[plan.key] === signature;
    const encodedKey = encodeURIComponent(plan.key);
    const squareBoards = plan.allocations.filter(board => board.profile === "squareEdge").length;
    const groovedBoards = plan.allocations.filter(board => board.profile === "grooved").length;

    return `
      <div id="projectOptimization-${Math.abs(hashProjectOptimizerKey(plan.key))}"
        class="approval-panel ${approved ? "approved" : "pending"} project-optimizer-card">
        <div class="approval-table-header">
          <div>
            <h5>${escapeHtml(plan.product)}</h5>
            <p>Exact-product optimization across grooved field boards, eligible inner picture-frame or accent pieces, and required square-edge components.</p>
          </div>
          <div class="approval-status ${approved ? "approved" : "pending"}">
            <strong>${approved ? "APPROVED" : "NEEDS APPROVAL"}</strong>
            <span>${approved ? "Profile decision and purchase plan included in takeoff" : "Composite boards excluded until approved"}</span>
          </div>
        </div>

        <table class="beam-approval-summary-table">
          <tbody>
            <tr>
              <th>Square-Edge Stock</th><td>${getSquareEdgeStockLengths().map(v => `${v}'`).join(", ")}</td>
              <th>Grooved Stock</th><td>${getCompositeStockLengths().map(v => `${v}'`).join(", ")}</td>
            </tr>
            <tr>
              <th>Square-Edge Boards</th><td>${squareBoards}</td>
              <th>Grooved Boards</th><td>${groovedBoards}</td>
            </tr>
            <tr>
              <th>Finished Material</th><td>${formatLengthForTakeoff(plan.totalRequiredFeet)}</td>
              <th>Optimized Waste</th><td>${formatLengthForTakeoff(plan.totalWasteFeet)}</td>
            </tr>
          </tbody>
        </table>

        <details class="project-optimizer-details" open>
          <summary>Flexible Profile Decisions</summary>
          ${renderProjectOptimizationDecisions(plan)}
        </details>

        <details class="project-optimizer-details" open>
          <summary>Finished Assemblies and Assigned Pieces</summary>
          <table class="beam-approval-summary-table">
            <thead><tr><th>Source</th><th>Eligibility</th><th>Assigned Profile</th><th>Required Piece</th><th>Stock Assignment</th><th>Check</th></tr></thead>
            <tbody>${renderProjectOptimizationAssemblyRows(plan)}</tbody>
          </table>
        </details>

        <details class="project-optimizer-details">
          <summary>Purchased Stock Board Cut Schedule</summary>
          <table class="beam-approval-summary-table">
            <thead><tr><th>Board</th><th>Profile</th><th>Stock Length</th><th>Assigned Cuts</th><th>Waste</th></tr></thead>
            <tbody>${renderProjectOptimizationStockRows(plan)}</tbody>
          </table>
        </details>

        <div class="approval-actions">
          <button class="small-btn" type="button" onclick="approveProjectOptimizationGroup('${encodedKey}')">Approve Product Plan</button>
          <button class="remove-btn" type="button" onclick="clearProjectOptimizationGroup('${encodedKey}')">Clear Approval</button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="project-optimizer-dashboard">
      <div><strong>${plans.length} composite product group${plans.length === 1 ? "" : "s"}</strong><span>${approvedCount} approved</span><span>${plans.length - approvedCount} requiring approval</span></div>
      <div><span>Finished material: ${formatLengthForTakeoff(totalRequired)}</span><span>Purchased stock: ${formatLengthForTakeoff(totalStock)}</span><span>Optimized waste: ${formatLengthForTakeoff(totalWaste)}</span></div>
    </div>
    ${plans.length ? cards : `<div class="post-empty-state">No composite requirements are currently available.</div>`}
    <div class="project-optimizer-existing-plans"><h4>Existing Specialized Optimizers and Structural Plans</h4>${getExistingOptimizerReferenceHtml()}</div>
  `;
}

function hashProjectOptimizerKey(value) {
  let hash = 0;
  const text = String(value || "");
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) - hash) + text.charCodeAt(index);
    hash |= 0;
  }
  return hash;
}

function addApprovedProjectOptimizationToItems(items, compositeCuts) {
  const groups = groupProjectCompositeCuts(compositeCuts);

  groups.forEach(group => {
    const plan = getProjectCompositeOptimizationPlan(group);
    const signature = createProjectOptimizationSignature(plan);
    const approved = approvedProjectOptimizationSignatures[group.key] === signature;
    if (!approved) return;

    const summary = {};

    plan.allocations.forEach((board, boardIndex) => {
      const profileLabel = board.profile === "grooved" ? "grooved" : "square-edge";
      const materialLabel = getCompositeProfileMaterialLabel(plan.product, board.profile);
      const item = `${materialLabel} x ${board.stockLength}'`;
      const key = `${item}|Composite Decking`;

      if (!summary[key]) {
        summary[key] = { item, qty: 0, unit: "pieces", bucket: "Composite Decking", notes: [] };
      }
      summary[key].qty += 1;

      const cutList = board.cuts
        .map(cut => `${formatLengthForTakeoff(cut.length)} ${cut.source}`)
        .join(" + ");

      summary[key].notes.push(
        `Project optimizer ${profileLabel} board ${boardIndex + 1}: ${cutList}. Waste ${formatLengthForTakeoff(board.waste)}.`
      );

      if (board.waste > 0) {
        addItem(items, "Waste", `${materialLabel} waste - ${formatLengthForTakeoff(board.waste)}`, 1, "piece", `Project optimizer stock board ${boardIndex + 1}. Cuts: ${cutList}`);
      }

      addItem(items, "Math / Logic", `${materialLabel} project optimization board ${boardIndex + 1}`, 1, "board", `${board.stockLength}' stock. Cuts: ${cutList}. Waste ${formatLengthForTakeoff(board.waste)}.`);
    });

    Object.values(summary).forEach(row => {
      addItem(items, row.bucket, row.item, row.qty, row.unit, [...new Set(row.notes)].join("; "));
    });
  });
}

/* ================= Project layout (Step 0) & porch roof (Category 2) =================
   See PORCH-TAKEOFF-PLAN.md. All porch items are Delivery 2; layout "open"
   emits zero porch items so legacy projects render identically. */

function getFeetInchesValue(ftId, inId) {
  return feetInchesToFeet(getNumber(ftId), getNumber(inId));
}

function getCheckedRadioValue(name, fallback) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : fallback;
}

function setRadioChecked(id) {
  const el = document.getElementById(id);
  if (el) el.checked = true;
}

function getProjectLayout() {
  const type = getCheckedRadioValue("layoutType", "open");
  const side = getCheckedRadioValue("porchSide", "left");
  const totalWidth = Math.max(0, getFeetInchesValue("totalWidthFt", "totalWidthIn"));
  const projection = Math.max(0, getFeetInchesValue("projectionFt", "projectionIn"));
  let porchWidth = 0;
  if (type === "porchOnly") porchWidth = totalWidth;
  else if (type === "deckPorch") porchWidth = Math.min(totalWidth, Math.max(0, getFeetInchesValue("porchWidthFt", "porchWidthIn")));
  const openWidth = Math.max(0, totalWidth - porchWidth);
  const porchStart = type === "deckPorch" && side === "right" ? totalWidth - porchWidth : 0;
  const porchEnd = porchStart + porchWidth;
  // Air gap: distance from the main house wall to the porch rear line.
  // 0 = porch abuts the house; >0 = offset (freestanding) porch.
  const porchOffset = type === "open"
    ? 0
    : Math.max(0, getFeetInchesValue("porchOffsetFt", "porchOffsetIn"));

  const bumpType = getValue("bumpType") || "none";
  let bumpWidth = 0;
  let bumpDepth = 0;
  let bumpPos = 0;
  if (bumpType !== "none" && totalWidth > 0) {
    bumpWidth = Math.min(totalWidth, Math.max(0, getFeetInchesValue("bumpWidthFt", "bumpWidthIn")));
    bumpDepth = Math.max(0, getFeetInchesValue("bumpDepthFt", "bumpDepthIn"));
    bumpPos = Math.min(Math.max(0, getFeetInchesValue("bumpPosFt", "bumpPosIn")), Math.max(0, totalWidth - bumpWidth));
  }
  const bumpStart = bumpPos;
  const bumpEnd = bumpPos + bumpWidth;

  const points = [...new Set([0, totalWidth, porchStart, porchEnd, bumpStart, bumpEnd]
    .filter(value => Number.isFinite(value) && value >= 0 && value <= totalWidth))]
    .sort((a, b) => a - b);

  const zones = [];
  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i];
    const end = points[i + 1];
    const width = end - start;
    if (width <= 0) continue;
    const mid = (start + end) / 2;
    const inBump = bumpWidth > 0 && mid >= bumpStart && mid < bumpEnd;
    const inPorch = porchWidth > 0 && mid >= porchStart && mid < porchEnd;
    // The bump-out is a section of HOUSE WALL projecting outward (+y) from
    // the main wall line by bumpDepth; the front edge stays straight at
    // `projection` from the main wall. Clear depth in a zone is measured
    // from its rear face (projecting wall face, or the offset porch rear
    // line) to the front edge. `projection` keeps that clear-depth meaning.
    const wallOffset = inBump ? bumpDepth : 0;
    const rearOffset = inPorch ? Math.max(porchOffset, wallOffset) : wallOffset;
    zones.push({
      start,
      end,
      width,
      projection: Math.max(0, projection - rearOffset),
      wallOffset,
      rearOffset,
      use: inPorch ? "porch" : "open",
      inBump
    });
  }

  const porchCentre = porchWidth > 0 ? porchStart + porchWidth / 2 : 0;
  const centreZone = zones.find(zone => porchCentre >= zone.start && porchCentre < zone.end)
    || zones[zones.length - 1] || null;

  const boundary = type === "deckPorch" ? (side === "left" ? porchEnd : porchStart) : null;
  const bumpStraddlesBoundary = boundary !== null && bumpWidth > 0
    && bumpStart < boundary && bumpEnd > boundary;

  // Ledger line follows the stepped wall: main segments + bump face + 2 returns.
  const wallPathLength = totalWidth + (bumpWidth > 0 ? bumpDepth * 2 : 0);
  const bumpOverlapsPorchRear = bumpWidth > 0 && porchWidth > 0 && bumpDepth > porchOffset
    && bumpStart < porchEnd && bumpEnd > porchStart;

  return {
    type,
    side,
    totalWidth,
    projection,
    porchWidth,
    openWidth,
    porchStart,
    porchEnd,
    porchCentre,
    projAtCentre: centreZone ? centreZone.projection : projection,
    bumpType,
    bumpWidth,
    bumpDepth,
    bumpPos,
    bumpStart,
    bumpEnd,
    bumpStraddlesBoundary,
    bumpOverlapsPorchRear,
    porchOffset,
    wallPathLength,
    zones
  };
}

function layoutProjectionAt(layout, positionFt) {
  const zone = layout.zones.find(item => positionFt >= item.start && positionFt < item.end)
    || layout.zones[layout.zones.length - 1];
  return zone ? zone.projection : layout.projection;
}

function renderLayoutDiagram(layout) {
  const container = document.getElementById("layoutDiagram");
  if (!container) return;

  if (!(layout.totalWidth > 0) || !(layout.projection > 0)) {
    container.innerHTML = `<p class="small-note">Enter total width and projection to see the plan diagram.</p>`;
    return;
  }

  const widthPx = 680;
  const heightPx = 300;
  const x0 = 40;
  const wallY = 52;
  const plotW = 540;
  const maxProj = Math.max(layout.projection, ...layout.zones.map(zone => zone.projection), 0.01);
  const scaleX = plotW / layout.totalWidth;
  const scaleY = 168 / maxProj;
  const fmt = value => formatFeetInchesFromFeet(value);

  const frontY = wallY + layout.projection * scaleY;

  // Wall band steps OUT at the bump section (fireplace / whole-wall step):
  // the house wall face there is bumpDepth closer to the front edge, while
  // the front edge itself stays straight. Offset porches start at their
  // rear line, leaving a visible air-gap strip against the house.
  let zoneRects = "";
  layout.zones.forEach(zone => {
    const x = x0 + zone.start * scaleX;
    const w = Math.max(2, zone.width * scaleX);
    const faceY = wallY + zone.wallOffset * scaleY;
    const topY = wallY + zone.rearOffset * scaleY;
    const h = Math.max(2, frontY - topY);
    const fill = zone.use === "porch" ? "url(#porchHatch)" : "#eef3f8";

    zoneRects += `<rect x="${x}" y="${faceY - 14}" width="${w}" height="14" fill="#b9b9b9" stroke="#222"/>`;
    if (zone.use === "porch" && topY > faceY + 1) {
      zoneRects += `<rect x="${x}" y="${faceY}" width="${w}" height="${topY - faceY}" fill="#f0f0f0" stroke="#999" stroke-dasharray="4 3"/>`;
      if (w > 60 && topY - faceY > 16) {
        zoneRects += `<text x="${x + w / 2}" y="${faceY + (topY - faceY) / 2 + 4}" text-anchor="middle" font-size="11" fill="#555">AIR GAP ${fmt(layout.porchOffset)}</text>`;
      }
    }
    zoneRects += `<rect x="${x}" y="${topY}" width="${w}" height="${h}" fill="${fill}" stroke="#222" stroke-width="1.5"/>`;
    if (w > 64 && h > 34) {
      zoneRects += `<text x="${x + w / 2}" y="${topY + h / 2 - 4}" text-anchor="middle" font-size="13" font-weight="bold" fill="#222">${zone.use === "porch" ? "PORCH" : "OPEN DECK"}</text>`;
      zoneRects += `<text x="${x + w / 2}" y="${topY + h / 2 + 14}" text-anchor="middle" font-size="12" fill="#222">${fmt(zone.width)}</text>`;
    }
    if (zone.inBump && w > 40) {
      zoneRects += `<text x="${x + w / 2}" y="${faceY - 20}" text-anchor="middle" font-size="11" font-weight="bold" fill="#8a6d2f">WALL +${fmt(zone.wallOffset)}</text>`;
    }
  });
  const dimY = frontY + 30;

  container.innerHTML = `
    <svg viewBox="0 0 ${widthPx} ${heightPx}" role="img" aria-label="Plan view">
      <defs>
        <pattern id="porchHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="#f7ead1"/>
          <line x1="0" y1="0" x2="0" y2="10" stroke="#c9a86a" stroke-width="3"/>
        </pattern>
      </defs>
      <text x="${x0}" y="${wallY - 24}" font-size="12" fill="#333">HOUSE WALL</text>
      ${zoneRects}
      <line x1="${x0}" y1="${dimY}" x2="${x0 + plotW}" y2="${dimY}" stroke="#222" stroke-width="1"/>
      <line x1="${x0}" y1="${dimY - 5}" x2="${x0}" y2="${dimY + 5}" stroke="#222"/>
      <line x1="${x0 + plotW}" y1="${dimY - 5}" x2="${x0 + plotW}" y2="${dimY + 5}" stroke="#222"/>
      <text x="${x0 + plotW / 2}" y="${dimY + 20}" text-anchor="middle" font-size="13" fill="#222">Total ${fmt(layout.totalWidth)}</text>
      <line x1="${x0 + plotW + 22}" y1="${wallY}" x2="${x0 + plotW + 22}" y2="${frontY}" stroke="#222" stroke-width="1"/>
      <line x1="${x0 + plotW + 17}" y1="${wallY}" x2="${x0 + plotW + 27}" y2="${wallY}" stroke="#222"/>
      <line x1="${x0 + plotW + 17}" y1="${frontY}" x2="${x0 + plotW + 27}" y2="${frontY}" stroke="#222"/>
      <text x="${x0 + plotW + 34}" y="${(wallY + frontY) / 2}" font-size="13" fill="#222">${fmt(layout.projection)}</text>
      <line x1="${x0 + layout.porchStart * scaleX}" y1="${dimY + 26}" x2="${x0 + layout.porchEnd * scaleX}" y2="${dimY + 26}" stroke="#8a6d2f" stroke-width="1.5"/>
      ${layout.type !== "open" ? `<text x="${x0 + (layout.porchStart + layout.porchEnd) / 2 * scaleX}" y="${dimY + 42}" text-anchor="middle" font-size="12" fill="#8a6d2f">Porch ${fmt(layout.porchWidth)}</text>` : ""}
    </svg>`;
}

function renderLayoutZones(layout) {
  const container = document.getElementById("layoutZones");
  const openDisplay = document.getElementById("openWidthDisplay");
  if (openDisplay) {
    openDisplay.textContent = layout.type === "open"
      ? formatFeetInchesFromFeet(layout.totalWidth)
      : formatFeetInchesFromFeet(layout.openWidth);
  }
  if (!container) return;

  if (!layout.zones.length) {
    container.innerHTML = `<p class="small-note">No zones yet — enter a total width above 0'.</p>`;
    return;
  }

  const rows = layout.zones.map((zone, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${formatFeetInchesFromFeet(zone.start)} – ${formatFeetInchesFromFeet(zone.end)} from left end</td>
      <td>${formatFeetInchesFromFeet(zone.width)}</td>
      <td>${zone.inBump ? `Wall +${formatFeetInchesFromFeet(zone.wallOffset)}` : "Main wall"}</td>
      <td>${formatFeetInchesFromFeet(zone.projection)}</td>
      <td>${zone.use === "porch" ? "Porch" : "Open deck"}${zone.inBump ? " (bump wall section)" : ""}</td>
    </tr>`).join("");

  const warnings = [];
  if (layout.bumpStraddlesBoundary) {
    warnings.push("⚠ Bump-out straddles the deck/porch boundary — roof and floor lengths split at the boundary in each zone.");
  }
  if (layout.type === "deckPorch" && layout.porchWidth >= layout.totalWidth && layout.totalWidth > 0) {
    warnings.push("⚠ Porch width equals total width — no open deck remains. Check the porch width.");
  }
  if (layout.porchOffset > 0) {
    warnings.push(`⚠ Porch is offset ${formatFeetInchesFromFeet(layout.porchOffset)} from the house wall (air gap) — the porch roof is freestanding; the open deck leads to it from the attached side.`);
  }
  if (layout.bumpOverlapsPorchRear) {
    warnings.push("⚠ Bump-out depth exceeds the porch offset — the projecting wall section reaches past the porch rear line. Check the geometry.");
  }

  container.innerHTML = `
    <table>
      <thead><tr><th>Zone</th><th>Along House</th><th>Width</th><th>Wall Face</th><th>Clear Projection</th><th>Use</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${layout.bumpWidth > 0 ? `<p class="small-note">House-wall (ledger) path length: ${formatFeetInchesFromFeet(layout.wallPathLength)} = main wall segments + bump face + 2 returns. Front edge stays straight; clear depth in the bump section is reduced by the bump depth.</p>` : ""}
    ${warnings.map(text => `<p class="small-note">${escapeHtml(text)}</p>`).join("")}`;
}

function updateLayoutChrome() {
  const layout = getProjectLayout();

  const sideRow = document.getElementById("porchSideRow");
  if (sideRow) sideRow.style.display = layout.type === "deckPorch" ? "" : "none";

  const category = document.getElementById("porchRoofCategory");
  if (category) category.style.display = layout.type === "open" ? "none" : "";

  const roofType = getCheckedRadioValue("roofType", "houseAttached");
  const ledgerFields = document.getElementById("roofLedgerFields");
  if (ledgerFields) ledgerFields.style.display = roofType === "houseAttached" ? "" : "none";
  const middleFields = document.getElementById("middleBeamFields");
  if (middleFields) middleFields.style.display = roofType === "freestanding" ? "" : "none";

  renderLayoutDiagram(layout);
  renderLayoutZones(layout);
  return layout;
}

function parseSegmentLengths(text) {
  const raw = String(text || "").trim();
  if (!raw) return null;
  const parts = raw.split(",").map(part => part.trim()).filter(Boolean);
  const lengths = [];
  for (const part of parts) {
    const match = part.match(/^(\d+(?:\.\d+)?)(?:\s*(?:'|-)\s*(\d+(?:\.\d+)?))?\s*(?:"|in|ft|')?$/);
    if (!match) return null;
    const inches = match[2] ? Number(match[2]) : 0;
    if (inches >= 12) return null;
    const length = Number(match[1]) + inches / 12;
    if (!(length > 0)) return null;
    lengths.push(length);
  }
  return lengths.length ? lengths : null;
}

function autoSegmentLengths(totalLength, maxBayFt = 8) {
  if (!(totalLength > 0)) return [];
  const bayCount = Math.max(1, Math.ceil(totalLength / maxBayFt));
  return Array.from({ length: bayCount }, () => totalLength / bayCount);
}

function getPorchPitch() {
  const selected = getValue("pitchSelect");
  if (selected && selected !== "custom") {
    const pitch = Number(selected);
    if (pitch > 0) return { pitch, assumed: false, source: "dimensioned dropdown" };
  }
  if (selected === "custom") {
    const custom = Number(getValue("pitchCustom"));
    if (custom > 0) return { pitch: custom, assumed: true, source: "custom entry (verify against dimensioned slope)" };
  }
  return { pitch: PORCH_PITCH_PLACEHOLDER, assumed: true, source: `temporary ${PORCH_PITCH_PLACEHOLDER}/12 placeholder` };
}

function computePorchState(layout) {
  const requestedRoofType = getCheckedRadioValue("roofType", "houseAttached");
  // An offset porch cannot ledger to the house — it is always freestanding.
  const roofType = layout.porchOffset > 0 ? "freestanding" : requestedRoofType;
  const pitchInfo = getPorchPitch();
  const porchWidth = layout.porchWidth;
  const run = porchWidth / 2;
  const rise = run * (pitchInfo.pitch / 12);
  const slopeFactor = Math.sqrt(1 + (pitchInfo.pitch / 12) ** 2);
  const lineLength = Math.sqrt(run * run + rise * rise);
  const eaveOverhang = getFeetInchesValue("eaveOverhangFt", "eaveOverhangIn");
  const gableOverhang = getFeetInchesValue("gableOverhangFt", "gableOverhangIn");
  const lvlDepthIn = getNumber("lvlSize") || 11.875;
  const lvlPly = Math.max(1, getNumber("lvlPly") || 2);
  const ridgeSeatReductionFt = (lvlPly * 1.75 / 2) / 12;
  const tailLength = eaveOverhang * slopeFactor;
  const rafterCutLength = Math.max(0, lineLength + tailLength - ridgeSeatReductionFt);

  const bearingLength = layout.projAtCentre;
  const spacing = getNumber("rafterSpacingInches") || 16;
  const estimatorPerSlope = bearingLength > 0
    ? Math.floor((bearingLength * 12) / spacing) + 1
    : 0;
  const manualTotal = Math.max(0, Math.round(getNumber("manualRafterQty") || 0));
  const rafterMode = getValue("rafterMode") || "estimator";
  let commonRafters;
  if (rafterMode === "manual" && manualTotal > 0) {
    commonRafters = manualTotal;
  } else {
    commonRafters = estimatorPerSlope * 2;
  }
  const bargeQty = document.getElementById("bargePairEnabled")?.checked ? 2 : 0;
  const totalRafters = commonRafters + bargeQty;

  // Stepped side header: a bump touching a porch side edge moves that
  // side's rear bearing to the bump return face. Rafters in the rear strip
  // (bump-depth band) on that slope land on the return instead of the side
  // header, so their run is centre-to-return = run - bumpWidth.
  let reducedRafterQty = 0;
  let reducedRafterCutLength = rafterCutLength;
  const bumpTouchesPorchEdge = layout.bumpWidth > 0 && layout.bumpDepth > 0 && commonRafters > 0
    && layout.porchOffset === 0
    && (Math.abs(layout.bumpStart - layout.porchStart) < 0.01
      || Math.abs(layout.bumpEnd - layout.porchEnd) < 0.01);
  if (bumpTouchesPorchEdge && rafterMode === "estimator") {
    reducedRafterQty = Math.min(
      estimatorPerSlope,
      Math.max(1, Math.round((layout.bumpDepth * 12) / spacing))
    );
    const reducedRun = Math.max(0.5, run - layout.bumpWidth);
    const reducedRise = reducedRun * (pitchInfo.pitch / 12);
    reducedRafterCutLength = Math.max(
      0,
      Math.sqrt(reducedRun * reducedRun + reducedRise * reducedRise)
        + eaveOverhang * slopeFactor
        - ridgeSeatReductionFt
    );
  }

  const ridgeOverride = getFeetInchesValue("ridgeLengthFt", "ridgeLengthIn");
  const ridgeLength = ridgeOverride > 0 ? ridgeOverride : bearingLength + gableOverhang;

  const bumpOverlapPorch = layout.bumpWidth > 0
    ? Math.max(0, Math.min(layout.bumpEnd, layout.porchEnd) - Math.max(layout.bumpStart, layout.porchStart))
    : 0;
  const ledgerReturns = bumpOverlapPorch > 0
    ? (bumpOverlapPorch >= layout.bumpWidth - 0.01 ? layout.bumpDepth * 2 : layout.bumpDepth)
    : 0;
  const ledgerOverride = getFeetInchesValue("roofLedgerLengthFt", "roofLedgerLengthIn");
  const roofLedgerLength = ledgerOverride > 0 ? ledgerOverride : porchWidth + ledgerReturns;

  const enteredRise = getFeetInchesValue("enteredRiseFt", "enteredRiseIn");

  return {
    roofType,
    requestedRoofType,
    pitch: pitchInfo.pitch,
    pitchAssumed: pitchInfo.assumed,
    pitchSource: pitchInfo.source,
    porchWidth,
    run,
    rise,
    slopeFactor,
    lineLength,
    tailLength,
    rafterCutLength,
    bearingLength,
    spacing,
    estimatorPerSlope,
    commonRafters,
    bargeQty,
    totalRafters,
    reducedRafterQty,
    reducedRafterCutLength,
    bumpTouchesPorchEdge,
    ridgeLength,
    ridgeOverride,
    roofLedgerLength,
    enteredRise,
    lvlDepthIn,
    lvlPly,
    eaveOverhang,
    gableOverhang
  };
}

function renderRafterViewer(state) {
  const viewer = document.getElementById("rafterMathViewer");
  if (!viewer) return;
  const stockOptions = [8, 10, 12, 16, 18, 20];
  const nextStock = stockOptions.find(length => length >= state.rafterCutLength);
  const stockText = nextStock
    ? `next standard stock ${nextStock}' (packer may combine cuts, e.g. 2 per longer board)`
    : `over 20' — long-piece approval required`;
  viewer.innerHTML = `
    <strong>Rafter math:</strong>
    run ${formatFeetInchesFromFeet(state.run)} · pitch ${state.pitch}/12 (${escapeHtml(state.pitchSource)}) ·
    rise ${formatFeetInchesFromFeet(state.rise)} · line ${formatFeetInchesFromFeet(state.lineLength)} ·
    tail ${formatFeetInchesFromFeet(state.tailLength)} · <strong>cut ${formatFeetInchesFromFeet(state.rafterCutLength)}</strong>
    (${stockText}) ·
    ${state.estimatorPerSlope} per slope × 2${state.bargeQty ? " + barge pair" : ""} = <strong>${state.totalRafters} rafters</strong>
    ${state.reducedRafterQty ? `· incl. ${state.reducedRafterQty} shortened at stepped bump edge (${formatFeetInchesFromFeet(state.reducedRafterCutLength)})` : ""}.`;
}

function renderPorchApprovalPanel(longPieces, approved) {
  const panel = document.getElementById("porchApprovalPanel");
  if (!panel) return;
  if (!longPieces.length) {
    panel.innerHTML = "";
    return;
  }
  if (approved) {
    panel.innerHTML = `
      <div class="approval-panel approved">
        <h5>Porch Roof — Long Pieces Approved</h5>
        <p>${longPieces.map(piece => `${escapeHtml(piece.label)} ${formatFeetInchesFromFeet(piece.length)}`).join(" · ")} included in the takeoff.</p>
      </div>`;
    return;
  }
  panel.innerHTML = `
    <div class="approval-panel pending">
      <h5>Porch Roof — Approval Required</h5>
      <p>${longPieces.map(piece => `${escapeHtml(piece.label)} ${formatFeetInchesFromFeet(piece.length)}`).join(" · ")} exceeds 20 ft and is excluded until approved. Approve to include it (stock splices will be optimized by the packer).</p>
      <button class="small-btn" type="button" onclick="approvePorchLongPieces()">Approve Long Porch Pieces</button>
    </div>`;
}

function approvePorchLongPieces() {
  if (currentPorchLongSignature) {
    approvedPorchSignatures.long = currentPorchLongSignature;
  }
  calculate();
}

function calculatePorchRoof(items, cuts) {
  const layout = getProjectLayout();
  lastPorchState = null;
  if (layout.type === "open") return;

  const state = computePorchState(layout);
  lastPorchState = state;
  renderRafterViewer(state);

  const D2 = { delivery: 2 };
  const addNote = (item, qty, unit, notes) => addItem(items, "Math / Logic", item, qty, unit, notes, D2);
  const addHardware = (item, qty, unit, notes) => addItem(items, "Hardware", item, qty, unit, notes, D2);

  if (!(state.porchWidth > 0)) {
    addNote("Porch roof warning", 1, "warning", "Porch width is 0 in Step 0 — enter a porch width to calculate the roof.");
    return;
  }

  addNote(
    "Porch roof type",
    state.roofType === "freestanding" ? "Freestanding (no roof ledger)" : "House-attached (tie-back gable)",
    "selection",
    "Posts bear on the deck floor; no new footings or concrete in Delivery 2."
  );
  if (layout.porchOffset > 0 && state.requestedRoofType !== "freestanding") {
    addNote(
      "Offset porch — freestanding roof enforced",
      1,
      "warning",
      `Porch rear is offset ${formatFeetInchesFromFeet(layout.porchOffset)} from the house wall (air gap), so no house ledger is possible. Roof is calculated as freestanding — see warning card WC-08.`
    );
  }
  if (layout.bumpOverlapsPorchRear && layout.porchOffset > 0) {
    addNote(
      "Bump meets offset porch warning",
      1,
      "warning",
      "Projecting wall section depth exceeds the porch air gap. Verify the bump does not clash with the porch rear posts/beam."
    );
  }
  addNote(
    "Roof pitch",
    `${state.pitch}/12`,
    "selection",
    state.pitchAssumed
      ? `Source: ${state.pitchSource}. Pick the dimensioned slope in 2.1 — see warning card WC-06.`
      : "Source: dimensioned slope selected in 2.1."
  );
  if (state.enteredRise > 0 && Math.abs(state.enteredRise - state.rise) > 2 / 12) {
    addNote(
      "Rise cross-check warning",
      1,
      "warning",
      `Entered rise ${formatFeetInchesFromFeet(state.enteredRise)} differs from pitch-derived rise ${formatFeetInchesFromFeet(state.rise)}. Pitch in 2.1 governs the takeoff.`
    );
  }

  const headerSize = getValue("headerSize") || "2x8";
  const headerPly = Math.max(1, getNumber("headerPly") || 2);
  const headerDepthFt = (actualDepth[headerSize] || 7.25) / 12;
  const lvlDepthFt = state.lvlDepthIn / 12;
  const floorToHeaderUnder = getFeetInchesValue("floorToHeaderUnderFt", "floorToHeaderUnderIn");
  const headerTopFt = floorToHeaderUnder + headerDepthFt;

  // Post layout from segments (auto-split into <=8' bays when blank).
  const frontSegments = parseSegmentLengths(document.getElementById("frontSegmentsText")?.value)
    || autoSegmentLengths(state.porchWidth, 8);
  const frontPostCount = frontSegments.length ? frontSegments.length + 1 : 0;
  const sideProjection = layout.projection;
  // Blank side segments = one span from house end to front corner (plan-set
  // arrangement); enter segments (e.g. "7, 7") for intermediate side posts.
  // The side attached to the open deck (facing it) can carry its own
  // segments — typically including a ~3' door bay between posts.
  const baseSideSegments = parseSegmentLengths(document.getElementById("sideSegmentsText")?.value)
    || (sideProjection > 0 ? [sideProjection] : []);
  const attachedSideSegments = parseSegmentLengths(document.getElementById("attachedSideSegmentsText")?.value);
  let leftSideSegments = baseSideSegments;
  let rightSideSegments = baseSideSegments;
  if (layout.type === "deckPorch") {
    const attached = attachedSideSegments || baseSideSegments;
    if (layout.side === "left") rightSideSegments = attached;
    else leftSideSegments = attached;
  }
  const sideIntermediatePosts = Math.max(0, leftSideSegments.length - 1)
    + Math.max(0, rightSideSegments.length - 1);
  const rearCornerPosts = 2;
  const perimeterPostCount = frontPostCount + rearCornerPosts + sideIntermediatePosts;

  const ridgeStubHeight = Math.max(0, state.rise - lvlDepthFt);
  const tieBackHeight = Math.max(0, headerTopFt + state.rise - lvlDepthFt);
  const rearCentrePostEnabled = state.roofType === "freestanding"
    && Boolean(document.getElementById("rearCentrePostEnabled")?.checked);
  const porchPostSize = getValue("porchPostSize") || "4x4";

  // Door bay on the deck-attached side: usually 3' inside-to-inside between
  // posts. Segments are post centre-to-centre, so the door-bay segment
  // should measure door width + one post actual width.
  const doorBayInside = getFeetInchesValue("doorWidthFt", "doorWidthIn");
  const postActualFt = (porchPostSize === "6x6" ? 5.5 : 3.5) / 12;
  const expectedDoorBaySegment = doorBayInside + postActualFt;
  const attachedSegmentsResolved = layout.type === "deckPorch"
    ? (layout.side === "left" ? rightSideSegments : leftSideSegments)
    : null;
  const doorBayFound = attachedSegmentsResolved
    ? attachedSegmentsResolved.some(seg => Math.abs(seg - expectedDoorBaySegment) <= 0.5 / 12)
    : false;
  const doorBayWarning = layout.type === "deckPorch" && doorBayInside > 0 && !doorBayFound;

  const deckBearingPosts = perimeterPostCount + (state.roofType === "houseAttached" ? 1 : 0);
  const ridgePostConnections = 1 + (state.roofType === "houseAttached" || rearCentrePostEnabled ? 1 : 0);

  const postViewer = document.getElementById("porchPostViewer");
  if (postViewer) {
    postViewer.innerHTML = `
      <strong>Roof posts:</strong> front ${frontPostCount} (bays ${frontSegments.map(seg => formatFeetInchesFromFeet(seg)).join(", ") || "—"})
      + rear corners ${rearCornerPosts}${sideIntermediatePosts ? ` + side intermediates ${sideIntermediatePosts}` : ""}
      = ${perimeterPostCount} perimeter @ ${formatFeetInchesFromFeet(floorToHeaderUnder)} ·
      front ridge post on header @ ${formatFeetInchesFromFeet(ridgeStubHeight)} ·
      ${state.roofType === "houseAttached"
        ? `tie-back post @ ${formatFeetInchesFromFeet(tieBackHeight)} (BC40Z on deck frame, secured to band board)`
        : rearCentrePostEnabled
          ? `rear ridge post on middle beam @ ${formatFeetInchesFromFeet(ridgeStubHeight)}`
          : "no rear ridge post (ridge bears on middle beam — WC-02)"} ·
      ${layout.type === "deckPorch"
        ? `attached (${layout.side === "left" ? "right" : "left"}) side segments ${attachedSegmentsResolved.map(seg => formatFeetInchesFromFeet(seg)).join(", ")} — door bay ${doorBayFound ? "✓ found" : "⚠ not found (expected ≈" + formatFeetInchesFromFeet(expectedDoorBaySegment) + " centre-to-centre)"}`
        : "no attached side (porch only)"}.`;
  }

  if (doorBayWarning) {
    addNote(
      "Door bay check warning",
      1,
      "warning",
      `Deck+porch setups usually have a door on the attached side, ${formatFeetInchesFromFeet(doorBayInside)} inside-to-inside between posts (segment ≈${formatFeetInchesFromFeet(expectedDoorBaySegment)} centre-to-centre for ${porchPostSize} posts). No matching bay in the attached-side segments (${attachedSegmentsResolved.map(seg => formatFeetInchesFromFeet(seg)).join(", ")}). Enter attached-side segments in 2.4 if a door bay applies.`
    );
  }

  addNote(
    "Porch support layout",
    perimeterPostCount,
    "perimeter posts",
    `Front segments: ${frontSegments.map(seg => formatFeetInchesFromFeet(seg)).join(", ")}. Heights measured above deck floor.`
  );
  if (ridgeStubHeight <= 0.25 && state.rise > 0) {
    addNote(
      "Ridge post warning",
      1,
      "warning",
      `Ridge stub height ${formatFeetInchesFromFeet(ridgeStubHeight)} is very short — check rise vs LVL depth (${formatFeetInchesFromFeet(lvlDepthFt)}).`
    );
  }

  // Cross-checks against the manual deck sections (warnings only).
  const ledgerSections = getLedgerSections();
  const ledgerTotal = ledgerSections.reduce((sum, section) => sum + section.length, 0);
  if (ledgerSections.length && layout.totalWidth > 0 && Math.abs(ledgerTotal - layout.wallPathLength) > 1 / 12) {
    addNote(
      "Layout cross-check warning",
      1,
      "warning",
      `Ledger sections total ${formatFeetInchesFromFeet(ledgerTotal)} but the house-wall path in Step 0 is ${formatFeetInchesFromFeet(layout.wallPathLength)} (main wall + bump face/returns). One of them does not match the plans.`
    );
  }
  if (layout.bumpStraddlesBoundary) {
    addNote(
      "Bump-out at transition",
      1,
      "note",
      "Bump-out straddles the deck/porch boundary; zone projections in Step 0 govern each side."
    );
  }

  // ---- Cut descriptors; pieces over 20 ft sit behind one approval panel. ----
  const descriptors = [];
  const pushCut = (label, size, length, qty, source, options = {}) => {
    if (length > 0 && qty > 0) descriptors.push({ label, size, length, qty, source, options });
  };

  const roofLedgerSize = getValue("roofLedgerSize") || "2x12";
  if (state.roofType === "houseAttached") {
    pushCut("Roof ledger", roofLedgerSize, state.roofLedgerLength, 1, "Porch roof ledger", {
      workPhase: "Porch Roof Ledger", optimizationGroup: "Porch Roof Ledger", delivery: 2, forceSinglePiece: true
    });
  }

  const lvlDepthLabel = state.lvlDepthIn === 11.875 ? "11-7/8" : String(state.lvlDepthIn).replace(".0", "");
  const lvlMaxStock = getNumber("lvlMaxStock") || 20;
  const lvlStockLengths = LVL_STOCK_LENGTHS.filter(length => length <= lvlMaxStock);
  pushCut(
    "LVL ridge beam",
    `1-3/4 x ${lvlDepthLabel} LVL`,
    state.ridgeLength,
    state.lvlPly,
    "Porch LVL ridge beam",
    {
      workPhase: "Porch Roof Ridge", optimizationGroup: "Porch Roof Ridge", delivery: 2,
      materialLabel: `1-3/4" x ${lvlDepthLabel}" LVL`, forceSinglePiece: true,
      packingStockLengths: lvlStockLengths, singleStockLengths: lvlStockLengths
    }
  );

  const leftEdgeProj = layoutProjectionAt(layout, layout.porchStart + 0.001);
  const rightEdgeProj = layoutProjectionAt(layout, Math.max(layout.porchStart, layout.porchEnd - 0.001));
  pushCut("Front header", headerSize, state.porchWidth, headerPly, "Porch front header", {
    workPhase: "Porch Roof Headers", optimizationGroup: "Porch Roof Headers", delivery: 2
  });
  pushCut("Side header (left)", headerSize, leftEdgeProj, headerPly, "Porch side header left", {
    workPhase: "Porch Roof Headers", optimizationGroup: "Porch Roof Headers", delivery: 2
  });
  pushCut("Side header (right)", headerSize, rightEdgeProj, headerPly, "Porch side header right", {
    workPhase: "Porch Roof Headers", optimizationGroup: "Porch Roof Headers", delivery: 2
  });

  if (state.roofType === "freestanding") {
    const middleSize = getValue("middleBeamSize") || "2x8";
    const middlePly = Math.max(1, getNumber("middleBeamPly") || 2);
    pushCut("Middle (rear cross) beam", middleSize, state.porchWidth, middlePly, "Porch middle beam", {
      workPhase: "Porch Roof Headers", optimizationGroup: "Porch Roof Middle Beam", delivery: 2
    });
  }

  const postOptions = {
    workPhase: "Porch Roof Posts", optimizationGroup: "Porch Roof Posts", delivery: 2,
    packingStockLengths: postPackingStockLengths
  };
  pushCut("Perimeter roof posts", porchPostSize, floorToHeaderUnder, perimeterPostCount, "Porch perimeter posts", postOptions);
  if (ridgeStubHeight > 0) {
    pushCut("Front ridge post", porchPostSize, ridgeStubHeight, 1, "Porch front ridge post", postOptions);
  }
  if (state.roofType === "houseAttached" && tieBackHeight > 0) {
    pushCut("Tie-back post", porchPostSize, tieBackHeight, 1, "Porch tie-back post", postOptions);
  }
  if (rearCentrePostEnabled && ridgeStubHeight > 0) {
    pushCut("Rear ridge post", porchPostSize, ridgeStubHeight, 1, "Porch rear ridge post", postOptions);
  }

  const rafterOptions = {
    workPhase: "Porch Roof Rafters", optimizationGroup: "Porch Roof Rafters", delivery: 2
  };
  const mainRafterQty = Math.max(0, state.commonRafters - state.reducedRafterQty);
  pushCut("Rafters", getValue("rafterSize") || "2x8", state.rafterCutLength, mainRafterQty + state.bargeQty, "Porch rafters", rafterOptions);
  if (state.reducedRafterQty > 0) {
    pushCut("Rafters (stepped bump edge)", getValue("rafterSize") || "2x8", state.reducedRafterCutLength, state.reducedRafterQty, "Porch rafters stepped", rafterOptions);
  }

  const fasciaIncluded = getValue("roofFasciaScope") === "include";
  if (fasciaIncluded) {
    const bargeLength = state.lineLength + state.tailLength;
    const eaveLength = state.bearingLength + state.gableOverhang;
    const fasciaSize = getValue("rafterSize") || "2x8";
    pushCut("Roof fascia (barge)", fasciaSize, bargeLength, 2, "Porch roof fascia barge", {
      workPhase: "Porch Roof Fascia", optimizationGroup: "Porch Roof Fascia", delivery: 2
    });
    pushCut("Roof fascia (eave)", fasciaSize, eaveLength, 2, "Porch roof fascia eave", {
      workPhase: "Porch Roof Fascia", optimizationGroup: "Porch Roof Fascia", delivery: 2
    });
  }

  if (document.getElementById("gableInfillEnabled")?.checked && state.porchWidth > 0 && state.rise > 0) {
    const infillSpacing = state.spacing;
    const studCount = Math.max(0, Math.floor((state.porchWidth * 12) / infillSpacing) - 1);
    for (let i = 1; i <= studCount; i++) {
      const xFromCentre = Math.abs((i * infillSpacing) / 12 - state.run);
      const height = Math.max(0.25, state.rise * (1 - xFromCentre / Math.max(state.run, 0.01)));
      pushCut("Gable infill stud", "2x4", height, 1, "Porch gable infill stud", {
        workPhase: "Porch Roof Gable", optimizationGroup: "Porch Roof Gable", delivery: 2
      });
    }
  }

  const longPieces = descriptors.filter(descriptor => descriptor.length > 20);
  currentPorchLongSignature = JSON.stringify(longPieces.map(piece => ({
    label: piece.label, inches: feetToInchesTotal(piece.length), qty: piece.qty
  })));
  const longApproved = !longPieces.length
    || approvedPorchSignatures.long === currentPorchLongSignature;
  renderPorchApprovalPanel(longPieces, longApproved);

  descriptors.forEach(descriptor => {
    if (descriptor.length > 20 && !longApproved) return;
    const { forceSinglePiece, ...cutOptions } = descriptor.options;
    addCut(
      cuts,
      descriptor.size,
      descriptor.length,
      descriptor.qty,
      descriptor.source,
      Boolean(forceSinglePiece),
      cutOptions
    );
  });
  if (longPieces.length && !longApproved) {
    addNote(
      "Porch long pieces pending approval",
      longPieces.length,
      "note",
      `${longPieces.map(piece => `${piece.label} ${formatFeetInchesFromFeet(piece.length)}`).join(" · ")} excluded until approved in 2.6.`
    );
  }

  // ---- Roof ledger hardware (house-attached only) ----
  if (state.roofType === "houseAttached") {
    const roofLagSpacing = getNumber("roofLagSpacingInches") || 12;
    const lagQty = calculateLagHardwareForLedger(state.roofLedgerLength, roofLagSpacing);
    addHardware(`1/2" x 5" Galvanized Hex Lag Bolt`, lagQty, "pcs",
      `Roof ledger ${formatFeetInchesFromFeet(state.roofLedgerLength)}: 1 every ${roofLagSpacing} inches + 2 end fasteners per segment.`);
    addHardware(`1/2" Galvanized Washer`, lagQty, "pcs", "One washer per roof ledger lag screw.");
    const zQty = calculateZFlashingPieces(state.roofLedgerLength);
    addItem(items, "PVC/Vinyl", `8' Z flashing`, zQty, "pieces",
      `Covers ${formatFeetInchesFromFeet(state.roofLedgerLength)} of roof ledger.`, D2);
  }

  // ---- Rafter hardware ----
  if (state.totalRafters > 0) {
    const lruNailsPerRafter = PORCH_NAIL_DEFAULTS.lru28zHeaderNails + PORCH_NAIL_DEFAULTS.lru28zJoistNails;
    addHardware("Simpson LRU28Z Rafter Hanger", state.totalRafters, "pcs",
      `At LVL ridge beam, one per rafter (${state.lvlPly}-ply ridge). Nail count is a WC-05 default.`);
    addHardware(`3" connector nails`, state.totalRafters * lruNailsPerRafter, "pcs",
      `LRU28Z: ${PORCH_NAIL_DEFAULTS.lru28zHeaderNails} header + ${PORCH_NAIL_DEFAULTS.lru28zJoistNails} joist nails each (WC-05 default; 0.148" x 3").`);
    addHardware("Simpson H1Z Hurricane Tie", state.totalRafters, "pcs",
      "At header, one per rafter foot (WC-05 default fasteners).");
    addHardware(`1.5" connector nails`, state.totalRafters * PORCH_NAIL_DEFAULTS.h1zNailsEach, "pcs",
      `H1Z: ${PORCH_NAIL_DEFAULTS.h1zNailsEach} x 8d common nails each (6 rafter + 4 plate).`);
  }

  // ---- Post hardware ----
  const strapPostCount = perimeterPostCount + (state.roofType === "houseAttached" ? 1 : 0);
  if (strapPostCount > 0) {
    addHardware("Simpson MSTA15Z Strap Tie", strapPostCount * 2, "pcs",
      "One strap at each end (top and bottom) of each perimeter/tie-back post.");
    addHardware(`2.5" connector nails`, strapPostCount * 2 * PORCH_NAIL_DEFAULTS.msta15zNailsEach, "pcs",
      `MSTA15Z: ${PORCH_NAIL_DEFAULTS.msta15zNailsEach} x 0.148" x 2-1/2" nails each (WC-05 default).`);
  }
  if (deckBearingPosts > 0) {
    addHardware("Simpson BC40Z Post Base", deckBearingPosts, "pcs",
      "Post base on deck frame, one per deck-bearing roof post.");
    addHardware(`16d common nails`, deckBearingPosts * PORCH_NAIL_DEFAULTS.bc40zNailsEach, "pcs",
      `BC40Z: 16d HDG nails, fill all holes — default ${PORCH_NAIL_DEFAULTS.bc40zNailsEach} per base (WC-05 verify).`);
  }
  if (ridgePostConnections > 0) {
    addHardware("Simpson LPC4Z Post Cap", ridgePostConnections, "pairs",
      "Ridge post tops (LPC installs in pairs; one pair per ridge-post connection).");
    addHardware(`1.5" connector nails`, ridgePostConnections * PORCH_NAIL_DEFAULTS.lpc4zNailsPerConnection, "pcs",
      `LPC4Z: ${PORCH_NAIL_DEFAULTS.lpc4zNailsPerConnection} fasteners per connection (WC-05 default).`);
  }
  if (perimeterPostCount > 0) {
    addItem(items, "PVC/Vinyl", `4x4 Vinyl Post Sleeve`, perimeterPostCount, "pieces",
      "White vinyl sleeve over perimeter roof posts (per material schedule).", D2);
  }

  // ---- Fascia screws (only when fascia is in our scope, WC-01) ----
  if (fasciaIncluded) {
    const fasciaLf = 2 * (state.lineLength + state.tailLength)
      + 2 * (state.bearingLength + state.gableOverhang);
    const fasciaScrews = Math.ceil((fasciaLf * 12) / 12) * 2;
    addHardware(`#8 x 2" Fascia Screws`, fasciaScrews, "pcs",
      `Roof fascia: 2 screws every 12" over ${formatFeetInchesFromFeet(fasciaLf)} (barge + eaves).`);
  }

  const excluded = state.roofType === "houseAttached"
    ? "Roof sheathing OSB/T1-11 (incl. exposed ceiling layer), tie-back T1-11 finish, screens/screen framing, underlayment, shingles/metal, gutters, house tie-in flashing beyond ledger Z-flashing."
    : "Roof sheathing OSB/T1-11 (incl. exposed ceiling layer), screens/screen framing, underlayment, shingles/metal, gutters.";
  addNote(
    "Crew-supplied / excluded (reference only)",
    1,
    "note",
    excluded + (fasciaIncluded
      ? " Roof fascia is included in Delivery 2 per WC-01 toggle."
      : " Roof fascia is crew-supplied per WC-01.")
  );

  const unconfirmed = getWarningCardDefs(layout, state)
    .filter(def => !warningConfirmed[def.id])
    .map(def => def.title);
  if (unconfirmed.length) {
    addNote(
      "Assumed defaults in use — verify (warning cards)",
      1,
      "note",
      `Unconfirmed: ${unconfirmed.join("; ")}. See warning cards in Category 2.`
    );
  }
}

function getWarningCardDefs(layout, state) {
  const defs = [];
  if (!layout || layout.type === "open") return defs;

  const fasciaScope = getValue("roofFasciaScope") || "crew";
  defs.push({
    id: "WC-01",
    title: "Roof fascia scope",
    defaultText: fasciaScope === "include"
      ? "Roof fascia IS included in Delivery 2 (barge + eaves at rafter tails)."
      : "Roof fascia is NOT in our deliveries — the roofing/gutter crew supplies it. We supply framing only.",
    why: "Assumed from the framing-only scope. Fascia is often crew scope but varies by contract — tell us if it is ours.",
    controlHtml: `
      <label>Roof fascia:
        <select id="wcFasciaScope" onchange="setWarningControl('WC-01', 'fascia', this.value)">
          <option value="crew" ${fasciaScope !== "include" ? "selected" : ""}>Crew-supplied (default)</option>
          <option value="include" ${fasciaScope === "include" ? "selected" : ""}>Include in Delivery 2</option>
        </select>
      </label>`
  });

  if (state && state.roofType === "freestanding") {
    const rearPost = Boolean(document.getElementById("rearCentrePostEnabled")?.checked);
    defs.push({
      id: "WC-02",
      title: "Freestanding middle beam",
      defaultText: rearPost
        ? "The rear ridge end is carried by a post standing on the middle (rear cross) beam between the rear posts."
        : "The rear ridge end bears directly on the middle beam (no rear centre post).",
      why: "Assumed arrangement for a roof with no house ledger: side beams on posts plus a middle beam pointing the load back to the posts.",
      controlHtml: `
        <label class="checkbox-label">
          <input type="checkbox" id="wcRearCentrePost" ${rearPost ? "checked" : ""}
            onchange="setWarningControl('WC-02', 'rearPost', this.checked)">
          Rear ridge post on middle beam
        </label>`
    });
  }

  if (state && state.roofType === "houseAttached") {
    defs.push({
      id: "WC-03",
      title: "Tie-back post base",
      defaultText: "The tie-back post bears on the deck frame with a BC40Z base and is secured to the house band board.",
      why: "Both conditions are called out on the example plans (A2/A3). The post must land on a beam or blocking — check at layout.",
      controlHtml: ""
    });
  }

  const lvlMax = getNumber("lvlMaxStock") || 20;
  defs.push({
    id: "WC-04",
    title: "LVL stock lengths",
    defaultText: `LVL is stocked in even lengths up to ${lvlMax}' (8'–20' + 24' list). Ridge pieces over ${lvlMax}' splice with approval in 2.6.`,
    why: "Supplier-listed stock for 1-3/4\" LVL. Tell us if your yard stocks different lengths.",
    controlHtml: `
      <label>Max stocked LVL:
        <select id="wcLvlMaxStock" onchange="setWarningControl('WC-04', 'lvlMax', this.value)">
          ${[16, 18, 20, 24].map(len => `<option value="${len}" ${len === lvlMax ? "selected" : ""}>${len}'</option>`).join("")}
        </select>
      </label>`
  });

  defs.push({
    id: "WC-05",
    title: "Connector nail counts",
    defaultText: "Nail counts are catalog defaults: LRU28Z 6 header + 5 joist, H1Z 10, MSTA15Z 12, BC40Z 16d fill-holes, LPC 16 per connection.",
    why: "Sourced from Simpson catalog tables/listings. Verify against the current Simpson catalog before ordering.",
    controlHtml: ""
  });

  if (layout.porchOffset > 0) {
    const attachedSide = layout.type === "deckPorch"
      ? (layout.side === "left" ? "right" : "left")
      : "none (porch only)";
    defs.push({
      id: "WC-08",
      title: "Offset porch (air gap)",
      defaultText: `Porch rear is offset ${formatFeetInchesFromFeet(layout.porchOffset)} from the house wall. The roof is freestanding (no house ledger) and the porch attaches to the open deck on its ${attachedSide} side.`,
      why: "Assumed from the air-gap layout: porch depth is measured from its rear line, and the attached side carries the usual 3' door bay between posts (validated in 2.4).",
      controlHtml: ""
    });
  }

  if (state && state.pitchAssumed) {
    defs.push({
      id: "WC-06",
      title: "Roof pitch not confirmed",
      defaultText: `Pitch in use: ${state.pitch}/12 (${state.pitchSource}). Rafter lengths depend on this value.`,
      why: "Pick the dimensioned slope from the plans in the dropdown in 2.1 (or a custom rise/12). The 6/12 placeholder is only a starting value.",
      controlHtml: ""
    });
  }

  return defs;
}

function warningCardHtml(def) {
  const confirmed = Boolean(warningConfirmed[def.id]);
  if (confirmed) {
    return `
      <div class="warning-card confirmed" id="card-${def.id}">
        <h4>✓ ${escapeHtml(def.id)} — ${escapeHtml(def.title)} confirmed</h4>
        <label class="checkbox-label" style="display:inline-flex;">
          <input type="checkbox" id="wcConfirm_${def.id}" checked onchange="setWarningConfirmed('${def.id}')"> Confirmed
        </label>
      </div>`;
  }
  return `
    <div class="warning-card" id="card-${def.id}">
      <h4>⚠ ${escapeHtml(def.id)} — ${escapeHtml(def.title)} (assumed default)</h4>
      <p><strong>Default in use:</strong> ${escapeHtml(def.defaultText)}</p>
      <p class="warning-why">${escapeHtml(def.why)}</p>
      <div class="warning-controls">
        ${def.controlHtml}
        <label class="checkbox-label">
          <input type="checkbox" id="wcConfirm_${def.id}" ${confirmed ? "checked" : ""} onchange="setWarningConfirmed('${def.id}')"> Confirmed
        </label>
      </div>
    </div>`;
}

function setWarningConfirmed(id) {
  const el = document.getElementById(`wcConfirm_${id}`);
  if (el?.checked) warningConfirmed[id] = true;
  else delete warningConfirmed[id];
  calculate();
}

function setWarningControl(cardId, kind, value) {
  if (kind === "fascia") setInputValue("roofFasciaScope", value);
  if (kind === "lvlMax") setInputValue("lvlMaxStock", value);
  if (kind === "rearPost") {
    const el = document.getElementById("rearCentrePostEnabled");
    if (el) el.checked = Boolean(value);
  }
  delete warningConfirmed[cardId];
  calculate();
}

function renderWarningCards(layout, state) {
  const porchContainer = document.getElementById("porchWarningCards");
  const lateralContainer = document.getElementById("lateralWarningCard");

  const defs = getWarningCardDefs(layout, state);
  const unconfirmed = defs.filter(def => !warningConfirmed[def.id]);
  if (porchContainer) {
    porchContainer.innerHTML = layout.type === "open"
      ? ""
      : `${unconfirmed.length > 1 ? `<div class="warning-summary">⚠ ${unconfirmed.length} assumed defaults in use — review the cards below. Non-blocking: the takeoff is complete, but please confirm or change each assumption.</div>` : ""}
         ${defs.map(warningCardHtml).join("")}`;
  }

  if (lateralContainer) {
    const latEl = document.getElementById("lateralTiesEnabled");
    if (!latEl?.checked) {
      lateralContainer.innerHTML = "";
    } else {
      const load = getNumber("lateralLoadLb") || 3000;
      const tieType = getValue("lateralTieType") || "dtt1z";
      let text;
      if (tieType === "engineer") {
        text = `Engineer-specified lateral ties: ${Math.max(1, getNumber("lateralManualQty") || 1)} x ${getValue("lateralManualModel") || "specified model"} for ${load} lb.`;
      } else {
        const spec = LATERAL_TIE_RATINGS[tieType] || LATERAL_TIE_RATINGS.dtt1z;
        const qty = Math.max(1, Math.ceil(load / spec.ratingLb));
        text = `${load} lb deck-ledger lateral ties: ${qty} x ${spec.model} (${spec.ratingLb} lb ea).` +
          (tieType === "dtt2z" ? " DTT2Z needs an unfinished ceiling and access inside the home." : "");
      }
      const def = {
        id: "WC-07",
        title: "Deck ledger lateral ties",
        defaultText: text,
        why: "3,000 lb total unless an engineer specs otherwise (IRC deck lateral connections). Change in the settings above.",
        controlHtml: ""
      };
      lateralContainer.innerHTML = warningCardHtml(def);
    }
  }
}

function applyRecommendedDefaults() {
  setInputValue("lagSpacingInches", "12");
  const latEl = document.getElementById("lateralTiesEnabled");
  if (latEl) latEl.checked = true;
  setInputValue("lateralLoadLb", "3000");
  setInputValue("lateralTieType", "dtt1z");

  document.querySelectorAll('[id^="beamPostConnection_"]').forEach(el => { el.value = "through"; });
  document.querySelectorAll('[id^="joistSpacing_"]').forEach(el => {
    if (Array.from(el.options).some(option => option.value === "12")) el.value = "12";
  });

  setRadioChecked("roofTypeHouse");
  setInputValue("rafterSize", "2x8");
  setInputValue("rafterSpacingInches", "16");
  setInputValue("roofLedgerSize", "2x12");
  setInputValue("roofLagSpacingInches", "12");
  setInputValue("lvlSize", "11.875");
  setInputValue("lvlPly", "2");
  setInputValue("lvlMaxStock", "20");
  setInputValue("headerSize", "2x8");
  setInputValue("headerPly", "2");
  setInputValue("floorToHeaderUnderFt", "6");
  setInputValue("floorToHeaderUnderIn", "6");
  setInputValue("middleBeamSize", "2x8");
  setInputValue("middleBeamPly", "2");
  setInputValue("roofFasciaScope", "crew");
  calculate();
}

function calculate() {
  const items = [];
  const cuts = [];
  const sectionDetails = [];
  stairTakeoffDebugRows = [];
  const currentLayout = updateLayoutChrome();

  const sections = [
    {
      containerId: "sectionMaterialsLedger",
      calculate: calculateLedger
    },
    {
      containerId: "sectionMaterialsRimJoists",
      calculate: calculateRimJoists
    },
    {
      containerId: "sectionMaterialsJoists",
      calculate: calculateJoists
    },
    {
      containerId: "sectionMaterialsBeams",
      calculate: calculateBeams
    },
    {
      containerId: "sectionMaterialsSupportPosts",
      calculate: calculateSupportPosts
    },
    {
      containerId: "sectionMaterialsCompositeDecking",
      calculate: calculateCompositeDecking
    },
    {
      containerId: "sectionMaterialsFascia",
      calculate: calculateFascia
    },
    {
      containerId: "sectionMaterialsRailing",
      calculate: calculateVinylRailing
    },
    {
      containerId: "sectionMaterialsStairs",
      calculate: calculateStairs
    },
    {
      containerId: "sectionMaterialsPorchRoof",
      calculate: calculatePorchRoof
    }
  ];

  sections.forEach(section => {
    const sectionItems = [];
    const sectionCuts = [];

    section.calculate(sectionItems, sectionCuts);

    items.push(...sectionItems);
    cuts.push(...sectionCuts);

    sectionDetails.push({
      containerId: section.containerId,
      displayName: getSectionDisplayName(section.containerId),
      items: sectionItems,
      cuts: sectionCuts
    });

    renderSectionMaterialSummary(
      section.containerId,
      sectionItems,
      sectionCuts
    );
  });

  const projectCompositeCuts =
    cuts.filter(isProjectCompositeCut);
  const standardCuts =
    cuts.filter(cut => !isProjectCompositeCut(cut));

  addLumberAllocationsToItems(items, standardCuts);
  renderProjectMaterialOptimization(projectCompositeCuts);
  addApprovedProjectOptimizationToItems(
    items,
    projectCompositeCuts
  );

  renderStairDebug(stairTakeoffDebugRows);
  renderWarningCards(currentLayout, lastPorchState);
  renderResults(items, sectionDetails);
  scheduleProjectAutosave();
}

function inferHardwareSubcategory(itemName = "") {
  const text = String(itemName).toLowerCase();
  if (text.includes("lag bolt") || text.includes("washer") || text.includes("hex nut")) {
    return "Lag Bolts, Washers & Nuts";
  }
  if (text.includes("nail") || text.includes("screw") || text.includes("cortex") || text.includes("plug")) {
    return "Nails, Screws & Plugs";
  }
  return "Hangers & Other Connectors";
}

function inferPvcVinylSubcategory(itemName = "") {
  const text = String(itemName).toLowerCase();

  if (
    text.includes("rail kit") ||
    text.includes("angled stair rail") ||
    text.includes("level vinyl rail") ||
    text.includes("post sleeve") ||
    text.includes("post cap") ||
    text.includes("post base") ||
    text.includes("post skirt") ||
    text.includes("bracket pack")
  ) {
    return "Railing";
  }

  if (text.includes("deck fascia")) {
    return "Deck Fascia";
  }

  if (text.includes("fascia")) {
    return "Stair Fascia";
  }

  return "Other PVC / Vinyl";
}

function renderPvcVinylSubsections(rows) {
  const subsectionOrder = [
    "Railing",
    "Deck Fascia",
    "Stair Fascia",
    "Other PVC / Vinyl"
  ];

  let html = "";

  subsectionOrder.forEach(subsection => {
    const matchingRows = rows.filter(
      row => inferPvcVinylSubcategory(row.item) === subsection
    );

    if (!matchingRows.length) return;

    html += `
      <div class="hardware-subsection pvc-vinyl-subsection">
        <h4>${subsection}</h4>
        ${renderTakeoffTable(matchingRows)}
      </div>
    `;
  });

  return html;
}

function consolidateItems(items) {
  const bucketOrder = ["Lumber", "Composite Decking", "PVC/Vinyl", "PVC / Composite Trim", "Hardware", "Misc", "Math / Logic", "Waste"];
  const grouped = {};

  bucketOrder.forEach(bucket => grouped[bucket] = {});

  items.forEach(item => {
    const bucket = item.bucket || "Misc";
    if (!grouped[bucket]) grouped[bucket] = {};

    const delivery = item.delivery || 1;
    const key = `${delivery}|${item.item}|${item.unit}`;
    if (!grouped[bucket][key]) {
      grouped[bucket][key] = {
        item: item.item,
        qty: 0,
        unit: item.unit,
        delivery,
        notes: []
      };
    }

    const numericQty = Number(item.qty);
    if (!Number.isNaN(numericQty)) {
      grouped[bucket][key].qty += numericQty;
    } else {
      grouped[bucket][key].qty = item.qty;
    }

    if (item.notes) grouped[bucket][key].notes.push(item.notes);
  });

  return { bucketOrder, grouped };
}

function formatQty(qty, unit = "") {
  if (typeof qty === "string") {
    const numericQty = Number(qty);
    if (!Number.isNaN(numericQty) && ["lf", "ft", "length"].includes(unit)) return formatLengthForTakeoff(numericQty);
    return formatTakeoffText(qty);
  }
  if (["lf", "ft", "length"].includes(unit)) return formatLengthForTakeoff(qty);
  if (Number.isInteger(qty)) return qty;
  return qty.toFixed(2);
}

function renderTakeoffTable(rows) {
  let html = `<table>`;
  html += `<tr><th>Item</th><th>Qty</th><th>Unit</th><th>Notes</th></tr>`;

  rows.forEach(row => {
    html += `
      <tr>
        <td>${formatTakeoffText(row.item)}</td>
        <td>${formatQty(row.qty, row.unit)}</td>
        <td>${row.unit}</td>
        <td>${renderTakeoffNotes(row.notes)}</td>
      </tr>
    `;
  });

  html += `</table>`;
  return html;
}

function getSectionDisplayName(containerId) {
  const names = {
    sectionMaterialsLedger: "Ledger",
    sectionMaterialsRimJoists: "Rim Joists",
    sectionMaterialsJoists: "Joists",
    sectionMaterialsBeams: "Beams",
    sectionMaterialsSupportPosts: "Support Posts",
    sectionMaterialsCompositeDecking: "Composite Decking",
    sectionMaterialsFascia: "Deck Fascia",
    sectionMaterialsRailing: "Railing",
    sectionMaterialsStairs: "Stairs",
    sectionMaterialsPorchRoof: "Porch Roof"
  };

  return names[containerId] || containerId;
}

function getApprovalTargetLabel(panel) {
  return (
    panel.querySelector(
      ".approval-table-header h5, h5, h4, strong"
    )?.textContent?.trim() ||
    panel.closest(".framing-card")?.querySelector(
      ".framing-card-header h4, .framing-card-header h5"
    )?.textContent?.trim() ||
    panel.closest(".step-content")?.querySelector("h3")
      ?.textContent?.trim() ||
    "Approval Required"
  );
}

function collectOutstandingApprovals() {
  const approvals = [];
  const seen = new Set();

  document.querySelectorAll(
    ".approval-panel.pending, .approval-status.pending"
  ).forEach(element => {
    const panel = element.classList.contains("approval-panel")
      ? element
      : element.closest(".approval-panel");

    if (!panel || !panel.offsetParent) return;

    const statusText = panel.textContent || "";
    if (
      !/needs approval|not included|excluded until approved|pending approval/i
        .test(statusText)
    ) {
      return;
    }

    if (!panel.id) {
      panel.id = `approval-target-${approvals.length + 1}`;
    }

    const label = getApprovalTargetLabel(panel);
    const sectionName =
      panel.closest(".step-content")
        ?.querySelector("h3")
        ?.textContent?.trim() ||
      "Calculator Section";

    const key = `${sectionName}|${label}|${panel.id}`;
    if (seen.has(key)) return;
    seen.add(key);

    approvals.push({
      sectionName,
      label,
      targetId: panel.id
    });
  });

  return approvals;
}

function renderApprovalStatusSection() {
  const approvals = collectOutstandingApprovals();

  if (!approvals.length) {
    return `
      <section class="takeoff-approval-status takeoff-ready">
        <div>
          <h2>Approval Status</h2>
          <p>All required material and optimization approvals are complete.</p>
        </div>
        <div class="takeoff-approval-count ready">
          READY FOR PURCHASING
        </div>
      </section>
    `;
  }

  const grouped = approvals.reduce((result, approval) => {
    if (!result[approval.sectionName]) {
      result[approval.sectionName] = [];
    }

    result[approval.sectionName].push(approval);
    return result;
  }, {});

  const groupsHtml = Object.entries(grouped)
    .map(([sectionName, sectionApprovals]) => `
      <div class="approval-checklist-group">
        <h3>${escapeHtml(sectionName)}</h3>
        <ul>
          ${sectionApprovals.map(approval => `
            <li>
              <a href="#${approval.targetId}">
                ${escapeHtml(approval.label)}
              </a>
            </li>
          `).join("")}
        </ul>
      </div>
    `)
    .join("");

  return `
    <section class="takeoff-approval-status takeoff-not-ready">
      <div class="approval-status-heading">
        <div>
          <h2>Outstanding Approvals</h2>
          <p>
            These sections are excluded from the purchase totals until approved.
            Select an item to jump to its approval card.
          </p>
        </div>
        <div class="takeoff-approval-count pending">
          ${approvals.length} OUTSTANDING
        </div>
      </div>

      <div class="approval-checklist-grid">
        ${groupsHtml}
      </div>
    </section>
  `;
}

function renderPurchaseBucketGroups(grouped, delivery) {
  const purchaseBuckets = [
    "Lumber",
    "Composite Decking",
    "PVC/Vinyl",
    "PVC / Composite Trim",
    "Hardware",
    "Misc"
  ];

  let html = "";

  purchaseBuckets.forEach(bucket => {
    const rows = Object.values(grouped[bucket] || {})
      .filter(row => (row.delivery || 1) === delivery);
    if (!rows.length) return;

    html += `
      <div class="purchase-summary-group">
        <h3>${bucket}</h3>
    `;

    if (bucket === "PVC/Vinyl") {
      const subsectionOrder = [
        "Railing",
        "Deck Fascia",
        "Stair Fascia",
        "Other PVC / Vinyl"
      ];

      subsectionOrder.forEach(subsection => {
        const matchingRows = rows.filter(
          row => inferPvcVinylSubcategory(row.item) === subsection
        );

        if (!matchingRows.length) return;

        html += `
          <div class="purchase-summary-subsection">
            <h4>${subsection}</h4>
            ${renderPurchaseOnlyTable(matchingRows)}
          </div>
        `;
      });
    } else if (bucket === "Hardware") {
      const subsectionOrder = [
        "Lag Bolts, Washers & Nuts",
        "Nails, Screws & Plugs",
        "Hangers & Other Connectors"
      ];

      subsectionOrder.forEach(subsection => {
        const matchingRows = rows.filter(
          row => inferHardwareSubcategory(row.item) === subsection
        );

        if (!matchingRows.length) return;

        html += `
          <div class="purchase-summary-subsection">
            <h4>${subsection}</h4>
            ${renderPurchaseOnlyTable(matchingRows)}
          </div>
        `;
      });
    } else {
      html += renderPurchaseOnlyTable(rows);
    }

    html += `</div>`;
  });

  return html;
}

function renderPurchaseSummarySplit(grouped) {
  let html = `
    <section class="takeoff-primary-section purchase-summary">
      <div class="takeoff-section-heading">
        <span class="takeoff-section-number">1</span>
        <div>
          <h2>Purchase Summary</h2>
          <p>Consolidated quantities for ordering, split by delivery. Calculation notes are intentionally omitted.</p>
        </div>
      </div>
      <h3 class="delivery-heading">Delivery 1 — Deck, Floor &amp; Finish</h3>
  `;

  html += renderPurchaseBucketGroups(grouped, 1);
  html += `<h3 class="delivery-heading delivery-2-heading">Delivery 2 — Porch Roof Framing</h3>`;
  html += renderPurchaseBucketGroups(grouped, 2);
  html += `</section>`;
  return html;
}

function renderPurchaseSummary(items) {
  const { grouped } = consolidateItems(items);
  if (items.some(item => (item.delivery || 1) === 2)) {
    return renderPurchaseSummarySplit(grouped);
  }
  const purchaseBuckets = [
    "Lumber",
    "Composite Decking",
    "PVC/Vinyl",
    "PVC / Composite Trim",
    "Hardware",
    "Misc"
  ];

  let html = `
    <section class="takeoff-primary-section purchase-summary">
      <div class="takeoff-section-heading">
        <span class="takeoff-section-number">1</span>
        <div>
          <h2>Purchase Summary</h2>
          <p>Consolidated quantities for ordering. Calculation notes are intentionally omitted.</p>
        </div>
      </div>
  `;

  purchaseBuckets.forEach(bucket => {
    const rows = Object.values(grouped[bucket] || {});
    if (!rows.length) return;

    html += `
      <div class="purchase-summary-group">
        <h3>${bucket}</h3>
    `;

    if (bucket === "PVC/Vinyl") {
      const subsectionOrder = [
        "Railing",
        "Deck Fascia",
        "Stair Fascia",
        "Other PVC / Vinyl"
      ];

      subsectionOrder.forEach(subsection => {
        const matchingRows = rows.filter(
          row =>
            inferPvcVinylSubcategory(row.item) === subsection
        );

        if (!matchingRows.length) return;

        html += `
          <div class="purchase-summary-subsection">
            <h4>${subsection}</h4>
            ${renderPurchaseOnlyTable(matchingRows)}
          </div>
        `;
      });
    } else if (bucket === "Hardware") {
      const subsectionOrder = [
        "Lag Bolts, Washers & Nuts",
        "Nails, Screws & Plugs",
        "Hangers & Other Connectors"
      ];

      subsectionOrder.forEach(subsection => {
        const matchingRows = rows.filter(
          row =>
            inferHardwareSubcategory(row.item) === subsection
        );

        if (!matchingRows.length) return;

        html += `
          <div class="purchase-summary-subsection">
            <h4>${subsection}</h4>
            ${renderPurchaseOnlyTable(matchingRows)}
          </div>
        `;
      });
    } else {
      html += renderPurchaseOnlyTable(rows);
    }

    html += `</div>`;
  });

  html += `</section>`;
  return html;
}

function renderPurchaseOnlyTable(rows) {
  let html = `
    <table class="purchase-only-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Unit</th>
        </tr>
      </thead>
      <tbody>
  `;

  rows.forEach(row => {
    html += `
      <tr>
        <td>${formatTakeoffText(row.item)}</td>
        <td>${formatQty(row.qty, row.unit)}</td>
        <td>${row.unit}</td>
      </tr>
    `;
  });

  html += `</tbody></table>`;
  return html;
}

function renderDetailedSectionBreakdown(sectionDetails) {
  let html = `
    <section class="takeoff-primary-section detailed-breakdown">
      <div class="takeoff-section-heading">
        <span class="takeoff-section-number">2</span>
        <div>
          <h2>Detailed Material Breakdown</h2>
          <p>Audit trail organized by calculator module instead of repeating the purchasing categories.</p>
        </div>
      </div>
  `;

  sectionDetails.forEach(section => {
    const materialBuckets = new Set([
      "Lumber",
      "Composite Decking",
      "PVC/Vinyl",
      "PVC / Composite Trim",
      "Hardware",
      "Misc",
      "Math / Logic",
      "Waste"
    ]);

    const materials = section.items
      .filter(item => materialBuckets.has(item.bucket))
      .concat(getLumberMaterialItemsFromCuts(section.cuts));

    if (!materials.length) return;

    const { bucketOrder, grouped } =
      consolidateItems(materials);

    let moduleHtml = "";

    bucketOrder.forEach(bucket => {
      if (!materialBuckets.has(bucket)) return;

      const rows = Object.values(grouped[bucket] || {});
      if (!rows.length) return;

      moduleHtml += `
        <div class="module-material-group">
          <h4>${bucket}</h4>
      `;

      if (bucket === "Hardware") {
        const subcategories = [
          "Lag Bolts, Washers & Nuts",
          "Nails, Screws & Plugs",
          "Hangers & Other Connectors"
        ];

        subcategories.forEach(subcategory => {
          const matchingRows = rows.filter(
            row =>
              inferHardwareSubcategory(row.item) === subcategory
          );

          if (!matchingRows.length) return;

          moduleHtml += `
            <div class="hardware-subsection">
              <h5>${subcategory}</h5>
              ${renderTakeoffTable(matchingRows)}
            </div>
          `;
        });
      } else if (bucket === "PVC/Vinyl") {
        moduleHtml += renderPvcVinylSubsections(rows);
      } else {
        moduleHtml += renderTakeoffTable(rows);
      }

      moduleHtml += `</div>`;
    });

    html += `
      <details class="takeoff-module-breakdown" open>
        <summary>
          <span>${escapeHtml(section.displayName)}</span>
          <span class="module-summary-hint">Detailed quantities and calculation notes</span>
        </summary>
        <div class="takeoff-module-content">
          ${moduleHtml}
        </div>
      </details>
    `;
  });

  html += `</section>`;
  return html;
}

function renderResults(items, sectionDetails = []) {
  const html = [
    renderApprovalStatusSection(),
    renderPurchaseSummary(items),
    renderDetailedSectionBreakdown(sectionDetails)
  ].join("");

  const results = document.getElementById("results");
  if (results) {
    results.innerHTML = html;
  }
}

document.addEventListener("input", event => {
  if (event.target?.matches("[data-defer-calculation='true']")) {
    return;
  }

  if (event.target?.closest("#fasciaRuns")) {
    approvedFasciaStockSignature = null;
  }

  calculate();
});

document.addEventListener("change", event => {
  if (event.target?.matches("[data-defer-calculation='true']")) {
    return;
  }

  if (event.target?.closest("#fasciaRuns")) {
    approvedFasciaStockSignature = null;
  }

  calculate();
});

function setCalculatorSectionCollapsed(stepContent, collapsed) {
  if (!stepContent) return;

  stepContent.classList.toggle("calculator-section-collapsed", collapsed);

  stepContent
    .querySelectorAll(":scope > .section-minimize-control button")
    .forEach(button => {
      button.textContent = collapsed
        ? "Expand Section"
        : "Minimize Section";
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
    });
}

function toggleCalculatorSection(button) {
  const stepContent = button.closest(".step-content");
  if (!stepContent) return;

  setCalculatorSectionCollapsed(
    stepContent,
    !stepContent.classList.contains("calculator-section-collapsed")
  );
}

function createSectionMinimizeControl(position, sectionTitle = "") {
  const control = document.createElement("div");
  control.className = `section-minimize-control section-minimize-control-${position}`;
  control.innerHTML = `
    ${position === "top" ? `<span class="collapsed-section-title">${escapeHtml(sectionTitle)}</span>` : ""}
    <button
      class="section-minimize-btn"
      type="button"
      aria-expanded="true"
      onclick="toggleCalculatorSection(this)"
    >Minimize Section</button>
  `;
  return control;
}

function initializeSectionMinimizeControls() {
  document.querySelectorAll(".step-content").forEach(stepContent => {
    if (stepContent.dataset.minimizeControlsAdded === "yes") return;

    const sectionTitle =
      stepContent.querySelector("h3")?.textContent?.trim() ||
      "Calculator Section";
    const topControl = createSectionMinimizeControl("top", sectionTitle);
    const bottomControl = createSectionMinimizeControl("bottom", sectionTitle);

    stepContent.prepend(topControl);
    stepContent.append(bottomControl);
    stepContent.dataset.minimizeControlsAdded = "yes";
  });
}

const defaultProjectConfiguration = {
  ledgerCondition: "lagged",
  ledgers: [
    {
      length: 24,
      inches: 0,
      size: "2x8",
      type: "standard",
      fireplaceWidthFt: 4,
      fireplaceWidthIn: 0,
      selectedStockKey: "144-144",
      approveMaterial: true
    },
    {
      length: 10,
      inches: 0,
      size: "2x8",
      type: "standard",
      fireplaceWidthFt: 4,
      fireplaceWidthIn: 0
    },
    {
      length: 14,
      inches: 0,
      size: "2x8",
      type: "standard",
      fireplaceWidthFt: 4,
      fireplaceWidthIn: 0
    }
  ],
  rimJoists: [
    {
      length: 24,
      inches: 0,
      size: "2x8",
      position: "front",
      ply: 1,
      selectedStockKey: "216-96",
      approveMaterial: true
    },
    {
      length: 14,
      inches: 0,
      size: "2x8",
      position: "front",
      ply: 2
    }
  ],
  joists: [
    {
      mode: "sistered",
      qty: 24,
      sisteredJoistQty: 24,
      sisteredLength1Ft: 16,
      sisteredLength1In: 0,
      sisteredLength2Ft: 20,
      sisteredLength2In: 0,
      length: 16,
      size: "2x8",
      hurricaneTiesPerJoist: 3,
      hangersPerSisteredJoist: 1,
      beamNailPointsPerJoist: 5
    },
    {
      mode: "manual",
      qty: 2,
      length: 24,
      size: "2x8",
      hurricaneTiesPerJoist: 1,
      beamNailPointsPerJoist: 1,
      selectedStockKey: "144-144",
      approveMaterial: true
    }
  ],
  beams: [
    {
      name: "Beam 1",
      totalFt: 24,
      totalIn: 0,
      size: "2x12",
      ply: 3,
      forceSingle: "no",
      segments: [
        { label: "Cantilever 1", ft: 1, inch: 6 },
        { label: "Span 1", ft: 10, inch: 6 },
        { label: "Span 2", ft: 10, inch: 6 },
        { label: "Cantilever 2", ft: 1, inch: 6 }
      ]
    },
    {
      name: "Beam 2",
      totalFt: 38,
      totalIn: 0,
      size: "2x12",
      ply: 3,
      forceSingle: "no",
      segments: [
        { label: "Cantilever 1", ft: 1, inch: 6 },
        { label: "Span 1", ft: 11, inch: 3 },
        { label: "Span 2", ft: 11, inch: 3 },
        { label: "Span 3", ft: 14, inch: 0 }
      ]
    },
    {
      name: "Beam 3",
      totalFt: 38,
      totalIn: 0,
      size: "2x12",
      ply: 3,
      forceSingle: "no",
      segments: [
        { label: "Cantilever 1", ft: 1, inch: 6 },
        { label: "Span 1", ft: 11, inch: 3 },
        { label: "Span 2", ft: 11, inch: 3 },
        { label: "Span 3", ft: 14, inch: 0 }
      ]
    },
    {
      name: "Beam 4",
      totalFt: 10,
      totalIn: 0,
      size: "2x12",
      ply: 2,
      forceSingle: "yes",
      segments: [
        { label: "Cantilever 1", ft: 1, inch: 6 },
        { label: "Span 1", ft: 7, inch: 0 },
        { label: "Cantilever 2", ft: 1, inch: 6 }
      ]
    },
    {
      name: "Beam 5",
      totalFt: 24,
      totalIn: 0,
      size: "2x12",
      ply: 2,
      forceSingle: "no",
      segments: [
        { label: "Cantilever 1", ft: 1, inch: 6 },
        { label: "Span 1", ft: 7, inch: 0 },
        { label: "Span 2", ft: 7, inch: 0 },
        { label: "Span 3", ft: 7, inch: 0 },
        { label: "Cantilever 2", ft: 1, inch: 6 }
      ]
    },
    {
      name: "Beam 6",
      totalFt: 14,
      totalIn: 0,
      size: "2x12",
      ply: 3,
      forceSingle: "no",
      segments: [
        { label: "Span 1", ft: 7, inch: 0 },
        { label: "Span 2", ft: 7, inch: 0 }
      ]
    }
  ],
  beamSegments: [
    { label: "Cantilever 1", ft: 1, inch: 6 },
    { label: "Span 1", ft: 7, inch: 9 },
    { label: "Span 2", ft: 7, inch: 9 },
    { label: "Cantilever 2", ft: 1, inch: 6 }
  ],
  supportPosts: {
    heightMode: "laser",
    deckHeightFt: 3,
    deckHeightIn: 6,
    deckingThickness: 1,
    joistSize: "2x8",
    laserReferenceFt: 3,
    laserReferenceIn: 1,
    defaultPostSize: "6x6",
    footingDiameter: 20,
    footingBaseDepth: 35,
    bagsPerFooting: 3,
    laserOffsets: {
      "beam-1:post-1": 0,
      "beam-1:post-2": -21,
      "beam-1:post-3": -33,
      "beam-2:post-1": -37,
      "beam-2:post-2": -27,
      "beam-2:post-3": -9,
      "beam-2:post-4": -23,
      "beam-3:post-1": -30,
      "beam-3:post-2": -36,
      "beam-3:post-3": -40,
      "beam-3:post-4": -44,
      "beam-4:post-1": -41,
      "beam-4:post-2": -44,
      "beam-5:post-1": -54,
      "beam-5:post-2": -60,
      "beam-5:post-3": -61,
      "beam-5:post-4": -62,
      "beam-6:post-1": -67,
      "beam-6:post-2": -70,
      "beam-6:post-3": -70
    }
  },
  railingLayout: {
    material: "standardWhiteVinylBlack",
    runs: [
      {
        lines: [
          {
            name: "Run 1 - Line 1",
            sections: 1,
            feet: 3,
            inches: 0,
            startPostType: "terminal",
            endPostType: "topStair",
            endConnectionMode: "new",
            endConnectionName: "Stair 1"
          }
        ]
      },
      {
        lines: [
          {
            name: "Run 2 - Line 1",
            sections: 4,
            feet: 21,
            inches: 0,
            startPostType: "topStair",
            startConnectionMode: "existing",
            startConnectionName: "",
            endPostType: "corner"
          },
          {
            name: "Run 2 - Line 2",
            sections: 4,
            feet: 24,
            inches: 0,
            endPostType: "corner"
          },
          {
            name: "Run 2 - Line 3",
            sections: 1,
            feet: 5,
            inches: 7,
            endPostType: "terminal"
          }
        ]
      }
    ]
  },
  stairs: {
    include: "yes",
    widthFt: 6,
    widthIn: 0,
    totalRiseFt: 4,
    totalRiseIn: 5,
    treadDepth: 10.5,
    maxRiser: 7.75,
    dropStep: true,
    stringerSpacing: 12,
    bottomPostQty: 2,
    boardLayout: "pictureFrame",
    deckBoardWidth: 5.5,
    deckBoardGap: 0.25,
    includeCortexPlugs: "yes",
    standardBoardName: "Trex | Transcend | Spiced Rum",
    standardCortexPerBoard: 10,
    pictureFrameBoardName: "TimberTech Composite | Reserve | Dark Roast",
    fieldBoardName: "TimberTech Composite | Reserve | Antique Leather",
    pictureFrameFrontCortex: 10,
    pictureFrameSideCortex: 4,
    fieldCortexPerBoard: 6,
    addRailing: "yes",
    railedSides: 2,
    adaSideQty: 1,
    adaReturnLength: 4,
    addFascia: "yes",
    fasciaSides: 2
  }
}

function initializeDefaultProject(config = defaultProjectConfiguration) {
  setInputValue("ledgerCondition", config.ledgerCondition);

  const defaultLedgerApprovals = [];

  config.ledgers.forEach(ledger => {
    addLedgerSection(ledger.length, ledger.size, ledger.inches || 0);
    const id = ledgerSectionCounter;
    setInputValue(`ledgerType_${id}`, ledger.type || "standard");
    setInputValue(`ledgerFireplaceWidthFt_${id}`, ledger.fireplaceWidthFt || 4);
    setInputValue(`ledgerFireplaceWidthIn_${id}`, ledger.fireplaceWidthIn || 0);
    toggleLedgerType(id);

    if (ledger.selectedStockKey) {
      selectedLedgerStockOptions[id] = ledger.selectedStockKey;
    }
    if (ledger.approveMaterial) {
      defaultLedgerApprovals.push(id);
    }
  });
  const defaultRimJoistApprovals = [];

  config.rimJoists.forEach(rim => {
    addRimJoistSection(
      rim.length,
      rim.size || "2x8",
      rim.position || "front",
      rim.inches || 0,
      rim.ply || 1
    );

    const id = rimJoistSectionCounter;
    if (rim.selectedStockKey) {
      selectedRimJoistStockOptions[id] = rim.selectedStockKey;
    }
    if (rim.approveMaterial) {
      defaultRimJoistApprovals.push(id);
    }
  });

  const defaultJoistApprovals = [];

  config.joists.forEach(joist => {
    addJoistSection(16, joist.length, joist.size);
    const id = joistSectionCounter;
    setInputValue(`joistMode_${id}`, joist.mode);
    toggleJoistMode(id);
    setInputValue(`manualJoistQty_${id}`, joist.qty);
    setInputValue(`joistLength_${id}`, joist.length);
    setInputValue(`joistSize_${id}`, joist.size);
    setInputValue(`hurricaneTiesPerJoist_${id}`, joist.hurricaneTiesPerJoist);
    setInputValue(`beamNailPointsPerJoist_${id}`, joist.beamNailPointsPerJoist);

    if (joist.mode === "sistered") {
      setInputValue(`sisteredJoistQty_${id}`, joist.sisteredJoistQty || joist.qty || 1);
      setInputValue(`sisteredJoistLength1Ft_${id}`, joist.sisteredLength1Ft || joist.length || 12);
      setInputValue(`sisteredJoistLength1In_${id}`, joist.sisteredLength1In || 0);
      setInputValue(`sisteredJoistLength2Ft_${id}`, joist.sisteredLength2Ft || joist.length || 12);
      setInputValue(`sisteredJoistLength2In_${id}`, joist.sisteredLength2In || 0);
      setInputValue(`hangersPerSisteredJoist_${id}`, joist.hangersPerSisteredJoist || 1);
      toggleJoistMode(id);
    }

    if (joist.selectedStockKey) {
      selectedJoistStockOptions[getJoistStockPlanKey(id, "standard")] = joist.selectedStockKey;
    }
    if (joist.approveMaterial) {
      defaultJoistApprovals.push({
        id,
        memberKey: "standard"
      });
    }
  });

  config.beams.forEach(beam => {
    addBeamSection(beam.totalFt, beam.totalIn, beam.size, beam.ply);
    const id = beamSectionCounter;
    const beamSegments = beam.segments || config.beamSegments || [];

    setInputValue(`beamName_${id}`, beam.name);
    setInputValue(`beamForceSingle_${id}`, beam.forceSingle);
    setInputValue(`beamSegmentCount_${id}`, beamSegments.length || 1);
    renderBeamSegmentInputs(id);

    beamSegments.forEach((segment, index) => {
      const segmentNumber = index + 1;
      setInputValue(`beamSegmentLabel_${id}_${segmentNumber}`, segment.label);
      setInputValue(`beamSegmentFt_${id}_${segmentNumber}`, segment.ft);
      setInputValue(`beamSegmentIn_${id}_${segmentNumber}`, segment.inch);
    });
  });

  setInputValue("postHeightMode", config.supportPosts.heightMode || "static");
  setInputValue("postDeckHeightFt", config.supportPosts.deckHeightFt);
  setInputValue("postDeckHeightIn", config.supportPosts.deckHeightIn);
  setInputValue("postDeckingThickness", config.supportPosts.deckingThickness);
  setInputValue("postJoistSize", config.supportPosts.joistSize);
  setInputValue("postLaserReferenceFt", config.supportPosts.laserReferenceFt || 3);
  setInputValue("postLaserReferenceIn", config.supportPosts.laserReferenceIn || 1);
  setInputValue("defaultPostSize", config.supportPosts.defaultPostSize);
  setInputValue("postFootingDiameter", config.supportPosts.footingDiameter);
  setInputValue("postFootingBaseDepth", config.supportPosts.footingBaseDepth);
  setInputValue("postBagsPerFooting", config.supportPosts.bagsPerFooting);

  Object.keys(supportPostLaserOffsets).forEach(key => {
    delete supportPostLaserOffsets[key];
  });

  Object.entries(config.supportPosts.laserOffsets || {}).forEach(([key, value]) => {
    supportPostLaserOffsets[key] = Number(value) || 0;
  });

  togglePostHeightMode();

  setInputValue("railingMaterial", config.railingLayout?.material || "standardWhiteVinylWhite");
  toggleRailingMaterial();

  const defaultRailingLinesToApprove = [];

  (config.railingLayout?.runs || []).forEach(run => {
    addRailingRun();
    const createdRunId = railingRunCounter;
    let lineRows = Array.from(document.querySelectorAll(`[data-card-type="railingLine"][data-run-id="${createdRunId}"]`));

    while (lineRows.length < (run.lines || []).length) {
      addRailingLineToRun(createdRunId);
      lineRows = Array.from(document.querySelectorAll(`[data-card-type="railingLine"][data-run-id="${createdRunId}"]`));
    }

    if ((run.lines || []).length === 0) {
      lineRows.forEach(row => row.remove());
      return;
    }

    (run.lines || []).forEach((line, index) => {
      const row = lineRows[index];
      if (!row) return;
      const lineId = row.dataset.lineId;

      setInputValue(`railLineName_${lineId}`, line.name || String(lineId));
      setInputValue(`railSectionQty_${lineId}`, line.sections || 1);
      setInputValue(`railOverallFt_${lineId}`, line.feet || 0);
      setInputValue(`railOverallIn_${lineId}`, line.inches || 0);

      if (index === 0) {
        setInputValue(`railStartPostType_${lineId}`, line.startPostType || "terminal");
        toggleRailConnectionName(lineId, "Start");

        if (isNamedConnectionPostType(line.startPostType)) {
          setInputValue(`railStartConnectionMode_${lineId}`, line.startConnectionMode || "new");
          toggleRailConnectionMode(lineId, "Start", line.startConnectionMode || "new", false);

          if ((line.startConnectionMode || "new") === "existing") {
            refreshConnectionNameSelectors();
            setInputValue(`railStartExistingConnection_${lineId}`, line.startConnectionName || "");
          } else {
            setInputValue(`railStartNewConnectionName_${lineId}`, line.startConnectionName || "");
          }
        }
      }

      setInputValue(`railEndPostType_${lineId}`, line.endPostType || "terminal");
      toggleRailConnectionName(lineId, "End");

      if (isNamedConnectionPostType(line.endPostType)) {
        setInputValue(`railEndConnectionMode_${lineId}`, line.endConnectionMode || "new");
        toggleRailConnectionMode(lineId, "End", line.endConnectionMode || "new", false);

        if ((line.endConnectionMode || "new") === "existing") {
          refreshConnectionNameSelectors();
          setInputValue(`railEndExistingConnection_${lineId}`, line.endConnectionName || "");
        } else {
          setInputValue(`railEndNewConnectionName_${lineId}`, line.endConnectionName || "");
        }
      }

      if (line.approveSplit) defaultRailingLinesToApprove.push(lineId);
      refreshConnectionNameSelectors();
    });
  });

  refreshConnectionNameSelectors();
  refreshRailingRunDisplayNames();

  // Reapply any "use existing" defaults after all named connections exist.
  (config.railingLayout?.runs || []).forEach((run, runIndex) => {
    const runCard = Array.from(document.querySelectorAll('[data-card-type="railingRun"]'))[runIndex];
    if (!runCard) return;
    const rows = Array.from(runCard.querySelectorAll('[data-card-type="railingLine"]'));
    (run.lines || []).forEach((line, lineIndex) => {
      const lineId = rows[lineIndex]?.dataset.lineId;
      if (!lineId) return;
      if (lineIndex === 0 && line.startConnectionMode === "existing") {
        setInputValue(`railStartExistingConnection_${lineId}`, line.startConnectionName || "");
      }
      if (line.endConnectionMode === "existing") {
        setInputValue(`railEndExistingConnection_${lineId}`, line.endConnectionName || "");
      }
    });
  });

  setInputValue("stairInclude", config.stairs.include);
  setInputValue("stairWidthFt", config.stairs.widthFt);
  setInputValue("stairWidthIn", config.stairs.widthIn);
  setInputValue("stairTotalRiseFt", config.stairs.totalRiseFt);
  setInputValue("stairTotalRiseIn", config.stairs.totalRiseIn);
  setInputValue("stairTreadDepth", config.stairs.treadDepth);
  setInputValue("stairMaxRiser", config.stairs.maxRiser);
  const dropStep = document.getElementById("stairDropStep");
  if (dropStep) dropStep.checked = Boolean(config.stairs.dropStep);
  setInputValue("stairStringerSpacing", config.stairs.stringerSpacing);
  setInputValue("stairBottomPostQty", config.stairs.bottomPostQty);
  setInputValue("stairBoardLayout", config.stairs.boardLayout || "pictureFrame");
  setInputValue("stairDeckBoardWidth", config.stairs.deckBoardWidth);
  setInputValue("stairDeckBoardGap", config.stairs.deckBoardGap);
  setInputValue("stairIncludeCortexPlugs", config.stairs.includeCortexPlugs);
  setInputValue("stairStandardBoardName", config.stairs.standardBoardName);
  setInputValue("stairStandardCortexPerBoard", config.stairs.standardCortexPerBoard);
  setInputValue("stairPictureFrameBoardName", config.stairs.pictureFrameBoardName);
  setInputValue("stairFieldBoardName", config.stairs.fieldBoardName);
  setInputValue("stairPictureFrameFrontCortex", config.stairs.pictureFrameFrontCortex);
  setInputValue("stairPictureFrameSideCortex", config.stairs.pictureFrameSideCortex);
  setInputValue("stairFieldCortexPerBoard", config.stairs.fieldCortexPerBoard);
  setInputValue("stairAddRailing", config.stairs.addRailing);
  setInputValue("stairRailedSideQty", config.stairs.railedSides);
  setInputValue("stairAdaSideQty", config.stairs.adaSideQty ?? 1);
  setInputValue("stairAdaReturnLength", config.stairs.adaReturnLength);
  toggleStairBoardLayout();
  setInputValue("stairAddFascia", config.stairs.addFascia);
  setInputValue("stairFasciaSideQty", config.stairs.fasciaSides);

  calculate();

  defaultLedgerApprovals.forEach(id => {
    approveLedgerStockOption(id);
  });

  defaultRimJoistApprovals.forEach(id => {
    approveRimJoistStockOption(id);
  });

  defaultJoistApprovals.forEach(entry => {
    approveJoistStockOption(entry.id, entry.memberKey);
  });

  calculate();

  getBeamSections().forEach(section => {
    const recommendation = optimizeBeamBySegments(section);
    if (recommendation.valid) {
      approvedBeamSignatures[section.id] = createBeamSignature(section, recommendation);
    }
  });

  calculate();

  defaultRailingLinesToApprove.forEach(lineId => {
    const line = getVinylRailLines().find(candidate => String(candidate.id) === String(lineId));
    if (!line) return;
    const recommendation = buildVinylRailSharingRecommendation(line);
    if (recommendation.pairs.length > 0) {
      approvedVinylRailShareSignatures[lineId] = createVinylRailShareSignature(line, recommendation);
    }
  });

  calculate();
}

/* =====================================================================
   Project save / load + takeoff export.
   No external dependencies: persistence uses localStorage (with an
   in-memory fallback) and JSON files; DOCX is a hand-built ZIP of
   WordprocessingML parts; PDF uses the browser print pipeline.
   ===================================================================== */

const PROJECT_LIBRARY_KEY = "deckTakeoff.projects.v1";
const PROJECT_AUTOSAVE_KEY = "deckTakeoff.autosave.v1";
const PROJECT_FORMAT = "deck-takeoff-project";
const PROJECT_FORMAT_VERSION = 2;

let currentProjectName = "";
let projectAutosaveTimer = null;
let projectRestoring = false;
let projectStartupStatusMessage = null;

// App folder (File System Access API): projects are written to its
// "data" subfolder and takeoff exports to its "export" subfolder.
const PROJECT_FOLDER_DB = "deckTakeoffFolders";
const PROJECT_DATA_FOLDER = "data";
const PROJECT_EXPORT_FOLDER = "export";
let appFolderHandle = null;
let dataFolderProjectNames = [];
let appFolderPromptDeclined = false;
const projectMemoryStore = {};
const projectMemoryKeys = new Set();

function projectStorageGet(key) {
  if (projectMemoryKeys.has(key) && Object.prototype.hasOwnProperty.call(projectMemoryStore, key)) {
    return projectMemoryStore[key];
  }
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return Object.prototype.hasOwnProperty.call(projectMemoryStore, key) ? projectMemoryStore[key] : null;
  }
}

function projectStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    projectMemoryStore[key] = value;
    projectMemoryKeys.add(key);
    return false;
  }
}

function projectStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    /* ignore */
  }
  delete projectMemoryStore[key];
  projectMemoryKeys.delete(key);
}

function clearObjectState(target) {
  Object.keys(target).forEach(key => delete target[key]);
}

function replaceObjectState(target, source) {
  clearObjectState(target);
  if (source && typeof source === "object") {
    Object.assign(target, source);
  }
}

function sanitizeFileName(name) {
  const clean = String(name || "")
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\.+/, "")
    .replace(/\.+$/, "");
  return clean || "deck-takeoff";
}

function setProjectStatus(message, isError) {
  const el = document.getElementById("projectStatus");
  if (!el) return;
  el.textContent = message || "";
  el.classList.toggle("project-status-error", Boolean(isError));
}

function computeTakeoffFingerprint() {
  const el = document.getElementById("results");
  if (!el) return "";
  const text = el.textContent.replace(/\s+/g, " ").trim();
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function captureProjectFields() {
  const fields = {};
  document.querySelectorAll("input[id], select[id], textarea[id]").forEach(el => {
    if (el.closest("#projectBar")) return;
    if (el.closest("#results")) return;
    if (el.type === "file") return;
    if (el.type === "checkbox" || el.type === "radio") {
      fields[el.id] = { checked: Boolean(el.checked) };
    } else {
      fields[el.id] = { value: el.value };
    }
  });
  return fields;
}

function captureCardIds(type) {
  return Array.from(document.querySelectorAll(`[data-card-type="${type}"]`))
    .map(card => Number(card.dataset.cardId))
    .filter(id => Number.isFinite(id));
}

function captureProjectState() {
  const railingRuns = Array.from(document.querySelectorAll('[data-card-type="railingRun"]'))
    .map(run => ({
      runId: Number(run.dataset.runId),
      lineIds: Array.from(run.querySelectorAll('[data-card-type="railingLine"]'))
        .map(row => Number(row.dataset.lineId))
        .filter(id => Number.isFinite(id))
    }));

  return {
    format: PROJECT_FORMAT,
    version: PROJECT_FORMAT_VERSION,
    name: currentProjectName || "",
    savedAt: new Date().toISOString(),
    fields: captureProjectFields(),
    cards: {
      ledger: captureCardIds("ledger"),
      rimJoist: captureCardIds("rimJoist"),
      joist: captureCardIds("joist"),
      beam: captureCardIds("beam"),
      miscPostGroup: captureCardIds("miscPostGroup"),
      fasciaRun: captureCardIds("fasciaRun"),
      compositeFieldZone: captureCardIds("compositeFieldZone"),
      compositeAccent: captureCardIds("compositeAccent"),
      compositePictureFrame: captureCardIds("compositePictureFrame"),
      railingRuns
    },
    counters: {
      ledger: ledgerSectionCounter,
      rimJoist: rimJoistSectionCounter,
      joist: joistSectionCounter,
      beam: beamSectionCounter,
      miscPostGroup: miscPostGroupCounter,
      fasciaRun: fasciaRunCounter,
      compositeFieldZone: compositeFieldZoneCounter,
      compositeAccent: compositeAccentSectionCounter,
      compositePictureFrame: compositePictureFrameSectionCounter,
      railingRun: railingRunCounter,
      railingLine: railingLineCounter
    },
    approvals: {
      beam: { ...approvedBeamSignatures },
      rimJoist: { ...approvedRimJoistSignatures },
      selectedRimJoist: { ...selectedRimJoistStockOptions },
      ledger: { ...approvedLedgerSignatures },
      selectedLedger: { ...selectedLedgerStockOptions },
      joist: { ...approvedJoistStockSignatures },
      selectedJoist: { ...selectedJoistStockOptions },
      vinylRailShare: { ...approvedVinylRailShareSignatures },
      projectOptimization: { ...approvedProjectOptimizationSignatures },
      compositeLong: { ...approvedCompositeLongBoardSignatures },
      selectedCompositeLong: { ...selectedCompositeLongBoardOptions },
      fasciaHeight: approvedFasciaHeightSignature,
      fasciaStock: approvedFasciaStockSignature,
      stairRailShare: approvedStairRailShareSignature
    },
    laserOffsets: { ...supportPostLaserOffsets },
    warningConfirmed: { ...warningConfirmed },
    porchApprovals: { ...approvedPorchSignatures },
    stairSharedPostIds: Array.from(connectedSharedStairPostIds),
    takeoffFingerprint: computeTakeoffFingerprint()
  };
}

function validateProjectState(data) {
  if (!data || typeof data !== "object") {
    throw new Error("project data is empty or invalid");
  }
  if (data.format !== PROJECT_FORMAT) {
    throw new Error("this file is not a Deck Takeoff project file");
  }
  if (!data.fields || typeof data.fields !== "object" || !data.cards || typeof data.cards !== "object") {
    throw new Error("project file is missing its input data");
  }
  return data;
}

function applyProjectField(id, field) {
  const el = document.getElementById(id);
  if (!el || !field || typeof field !== "object") return;
  if (Object.prototype.hasOwnProperty.call(field, "checked")) {
    el.checked = Boolean(field.checked);
  } else if (Object.prototype.hasOwnProperty.call(field, "value")) {
    el.value = field.value;
  }
}

function restoreProjectApprovals(data) {
  const approvals = data.approvals || {};
  replaceObjectState(approvedBeamSignatures, approvals.beam);
  replaceObjectState(approvedRimJoistSignatures, approvals.rimJoist);
  replaceObjectState(selectedRimJoistStockOptions, approvals.selectedRimJoist);
  replaceObjectState(approvedLedgerSignatures, approvals.ledger);
  replaceObjectState(selectedLedgerStockOptions, approvals.selectedLedger);
  replaceObjectState(approvedJoistStockSignatures, approvals.joist);
  replaceObjectState(selectedJoistStockOptions, approvals.selectedJoist);
  replaceObjectState(approvedVinylRailShareSignatures, approvals.vinylRailShare);
  replaceObjectState(approvedProjectOptimizationSignatures, approvals.projectOptimization);
  replaceObjectState(approvedCompositeLongBoardSignatures, approvals.compositeLong);
  replaceObjectState(selectedCompositeLongBoardOptions, approvals.selectedCompositeLong);
  approvedFasciaHeightSignature = approvals.fasciaHeight || null;
  approvedFasciaStockSignature = approvals.fasciaStock || null;
  approvedStairRailShareSignature = approvals.stairRailShare || null;
  replaceObjectState(supportPostLaserOffsets, data.laserOffsets);
  replaceObjectState(warningConfirmed, data.warningConfirmed);
  replaceObjectState(approvedPorchSignatures, data.porchApprovals);
  connectedSharedStairPostIds.clear();
  (Array.isArray(data.stairSharedPostIds) ? data.stairSharedPostIds : []).forEach(key => {
    connectedSharedStairPostIds.add(String(key));
  });
}

function resetProjectTransientState() {
  clearObjectState(approvedBeamSignatures);
  clearObjectState(approvedRimJoistSignatures);
  clearObjectState(selectedRimJoistStockOptions);
  clearObjectState(approvedLedgerSignatures);
  clearObjectState(selectedLedgerStockOptions);
  clearObjectState(approvedJoistStockSignatures);
  clearObjectState(selectedJoistStockOptions);
  clearObjectState(approvedVinylRailShareSignatures);
  clearObjectState(approvedProjectOptimizationSignatures);
  clearObjectState(approvedCompositeLongBoardSignatures);
  clearObjectState(selectedCompositeLongBoardOptions);
  approvedFasciaHeightSignature = null;
  approvedFasciaStockSignature = null;
  approvedStairRailShareSignature = null;
  connectedSharedStairPostIds.clear();
  clearObjectState(supportPostLaserOffsets);
  clearObjectState(warningConfirmed);
  clearObjectState(approvedPorchSignatures);
  currentPorchLongSignature = "";
  lastPorchState = null;
}

function restoreProjectState(data) {
  validateProjectState(data);
  projectRestoring = true;
  try {
    resetProjectTransientState();

    [
      "ledgerSections", "rimJoistSections", "joistSections", "beamSections",
      "miscPostGroups", "fasciaRuns", "compositeFieldZones",
      "compositeAccentSections", "compositePictureFrameSections", "railingRuns"
    ].forEach(id => {
      const container = document.getElementById(id);
      if (container) container.innerHTML = "";
    });

    ledgerSectionCounter = 0;
    rimJoistSectionCounter = 0;
    joistSectionCounter = 0;
    beamSectionCounter = 0;
    miscPostGroupCounter = 0;
    fasciaRunCounter = 0;
    compositeFieldZoneCounter = 0;
    compositeAccentSectionCounter = 0;
    compositePictureFrameSectionCounter = 0;
    railingRunCounter = 0;
    railingLineCounter = 0;

    const cards = data.cards || {};
    const fields = data.fields || {};

    // Recreate cards with their ORIGINAL ids. Approval signatures and
    // support-post laser offset keys embed card ids, so preserving the
    // ids is what makes a restored takeoff identical to the saved one.
    (cards.ledger || []).forEach(id => {
      ledgerSectionCounter = Number(id) - 1;
      addLedgerSection();
    });
    (cards.rimJoist || []).forEach(id => {
      rimJoistSectionCounter = Number(id) - 1;
      addRimJoistSection();
    });
    (cards.joist || []).forEach(id => {
      joistSectionCounter = Number(id) - 1;
      addJoistSection();
    });
    (cards.beam || []).forEach(id => {
      beamSectionCounter = Number(id) - 1;
      addBeamSection();
      const segmentCount = fields[`beamSegmentCount_${id}`];
      if (segmentCount && segmentCount.value !== undefined) {
        setInputValue(`beamSegmentCount_${id}`, segmentCount.value);
        renderBeamSegmentInputs(id);
      }
    });
    (cards.miscPostGroup || []).forEach(id => {
      miscPostGroupCounter = Number(id) - 1;
      addMiscPostGroup();
    });
    (cards.fasciaRun || []).forEach(id => {
      fasciaRunCounter = Number(id) - 1;
      addFasciaRun();
    });
    (cards.compositeFieldZone || []).forEach(id => {
      compositeFieldZoneCounter = Number(id) - 1;
      addCompositeFieldZone();
    });
    (cards.compositeAccent || []).forEach(id => {
      compositeAccentSectionCounter = Number(id) - 1;
      addCompositeAccentSection();
    });
    (cards.compositePictureFrame || []).forEach(id => {
      compositePictureFrameSectionCounter = Number(id) - 1;
      addCompositePictureFrameSection();
    });
    (cards.railingRuns || []).forEach(run => {
      const runId = Number(run.runId);
      const lineIds = (Array.isArray(run.lineIds) ? run.lineIds : []).map(Number).filter(Number.isFinite);
      railingRunCounter = runId - 1;
      if (lineIds.length) railingLineCounter = lineIds[0] - 1;
      addRailingRun();
      lineIds.slice(1).forEach(lineId => {
        railingLineCounter = lineId - 1;
        addRailingLineToRun(runId);
      });
      if (!lineIds.length) {
        const firstLine = document.querySelector(`[data-card-type="railingLine"][data-run-id="${runId}"]`);
        if (firstLine) removeRailingLine(Number(firstLine.dataset.lineId));
      }
    });

    const counters = data.counters || {};
    if (counters.ledger !== undefined) ledgerSectionCounter = Number(counters.ledger) || 0;
    if (counters.rimJoist !== undefined) rimJoistSectionCounter = Number(counters.rimJoist) || 0;
    if (counters.joist !== undefined) joistSectionCounter = Number(counters.joist) || 0;
    if (counters.beam !== undefined) beamSectionCounter = Number(counters.beam) || 0;
    if (counters.miscPostGroup !== undefined) miscPostGroupCounter = Number(counters.miscPostGroup) || 0;
    if (counters.fasciaRun !== undefined) fasciaRunCounter = Number(counters.fasciaRun) || 0;
    if (counters.compositeFieldZone !== undefined) compositeFieldZoneCounter = Number(counters.compositeFieldZone) || 0;
    if (counters.compositeAccent !== undefined) compositeAccentSectionCounter = Number(counters.compositeAccent) || 0;
    if (counters.compositePictureFrame !== undefined) compositePictureFrameSectionCounter = Number(counters.compositePictureFrame) || 0;
    if (counters.railingRun !== undefined) railingRunCounter = Number(counters.railingRun) || 0;
    if (counters.railingLine !== undefined) railingLineCounter = Number(counters.railingLine) || 0;

    Object.entries(fields).forEach(([id, field]) => applyProjectField(id, field));

    // "Use existing connection" selects only gain their options after the
    // connection names themselves have been restored, so reapply them.
    refreshConnectionNameSelectors();
    Object.keys(fields)
      .filter(id => id.includes("ExistingConnection_"))
      .forEach(id => applyProjectField(id, fields[id]));

    refreshBeamSectionDisplayNames();
    refreshRailingRunDisplayNames();

    (cards.ledger || []).forEach(id => toggleLedgerType(id));
    (cards.joist || []).forEach(id => toggleJoistMode(id));
    togglePostHeightMode();
    toggleSquareEdgeAvailability();
    toggleFasciaJoistSource();

    // Same display logic as toggleRailingMaterial(), without its
    // approval-clearing side effect.
    const railMaterial = getValue("railingMaterial");
    const vinylOptions = document.getElementById("standardWhiteVinylOptions");
    const woodOptions = document.getElementById("ptPineRailOptions");
    if (vinylOptions) vinylOptions.style.display = isStandardWhiteVinylMaterial(railMaterial) ? "block" : "none";
    if (woodOptions) woodOptions.style.display = railMaterial === "ptPineWood" ? "block" : "none";

    toggleStairBoardLayout();
    (cards.compositeFieldZone || []).forEach(id => toggleCompositeFieldFastener(id));
    (cards.railingRuns || []).forEach(run => {
      (run.lineIds || []).forEach(lineId => {
        toggleRailConnectionName(lineId, "Start");
        toggleRailConnectionName(lineId, "End");
      });
    });
    refreshConnectionNameSelectors();

    // Approvals go back last (verbatim) so no toggle above can clear them.
    restoreProjectApprovals(data);
    currentProjectName = data.name || "";

    calculate();
  } finally {
    projectRestoring = false;
  }

  const expected = data.takeoffFingerprint || "";
  const actual = computeTakeoffFingerprint();
  scheduleProjectAutosave();
  return { verified: !expected || expected === actual, expected, actual };
}

function scheduleProjectAutosave() {
  if (projectRestoring) return;
  if (projectAutosaveTimer) clearTimeout(projectAutosaveTimer);
  projectAutosaveTimer = setTimeout(() => {
    projectAutosaveTimer = null;
    try {
      projectStorageSet(PROJECT_AUTOSAVE_KEY, JSON.stringify(captureProjectState()));
    } catch (error) {
      /* storage unavailable: named saves / file export still work via memory */
    }
  }, 500);
}

function flushProjectAutosave() {
  if (!projectAutosaveTimer || projectRestoring) return;
  clearTimeout(projectAutosaveTimer);
  projectAutosaveTimer = null;
  try {
    projectStorageSet(PROJECT_AUTOSAVE_KEY, JSON.stringify(captureProjectState()));
  } catch (error) {
    /* ignore */
  }
}

function getProjectLibrary() {
  try {
    const raw = projectStorageGet(PROJECT_LIBRARY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function supportsFolderPicker() {
  return typeof window.showDirectoryPicker === "function";
}

function openFolderDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(PROJECT_FOLDER_DB, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("handles");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadStoredFolderHandle() {
  try {
    const db = await openFolderDb();
    return await new Promise((resolve, reject) => {
      const request = db.transaction("handles", "readonly").objectStore("handles").get("appFolder");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    return null;
  }
}

async function storeFolderHandle(handle) {
  try {
    const db = await openFolderDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction("handles", "readwrite");
      const request = tx.objectStore("handles").put(handle, "appFolder");
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (error) {
    /* handle stays usable for this session only */
  }
}

function updateFolderStatus() {
  const el = document.getElementById("appFolderStatus");
  if (!el) return;
  if (appFolderHandle) {
    el.textContent = `App folder: ${appFolderHandle.name} — projects in ${appFolderHandle.name}/${PROJECT_DATA_FOLDER}/, exports in ${appFolderHandle.name}/${PROJECT_EXPORT_FOLDER}/`;
  } else if (supportsFolderPicker()) {
    el.textContent = "No app folder chosen — projects save in this browser and exports download normally. Use “Choose App Folder…” to save into data/ and export/ folders.";
  } else {
    el.textContent = "This browser cannot write to a chosen folder — projects save in this browser and exports download normally.";
  }
}

async function chooseAppFolder() {
  if (!supportsFolderPicker()) return null;
  try {
    const handle = await window.showDirectoryPicker({ mode: "readwrite" });
    appFolderHandle = handle;
    appFolderPromptDeclined = false;
    await storeFolderHandle(handle);
    updateFolderStatus();
    return handle;
  } catch (error) {
    if (error && error.name === "AbortError") {
      appFolderPromptDeclined = true;
    } else {
      setProjectStatus(`Folder selection failed: ${error.message}`, true);
    }
    return null;
  }
}

async function chooseAppFolderFromButton() {
  const handle = await chooseAppFolder();
  if (!handle) return;
  await refreshProjectSelectFromFolder(handle);
  setProjectStatus(`App folder set to “${handle.name}”. Projects will save to its ${PROJECT_DATA_FOLDER}/ folder and exports to its ${PROJECT_EXPORT_FOLDER}/ folder.`);
}

async function ensureAppFolderHandle(options = {}) {
  const promptIfMissing = options.promptIfMissing !== false;
  const requestPermission = options.requestPermission !== false;

  if (!appFolderHandle) {
    appFolderHandle = await loadStoredFolderHandle();
  }
  if (!appFolderHandle) {
    if (!promptIfMissing || appFolderPromptDeclined) return null;
    return chooseAppFolder();
  }

  try {
    const permissionOptions = { mode: "readwrite" };
    const permission = typeof appFolderHandle.queryPermission === "function"
      ? await appFolderHandle.queryPermission(permissionOptions)
      : "granted";
    if (permission === "granted") return appFolderHandle;
    if (requestPermission && typeof appFolderHandle.requestPermission === "function") {
      const result = await appFolderHandle.requestPermission(permissionOptions);
      if (result === "granted") return appFolderHandle;
    }
    return promptIfMissing && !appFolderPromptDeclined ? chooseAppFolder() : null;
  } catch (error) {
    return promptIfMissing && !appFolderPromptDeclined ? chooseAppFolder() : null;
  }
}

async function writeFileToAppFolder(root, subfolder, filename, content) {
  const dir = await root.getDirectoryHandle(subfolder, { create: true });
  const fileHandle = await dir.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  try {
    await writable.write(content);
    await writable.close();
  } catch (error) {
    try { await writable.abort(); } catch (abortError) { /* ignore */ }
    throw error;
  }
}

async function tryWriteNamedFile(subfolder, filename, content) {
  const root = await ensureAppFolderHandle();
  if (!root) return false;
  try {
    await writeFileToAppFolder(root, subfolder, filename, content);
    return true;
  } catch (error) {
    setProjectStatus(`Could not write to the ${subfolder}/ folder (${error.message}). Falling back to a browser download.`, true);
    return false;
  }
}

async function listDataProjectNames(root) {
  try {
    const dir = await root.getDirectoryHandle(PROJECT_DATA_FOLDER, { create: false });
    if (typeof dir.values !== "function") return [];
    const names = [];
    for await (const entry of dir.values()) {
      if (entry.kind === "file" && entry.name.toLowerCase().endsWith(".project.json")) {
        names.push(entry.name.slice(0, -".project.json".length));
      }
    }
    return names.sort((a, b) => a.localeCompare(b));
  } catch (error) {
    return [];
  }
}

async function refreshProjectSelectFromFolder(rootHandle) {
  const root = rootHandle || appFolderHandle;
  if (!root) return;
  dataFolderProjectNames = await listDataProjectNames(root);
  refreshProjectSelect(currentProjectName || undefined);
}

async function refreshProjectSelectFromFolderIfGranted() {
  if (!appFolderHandle) return;
  try {
    const permission = typeof appFolderHandle.queryPermission === "function"
      ? await appFolderHandle.queryPermission({ mode: "readwrite" })
      : "granted";
    if (permission === "granted") {
      await refreshProjectSelectFromFolder(appFolderHandle);
    }
  } catch (error) {
    /* listing is best-effort at startup */
  }
}

function refreshProjectSelect(selectedName) {
  const select = document.getElementById("projectSelect");
  if (!select) return;
  const names = [...new Set([...Object.keys(getProjectLibrary()), ...dataFolderProjectNames])]
    .sort((a, b) => a.localeCompare(b));
  select.innerHTML = `<option value="">Select a saved project…</option>` +
    names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  if (selectedName && names.includes(selectedName)) {
    select.value = selectedName;
  }
}

function syncProjectToolbar() {
  const nameInput = document.getElementById("projectNameInput");
  if (nameInput) nameInput.value = currentProjectName || "";
  refreshProjectSelect(currentProjectName || undefined);
}

function handleProjectSelectChange() {
  const select = document.getElementById("projectSelect");
  const nameInput = document.getElementById("projectNameInput");
  if (select && nameInput && select.value) {
    nameInput.value = select.value;
  }
}

async function saveCurrentProject() {
  const nameInput = document.getElementById("projectNameInput");
  const name = (nameInput?.value || "").trim();
  if (!name) {
    setProjectStatus("Enter a project name, then click Save Project.", true);
    nameInput?.focus();
    return;
  }
  calculate();
  currentProjectName = name;
  const library = getProjectLibrary();
  const overwriting = Object.prototype.hasOwnProperty.call(library, name);
  library[name] = captureProjectState();
  projectStorageSet(PROJECT_LIBRARY_KEY, JSON.stringify(library));
  refreshProjectSelect(name);
  setProjectStatus(overwriting ? `Updated saved project “${name}”.` : `Saved project “${name}”.`);

  // Also write the project file into the app folder's data/ subfolder
  // (prompts to choose the app folder the first time).
  const filename = `${sanitizeFileName(name)}.project.json`;
  const written = await tryWriteNamedFile(PROJECT_DATA_FOLDER, filename, JSON.stringify(library[name], null, 2));
  if (written) {
    if (!dataFolderProjectNames.includes(name)) dataFolderProjectNames.push(name);
    refreshProjectSelect(name);
    setProjectStatus(`Saved project “${name}” to ${PROJECT_DATA_FOLDER}/${filename}.`);
  }
}

function restoreAndReport(data, name, sourceLabel) {
  try {
    const result = restoreProjectState(data);
    currentProjectName = name || data.name || "";
    syncProjectToolbar();
    const sourceText = sourceLabel ? ` from ${sourceLabel}` : "";
    if (result.verified) {
      setProjectStatus(`Loaded “${currentProjectName}”${sourceText}. Takeoff verified identical to the saved version.`);
    } else {
      setProjectStatus(
        `Loaded “${currentProjectName}”${sourceText}, but the recalculated takeoff differs from the saved fingerprint (${result.expected} → ${result.actual}). Inputs were restored; please review the approval panels.`,
        true
      );
    }
  } catch (error) {
    setProjectStatus(`Could not load project: ${error.message}`, true);
  }
}

async function loadSelectedProject() {
  const select = document.getElementById("projectSelect");
  const name = select?.value || "";
  if (!name) {
    setProjectStatus("Select a saved project first, then click Load Project.", true);
    return;
  }

  // Prefer the file in the app folder's data/ subfolder when one exists;
  // fall back to the browser-stored copy.
  const root = await ensureAppFolderHandle({ promptIfMissing: false });
  if (root) {
    await refreshProjectSelectFromFolder(root);
    try {
      const dir = await root.getDirectoryHandle(PROJECT_DATA_FOLDER, { create: false });
      const fileHandle = await dir.getFileHandle(`${sanitizeFileName(name)}.project.json`, { create: false });
      const file = await fileHandle.getFile();
      const data = validateProjectState(JSON.parse(await file.text()));
      restoreAndReport(data, name, `${PROJECT_DATA_FOLDER}/${sanitizeFileName(name)}.project.json`);
      return;
    } catch (error) {
      /* not in the data folder (or unreadable): try the browser copy */
    }
  }

  const data = getProjectLibrary()[name];
  if (!data) {
    setProjectStatus(`Saved project “${name}” was not found.`, true);
    return;
  }
  restoreAndReport(data, name);
}

async function deleteSelectedProject() {
  const select = document.getElementById("projectSelect");
  const name = select?.value || "";
  if (!name) {
    setProjectStatus("Select a saved project first, then click Delete.", true);
    return;
  }
  if (!window.confirm(`Delete saved project “${name}”? This cannot be undone.`)) return;
  const library = getProjectLibrary();
  delete library[name];
  projectStorageSet(PROJECT_LIBRARY_KEY, JSON.stringify(library));

  let removedFromFolder = false;
  const root = await ensureAppFolderHandle({ promptIfMissing: false });
  if (root) {
    try {
      const dir = await root.getDirectoryHandle(PROJECT_DATA_FOLDER, { create: false });
      await dir.removeEntry(`${sanitizeFileName(name)}.project.json`);
      removedFromFolder = true;
      dataFolderProjectNames = dataFolderProjectNames.filter(candidate => candidate !== name);
    } catch (error) {
      /* no such file in the data folder */
    }
  }

  refreshProjectSelect();
  setProjectStatus(removedFromFolder
    ? `Deleted saved project “${name}” (browser copy and ${PROJECT_DATA_FOLDER}/ file).`
    : `Deleted saved project “${name}”.`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadProjectFile() {
  calculate();
  const nameInput = document.getElementById("projectNameInput");
  const typedName = (nameInput?.value || "").trim();
  if (typedName) currentProjectName = typedName;
  const state = captureProjectState();
  const filename = `${sanitizeFileName(state.name || "deck-takeoff-project")}.project.json`;
  const content = JSON.stringify(state, null, 2);

  if (await tryWriteNamedFile(PROJECT_DATA_FOLDER, filename, content)) {
    setProjectStatus(`Saved project file to ${PROJECT_DATA_FOLDER}/${filename}.`);
    return;
  }
  downloadBlob(new Blob([content], { type: "application/json;charset=utf-8" }), filename);
  setProjectStatus("Project file downloaded. Import it any time with Import Project File.");
}

function importProjectFile(input) {
  const file = input?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = validateProjectState(JSON.parse(String(reader.result || "")));
      restoreAndReport(data, data.name || file.name.replace(/\.project\.json$/i, "").replace(/\.json$/i, ""));
    } catch (error) {
      setProjectStatus(`Import failed: ${error.message}`, true);
    }
    input.value = "";
  };
  reader.onerror = () => {
    setProjectStatus("Import failed: the file could not be read.", true);
    input.value = "";
  };
  reader.readAsText(file);
}

function resetToSampleProject() {
  if (!window.confirm("Discard the current autosaved work and reload the sample project? Saved named projects are kept.")) return;
  projectStorageRemove(PROJECT_AUTOSAVE_KEY);
  window.location.reload();
}

function restoreProjectAutosaveIfPresent() {
  const raw = projectStorageGet(PROJECT_AUTOSAVE_KEY);
  if (!raw) return false;
  try {
    const data = validateProjectState(JSON.parse(raw));
    const result = restoreProjectState(data);
    currentProjectName = data.name || "";
    projectStartupStatusMessage = result.verified
      ? { message: "Restored your autosaved work from your last visit. Save Project to name it, or Reset Sample to start over.", isError: false }
      : { message: "Restored your autosaved work, but the recalculated takeoff differs from the saved version. Please review the approval panels.", isError: true };
    return true;
  } catch (error) {
    return false;
  }
}

function initializeProjectControls() {
  refreshProjectSelect();
  updateFolderStatus();
  loadStoredFolderHandle().then(handle => {
    if (handle) {
      appFolderHandle = handle;
      updateFolderStatus();
      refreshProjectSelectFromFolderIfGranted();
    }
  });
  const nameInput = document.getElementById("projectNameInput");
  if (nameInput) {
    nameInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        saveCurrentProject();
      }
    });
  }
  window.addEventListener("beforeprint", updatePrintHeader);
  window.addEventListener("beforeunload", flushProjectAutosave);
}

/* ---------------- Takeoff export ---------------- */

function formatExportDate(date) {
  return (date || new Date()).toLocaleString();
}

function extractTakeoffDocument() {
  calculate();
  const root = document.getElementById("results");
  const blocks = [];

  function cellText(cell) {
    const noteLines = cell.querySelectorAll(".takeoff-note-line");
    if (noteLines.length) {
      return Array.from(noteLines)
        .map(line => line.textContent.replace(/\s+/g, " ").trim())
        .filter(Boolean)
        .join("\n");
    }
    return cell.textContent.replace(/\s+/g, " ").trim();
  }

  function walk(node) {
    Array.from(node.children || []).forEach(child => {
      const tag = child.tagName.toLowerCase();
      if (/^h[1-6]$/.test(tag)) {
        const text = child.textContent.replace(/\s+/g, " ").trim();
        if (text) blocks.push({ kind: "heading", level: Number(tag[1]), text });
      } else if (child.classList && child.classList.contains("takeoff-approval-count")) {
        const text = child.textContent.replace(/\s+/g, " ").trim();
        if (text) blocks.push({ kind: "status", text });
      } else if (tag === "table") {
        const rowsElements = Array.from(child.querySelectorAll("tr"));
        const rows = rowsElements.map(tr =>
          Array.from(tr.querySelectorAll(":scope th, :scope td")).map(cellText)
        );
        const hasHeader = rowsElements.length > 0 && rowsElements[0].querySelector(":scope th") !== null;
        if (rows.length) {
          blocks.push({
            kind: "table",
            header: hasHeader ? rows[0] : null,
            rows: hasHeader ? rows.slice(1) : rows
          });
        }
      } else if (tag === "p") {
        const text = child.textContent.replace(/\s+/g, " ").trim();
        if (text) blocks.push({ kind: "paragraph", text });
      } else if (tag === "summary") {
        const nameSpan = child.querySelector("span");
        const text = (nameSpan ? nameSpan.textContent : child.textContent).replace(/\s+/g, " ").trim();
        if (text) blocks.push({ kind: "heading", level: 3, text });
      } else if (tag === "li") {
        const text = child.textContent.replace(/\s+/g, " ").trim();
        if (text) blocks.push({ kind: "bullet", text });
      } else {
        walk(child);
      }
    });
  }

  if (root) walk(root);

  const typedName = (document.getElementById("projectNameInput")?.value || "").trim();
  return {
    projectName: typedName || currentProjectName || "",
    generatedAt: new Date(),
    blocks
  };
}

function takeoffDocumentToText(doc) {
  const title = doc.projectName || "Deck Framing Takeoff";
  const lines = [
    title,
    "=".repeat(Math.min(Math.max(title.length, 10), 72)),
    `Generated ${formatExportDate(doc.generatedAt)}`,
    ""
  ];

  doc.blocks.forEach(block => {
    if (block.kind === "heading") {
      if (lines[lines.length - 1] !== "") lines.push("");
      const text = block.level <= 2 ? block.text.toUpperCase() : block.text;
      lines.push(text);
      if (block.level <= 3) lines.push("-".repeat(Math.min(Math.max(text.length, 10), 72)));
    } else if (block.kind === "status") {
      lines.push(`Status: ${block.text}`);
    } else if (block.kind === "paragraph") {
      lines.push(block.text);
    } else if (block.kind === "bullet") {
      lines.push(`- ${block.text}`);
    } else if (block.kind === "table") {
      const headers = block.header || [];
      const itemIndex = headers.indexOf("Item");
      const qtyIndex = headers.indexOf("Qty");
      const unitIndex = headers.indexOf("Unit");
      const notesIndex = headers.indexOf("Notes");
      block.rows.forEach(row => {
        if (itemIndex >= 0 && qtyIndex >= 0) {
          const qtyPart = `${row[qtyIndex] || ""}${unitIndex >= 0 && row[unitIndex] ? ` ${row[unitIndex]}` : ""}`.trim();
          lines.push(`${row[itemIndex] || ""} — ${qtyPart}`.trim());
          if (notesIndex >= 0 && row[notesIndex]) {
            row[notesIndex].split("\n").forEach(note => lines.push(`    ${note}`));
          }
        } else {
          lines.push(row.join(" | "));
        }
      });
      lines.push("");
    }
  });

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function takeoffDocumentToHtml(doc) {
  const title = doc.projectName || "Deck Framing Takeoff";
  let html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(title)} — Material Takeoff</title>` +
    `<style>` +
    `body{font-family:Arial,sans-serif;color:#222;}` +
    `h1{margin-bottom:2px;}h2{border-bottom:2px solid #111;padding-bottom:6px;margin-top:26px;}` +
    `h3{margin-top:20px;margin-bottom:8px;}h4,h5{margin:14px 0 6px;}` +
    `table{border-collapse:collapse;width:100%;margin:8px 0 16px;}` +
    `th{background:#111;color:#fff;text-align:left;}` +
    `th,td{border:1px solid #999;padding:6px;vertical-align:top;}` +
    `.export-status{font-weight:bold;}` +
    `</style></head><body>`;
  html += `<h1>${escapeHtml(title)}</h1><p>Generated ${escapeHtml(formatExportDate(doc.generatedAt))}</p>`;

  doc.blocks.forEach(block => {
    if (block.kind === "heading") {
      const level = Math.min(Math.max(block.level, 2), 5);
      html += `<h${level}>${escapeHtml(block.text)}</h${level}>`;
    } else if (block.kind === "status") {
      html += `<p class="export-status">Status: ${escapeHtml(block.text)}</p>`;
    } else if (block.kind === "paragraph") {
      html += `<p>${escapeHtml(block.text)}</p>`;
    } else if (block.kind === "bullet") {
      html += `<p>• ${escapeHtml(block.text)}</p>`;
    } else if (block.kind === "table") {
      const headers = block.header || [];
      html += `<table>`;
      if (headers.length) {
        html += `<thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>`;
      }
      html += `<tbody>${block.rows.map(row =>
        `<tr>${row.map(cell => `<td>${escapeHtml(cell).replace(/\n/g, "<br>")}</td>`).join("")}</tr>`
      ).join("")}</tbody></table>`;
    }
  });

  html += `</body></html>`;
  return html;
}

async function copyTakeoffToClipboard() {
  try {
    const doc = extractTakeoffDocument();
    const html = takeoffDocumentToHtml(doc);
    const text = takeoffDocumentToText(doc);

    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([html], { type: "text/html" }),
            "text/plain": new Blob([text], { type: "text/plain" })
          })
        ]);
        setProjectStatus("Takeoff copied — paste into Google Docs, Word, or email to keep formatting.");
        return;
      } catch (clipboardError) {
        /* fall through to the execCommand fallback */
      }
    }

    const holder = document.createElement("div");
    holder.contentEditable = "true";
    holder.style.position = "fixed";
    holder.style.left = "-9999px";
    holder.style.top = "0";
    holder.innerHTML = html;
    document.body.appendChild(holder);
    const range = document.createRange();
    range.selectNodeContents(holder);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    holder.remove();
    selection.removeAllRanges();

    if (copied) {
      setProjectStatus("Takeoff copied — paste into Google Docs, Word, or email to keep formatting.");
      return;
    }

    await navigator.clipboard.writeText(text);
    setProjectStatus("Takeoff copied as plain text (this browser would not allow a formatted copy).");
  } catch (error) {
    setProjectStatus(`Copy failed: ${error.message}. Use the Text or Word export instead.`, true);
  }
}

async function downloadTakeoffText() {
  const doc = extractTakeoffDocument();
  const text = "\ufeff" + takeoffDocumentToText(doc);
  const filename = `${sanitizeFileName(doc.projectName || "Deck Takeoff")} - Takeoff.txt`;

  if (await tryWriteNamedFile(PROJECT_EXPORT_FOLDER, filename, text)) {
    setProjectStatus(`Saved takeoff to ${PROJECT_EXPORT_FOLDER}/${filename}.`);
    return;
  }
  downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), filename);
  setProjectStatus(supportsFolderPicker()
    ? "Takeoff downloaded to your browser's Downloads folder."
    : "Takeoff downloaded. (Saving into an export/ folder needs Chrome or Edge.)");
}

async function downloadTakeoffDocx() {
  const doc = extractTakeoffDocument();
  const filename = `${sanitizeFileName(doc.projectName || "Deck Takeoff")} - Takeoff.docx`;
  const blob = takeoffDocumentToDocxBlob(doc);

  if (await tryWriteNamedFile(PROJECT_EXPORT_FOLDER, filename, blob)) {
    setProjectStatus(`Saved takeoff to ${PROJECT_EXPORT_FOLDER}/${filename}.`);
    return;
  }
  downloadBlob(blob, filename);
  setProjectStatus(supportsFolderPicker()
    ? "Takeoff downloaded to your browser's Downloads folder as a Word document (.docx)."
    : "Takeoff downloaded as a Word document (.docx). (Saving into an export/ folder needs Chrome or Edge.)");
}

function updatePrintHeader() {
  const el = document.getElementById("printTakeoffHeader");
  if (!el) return;
  const typedName = (document.getElementById("projectNameInput")?.value || "").trim();
  const title = typedName || currentProjectName || "Deck Framing Takeoff";
  el.textContent = `${title} — Material Takeoff — ${formatExportDate(new Date())}`;
}

function printTakeoff() {
  updatePrintHeader();
  window.print();
}

/* ---------------- DOCX (hand-built OOXML ZIP, no libraries) ---------------- */

function escapeXml(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function docxTextParagraphs(text, bold) {
  const lines = String(text ?? "").split("\n");
  const runProperties = bold ? "<w:rPr><w:b/></w:rPr>" : "";
  return lines.map(line =>
    `<w:p><w:r>${runProperties}<w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r></w:p>`
  ).join("");
}

function docxParagraph(text, styleId, bold) {
  const style = styleId ? `<w:pPr><w:pStyle w:val="${styleId}"/></w:pPr>` : "";
  const runProperties = bold ? "<w:rPr><w:b/></w:rPr>" : "";
  return `<w:p>${style}<w:r>${runProperties}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function docxColumnWidths(headers) {
  const total = 9360;
  const known = { Item: 3600, Qty: 800, Unit: 1000, Notes: 3960 };
  if (headers.length && headers.every(h => known[h] !== undefined)) {
    const sum = headers.reduce((acc, h) => acc + known[h], 0);
    const widths = headers.map(h => Math.max(400, Math.round(known[h] * total / sum)));
    widths[widths.length - 1] += total - widths.reduce((a, b) => a + b, 0);
    return widths;
  }
  const count = Math.max(headers.length, 1);
  const each = Math.floor(total / count);
  const widths = Array(count).fill(each);
  widths[count - 1] += total - each * count;
  return widths;
}

function docxTable(block) {
  const headers = block.header || [];
  const columnCount = Math.max(headers.length, ...block.rows.map(row => row.length), 1);
  const widths = docxColumnWidths(headers);
  while (widths.length < columnCount) widths.push(1000);

  const borders = `<w:tblBorders>` +
    ["top", "left", "bottom", "right", "insideH", "insideV"]
      .map(side => `<w:${side} w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>`)
      .join("") +
    `</w:tblBorders>`;

  function cell(text, width, shaded, bold) {
    const shading = shaded ? `<w:shd w:val="clear" w:color="auto" w:fill="D9D9D9"/>` : "";
    return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${shading}</w:tcPr>${docxTextParagraphs(text, bold)}</w:tc>`;
  }

  let rowsXml = "";
  if (headers.length) {
    rowsXml += `<w:tr><w:trPr><w:tblHeader w:val="true"/></w:trPr>` +
      headers.map((header, i) => cell(header, widths[i], true, true)).join("") + `</w:tr>`;
  }
  block.rows.forEach(row => {
    const padded = row.slice();
    while (padded.length < columnCount) padded.push("");
    rowsXml += `<w:tr>${padded.map((value, i) => cell(value, widths[i], false, false)).join("")}</w:tr>`;
  });

  return `<w:tbl><w:tblPr><w:tblW w:w="9360" w:type="dxa"/>${borders}</w:tblPr>` +
    `<w:tblGrid>${widths.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>` +
    `${rowsXml}</w:tbl><w:p/>`;
}

function buildDocxDocumentXml(doc) {
  const title = doc.projectName || "Deck Framing Takeoff";
  let body = docxParagraph(title, "Title", true);
  body += docxParagraph(`Generated ${formatExportDate(doc.generatedAt)}`, null, false);

  const headingStyles = { 2: "Heading1", 3: "Heading2", 4: "Heading3", 5: "Heading3", 6: "Heading3" };
  doc.blocks.forEach(block => {
    if (block.kind === "heading") {
      body += docxParagraph(block.text, headingStyles[block.level] || "Heading3", true);
    } else if (block.kind === "status") {
      body += docxParagraph(`Status: ${block.text}`, null, true);
    } else if (block.kind === "paragraph") {
      body += docxParagraph(block.text, null, false);
    } else if (block.kind === "bullet") {
      body += docxParagraph(`• ${block.text}`, null, false);
    } else if (block.kind === "table") {
      body += docxTable(block);
    }
  });

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>` +
    body +
    `<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr>` +
    `</w:body></w:document>`;
}

const DOCX_STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
  `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault>` +
  `<w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>` +
  `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>` +
  `<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>` +
  `<w:pPr><w:spacing w:after="120"/></w:pPr><w:rPr><w:b/><w:sz w:val="44"/><w:szCs w:val="44"/></w:rPr></w:style>` +
  `<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>` +
  `<w:pPr><w:keepNext/><w:spacing w:before="280" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>` +
  `<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>` +
  `<w:pPr><w:keepNext/><w:spacing w:before="220" w:after="100"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr></w:style>` +
  `<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>` +
  `<w:pPr><w:keepNext/><w:spacing w:before="180" w:after="80"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>` +
  `</w:styles>`;

const crc32Table = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc = crc32Table[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function concatUint8Arrays(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let position = 0;
  parts.forEach(part => {
    out.set(part, position);
    position += part.length;
  });
  return out;
}

function zipStoreFiles(files) {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7F) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const u16 = value => new Uint8Array([value & 0xFF, (value >> 8) & 0xFF]);
  const u32 = value => new Uint8Array([value & 0xFF, (value >> 8) & 0xFF, (value >> 16) & 0xFF, (value >>> 24) & 0xFF]);

  const chunks = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(([name, text]) => {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(text);
    const crc = crc32(data);
    const localHeader = concatUint8Arrays([
      u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0)
    ]);
    chunks.push(concatUint8Arrays([localHeader, nameBytes, data]));
    centralParts.push(concatUint8Arrays([
      u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length),
      u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset),
      nameBytes
    ]));
    offset += localHeader.length + nameBytes.length + data.length;
  });

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const endRecord = concatUint8Arrays([
    u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length),
    u32(centralSize), u32(offset), u16(0)
  ]);

  return new Blob([...chunks, ...centralParts, endRecord], { type: "application/octet-stream" });
}

function takeoffDocumentToDocxBlob(doc) {
  const files = [
    ["[Content_Types].xml",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
      `<Default Extension="xml" ContentType="application/xml"/>` +
      `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>` +
      `<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>` +
      `</Types>`],
    ["_rels/.rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>` +
      `</Relationships>`],
    ["word/_rels/document.xml.rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
      `</Relationships>`],
    ["word/document.xml", buildDocxDocumentXml(doc)],
    ["word/styles.xml", DOCX_STYLES_XML]
  ];
  const zipBlob = zipStoreFiles(files);
  return new Blob([zipBlob], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
}

initializeSectionMinimizeControls();
ensureFasciaApprovalStyles();
initializeProjectControls();
const takeoffAutosaveRestored = restoreProjectAutosaveIfPresent();
if (!takeoffAutosaveRestored) {
  initializeDefaultProject();
  toggleSquareEdgeAvailability();
  renderSquareEdgeAvailabilitySummary();
  initializeDefaultCompositeDeckingLayout();
  initializeDefaultFascia();
}
syncProjectToolbar();
calculate();
if (projectStartupStatusMessage) {
  setProjectStatus(projectStartupStatusMessage.message, projectStartupStatusMessage.isError);
}
