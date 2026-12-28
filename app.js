/****************************************************
 CLIENT ASSESSMENT PILOT — STEP 32: SEQUENTIAL 20 MCQs + SQL + DATA ANALYSIS
 20 intermediate MCQs | SQL task | Python task | 100 marks | 150-minute test
 The answer key is NOT present in this public file.
****************************************************/

"use strict";

const API_URL = "https://script.google.com/macros/s/AKfycbzmMqlwZMllWOwj7d9SMTaPR1mwaV8iYE2f87R0AxUyGeQm38Seg49VNoH1hrci9S200g/exec";
const STORAGE_KEY = "client_assessment_pilot_session";
const ALLOWED_RESPONSE_ORIGINS = origin =>
  origin === "https://script.google.com" ||
  /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);


// Public exercise schema: Fitness Tracker users, workouts, and sample rows.
const FITNESS_TRACKER_SCHEMA_SQL = String.raw`DROP TABLE IF EXISTS workouts;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(500) UNIQUE NOT NULL,
    email VARCHAR(500) UNIQUE NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(500) CHECK (gender IN ('male','female','other','prefer_not_to_say')),
    height_cm NUMERIC(5,1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE workouts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER,
    name VARCHAR(500),
    notes VARCHAR(500),
    started_at TIMESTAMP NOT NULL,
    ended_at TIMESTAMP,
    total_volume_kg NUMERIC(10,2),
    calories_burned INTEGER
);

INSERT INTO users (username, email, date_of_birth, gender, height_cm) VALUES
    ('iron_mike', 'mike@fit.com', '1990-05-15', 'male', 183.0),
    ('yoga_sara', 'sara@fit.com', '1995-09-22', 'female', 168.0),
    ('runner_james', 'james@fit.com', '1988-03-10', 'male', 178.0),
    ('lifter_amy', 'amy@fit.com', '1993-11-30', 'female', 165.0);

INSERT INTO workouts (user_id, name, started_at, ended_at, total_volume_kg, calories_burned) VALUES
    (1, 'Heavy Lower A', DATE_SUB(NOW(), INTERVAL 6 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 6 DAY), INTERVAL 75 MINUTE), 8420.00, 620),
    (1, 'Upper Push', DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 4 DAY), INTERVAL 60 MINUTE), 6230.00, 480),
    (1, 'Heavy Lower B', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 2 DAY), INTERVAL 80 MINUTE), 8890.00, 650),
    (3, 'Morning Run', DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 5 DAY), INTERVAL 45 MINUTE), 0, 520),
    (3, 'Tempo Run', DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 3 DAY), INTERVAL 40 MINUTE), 0, 480),
    (4, 'Full Body Strength', DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 4 DAY), INTERVAL 65 MINUTE), 5120.00, 430),
    (4, 'Upper Hypertrophy', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_ADD(DATE_SUB(NOW(), INTERVAL 2 DAY), INTERVAL 55 MINUTE), 4890.00, 390);`;
const FITNESS_TRACKER_QUERY_MARKER = "-- STUDENT QUERY STARTS BELOW";

const CAMERA_INTERVAL_MINUTES = 5;
const MEDIAPIPE_VERSION = "1.5.0";
const FACE_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";
const MEDIAPIPE_BUNDLE_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/vision_bundle.mjs`;

const QUESTIONS = [
  {
    id: "Q1", text: "A sales analyst needs total revenue for the East region during January 2026. Region is in column B, OrderDate in column A and Revenue in column D. Which formula correctly applies all three conditions?",
    options: {
      A: '=SUMIF(B2:B500,"East",D2:D500)',
      B: '=SUMIFS(D2:D500,B2:B500,"East",A2:A500,">="&DATE(2026,1,1),A2:A500,"<"&DATE(2026,2,1))',
      C: '=COUNTIFS(B2:B500,"East",A2:A500,"January")',
      D: '=AVERAGEIFS(D2:D500,B2:B500,"East")'
    }
  },
  {
    id: "Q2", text: "An analyst uses a PivotTable to report the number of unique customers, but several customers have multiple transactions. Which PivotTable capability should be used?",
    options: {
      A: "Count the CustomerID field in a normal PivotTable",
      B: "Add CustomerID to the Rows area",
      C: "Use Distinct Count after adding the data to the Data Model",
      D: "Sort CustomerID and use Grand Total"
    }
  },
  {
    id: "Q3", text: "A worksheet is filtered to show only active transactions. The analyst wants a total that updates to include visible filtered rows and exclude manually hidden rows. Which function is most suitable?",
    options: {
      A: "SUM",
      B: "COUNT",
      C: "AVERAGE",
      D: "SUBTOTAL with function_num 109"
    }
  },
  {
    id: "Q4", text: "A lookup formula sometimes returns #N/A when a product code is missing. The report should display the text Not Found instead. Which formula is the best choice?",
    options: {
      A: '=IFERROR(XLOOKUP(G2,A2:A100,C2:C100),"Not Found")',
      B: '=SUM(G2,A2:A100)',
      C: '=COUNTIF(A2:A100,G2)',
      D: '=CONCAT(G2,C2:C100)'
    }
  },

  {
    id: "Q5", text: "A folder contains one Excel file for each month, and every file has the same column structure. The analyst wants one refreshable table containing all months. Which Power Query approach is most appropriate?",
    options: {
      A: "Import each file as a separate manual table and copy rows",
      B: "Get Data → From Folder, then Combine and Transform",
      C: "Use Conditional Formatting",
      D: "Create a relationship between the files"
    }
  },
  {
    id: "Q6", text: "A CSV import contains three report-title rows before the actual column headings. Which sequence should the analyst use to prepare the table correctly?",
    options: {
      A: "Remove Columns, then Group By",
      B: "Split Column, then Merge Queries",
      C: "Remove Top Rows (3), then Use First Row as Headers",
      D: "Replace Values, then Pivot Column"
    }
  },
  {
    id: "Q7", text: "A monthly report has separate columns for Jan, Feb, Mar and Apr. The analyst wants a tidy table with one Month column and one Sales column for easier analysis. Which transformation should be used?",
    options: {
      A: "Transpose only",
      B: "Group By",
      C: "Merge Columns",
      D: "Unpivot Columns"
    }
  },
  {
    id: "Q8", text: "A date column contains values such as 31/12/2025, but Power Query interprets them incorrectly because the computer uses a different regional format. What is the best fix?",
    options: {
      A: "Change Type → Using Locale and select the correct regional format",
      B: "Remove all date values",
      C: "Convert the date to a whole number",
      D: "Sort the column descending"
    }
  },

  {
    id: "Q9", text: "A report needs a Total Sales value that changes when users select a region or product category in slicers. Which DAX expression should be created as a measure?",
    options: {
      A: "Total Sales = COUNTROWS(Sales)",
      B: "Total Sales = SUM(Sales[NetAmount])",
      C: "Total Sales = MAX(Sales[NetAmount])",
      D: "Total Sales = DISTINCTCOUNT(Sales[NetAmount])"
    }
  },
  {
    id: "Q10", text: "A Total Sales measure already exists. The analyst needs a second measure that shows sales only for the Furniture category while retaining other report filters. Which DAX pattern is appropriate?",
    options: {
      A: "SUMX(Furniture, [Total Sales])",
      B: "FILTER([Total Sales], Product[Category])",
      C: 'CALCULATE([Total Sales], Product[Category] = "Furniture")',
      D: "RELATED([Total Sales])"
    }
  },
  {
    id: "Q11", text: "A Sales table contains many rows for each product, while the Product table contains one row per ProductID. Which relationship is normally appropriate in a star schema?",
    options: {
      A: "Many-to-many from Product to Sales",
      B: "One-to-one from Product to Sales",
      C: "Many-to-one from Product to Sales with bidirectional filtering always enabled",
      D: "One-to-many from Product[ProductID] to Sales[ProductID]"
    }
  },
  {
    id: "Q12", text: "A calculated total must respond dynamically to slicers and visual filters. Which statement best explains why a measure is preferred over a calculated column for this requirement?",
    options: {
      A: "A measure is evaluated in the current filter context when the visual is queried",
      B: "A measure stores a separate result permanently in every table row",
      C: "A calculated column always refreshes when a slicer changes",
      D: "Measures can only contain text values"
    }
  },

  {
    id: "Q13", text: "An analyst groups orders by CustomerID and wants only customers whose total order value is greater than 50,000. Which clause filters the aggregated groups?",
    options: {
      A: "WHERE SUM(OrderValue) > 50000",
      B: "HAVING SUM(OrderValue) > 50000",
      C: "ORDER BY SUM(OrderValue) > 50000",
      D: "DISTINCT SUM(OrderValue) > 50000"
    }
  },
  {
    id: "Q14", text: "A report must list every customer, including customers who have not placed any orders. After a LEFT JOIN from Customers to Orders, which expression correctly counts only actual orders?",
    options: {
      A: "COUNT(*)",
      B: "SUM(Customers.CustomerID)",
      C: "COUNT(Orders.OrderID)",
      D: "COUNT(DISTINCT Customers.CustomerID)"
    }
  },
  {
    id: "Q15", text: "An orders table has multiple orders per customer. The analyst needs to identify the most recent order for each customer using a window function. Which expression is appropriate?",
    options: {
      A: "ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate DESC)",
      B: "COUNT(*) OVER (ORDER BY CustomerID)",
      C: "SUM(OrderDate) GROUP BY CustomerID",
      D: "RANK(CustomerID)"
    }
  },
  {
    id: "Q16", text: "A query calculates total sales by region. Some regions have no matching sales rows after a LEFT JOIN, and the report should display 0 instead of NULL for the total. Which expression is suitable?",
    options: {
      A: "NULLIF(SUM(SalesAmount), 0)",
      B: "COALESCE(SUM(SalesAmount), 0)",
      C: "CONCAT(SUM(SalesAmount), 0)",
      D: "COUNT(SalesAmount, 0)"
    }
  },

  {
    id: "Q17", text: "A DataFrame df contains Region and Sales columns. The analyst wants total sales for each region. Which Pandas expression is correct?",
    options: {
      A: 'df["Region"].sum("Sales")',
      B: 'df.groupby("Sales")["Region"].count()',
      C: 'df.groupby("Region")["Sales"].sum()',
      D: 'df["Sales"].unique("Region")'
    }
  },
  {
    id: "Q18", text: "An analyst wants to keep only rows where Sales is greater than 1,000 and display only Region and Sales. Which Pandas statement is correct?",
    options: {
      A: 'df.loc[df["Sales"] > 1000, ["Region", "Sales"]]',
      B: 'df.groupby("Sales")["Region"]',
      C: 'df["Sales"].dropna(["Region"] > 1000)',
      D: 'df.loc[["Region", "Sales"] > 1000]'
    }
  },
  {
    id: "Q19", text: "The Age column contains missing values. The analyst wants to replace missing ages with the median age because the data contains some unusually high ages. Which expression is appropriate?",
    options: {
      A: 'df["Age"].dropna()',
      B: 'df["Age"].fillna(df["Age"].mean())',
      C: 'df["Age"].isna().sum()',
      D: 'df["Age"].fillna(df["Age"].median())'
    }
  },
  {
    id: "Q20", text: "A customer DataFrame and an orders DataFrame both contain CustomerID. The analyst needs all customers, including those with no orders, with order details where available. Which operation is correct?",
    options: {
      A: 'pd.concat([customers, orders])',
      B: 'pd.merge(customers, orders, on="CustomerID", how="left")',
      C: 'customers.join(orders, how="inner")',
      D: 'pd.pivot_table(customers, orders, on="CustomerID")'
    }
  }
];

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const assessmentSection = document.getElementById("assessmentSection");
const candidateIdInput = document.getElementById("candidateId");
const accessCodeInput = document.getElementById("accessCode");
const loginButton = document.getElementById("loginButton");
const statusMessage = document.getElementById("statusMessage");
const welcomeMessage = document.getElementById("welcomeMessage");
const sessionMessage = document.getElementById("sessionMessage");
const timerDisplay = document.getElementById("timerDisplay");
const assessmentArea = document.getElementById("assessmentArea");
const apiForm = document.getElementById("apiForm");
const apiPayload = document.getElementById("apiPayload");

let pendingRequest = null;
let timerInterval = null;
let sessionState = null;
let answers = createEmptyAnswers();
let answerVersion = 0;
let savedVersion = 0;
let savePumpPromise = null;
let isSubmitting = false;
let isCompleted = false;
let isFinalSyncWindow = false;
let automaticSubmitRetryCount = 0;
let saveStatusNode = null;
let mcqAnsweredCountNode = null;
let backendQueue = Promise.resolve();
let cameraPanelNode = null;
let cameraConsentInput = null;
let cameraEnableButton = null;
let cameraVideoNode = null;
let cameraStatusNode = null;
let cameraStream = null;
let faceDetector = null;
let cameraReady = false;
let faceDetectionTimer = null;
let faceDetectionBusy = false;
let snapshotTimer = null;
let cameraSlots = new Set();
let cameraFaceState = "UNKNOWN";
let noFaceSamples = 0;
let multipleFaceSamples = 0;
let cameraTrackHandlersAttached = false;
let pythonEditorFrame = null;
let pythonEditorStatusNode = null;
let pythonDraftTimer = null;
let pythonLatestCode = "";
let pythonLastSavedCode = null;
let pythonLatestExecutionResult = null;
let pythonLatestRunCode = "";
let pythonRunSavePromise = null;
let pythonEditorReady = false;
let pythonInitialCode = "";
let pythonAssessmentRendered = false;
let sqlEditorFrame = null;
let sqlEditorReady = false;
let sqlEditorCode = "";
let sqlEditorHasSource = false;
let sqlDraftTimer = null;
let sqlQueryInput = null;
let sqlOutputInput = null;
let sqlStatusNode = null;
let sqlDraftQuery = "";
let sqlDraftOutput = "";
let sqlLastSavedQuery = null;
let sqlLastSavedOutput = null;
let sqlSavePromise = null;
let sqlAssessmentRendered = false;

function createEmptyAnswers() {
  const result = {};
  QUESTIONS.forEach(q => result[q.id] = "");
  return result;
}

function showStatus(message, type = "normal") {
  statusMessage.textContent = message;
  statusMessage.style.color = type === "error" ? "#b91c1c" : type === "success" ? "#15803d" : "#475569";
}

function createRequestId() {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function decodeResponse(encoded) {
  let base64 = String(encoded).replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function callBackend(data) {
  const executeRequest = () => new Promise((resolve, reject) => {
    const requestId = createRequestId();
    const payload = Object.assign({}, data, { requestId });
    const timeout = setTimeout(() => {
      if (pendingRequest && pendingRequest.requestId === requestId) pendingRequest = null;
      reject(new Error("The server did not respond in time. Check your connection and try again."));
    }, 45000);

    pendingRequest = { requestId, resolve, reject, timeout };
    apiPayload.value = JSON.stringify(payload);
    apiForm.action = API_URL;
    try {
      apiForm.submit();
    } catch (error) {
      clearTimeout(timeout);
      if (pendingRequest && pendingRequest.requestId === requestId) pendingRequest = null;
      reject(error);
    }
  });

  const queued = backendQueue.then(executeRequest, executeRequest);
  backendQueue = queued.catch(() => undefined);
  return queued;
}

window.addEventListener("message", event => {
  if (pythonEditorFrame && event.source === pythonEditorFrame.contentWindow) {
    let expectedOrigin = "";
    try { expectedOrigin = new URL(pythonEditorFrame.src).origin; } catch (error) { return; }
    if (event.origin !== expectedOrigin) return;
    handleOneCompilerMessage(event.data);
    return;
  }
  if (sqlEditorFrame && event.source === sqlEditorFrame.contentWindow) {
    let expectedOrigin = "";
    try { expectedOrigin = new URL(sqlEditorFrame.src).origin; } catch (error) { return; }
    if (event.origin !== expectedOrigin) return;
    handleOneCompilerSqlMessage(event.data);
    return;
  }
  if (!ALLOWED_RESPONSE_ORIGINS(event.origin)) return;
  const message = event.data;
  if (!message || message.type !== "CLIENT_ASSESSMENT_RESPONSE" || typeof message.payload !== "string") return;
  if (!pendingRequest) return;

  try {
    const result = decodeResponse(message.payload);
    if (result.requestId !== pendingRequest.requestId) return;
    const pending = pendingRequest;
    clearTimeout(pending.timeout);
    pendingRequest = null;
    pending.resolve(result);
  } catch (error) {
    const pending = pendingRequest;
    clearTimeout(pending.timeout);
    pendingRequest = null;
    pending.reject(new Error("Unable to read the server response."));
  }
});

function saveSession(data) {
  const stored = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken,
    candidateName: data.candidateName
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

function getSavedSession() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    return null;
  }
}

function clearSavedSession() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* Storage may be unavailable. */ }
}

/** Best-effort last-chance snapshot when a candidate closes or refreshes the tab. */
function sendEmergencyAutosaveBeacon() {
  if (!sessionState || isCompleted || typeof navigator.sendBeacon !== "function") return;
  const auth = { candidateId: sessionState.candidateId, sessionToken: sessionState.sessionToken };
  const send = (action, fields) => {
    try {
      const payload = JSON.stringify(Object.assign({ action: action }, auth, fields || {}));
      const body = new URLSearchParams({ payload: payload });
      // Keep within typical browser keepalive/beacon payload limits.
      if (body.toString().length > 58000) return false;
      return navigator.sendBeacon(API_URL, body);
    } catch (error) {
      return false;
    }
  };

  send("saveAnswers", { answers: Object.assign({}, answers) });

  const query = typeof currentSqlSource === "function" ? currentSqlSource() : sqlDraftQuery;
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  if (String(query || "").trim() || String(output || "").trim()) {
    send("saveSqlSubmission", { sqlQuery: String(query || ""), sqlOutput: String(output || "") });
  }

  if (String(pythonLatestCode || "").trim() && pythonLatestCode !== pythonLastSavedCode) {
    send("savePythonDraft", { pythonCode: String(pythonLatestCode) });
  }

  // Preserve the most recent Run output on abrupt tab close when it belongs
  // to the latest source. A newer un-run draft is saved separately above.
  const run = pythonLatestExecutionResult;
  const runCode = String(pythonLatestRunCode || "");
  if (run && runCode && runCode === String(pythonLatestCode || "")) {
    let exitCode = null;
    if (run.exitCode != null && Number.isFinite(Number(run.exitCode))) exitCode = Number(run.exitCode);
    else if (run.code != null && Number.isFinite(Number(run.code))) exitCode = Number(run.code);
    send("savePythonRun", {
      pythonCode: runCode,
      stdout: String(run.stdout || ""),
      stderr: String(run.stderr || run.error || ""),
      exitCode: exitCode
    });
  }
}

window.addEventListener("pagehide", sendEmergencyAutosaveBeacon);

function updateSaveStatus(text, kind = "normal") {
  if (!saveStatusNode) return;
  saveStatusNode.textContent = text;
  saveStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function applyServerAnswers(serverAnswers) {
  answers = createEmptyAnswers();
  if (serverAnswers && typeof serverAnswers === "object") {
    QUESTIONS.forEach(q => {
      const value = String(serverAnswers[q.id] || "").toUpperCase();
      if (["A", "B", "C", "D"].includes(value)) answers[q.id] = value;
    });
  }
  answerVersion = 0;
  savedVersion = 0;
}

function showActiveSession(data, restored) {
  sqlDraftQuery = data.sqlState && typeof data.sqlState.sqlQuery === "string" ? data.sqlState.sqlQuery : "";
  sqlDraftOutput = data.sqlState && typeof data.sqlState.sqlOutput === "string" ? data.sqlState.sqlOutput : "";
  sqlEditorCode = sqlDraftQuery;
  sqlEditorHasSource = Boolean(sqlDraftQuery);
  sqlEditorReady = false;
  sqlLastSavedQuery = sqlDraftQuery;
  sqlLastSavedOutput = sqlDraftOutput;
  sqlAssessmentRendered = false;
  pythonInitialCode = data.pythonState && typeof data.pythonState.pythonCode === "string"
    ? data.pythonState.pythonCode : buildPythonStarterCode();
  pythonLatestCode = pythonInitialCode;
  pythonLastSavedCode = pythonInitialCode;
  pythonLatestExecutionResult = null;
  pythonLatestRunCode = "";
  pythonEditorReady = false;
  pythonAssessmentRendered = false;

  sessionState = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken || (getSavedSession() || {}).sessionToken,
    candidateName: data.candidateName,
    sessionId: data.sessionId,
    deadline: data.deadline,
    function2DatasetCsv: String(data.function2DatasetCsv || ""),
    function2SampleCsv: String(data.function2SampleCsv || ""),
    function2RowCount: Number(data.function2RowCount || 0),
    localDeadline: Number.isFinite(Number(data.remainingMs))
      ? Date.now() + Number(data.remainingMs)
      : new Date(data.deadline).getTime()
  };

  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.textContent = "Welcome, " + sessionState.candidateName;
  sessionMessage.textContent = (restored ? "Your previous session has been restored." : "Your assessment has started.") + " Session ID: " + sessionState.sessionId;

  renderMcqSection();
  if (cameraPanelNode && cameraPanelNode.parentElement !== assessmentSection) {
    assessmentSection.insertBefore(cameraPanelNode, assessmentArea);
  }
  if (cameraConsentInput) cameraConsentInput.closest("label").hidden = true;
  if (cameraEnableButton) cameraEnableButton.hidden = true;
  startCountdown(sessionState.localDeadline);
  updateSaveStatus("All answers saved", "success");
  startCameraMonitoring(data, restored).catch(error => setCameraStatus("Camera monitoring issue: " + error.message, "warning"));
}

function updateMcqAnsweredStatus() {
  if (!mcqAnsweredCountNode) return;
  const answered = QUESTIONS.filter(q => Boolean(answers[q.id])).length;
  mcqAnsweredCountNode.textContent = answered + " of " + QUESTIONS.length + " questions answered.";
}

function renderMcqSection() {
  if (!sessionState || isCompleted) return;
  pythonAssessmentRendered = false;
  sqlAssessmentRendered = false;
  assessmentArea.replaceChildren();

  const sectionHeader = document.createElement("div");
  sectionHeader.className = "mcq-section-header";
  const heading = document.createElement("h3");
  heading.className = "question-text mcq-section-title";
  heading.textContent = "Section 1 – Intermediate MCQ Assessment";
  const marks = document.createElement("p");
  marks.className = "mcq-section-marks";
  marks.textContent = "20 questions · Total: 40 marks";
  const instruction = document.createElement("p");
  instruction.className = "mcq-section-instruction";
  instruction.textContent = "Answer all questions in sequence. All 20 questions are displayed together below. Your selected answers are saved automatically.";
  mcqAnsweredCountNode = document.createElement("p");
  mcqAnsweredCountNode.className = "mcq-answered-count";
  mcqAnsweredCountNode.setAttribute("aria-live", "polite");
  sectionHeader.append(heading, marks, instruction, mcqAnsweredCountNode);
  assessmentArea.appendChild(sectionHeader);

  const questionList = document.createElement("div");
  questionList.className = "mcq-question-list";

  QUESTIONS.forEach((q, index) => {
    const card = document.createElement("section");
    card.className = "mcq-question-card";
    card.dataset.questionId = q.id;

    const meta = document.createElement("div");
    meta.className = "mcq-question-meta";
    const number = document.createElement("span");
    number.className = "mcq-question-number";
    number.textContent = "Question " + (index + 1);
    // Keep subject/topic labels hidden so candidates assess each question on its merits.
    meta.appendChild(number);

    const prompt = document.createElement("h4");
    prompt.className = "mcq-question-prompt";
    prompt.textContent = q.text;

    const optionsWrap = document.createElement("div");
    optionsWrap.className = "mcq-options mcq-options-list";
    Object.entries(q.options).forEach(([letter, labelText]) => {
      const label = document.createElement("label");
      label.className = "mcq-option";
      if (answers[q.id] === letter) label.classList.add("selected");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answer-" + q.id;
      radio.value = letter;
      radio.checked = answers[q.id] === letter;
      radio.disabled = isSubmitting;
      radio.addEventListener("change", () => {
        answers[q.id] = letter;
        answerVersion++;
        optionsWrap.querySelectorAll(".mcq-option").forEach(option => option.classList.remove("selected"));
        label.classList.add("selected");
        updateMcqAnsweredStatus();
        updateSaveStatus("Saving your answer…");
        flushAnswers().catch(error => updateSaveStatus(error.message, "error"));
      });

      const letterNode = document.createElement("span");
      letterNode.className = "option-letter";
      letterNode.textContent = letter;
      const textNode = document.createElement("span");
      textNode.className = "option-text";
      textNode.textContent = labelText;
      label.append(radio, letterNode, textNode);
      optionsWrap.appendChild(label);
    });

    card.append(meta, prompt, optionsWrap);
    questionList.appendChild(card);
  });
  assessmentArea.appendChild(questionList);

  const saveStatus = document.createElement("p");
  saveStatus.id = "answerSaveStatus";
  saveStatus.className = "save-status mcq-save-status";
  saveStatusNode = saveStatus;
  assessmentArea.appendChild(saveStatus);

  const actions = document.createElement("div");
  actions.className = "review-actions mcq-section-actions";
  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "submit-button";
  continueButton.textContent = "Continue to Section 2 – SQL";
  continueButton.disabled = isSubmitting;
  continueButton.addEventListener("click", async () => {
    try {
      continueButton.disabled = true;
      const saved = await flushAnswers();
      if (saved === false || isCompleted) return;
      const unanswered = QUESTIONS.filter(q => !answers[q.id]).length;
      if (unanswered > 0 && !window.confirm("You have " + unanswered + " unanswered question(s). Continue to Section 2 – SQL? You can return to Section 1 using the Back button in the SQL section.")) {
        continueButton.disabled = false;
        return;
      }
      renderSqlSection();
    } catch (error) {
      updateSaveStatus("Could not save your MCQ answers. Please retry. " + error.message, "error");
      continueButton.disabled = false;
    }
  });
  actions.appendChild(continueButton);
  assessmentArea.appendChild(actions);

  updateMcqAnsweredStatus();
  updateSaveStatus("Your answers are saved automatically when you select an option.", "success");
}

function setSqlStatus(message, kind = "normal") {
  if (!sqlStatusNode) return;
  sqlStatusNode.textContent = message;
  sqlStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function extractFitnessTrackerQueryFromEditor(source) {
  const text = String(source == null ? "" : source);
  const upper = text.toUpperCase();
  const at = upper.lastIndexOf(FITNESS_TRACKER_QUERY_MARKER);
  return at >= 0 ? text.slice(at + FITNESS_TRACKER_QUERY_MARKER.length).trim() : text.trim();
}

function buildFitnessTrackerEditorSource(savedSource) {
  const saved = String(savedSource == null ? "" : savedSource);
  if (saved.toUpperCase().includes(FITNESS_TRACKER_QUERY_MARKER)) return saved;
  const query = saved.trim();
  return FITNESS_TRACKER_SCHEMA_SQL + "\n\n" + FITNESS_TRACKER_QUERY_MARKER +
    "\n-- Write your SELECT query below. Do not change the setup script above.\n" + query;
}

function extractSqlCodeFromFiles(files) {
  if (!Array.isArray(files)) return null;
  const file = files.find(item => item && typeof item.content === "string" && /\.sql$/i.test(String(item.name || ""))) ||
    files.find(item => item && typeof item.content === "string");
  return file ? String(file.content) : null;
}

function populateFitnessTrackerSqlEditor() {
  if (!sqlEditorFrame || !sqlEditorFrame.contentWindow || isCompleted) return;
  const source = buildFitnessTrackerEditorSource(sqlDraftQuery);
  sqlEditorCode = source;
  sqlEditorHasSource = true;
  if (sqlQueryInput) sqlQueryInput.value = extractFitnessTrackerQueryFromEditor(source);
  sqlEditorFrame.contentWindow.postMessage({
    eventType: "populateCode",
    language: "mysql",
    files: [{ name: "main.sql", content: source }]
  }, "*");
  sqlEditorReady = true;
  scheduleSqlDraftSave();
  setSqlStatus("MySQL workspace loaded with the Fitness Tracker schema. Your SQL draft autosaves while you work. Use Save SQL Answer to save your work; your latest query and output also autosave while you work.", "success");
}

function handleOneCompilerSqlMessage(data) {
  if (!data || typeof data !== "object" || isCompleted) return;
  const incomingCode = extractSqlCodeFromFiles(data.files);
  if (incomingCode !== null) {
    sqlEditorCode = incomingCode;
    sqlEditorHasSource = true;
    sqlDraftQuery = incomingCode;
    if (sqlQueryInput) sqlQueryInput.value = extractFitnessTrackerQueryFromEditor(incomingCode);
    scheduleSqlDraftSave();
  }

  // OneCompiler may include the result in its message. Keep the manual output box as a fallback.
  const result = data.result && typeof data.result === "object" ? data.result : null;
  const stdout = result && typeof result.stdout === "string" ? result.stdout : "";
  if (stdout.trim()) {
    sqlDraftOutput = stdout;
    if (sqlOutputInput) sqlOutputInput.value = stdout;
    scheduleSqlDraftSave();
    setSqlStatus("SQL execution output received. Saving query and output…", "success");
  }
}

function scheduleSqlDraftSave() {
  if (!sessionState || isCompleted) return;
  if (sqlDraftTimer) clearTimeout(sqlDraftTimer);
  setSqlStatus("SQL changed. Saving your latest query and output…");
  sqlDraftTimer = setTimeout(() => {
    sqlDraftTimer = null;
    saveSqlSubmissionNow()
      .then(() => setSqlStatus("Latest SQL query and output autosaved securely.", "success"))
      .catch(error => setSqlStatus("SQL autosave failed: " + error.message, "error"));
  }, 900);
}

function renderSqlSection() {
  if (!sessionState || isCompleted) return;
  sqlAssessmentRendered = true;
  pythonAssessmentRendered = false;
  pythonEditorFrame = null;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Section 2 – SQL Coding Task: Fitness Tracker – Workout Activity Summary";

  const marks = document.createElement("p");
  marks.className = "sql-marks";
  marks.textContent = "Total: 30 marks | Easy level | MySQL 8.0+ | Suggested time: 20 minutes | One SQL query";

  const scenarioBlock = document.createElement("div");
  scenarioBlock.className = "sql-question-text";
  scenarioBlock.style.cssText = "background:#f8fafc;border:1px solid #dbe3ee;border-radius:10px;padding:16px 18px;margin:12px 0 18px;line-height:1.6;color:#263548";
  const scenarioTitle = document.createElement("h4");
  scenarioTitle.textContent = "Business scenario";
  scenarioTitle.style.cssText = "margin:0 0 6px;color:#173b70;font-size:18px";
  const scenario = document.createElement("p");
  scenario.textContent = "A fitness tracking company wants to identify users who burned more than 500 calories across their completed workouts.";
  scenario.style.margin = "0 0 12px";
  const taskTitle = document.createElement("h4");
  taskTitle.textContent = "Your task";
  taskTitle.style.cssText = "margin:0 0 6px;color:#173b70;font-size:16px";
  const task = document.createElement("p");
  task.textContent = "Write one SQL query using the users and workouts tables to return username, total_workouts and total_calories.";
  task.style.margin = "0 0 10px";
  const rulesTitle = document.createElement("h4");
  rulesTitle.textContent = "Business rules";
  rulesTitle.style.cssText = "margin:0 0 5px;color:#173b70;font-size:16px";
  const rules = document.createElement("ul");
  rules.style.cssText = "margin:0;padding-left:22px";
  ["Consider only completed workouts (ended_at IS NOT NULL).", "Count completed workouts for each user.", "Calculate total calories burned for each user.", "Include only users whose total calories exceed 500.", "Sort by total_calories in descending order."].forEach(text => { const li=document.createElement("li"); li.textContent=text; rules.appendChild(li); });
  scenarioBlock.append(scenarioTitle, scenario, taskTitle, task, rulesTitle, rules);

  const note = document.createElement("p");
  note.className = "sql-note";
  note.textContent = "The Fitness Tracker schema and sample data are already loaded into the MySQL editor. Write your SELECT query below the STUDENT QUERY marker. Each Run recreates the tables and reloads the sample data automatically.";

  const schemaReference = document.createElement("details");
  schemaReference.className = "sql-schema-reference";
  const schemaSummary = document.createElement("summary");
  schemaSummary.textContent = "View database schema – 2 tables";
  const schemaIntro = document.createElement("p");
  schemaIntro.className = "sql-note";
  schemaIntro.textContent = "The CREATE TABLE statements and sample records are preloaded in the editor. Use this quick reference to identify the available tables and columns.";
  const schemaList = document.createElement("ul");
  schemaList.className = "sql-schema-list";
  const schemaTables = [
    ["users", "id, username, email, date_of_birth, gender, height_cm, created_at"],
    ["workouts", "id, user_id, name, notes, started_at, ended_at, total_volume_kg, calories_burned"]
  ];
  schemaTables.forEach(([tableName, columnsText]) => {
    const item = document.createElement("li");
    const table = document.createElement("strong");
    table.textContent = tableName + " – ";
    const columnsTextNode = document.createElement("span");
    columnsTextNode.textContent = columnsText;
    item.append(table, columnsTextNode);
    schemaList.appendChild(item);
  });
  schemaReference.append(schemaSummary, schemaIntro, schemaList);

  // Small sample previews help candidates understand the table structure without revealing the answer.
  const sampleTitle = document.createElement("h4");
  sampleTitle.textContent = "Sample records";
  sampleTitle.style.cssText = "margin:14px 0 8px;color:#173b70";
  const makePreviewTable = (headers, rows) => {
    const table = document.createElement("table");
    table.style.cssText = "width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:14px";
    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    headers.forEach(value => { const th=document.createElement("th"); th.textContent=value; th.style.cssText="text-align:left;background:#eaf1fb;border:1px solid #cbd5e1;padding:8px"; hr.appendChild(th); });
    thead.appendChild(hr); table.appendChild(thead);
    const tbody = document.createElement("tbody");
    rows.forEach(row => { const tr=document.createElement("tr"); row.forEach(value => { const td=document.createElement("td"); td.textContent=String(value); td.style.cssText="border:1px solid #cbd5e1;padding:8px"; tr.appendChild(td); }); tbody.appendChild(tr); });
    table.appendChild(tbody); return table;
  };
  const usersPreview = makePreviewTable(["id", "username", "email"], [
    [1, "iron_mike", "mike@fit.com"], [2, "yoga_sara", "sara@fit.com"], [3, "runner_james", "james@fit.com"]
  ]);
  const workoutsPreview = makePreviewTable(["id", "user_id", "name", "calories_burned"], [
    [1, 1, "Heavy Lower A", 620], [2, 1, "Upper Push", 480], [3, 3, "Morning Run", 520]
  ]);
  schemaReference.append(sampleTitle, usersPreview, workoutsPreview);

  const workspace = document.createElement("div");
  workspace.className = "sql-workspace";
  const editorLabel = document.createElement("h4");
  editorLabel.className = "sql-subheading";
  editorLabel.textContent = "OneCompiler MySQL 8.0+ workspace";
  sqlEditorFrame = document.createElement("iframe");
  sqlEditorFrame.id = "oneCompilerMySqlEditor";
  sqlEditorFrame.title = "MySQL coding workspace";
  sqlEditorFrame.src = "https://onecompiler.org/embed/mysql?codeChangeEvent=true&listenToEvents=true&hideLanguageSelection=true&hideNew=true&hideTitle=true";
  sqlEditorFrame.loading = "eager";
  sqlEditorFrame.setAttribute("allowfullscreen", "allowfullscreen");
  sqlEditorFrame.style.width = "100%";
  sqlEditorFrame.style.minHeight = "560px";
  sqlEditorFrame.style.border = "1px solid #cbd5e1";
  sqlEditorFrame.style.borderRadius = "12px";
  sqlEditorFrame.addEventListener("load", () => setTimeout(populateFitnessTrackerSqlEditor, 1500));

  const status = document.createElement("p");
  status.className = "save-status";
  status.setAttribute("role", "status");
  sqlStatusNode = status;
  status.textContent = "Loading MySQL workspace…";
  workspace.append(editorLabel, sqlEditorFrame);

  const columnsTitle = document.createElement("h4");
  columnsTitle.className = "sql-subheading";
  columnsTitle.textContent = "Required output columns";
  const columns = document.createElement("p");
  columns.className = "sql-column-list";
  columns.textContent = "username, total_workouts, total_calories";

  const outputNote = document.createElement("p");
  outputNote.className = "sql-note";
  outputNote.textContent = "Return one row per user who meets the calorie condition. Keep the output columns in the exact order shown above. The sample below demonstrates the output layout only; these are illustrative values, not assessment answers.";
  const expectedTitle = document.createElement("h4");
  expectedTitle.className = "sql-subheading";
  expectedTitle.textContent = "Sample expected output format";
  const expectedTable = document.createElement("table");
  expectedTable.style.cssText = "width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:14px";
  [["username", "total_workouts", "total_calories"], ["sample_user_a", "2", "750"], ["sample_user_b", "3", "900"]].forEach((row, index) => {
    const tr = document.createElement("tr");
    row.forEach(value => { const cell=document.createElement(index===0 ? "th" : "td"); cell.textContent=value; cell.style.cssText="text-align:left;border:1px solid #cbd5e1;padding:9px;background:"+(index===0?"#eaf1fb":"#fff"); tr.appendChild(cell); });
    expectedTable.appendChild(tr);
  });

  const sampleInstruction = document.createElement("p");
  sampleInstruction.className = "sql-note";
  sampleInstruction.textContent = "The editor sends code changes to the portal for autosaving. If the Run result is not captured automatically, copy the complete result grid and paste it into the output box below; that box also autosaves.";

  const queryLabel = document.createElement("label");
  queryLabel.className = "sql-input-label";
  queryLabel.setAttribute("for", "fitnessSqlQuery");
  queryLabel.textContent = "SQL query";
  sqlQueryInput = document.createElement("textarea");
  sqlQueryInput.id = "fitnessSqlQuery";
  sqlQueryInput.className = "sql-textarea";
  sqlQueryInput.rows = 5;
  sqlQueryInput.placeholder = "Paste your SELECT query here if it is not captured automatically.";
  sqlQueryInput.value = extractFitnessTrackerQueryFromEditor(sqlDraftQuery);
  sqlQueryInput.addEventListener("input", () => {
    sqlEditorCode = sqlQueryInput.value;
    sqlEditorHasSource = false;
    sqlDraftQuery = sqlQueryInput.value;
    scheduleSqlDraftSave();
  });

  const outputLabel = document.createElement("label");
  outputLabel.className = "sql-input-label";
  outputLabel.setAttribute("for", "stockSqlOutput");
  outputLabel.textContent = "Execution output (autosaved; paste here if not captured from the editor)";
  sqlOutputInput = document.createElement("textarea");
  sqlOutputInput.id = "stockSqlOutput";
  sqlOutputInput.className = "sql-textarea sql-output-textarea";
  sqlOutputInput.rows = 10;
  sqlOutputInput.placeholder = "Paste the complete result table, including column headings and all 3 eligible user records.";
  sqlOutputInput.value = sqlDraftOutput;
  sqlOutputInput.addEventListener("input", () => {
    sqlDraftOutput = sqlOutputInput.value;
    scheduleSqlDraftSave();
  });

  const buttons = document.createElement("div");
  buttons.className = "review-actions sql-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "Back to Section 1 – MCQs";
  back.disabled = isSubmitting;
  back.addEventListener("click", async () => {
    try {
      await flushSqlSubmission();
      renderMcqSection();
    } catch (error) {
      setSqlStatus("SQL work could not be saved. Please retry. " + error.message, "error");
    }
  });

  const save = document.createElement("button");
  save.type = "button";
  save.className = "sql-save-button";
  save.textContent = "Save SQL Answer";
  save.title = "Save the current SQL query and execution output to your candidate record.";
  save.disabled = isSubmitting;
  save.addEventListener("click", async () => {
    const queryBeforeSave = currentSqlSource();
    const outputBeforeSave = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
    if (!String(queryBeforeSave || "").trim() && !String(outputBeforeSave || "").trim()) {
      setSqlStatus("Nothing to save yet. Enter your SQL query and paste or generate its execution output first.", "error");
      return;
    }

    const originalLabel = save.textContent;
    try {
      save.disabled = true;
      save.textContent = "Saving SQL Answer…";
      const result = await flushSqlSubmission();
      if (result === true) {
        setSqlStatus("Your latest SQL query and output are already saved in your candidate record.", "success");
      } else {
        setSqlStatus(result && result.message
          ? result.message
          : "SQL query and output saved securely. Your latest saved work will be evaluated at submission.", "success");
      }
    } catch (error) {
      setSqlStatus("SQL save failed: " + error.message, "error");
    } finally {
      save.textContent = originalLabel;
      save.disabled = isSubmitting;
    }
  });

  const next = document.createElement("button");
  next.type = "button";
  next.className = "submit-button";
  next.textContent = "Continue to Python coding";
  next.disabled = isSubmitting;
  next.addEventListener("click", async () => {
    try {
      next.disabled = true;
      await flushSqlSubmission();
      renderPythonSection();
    } catch (error) {
      setSqlStatus("SQL work could not be saved. Please retry. " + error.message, "error");
    } finally {
      next.disabled = isSubmitting;
    }
  });
  buttons.append(back, save, next);

  assessmentArea.append(heading, marks, scenarioBlock, note, schemaReference, workspace,
    columnsTitle, columns, outputNote, expectedTitle, expectedTable, sampleInstruction,
    queryLabel, sqlQueryInput, outputLabel, sqlOutputInput, buttons, status);
}

function currentSqlSource() {
  return sqlEditorHasSource ? sqlEditorCode : (sqlQueryInput ? sqlQueryInput.value : sqlDraftQuery);
}

async function saveSqlSubmissionNow() {
  if (!sessionState || isCompleted) return { ok: false, message: "Assessment session is not active." };
  if (sqlSavePromise) {
    const pending = sqlSavePromise;
    await pending;
    if (sqlSavePromise === pending) sqlSavePromise = null;
  }

  const query = currentSqlSource();
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  sqlDraftQuery = query;
  sqlDraftOutput = output;
  if (query === sqlLastSavedQuery && output === sqlLastSavedOutput) {
    return { ok: true, message: "Latest SQL work is already saved." };
  }

  const operation = callBackend({
    action: "saveSqlSubmission",
    candidateId: sessionState.candidateId,
    sessionToken: sessionState.sessionToken,
    sqlQuery: query,
    sqlOutput: output
  }).then(result => {
    if (!result.ok) {
      if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") showCompleted(result);
      throw new Error(result.message || "SQL work could not be saved.");
    }
    sqlLastSavedQuery = query;
    sqlLastSavedOutput = output;
    return result;
  });
  sqlSavePromise = operation;
  try {
    return await operation;
  } finally {
    if (sqlSavePromise === operation) sqlSavePromise = null;
  }
}

async function flushSqlSubmission() {
  if (sqlDraftTimer) {
    clearTimeout(sqlDraftTimer);
    sqlDraftTimer = null;
  }
  if (sqlSavePromise) await sqlSavePromise;
  const query = currentSqlSource();
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  sqlDraftQuery = query;
  sqlDraftOutput = output;
  if (query === sqlLastSavedQuery && output === sqlLastSavedOutput) return true;
  if (!query.trim() && !output.trim() && sqlLastSavedQuery === null) return true;
  return await saveSqlSubmissionNow();
}

function setPythonStatus(message, kind = "normal") {
  if (!pythonEditorStatusNode) return;
  pythonEditorStatusNode.textContent = message;
  pythonEditorStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function buildPythonRunnerCode() {
  return [
    "from pathlib import Path",
    "import runpy",
    "import sys",
    "",
    "solution = Path('solution.py')",
    "if not solution.exists():",
    "    raise FileNotFoundError('Please write your answer in solution.py.')",
    "runpy.run_path(str(solution), run_name='__main__')",
    "output_file = Path('submission.json')",
    "if not output_file.exists():",
    "    raise FileNotFoundError('Your code must create submission.json.')",
    "print('\\n__SUBMISSION_JSON_START__')",
    "print(output_file.read_text(encoding='utf-8'), end='')",
    "if not output_file.read_text(encoding='utf-8').endswith('\\n'):",
    "    print()",
    "print('__SUBMISSION_JSON_END__')",
    ""
  ].join("\n");
}

function buildPythonStarterCode() {
  // Students must write the complete solution themselves.
  return "";
}

function extractPythonCodeFromFiles(files) {
  if (!Array.isArray(files)) return null;
  const file = files.find(item => {
    const name = String(item && (item.name || item.path || item.fileName) || "").replace(/\\/g, "/");
    return name === "solution.py" || name.endsWith("/solution.py");
  });
  if (!file) return null;
  if (typeof file.content === "string") return file.content;
  if (typeof file.code === "string") return file.code;
  return null;
}

function populatePythonAssessmentFiles() {
  if (!pythonEditorFrame || !pythonEditorFrame.contentWindow || isCompleted) return;
  const savedCode = pythonInitialCode;
  if (!sessionState.function2DatasetCsv || !sessionState.function2SampleCsv || !sessionState.function2RowCount) {
    setPythonStatus("The official Sales Category dataset could not be loaded from the assessment server. Please contact the administrator.", "error");
    return;
  }
  const files = [
    { name: "main.py", content: buildPythonRunnerCode() },
    { name: "solution.py", content: savedCode },
    { name: "dataset/dataset.csv", content: sessionState.function2DatasetCsv },
    { name: "dataset/sample_submission.json", content: sessionState.function2SampleCsv }
  ];
  pythonEditorFrame.contentWindow.postMessage({
    eventType: "populateCode",
    language: "python",
    files: files
  }, "*");
  pythonLatestCode = savedCode;
  pythonEditorReady = true;
  setPythonStatus("Python workspace loaded. Write your solution in solution.py; dataset files are included.", "success");
}

function schedulePythonDraftSave(code) {
  if (!sessionState || isCompleted || isSubmitting) return;
  pythonLatestCode = String(code == null ? "" : code);
  pythonInitialCode = pythonLatestCode;
  if (pythonDraftTimer) clearTimeout(pythonDraftTimer);
  setPythonStatus("Code changed. Saving your latest draft…");
  pythonDraftTimer = setTimeout(() => {
    pythonDraftTimer = null;
    savePythonDraftNow(pythonLatestCode).catch(error => setPythonStatus("Draft save failed: " + error.message, "error"));
  }, 900);
}

async function savePythonDraftNow(code) {
  if (!sessionState || isCompleted) return true;
  const snapshot = String(code == null ? "" : code);
  if (snapshot === pythonLastSavedCode) return true;
  const result = await callBackend({
    action: "savePythonDraft",
    candidateId: sessionState.candidateId,
    sessionToken: sessionState.sessionToken,
    pythonCode: snapshot
  });
  if (!result.ok) {
    if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
      showCompleted(result);
      return false;
    }
    throw new Error(result.message || "Python draft could not be saved.");
  }
  pythonLastSavedCode = snapshot;
  setPythonStatus("Latest source code saved securely as your candidate .py file.", "success");
  return true;
}

async function flushPythonDraft() {
  if (pythonDraftTimer) {
    clearTimeout(pythonDraftTimer);
    pythonDraftTimer = null;
  }
  if (pythonRunSavePromise) {
    await pythonRunSavePromise;
  }
  return savePythonDraftNow(pythonLatestCode);
}

async function savePythonExecution(code, result) {
  if (!sessionState || isCompleted) return;
  const snapshot = String(code == null ? "" : code);
  const stdout = String(result && result.stdout != null ? result.stdout : "");
  const stderr = String(result && (result.stderr || result.error) != null ? (result.stderr || result.error) : "");
  let exitCode = null;
  if (result && result.exitCode != null && Number.isFinite(Number(result.exitCode))) exitCode = Number(result.exitCode);
  else if (result && result.code != null && Number.isFinite(Number(result.code))) exitCode = Number(result.code);

  const thisRunPromise = (async () => {
    const response = await callBackend({
      action: "savePythonRun",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      pythonCode: snapshot,
      stdout: stdout,
      stderr: stderr,
      exitCode: exitCode
    });
    if (!response.ok) {
      if (response.completed || response.code === "TIME_EXPIRED" || response.code === "ALREADY_SUBMITTED") {
        showCompleted(response);
        return false;
      }
      throw new Error(response.message || "Python run could not be saved.");
    }
    pythonLastSavedCode = snapshot;
    // Do not overwrite a newer edit that arrived while this Run was being saved.
    const isSaved = response.runStatus === "RUN_SAVED";
    setPythonStatus(response.message || (isSaved ? "Source .py and submission.json saved." : "Run saved, but output needs attention."), isSaved ? "success" : "error");
    return true;
  })();
  pythonRunSavePromise = thisRunPromise;

  try { return await thisRunPromise; }
  finally {
    if (pythonRunSavePromise === thisRunPromise) pythonRunSavePromise = null;
  }
}

function handleOneCompilerMessage(data) {
  if (!data || typeof data !== "object" || !data.language || !Array.isArray(data.files) || isCompleted) return;
  const code = extractPythonCodeFromFiles(data.files);
  if (code !== null) schedulePythonDraftSave(code);

  if (data.result && typeof data.result.stdout === "string") {
    const executedCode = code !== null ? code : pythonLatestCode;
    pythonLatestExecutionResult = data.result;
    pythonLatestRunCode = String(executedCode || "");
    if (pythonDraftTimer) {
      clearTimeout(pythonDraftTimer);
      pythonDraftTimer = null;
    }
    setPythonStatus("Run completed. Saving the exact code and output…");
    savePythonExecution(executedCode, data.result).catch(error => setPythonStatus("Run save failed: " + error.message, "error"));
  }
}

function renderPythonSection() {
  if (!sessionState || isCompleted) return;
  sqlAssessmentRendered = false;
  sqlEditorFrame = null;
  sqlEditorReady = false;
  pythonAssessmentRendered = true;
  assessmentArea.replaceChildren();

  // HackerEarth-style problem statement layout. This changes presentation only;
  // the existing dataset, runner, autosave, evaluation and submission flow remain intact.
  const page = document.createElement("div");
  page.className = "python-assessment-page";
  page.style.cssText = "display:grid;gap:18px;max-width:1100px;margin:0 auto;color:#1e293b";

  const header = document.createElement("div");
  header.style.cssText = "background:#102b52;color:#fff;border-radius:12px;padding:20px 22px";
  const heading = document.createElement("h3");
  heading.textContent = "Section 3 – Python Coding Challenge";
  heading.style.cssText = "margin:0 0 8px;font-size:22px;color:#fff";
  const intro = document.createElement("p");
  intro.textContent = "Sales Category Analysis";
  intro.style.cssText = "margin:0 0 14px;color:#e2e8f0;font-size:16px";
  const meta = document.createElement("div");
  meta.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
  ["30 Marks", "Python 3", "Pandas", "Suggested time: 30 minutes"].forEach(value => {
    const chip = document.createElement("span");
    chip.textContent = value;
    chip.style.cssText = "display:inline-block;padding:6px 10px;border:1px solid #7892b5;border-radius:20px;background:#1d416e;color:#fff;font-size:12px;font-weight:600";
    meta.appendChild(chip);
  });
  header.append(heading, intro, meta);

  const problemCard = document.createElement("section");
  problemCard.style.cssText = "background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:18px 20px;line-height:1.65";
  const problemTitle = document.createElement("h4");
  problemTitle.textContent = "Problem Statement";
  problemTitle.style.cssText = "margin:0 0 8px;color:#173b70;font-size:18px";
  const scenario = document.createElement("p");
  scenario.textContent = "A retail company wants to analyze the sales performance of its product categories. You are provided with a dataset containing sales records. Using Python 3 and Pandas, calculate the total sales for the specified product categories and identify the category with the highest total sales. Your analysis must be performed using the supplied dataset.";
  scenario.style.cssText = "margin:0;color:#334155";
  problemCard.append(problemTitle, scenario);

  const tasksCard = document.createElement("section");
  tasksCard.style.cssText = "background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:18px 20px";
  const taskTitle = document.createElement("h4");
  taskTitle.textContent = "Tasks and Marks";
  taskTitle.style.cssText = "margin:0 0 12px;color:#173b70;font-size:18px";
  const taskList = document.createElement("div");
  taskList.style.cssText = "display:grid;gap:9px";
  [
    ["1.1", "Calculate the total sales for the Stationary category.", "5 marks"],
    ["1.2", "Calculate the total sales for the Electronics category.", "5 marks"],
    ["1.3", "Calculate the total sales for the Cosmetics category.", "5 marks"],
    ["1.4", "Calculate the total sales for the Clothing category.", "5 marks"],
    ["1.5", "Identify the product category with the highest total sales.", "10 marks"]
  ].forEach(([number, description, marks]) => {
    const row = document.createElement("div");
    row.style.cssText = "display:grid;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px";
    const numberNode = document.createElement("strong");
    numberNode.textContent = number;
    numberNode.style.cssText = "color:#1d4ed8;font-size:14px";
    const descriptionNode = document.createElement("span");
    descriptionNode.textContent = description;
    descriptionNode.style.cssText = "font-size:14px";
    const marksNode = document.createElement("span");
    marksNode.textContent = marks;
    marksNode.style.cssText = "white-space:nowrap;color:#0f766e;font-weight:700;font-size:13px";
    row.append(numberNode, descriptionNode, marksNode);
    taskList.appendChild(row);
  });
  tasksCard.append(taskTitle, taskList);

  const detailsGrid = document.createElement("div");
  detailsGrid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px";
  const variableCard = document.createElement("section");
  variableCard.style.cssText = "background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:16px 18px";
  const variableTitle = document.createElement("h4");
  variableTitle.textContent = "Dataset Fields";
  variableTitle.style.cssText = "margin:0 0 8px;color:#173b70;font-size:16px";
  const variables = document.createElement("ul");
  variables.style.cssText = "margin:0;padding-left:20px;line-height:1.7;color:#334155;font-size:14px";
  [
    "ID – Unique identifier for each sales record.",
    "Product_Category – Product category associated with the sales record.",
    "Price – Price or sales value recorded for the product."
  ].forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    variables.appendChild(item);
  });
  variableCard.append(variableTitle, variables);

  const submissionCard = document.createElement("section");
  submissionCard.style.cssText = "background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:16px 18px";
  const submissionTitle = document.createElement("h4");
  submissionTitle.textContent = "Required Submission";
  submissionTitle.style.cssText = "margin:0 0 8px;color:#173b70;font-size:16px";
  const submission = document.createElement("p");
  submission.textContent = "Create a file named submission.json containing exactly five keys: 1.1, 1.2, 1.3, 1.4 and 1.5. Values for 1.1–1.4 must be numeric and rounded to two decimal places. The value for 1.5 must be the product category name as text, matching the dataset exactly.";
  submission.style.cssText = "margin:0;color:#334155;font-size:14px;line-height:1.6";
  submissionCard.append(submissionTitle, submission);
  detailsGrid.append(variableCard, submissionCard);

  const instructionsCard = document.createElement("section");
  instructionsCard.style.cssText = "background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:16px 20px";
  const instructionTitle = document.createElement("h4");
  instructionTitle.textContent = "Candidate Instructions";
  instructionTitle.style.cssText = "margin:0 0 8px;color:#173b70;font-size:16px";
  const instructions = document.createElement("ol");
  instructions.style.cssText = "margin:0;padding-left:22px;line-height:1.7;color:#1e3a5f;font-size:14px";
  [
    "Write your complete Python solution in solution.py. The editor is intentionally blank; you must write the code yourself.",
    "Use Python 3 and Pandas to perform the analysis.",
    "Read the supplied dataset using pd.read_csv('dataset/dataset.csv').",
    "Calculate each category total from the dataset and round the numeric results to two decimal places.",
    "Identify the category with the highest total sales from your calculated results. Do not hardcode the answers.",
    "Create the submission dictionary with the five required keys and save it to submission.json using json.dump(submission, file, indent=4).",
    "Click Run and wait for confirmation that your source code and submission.json output have been saved."
  ].forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    instructions.appendChild(item);
  });
  instructionsCard.append(instructionTitle, instructions);

  const workspace = document.createElement("section");
  workspace.style.cssText = "background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:16px;overflow:hidden";
  const workspaceHeader = document.createElement("div");
  workspaceHeader.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px";
  const label = document.createElement("h4");
  label.textContent = "Coding Workspace";
  label.style.cssText = "margin:0;color:#173b70;font-size:18px";
  const languageTag = document.createElement("span");
  languageTag.textContent = "Python 3 · Pandas";
  languageTag.style.cssText = "padding:5px 10px;border-radius:16px;background:#e0f2fe;color:#075985;font-size:12px;font-weight:700";
  workspaceHeader.append(label, languageTag);

  const editorHint = document.createElement("p");
  editorHint.textContent = "Write your solution in solution.py. The dataset and runner files are provided in the editor workspace.";
  editorHint.style.cssText = "margin:0 0 12px;color:#475569;font-size:13px;line-height:1.5";

  pythonEditorFrame = document.createElement("iframe");
  pythonEditorFrame.id = "oneCompilerPythonEditor";
  pythonEditorFrame.title = "Python coding workspace";
  pythonEditorFrame.src = "https://onecompiler.org/embed/python?codeChangeEvent=true&listenToEvents=true&hideLanguageSelection=true&hideNew=true&hideTitle=true";
  pythonEditorFrame.loading = "eager";
  pythonEditorFrame.setAttribute("allowfullscreen", "allowfullscreen");
  pythonEditorFrame.style.width = "100%";
  pythonEditorFrame.style.minHeight = "540px";
  pythonEditorFrame.style.border = "1px solid #cbd5e1";
  pythonEditorFrame.style.borderRadius = "10px";
  pythonEditorFrame.addEventListener("load", () => setTimeout(populatePythonAssessmentFiles, 1800));

  pythonEditorStatusNode = document.createElement("p");
  pythonEditorStatusNode.className = "save-status";
  pythonEditorStatusNode.setAttribute("role", "status");
  pythonEditorStatusNode.textContent = "Loading Python workspace…";
  pythonEditorStatusNode.style.cssText = "margin:10px 0 0;padding:9px 11px;border-radius:7px;background:#f8fafc;font-size:13px";

  workspace.append(workspaceHeader, editorHint, pythonEditorFrame, pythonEditorStatusNode);

  const buttons = document.createElement("div");
  buttons.className = "review-actions";
  buttons.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:4px";

  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "← Back to SQL section";
  back.disabled = isSubmitting;
  back.addEventListener("click", async () => {
    try {
      const saved = await flushPythonDraft();
      if (saved === false || isCompleted) return;
      pythonEditorFrame = null;
      renderSqlSection();
    } catch (error) {
      setPythonStatus("Could not save your latest code. Please stay on this section and retry. " + error.message, "error");
    }
  });

  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "submit-button";
  submit.textContent = "Submit Assessment";
  submit.disabled = isSubmitting;
  submit.addEventListener("click", () => submitAssessment(false));
  buttons.append(back, submit);

  page.append(header, problemCard, tasksCard, detailsGrid, instructionsCard, workspace, buttons);
  assessmentArea.appendChild(page);
}

async function flushAnswers() {
  if (!sessionState || isCompleted) return true;
  if (savePumpPromise) return savePumpPromise;

  savePumpPromise = (async () => {
    while (savedVersion < answerVersion) {
      const sendingVersion = answerVersion;
      const snapshot = Object.assign({}, answers);
      const result = await callBackend({
        action: "saveAnswers",
        candidateId: sessionState.candidateId,
        sessionToken: sessionState.sessionToken,
        answers: snapshot
      });

      if (!result.ok) {
        if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
          showCompleted(result);
          return false;
        }
        throw new Error(result.message || "Answer could not be saved.");
      }

      savedVersion = sendingVersion;
      updateSaveStatus("All answers saved", "success");
    }
    return true;
  })();

  try {
    return await savePumpPromise;
  } finally {
    savePumpPromise = null;
  }
}

function startCountdown(deadlineValue) {
  if (timerInterval) clearInterval(timerInterval);
  const deadline = new Date(deadlineValue).getTime();
  if (!Number.isFinite(deadline)) {
    timerDisplay.textContent = "Timer unavailable";
    return;
  }

  const tick = () => {
    const remaining = Math.max(0, deadline - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    timerDisplay.textContent = "Time remaining: " + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    if (remaining <= 0) {
      clearInterval(timerInterval);
      submitAssessment(true);
    }
  };
  tick();
  timerInterval = setInterval(tick, 500);
}

async function submitAssessment(automatic) {
  if (!sessionState || isSubmitting || isCompleted) return;
  if (sqlDraftTimer) { clearTimeout(sqlDraftTimer); sqlDraftTimer = null; }
  if (!automatic && !window.confirm("Submit your assessment now? You will not be able to change your answers after submission.")) return;

  if (!automatic) automaticSubmitRetryCount = 0;
  isSubmitting = true;
  isFinalSyncWindow = Boolean(automatic || Date.now() >= sessionState.localDeadline);
  const submittingText = isFinalSyncWindow
    ? "Time is up. Saving your latest work and submitting…"
    : "Saving and submitting your answers…";
  stopCameraMonitoring(true);
  if (pythonAssessmentRendered) setPythonStatus(submittingText);
  else if (sqlAssessmentRendered) setSqlStatus(submittingText);
  else updateSaveStatus(submittingText);

  // Freeze every student-editable control at manual submit or timer expiry.
  // The backend's short grace window is only for saves already in flight.
  assessmentArea.querySelectorAll("input, textarea, button, select").forEach(control => {
    control.disabled = true;
  });
  if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "none";
  if (sqlEditorFrame) sqlEditorFrame.style.pointerEvents = "none";
  try {
    // Persist all three sections before the server locks the attempt. The server
    // accepts these in-flight requests for a 20-second final-sync grace period.
    const saved = await flushAnswers();
    if (saved === false || isCompleted) return;
    const sqlSaved = await flushSqlSubmission();
    if (sqlSaved === false || isCompleted) return;
    const pythonSaved = await flushPythonDraft();
    if (pythonSaved === false || isCompleted) return;

    const result = await callBackend({
      action: "submitAssessment",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      auto: Boolean(isFinalSyncWindow)
    });

    if (!result.ok) throw new Error(result.message || "Submission could not be completed.");
    automaticSubmitRetryCount = 0;
    showCompleted(result);
  } catch (error) {
    const now = Date.now();
    const deadlineReached = now >= sessionState.localDeadline;
    const graceStillOpen = now < sessionState.localDeadline + 18000;
    if ((automatic || deadlineReached) && graceStillOpen && automaticSubmitRetryCount < 7) {
      automaticSubmitRetryCount++;
      const retryMessage = "Connection interrupted while finalising. Saving your latest work and retrying…";
      if (pythonAssessmentRendered) setPythonStatus(retryMessage);
      else if (sqlAssessmentRendered) setSqlStatus(retryMessage);
      else updateSaveStatus(retryMessage);
      isSubmitting = false;
      setTimeout(() => {
        if (!isCompleted && sessionState) submitAssessment(true);
      }, 2000);
      return;
    }
    if (automatic || deadlineReached) {
      const finalizingMessage = "Your time has ended. The server is finalising your saved work…";
      if (pythonAssessmentRendered) setPythonStatus(finalizingMessage);
      else if (sqlAssessmentRendered) setSqlStatus(finalizingMessage);
      else updateSaveStatus(finalizingMessage);
      setTimeout(() => verifyAutomaticFinalization(0), 2000);
      return;
    }
    const message = "Submission issue: " + error.message + ". Your last successfully autosaved work remains on the server.";
    if (pythonAssessmentRendered) {
      setPythonStatus(message, "error");
      if (pythonEditorFrame && Date.now() < sessionState.localDeadline) pythonEditorFrame.style.pointerEvents = "auto";
    } else if (sqlAssessmentRendered) {
      setSqlStatus(message, "error");
      if (sqlEditorFrame && Date.now() < sessionState.localDeadline) sqlEditorFrame.style.pointerEvents = "auto";
    } else {
      updateSaveStatus(message, "error");
    }
  } finally {
    if (!isCompleted && Date.now() < sessionState.localDeadline) {
      isSubmitting = false;
      isFinalSyncWindow = false;
      assessmentArea.querySelectorAll("input, textarea, button, select").forEach(control => {
        control.disabled = false;
      });
      if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "auto";
      if (sqlEditorFrame) sqlEditorFrame.style.pointerEvents = "auto";
    }
  }
}

async function verifyAutomaticFinalization(attempt = 0) {
  if (!sessionState || isCompleted) return;
  try {
    const result = await callBackend({
      action: "resume",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken
    });
    if (result && (result.completed || result.code === "ALREADY_SUBMITTED")) {
      showCompleted();
      return;
    }
  } catch (error) {
    // The one-minute server expiry trigger remains the final backstop.
  }
  if (attempt < 12 && !isCompleted) {
    setTimeout(() => verifyAutomaticFinalization(attempt + 1), 1500);
  }
}

function showCompleted() {
  // The server remains authoritative for the one-attempt rule. Clear only this
  // browser's completed-session token so the next candidate can log in without
  // refreshing or being redirected into the previous candidate's completion screen.
  clearSavedSession();
  if (timerInterval) clearInterval(timerInterval);
  if (pythonDraftTimer) clearTimeout(pythonDraftTimer);
  if (sqlDraftTimer) clearTimeout(sqlDraftTimer);
  pythonDraftTimer = null;
  sqlDraftTimer = null;
  isCompleted = true;
  isSubmitting = false;
  isFinalSyncWindow = false;
  automaticSubmitRetryCount = 0;
  pythonEditorFrame = null;
  sqlEditorFrame = null;
  stopCameraMonitoring(true);

  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.hidden = true;
  sessionMessage.hidden = true;
  timerDisplay.hidden = true;
  if (cameraPanelNode) cameraPanelNode.hidden = true;
  assessmentArea.replaceChildren();

  const card = document.createElement("section");
  card.className = "completion-card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");

  const icon = document.createElement("div");
  icon.className = "completion-check-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "✓";

  const title = document.createElement("h3");
  title.textContent = "Thank you!";

  const message = document.createElement("p");
  message.textContent = "Your assessment has been submitted successfully.";

  card.append(icon, title, message);
  assessmentArea.appendChild(card);
}

async function handleLogin(event) {
  event.preventDefault();
  const candidateId = candidateIdInput.value.trim();
  const accessCode = accessCodeInput.value.trim();
  if (!candidateId || !accessCode) {
    showStatus("Enter your Candidate ID and access code.", "error");
    return;
  }
  if (!cameraReady || !cameraStream || !faceDetector) {
    showStatus("Please accept the camera notice and enable your camera before logging in.", "error");
    return;
  }

  loginButton.disabled = true;
  showStatus("Verifying candidate details…");
  try {
    const result = await callBackend({ action: "login", candidateId, accessCode });
    if (!result.ok) {
      showStatus(result.message || "Login unsuccessful.", "error");
      return;
    }
    if (!result.sessionToken || !result.deadline) throw new Error("The server returned incomplete session details.");
    saveSession(result);
    accessCodeInput.value = "";
    applyServerAnswers(result.answers);
    isCompleted = false;
    answerVersion = 0;
    savedVersion = 0;
    showStatus("Login successful.", "success");
    showActiveSession(result, false);
  } catch (error) {
    showStatus(error.message || "Unable to connect to the assessment server.", "error");
  } finally {
    loginButton.disabled = false;
  }
}

async function restoreSession() {
  const saved = getSavedSession();
  if (!saved) return;
  if (!cameraReady || !cameraStream || !faceDetector) {
    showStatus("Enable your camera to restore the existing assessment session.", "normal");
    return;
  }
  loginButton.disabled = true;
  showStatus("Checking your existing assessment session…");
  try {
    const result = await callBackend({
      action: "resume",
      candidateId: saved.candidateId,
      sessionToken: saved.sessionToken
    });
    if (!result.ok) {
      if (result.code === "SESSION_NOT_ACTIVE" || result.code === "ALREADY_SUBMITTED") {
        clearSavedSession();
        sessionState = null;
        isCompleted = false;
        assessmentSection.hidden = true;
        loginSection.hidden = false;
        loginButton.disabled = false;
        showStatus(
          "The previous browser session is no longer active. You may log in with an eligible candidate's details.",
          "normal"
        );
        return;
      }
      showStatus(result.message || "Unable to resume this session. Contact the administrator.", "error");
      return;
    }
    if (result.completed) {
      // This is a completed token left in this browser from an earlier candidate.
      // Do not show the old candidate's thank-you page over the login form.
      // The backend still prevents that candidate from starting a second attempt.
      clearSavedSession();
      sessionState = null;
      isCompleted = false;
      assessmentSection.hidden = true;
      loginSection.hidden = false;
      loginButton.disabled = false;
      showStatus(
        "The previous attempt on this browser has already been submitted. You may now log in with the next candidate's details.",
        "normal"
      );
      return;
    }
    applyServerAnswers(result.answers);
    isCompleted = false;
    showActiveSession(Object.assign({}, result, { sessionToken: saved.sessionToken }), true);
  } catch (error) {
    showStatus("Could not verify your saved session. Contact the administrator.", "error");
  } finally {
    loginButton.disabled = false;
  }
}

function setCameraStatus(message, kind = "normal") {
  if (!cameraStatusNode) return;
  cameraStatusNode.textContent = message;
  cameraStatusNode.dataset.state = kind;
}

function makeCameraElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function initializeCameraPanel() {
  if (!loginSection || !loginForm) return;
  cameraPanelNode = makeCameraElement("section", "camera-panel");
  const heading = makeCameraElement("h3", "camera-panel-title", "Camera monitoring and consent");
  const notice = makeCameraElement("p", "camera-notice",
    "This pilot uses your webcam during the assessment. One photo is saved when the test starts and then every 5 minutes. Face presence and face count are checked on this device. Photos are stored for assessment-team review. The face-detection library may send technical usage/performance metrics to its provider, but the video frames used for face detection are processed on this device. Camera alerts do not automatically stop your test. This pilot does not identify a person's identity.");
  const consentLabel = makeCameraElement("label", "camera-consent-label");
  cameraConsentInput = document.createElement("input");
  cameraConsentInput.type = "checkbox";
  cameraConsentInput.id = "cameraConsent";
  const consentText = makeCameraElement("span", "", "I have read the notice and consent to webcam monitoring for this assessment.");
  consentLabel.append(cameraConsentInput, consentText);

  cameraEnableButton = makeCameraElement("button", "camera-enable-button", "Enable camera and check readiness");
  cameraEnableButton.type = "button";
  cameraVideoNode = document.createElement("video");
  cameraVideoNode.className = "camera-preview";
  cameraVideoNode.autoplay = true;
  cameraVideoNode.playsInline = true;
  cameraVideoNode.muted = true;
  cameraVideoNode.setAttribute("aria-label", "Your webcam preview");
  cameraStatusNode = makeCameraElement("p", "camera-status", "Camera is not enabled.");
  cameraPanelNode.append(heading, notice, consentLabel, cameraEnableButton, cameraVideoNode, cameraStatusNode);
  loginSection.insertBefore(cameraPanelNode, loginForm);
  loginButton.disabled = true;
  cameraEnableButton.addEventListener("click", enableCameraAndDetector);
  const saved = getSavedSession();
  if (saved) {
    showStatus("An existing attempt was found. Enable the camera to resume it; do not request a new login.", "normal");
  } else {
    showStatus("Please enable your camera before candidate login.", "normal");
  }
}

async function enableCameraAndDetector() {
  if (!cameraConsentInput.checked) {
    setCameraStatus("Please tick the consent checkbox before enabling the camera.", "warning");
    return;
  }
  cameraEnableButton.disabled = true;
  setCameraStatus("Requesting camera permission…");
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("This browser does not support webcam access. Use an updated Chrome or Edge browser over HTTPS.");
    }
    if (!cameraStream) {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }
      });
      cameraVideoNode.srcObject = cameraStream;
      await cameraVideoNode.play();
      attachCameraTrackEvents();
    }
    setCameraStatus("Loading on-device face detector…");
    if (!faceDetector) {
      const visionModule = await import(MEDIAPIPE_BUNDLE_URL);
      const FaceDetector = visionModule.FaceDetector;
      if (!FaceDetector) throw new Error("The face detector module could not be loaded.");
      faceDetector = await FaceDetector.createFromOptions({
        baseOptions: { modelAssetPath: FACE_MODEL_URL, delegate: "CPU" },
        runningMode: "VIDEO",
        minDetectionConfidence: 0.55
      });
    }
    cameraReady = true;
    setCameraStatus("Camera and face detector are ready. You can continue.", "success");
    const saved = getSavedSession();
    if (saved) {
      await restoreSession();
    } else {
      loginButton.disabled = false;
    }
  } catch (error) {
    cameraReady = false;
    setCameraStatus(error.message || "Camera setup failed. Please retry.", "warning");
    loginButton.disabled = true;
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
      cameraTrackHandlersAttached = false;
      cameraVideoNode.srcObject = null;
    }
  } finally {
    cameraEnableButton.disabled = false;
  }
}

function attachCameraTrackEvents() {
  if (!cameraStream || cameraTrackHandlersAttached) return;
  cameraTrackHandlersAttached = true;
  const track = cameraStream.getVideoTracks()[0];
  if (!track) return;
  track.addEventListener("ended", () => {
    cameraReady = false;
    setCameraStatus("Camera interrupted. The assessment will continue, and an alert has been recorded.", "warning");
    logCameraEvent("CAMERA_INTERRUPTED", "Video track ended or camera was disconnected.");
  });
  track.addEventListener("mute", () => {
    setCameraStatus("Camera temporarily unavailable. Please check the camera.", "warning");
    logCameraEvent("CAMERA_INTERRUPTED", "Video track became muted.");
  });
  track.addEventListener("unmute", () => {
    setCameraStatus("Camera feed restored.", "success");
    logCameraEvent("CAMERA_RESTORED", "Video track resumed.");
  });
}

function buildCameraPhotoDataUrl() {
  if (!cameraVideoNode || cameraVideoNode.readyState < 2 || !cameraVideoNode.videoWidth) {
    throw new Error("Camera preview is not ready.");
  }
  const maxWidth = 480;
  const ratio = Math.min(1, maxWidth / cameraVideoNode.videoWidth);
  const width = Math.max(1, Math.round(cameraVideoNode.videoWidth * ratio));
  const height = Math.max(1, Math.round(cameraVideoNode.videoHeight * ratio));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: false });
  context.drawImage(cameraVideoNode, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.58);
}

async function uploadCameraPhoto(captureType, slot) {
  if (!sessionState || isCompleted || !cameraReady) return false;
  try {
    const dataUrl = buildCameraPhotoDataUrl();
    setCameraStatus(slot === 0 ? "Saving your initial camera photo…" : "Saving scheduled camera photo…");
    const result = await callBackend({
      action: "uploadCameraPhoto",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      captureType: captureType,
      photoSlot: slot,
      dataUrl: dataUrl
    });
    if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
      showCompleted(result);
      return false;
    }
    if (!result.ok) throw new Error(result.message || "Camera photo could not be saved.");
    if (Array.isArray(result.cameraSlots)) cameraSlots = new Set(result.cameraSlots.map(Number));
    else cameraSlots.add(slot);
    setCameraStatus("Camera active. Last photo saved at " + new Date(result.capturedAt || Date.now()).toLocaleTimeString() + ".", "success");
    return true;
  } catch (error) {
    setCameraStatus("Camera photo upload failed: " + error.message, "warning");
    return false;
  }
}

async function logCameraEvent(eventType, details) {
  if (!sessionState || isCompleted) return;
  try {
    await callBackend({
      action: "logCameraEvent",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      eventType: eventType,
      details: details || ""
    });
  } catch (error) {
    setCameraStatus("Could not record a camera alert. " + error.message, "warning");
  }
}

function startFaceDetectionLoop() {
  if (faceDetectionTimer) clearInterval(faceDetectionTimer);
  faceDetectionTimer = setInterval(async () => {
    if (!cameraReady || !faceDetector || !cameraVideoNode || cameraVideoNode.readyState < 2 || faceDetectionBusy || isCompleted) return;
    faceDetectionBusy = true;
    try {
      const result = faceDetector.detectForVideo(cameraVideoNode, performance.now());
      const count = result && Array.isArray(result.detections) ? result.detections.length : 0;
      if (count === 0) {
        noFaceSamples++;
        multipleFaceSamples = 0;
        if (noFaceSamples >= 3 && cameraFaceState !== "NO_FACE") {
          cameraFaceState = "NO_FACE";
          setCameraStatus("Alert: no face detected. Your assessment continues.", "warning");
          logCameraEvent("NO_FACE", "No face detected in three consecutive checks.");
        }
      } else if (count >= 2) {
        multipleFaceSamples++;
        noFaceSamples = 0;
        if (multipleFaceSamples >= 2 && cameraFaceState !== "MULTIPLE_FACES") {
          cameraFaceState = "MULTIPLE_FACES";
          setCameraStatus("Alert: multiple faces detected. Your assessment continues.", "warning");
          logCameraEvent("MULTIPLE_FACES", "Detected " + count + " faces in consecutive checks.");
        }
      } else {
        noFaceSamples = 0;
        multipleFaceSamples = 0;
        if (cameraFaceState === "NO_FACE" || cameraFaceState === "MULTIPLE_FACES") {
          cameraFaceState = "ONE_FACE";
          setCameraStatus("One face detected. Camera monitoring is active.", "success");
          logCameraEvent("FACE_VISIBLE_AGAIN", "A single face is visible again.");
        } else {
          cameraFaceState = "ONE_FACE";
          if (!cameraStatusNode.dataset.state || cameraStatusNode.dataset.state === "normal") {
            setCameraStatus("One face detected. Camera monitoring is active.", "success");
          }
        }
      }
    } catch (error) {
      setCameraStatus("Face detection temporarily unavailable. Your assessment continues.", "warning");
      logCameraEvent("FACE_DETECTOR_ERROR", "Face detector raised an error.");
    } finally {
      faceDetectionBusy = false;
    }
  }, 1800);
}

function scheduleNextCameraSnapshot(startMs, deadlineMs) {
  if (snapshotTimer) clearTimeout(snapshotTimer);
  if (isCompleted || !sessionState) return;
  const intervalMs = CAMERA_INTERVAL_MINUTES * 60 * 1000;
  const maxSlot = Math.floor((deadlineMs - startMs - 1) / intervalMs);
  let missing = [];
  for (let slot = 1; slot <= maxSlot; slot++) {
    if (!cameraSlots.has(slot)) missing.push(slot);
  }
  if (!missing.length) return;

  const now = Date.now();
  const due = missing.filter(slot => startMs + slot * intervalMs <= now);
  if (due.length) {
    const currentDueSlot = due[due.length - 1];
    const missedBefore = due.slice(0, -1);
    if (missedBefore.length) {
      missedBefore.forEach(slot => cameraSlots.add(slot));
      logCameraEvent("MISSED_SNAPSHOT", "slots=" + missedBefore.join(","));
    }
    snapshotTimer = setTimeout(async () => {
      const ok = await uploadCameraPhoto("SCHEDULED_SNAPSHOT", currentDueSlot);
      if (ok) scheduleNextCameraSnapshot(startMs, deadlineMs);
      else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
    }, 250);
    return;
  }

  const nextSlot = missing[0];
  const dueAt = startMs + nextSlot * intervalMs;
  snapshotTimer = setTimeout(async () => {
    const ok = await uploadCameraPhoto("SCHEDULED_SNAPSHOT", nextSlot);
    if (ok) scheduleNextCameraSnapshot(startMs, deadlineMs);
    else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
  }, Math.max(0, dueAt - now));
}

async function startCameraMonitoring(data, restored) {
  if (!cameraReady || !cameraStream || !faceDetector) {
    setCameraStatus("Camera is not ready. Contact the administrator.", "warning");
    return;
  }
  const startMs = new Date(data.startTime).getTime();
  const deadlineMs = new Date(data.deadline).getTime();
  if (!Number.isFinite(startMs) || !Number.isFinite(deadlineMs)) {
    setCameraStatus("Camera schedule could not be calculated.", "warning");
    return;
  }
  cameraSlots = new Set(Array.isArray(data.cameraSlots) ? data.cameraSlots.map(Number) : []);
  startFaceDetectionLoop();
  if (!cameraSlots.has(0)) {
    const initialSaved = await uploadCameraPhoto("INITIAL_SNAPSHOT", 0);
    if (!initialSaved && !isCompleted) {
      snapshotTimer = setTimeout(async () => {
        const retried = await uploadCameraPhoto("INITIAL_SNAPSHOT", 0);
        if (retried) scheduleNextCameraSnapshot(startMs, deadlineMs);
        else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
      }, 15000);
      return;
    }
  }
  scheduleNextCameraSnapshot(startMs, deadlineMs);
}

function stopCameraMonitoring(stopTracks) {
  if (faceDetectionTimer) clearInterval(faceDetectionTimer);
  faceDetectionTimer = null;
  if (snapshotTimer) clearTimeout(snapshotTimer);
  snapshotTimer = null;
  faceDetectionBusy = false;
  if (faceDetector && typeof faceDetector.close === "function") {
    try { faceDetector.close(); } catch (ignored) {}
  }
  faceDetector = null;
  cameraReady = false;
  if (stopTracks && cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
    cameraTrackHandlersAttached = false;
    if (cameraVideoNode) cameraVideoNode.srcObject = null;
  }
  if (cameraStatusNode && isCompleted) setCameraStatus("Assessment ended. Camera monitoring has stopped.", "success");
}

initializeCameraPanel();
loginForm.addEventListener("submit", handleLogin);
