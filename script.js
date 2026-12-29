/* ==========================================================================
   AI in Indian Healthcare Hub — Vanilla JavaScript Interactions
   Pure static JS · Zero build tools · Zero dependencies
   Equally credited to CMR School, Kundapally & Powered by Oroindia.com
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Curated Dataset & Matrix Axes
     ------------------------------------------------------------------------ */

  const SETTINGS = [
    { id: "phc", label: "Primary & Rural (PHC)", short: "Primary & Rural" },
    { id: "tertiary", label: "Tertiary Hospitals", short: "Tertiary Care" },
    { id: "public", label: "Public Health Programs", short: "Public Health" },
    { id: "labs", label: "Diagnostics & Labs", short: "Diagnostics" }
  ];

  const MODALITIES = [
    { id: "imaging", label: "Medical Imaging" },
    { id: "cdss", label: "Clinical Decision Support" },
    { id: "nlp", label: "Voice & Indic NLP" },
    { id: "triage", label: "Predictive Triage" }
  ];

  const USE_CASES = [
    {
      id: "chest-xray-tb",
      title: "Chest X-Ray TB Triage",
      org: "Municipal & NTEP Screening Programs (e.g., Qure.ai qXR)",
      setting: "public",
      modality: "imaging",
      stage: "Scaled in India",
      region: "Pan-India urban & rural vans",
      population: "Adults attending community TB camps & district clinics",
      hardware: "Portable digital X-ray + cloud or edge box",
      oversight: "Radiologist & district TB officer sign-off",
      summary: "Automated chest radiograph screening flags presumptive pulmonary tuberculosis within minutes, directing scarce sputum molecular tests toward higher-priority patients.",
      challenge: "India carries a substantial global tuberculosis burden, while trained chest radiologists remain heavily concentrated in metropolitan hospitals. Manual reading delays create drop-offs between screening camps and confirmatory diagnosis.",
      approach: "Deep-learning radiograph classifiers identify TB-suggestive opacities and cavitary patterns, outputting structured heatmaps and priority queues rather than standalone diagnoses.",
      governance: "Operates under National TB Elimination Programme (NTEP) clinical protocols. Every flagged radiograph routes to confirmatory CBNAAT or TrueNat testing and physician review before initiating treatment."
    },
    {
      id: "diabetic-retinopathy",
      title: "Diabetic Retinopathy Screening",
      org: "Ophthalmology Vision Centres (e.g., Aravind & partner pilots)",
      setting: "phc",
      modality: "imaging",
      stage: "Scaled in India",
      region: "Tamil Nadu, Karnataka, Andhra Pradesh & Telangana",
      population: "Adults living with diabetes at rural vision centres",
      hardware: "Non-mydriatic tabletop or handheld fundus camera",
      oversight: "Ophthalmologist referral confirmation at base hospital",
      summary: "Assists optometrists and vision technicians in grading fundus photographs for referable diabetic retinopathy during routine eye-care visits.",
      challenge: "As diabetes prevalence rises across semi-urban and rural India, preventable vision loss often occurs because patients cannot travel hours to a retina specialist solely for an initial screening check.",
      approach: "Image quality checks run first at capture so blurred frames can be retaken immediately, followed by referable vs. non-referable grading validated on Indian patient cohorts.",
      governance: "Supports hub-and-spoke referral networks. Unclear or low-quality scans escalate directly to a human grader, preventing silent false negatives in field outreach camps."
    },
    {
      id: "thermal-breast-screening",
      title: "Radiation-Free Breast Screening",
      org: "Preventive Oncology Clinics (e.g., Niramai Thermalytix)",
      setting: "labs",
      modality: "imaging",
      stage: "Scaled in India",
      region: "Multi-city diagnostic centres & corporate camps",
      population: "Women across age groups, including younger dense-tissue cohorts",
      hardware: "High-resolution thermal sensor + laptop workstation",
      oversight: "Trained radiologist report & diagnostic imaging follow-up",
      summary: "Privacy-preserving thermal imaging paired with machine learning highlights vascular heat patterns to triage candidates for confirmatory ultrasound or mammography.",
      challenge: "Conventional mammography faces adoption barriers in India due to equipment cost, radiation concerns, privacy hesitancy, and reduced sensitivity in denser breast tissue.",
      approach: "Non-contact infrared capture maps skin temperature gradients without compression. Automated analytics generate a structured thermal report for clinical interpretation.",
      governance: "Positioned strictly as an early screening and triage layer. Positive or indeterminate reports direct patients to standard clinical examination and biopsy pathways."
    },
    {
      id: "stroke-head-ct",
      title: "Acute Stroke Head CT Prioritization",
      org: "Tertiary Emergency Departments",
      setting: "tertiary",
      modality: "imaging",
      stage: "Scaled in India",
      region: "Metro & Tier-1 multi-specialty hospital networks",
      population: "Emergency arrivals with suspected stroke or head trauma",
      hardware: "Hospital PACS integration",
      oversight: "On-call neurologist & emergency radiologist",
      summary: "Flags intracranial haemorrhage, large vessel occlusion cues, and midline shift directly inside PACS queues so urgent neuro-imaging surfaces first.",
      challenge: "During night shifts or high emergency volume, time-critical stroke scans can wait behind routine imaging studies, narrowing the window for thrombolysis or mechanical intervention.",
      approach: "DICOM routing sends non-contrast CT series through triage models that dispatch structured alerts without altering original source slices.",
      governance: "Advisory notification only; all treatment decisions require licensed specialist verification of the full raw scan series."
    },
    {
      id: "digital-pathology",
      title: "Automated Peripheral Blood Microscopy",
      org: "Hub Diagnostic Laboratories (e.g., SigTuple AI100)",
      setting: "labs",
      modality: "imaging",
      stage: "Scaled in India",
      region: "National & regional diagnostic chains",
      population: "Routine haematology & anaemia screening specimens",
      hardware: "Motorised slide scanner + cloud review workbench",
      oversight: "Remote pathologist approval before report release",
      summary: "Digitises glass blood smears and pre-classifies cell morphology so remote pathologists can inspect and sign off high-volume slides faster.",
      challenge: "Tier-2 and Tier-3 labs frequently lack on-site pathologists for complex smear reviews, leading to courier delays for patients waiting on anaemia or infection panels.",
      approach: "Robotic microscopy captures multi-focus fields and groups candidate abnormal cells into a structured review screen accessible over low-bandwidth links.",
      governance: "No final pathology report is auto-released. Licensed pathologists confirm morphology classifications and retain full medico-legal authorship."
    },
    {
      id: "cardiac-risk-cdss",
      title: "Cardiac Risk Scoring & CDSS",
      org: "Integrated Hospital Groups (e.g., Apollo preventive programs)",
      setting: "tertiary",
      modality: "cdss",
      stage: "Scaled in India",
      region: "Metro cardiac institutes & preventive clinics",
      population: "Preventive cardiology & chronic care patients",
      hardware: "Hospital EHR / clinical portal module",
      oversight: "Attending cardiologist consultation",
      summary: "Combines demographics, lipid profiles, blood pressure history, and ECG markers trained on South Asian cohorts to stratify cardiovascular risk.",
      challenge: "Cardiovascular risk calculators calibrated largely on Western populations often underestimate earlier-onset coronary artery disease observed among Indian adults.",
      approach: "Population-calibrated models surface contributing risk drivers inside physician dashboards so preventive counselling focuses on modifiable factors.",
      governance: "Includes explanation views of key input variables and periodic recalibration checks against local hospital outcome registries."
    },
    {
      id: "amr-stewardship",
      title: "Antimicrobial Stewardship Guidance",
      org: "Academic Hospital Infection Committees",
      setting: "tertiary",
      modality: "cdss",
      stage: "Clinical Pilot",
      region: "Selected teaching & tertiary centres",
      population: "Inpatients receiving broad-spectrum antibiotics",
      hardware: "EHR + microbiology LIS feed",
      oversight: "Infectious disease physician & clinical pharmacist",
      summary: "Summarises local antibiogram resistance trends alongside culture results to flag opportunities for antibiotic de-escalation.",
      challenge: "Antimicrobial resistance is a pressing public health challenge in India, compounded by inconsistent access to unit-level resistance summaries during busy ward rounds.",
      approach: "Decision rules combined with predictive susceptibility cues prompt timely review at 48–72 hours once preliminary culture data arrives.",
      governance: "Operates in advisory shadow-and-review mode overseen by the hospital antimicrobial stewardship committee."
    },
    {
      id: "ncd-phc-assistant",
      title: "NCD Protocol Support for Primary Clinics",
      org: "State Digital Health & Primary Care Pilots",
      setting: "phc",
      modality: "cdss",
      stage: "Clinical Pilot",
      region: "Selected districts in Karnataka, Telangana & Maharashtra",
      population: "Hypertension & diabetes follow-up patients",
      hardware: "Offline-capable Android tablet",
      oversight: "Primary Health Centre medical officer",
      summary: "Guides mid-level health providers through standardised national hypertension and diabetes screening checklists and referral cues.",
      challenge: "Frontline providers manage high daily outpatient loads across multiple vertical health programs, increasing the chance of missed follow-up blood pressure or sugar checks.",
      approach: "Structured guideline prompts work offline between sync cycles, surfacing overdue visits and abnormal trend warnings in simple clinical language.",
      governance: "Aligned with national standard treatment workflows; prescribing authority remains exclusively with the medical officer."
    },
    {
      id: "indic-voice-emr",
      title: "Multilingual Voice-to-Prescription Copilot",
      org: "Outpatient EMR & Indic Speech Initiatives (e.g., HealthPlix / Bhashini)",
      setting: "phc",
      modality: "nlp",
      stage: "Clinical Pilot",
      region: "Multi-state outpatient clinics",
      population: "Patients consulting in Telugu, Hindi, Tamil, Marathi & Kannada",
      hardware: "Clinic desktop microphone or Android handset",
      oversight: "Clinician reviews and signs every note before printing",
      summary: "Transcribes code-switched clinical conversations into structured chief complaints, vitals, and draft medication summaries across Indian languages.",
      challenge: "Doctors spending only a few minutes per patient face heavy manual typing burdens when translating regional spoken history into English electronic records.",
      approach: "Code-mixed Indian speech recognition paired with clinical entity extraction drafts concise SOAP fields in seconds without interrupting eye contact.",
      governance: "Zero automated prescription sign-off. Doctors explicitly verify dosages, drug allergies, and language accuracy prior to patient handover."
    },
    {
      id: "asha-field-notes",
      title: "Regional Voice Notes for Maternal Outreach",
      org: "Community Health & Public Sector Pilots",
      setting: "public",
      modality: "nlp",
      stage: "Clinical Pilot",
      region: "Rural blocks across central & southern states",
      population: "Expectant mothers & community health workers (ASHAs)",
      hardware: "Entry-level smartphone with local language interface",
      oversight: "Auxiliary Nurse Midwife (ANM) & block supervisor",
      summary: "Replaces tedious dropdown data entry with spoken regional-language logs and delivers calm audio guidance on warning signs.",
      challenge: "Literacy variance and complex form navigation slow down mobile reporting by community health workers balancing household visits and recordkeeping.",
      approach: "Voice-first conversational interfaces map spoken updates to structured maternal registers while keeping original consent prompts audible in the patient’s language.",
      governance: "Prioritises minimal data retention, clear audio consent under DPDP principles, and offline queuing where cellular coverage drops."
    },
    {
      id: "oncology-summarizer",
      title: "Oncology Discharge & Pathology Summariser",
      org: "Academic Cancer Centre Research Cohorts",
      setting: "tertiary",
      modality: "nlp",
      stage: "Research Validation",
      region: "Selected national cancer institute collaborations",
      population: "Multi-visit oncology patients with scanned PDF histories",
      hardware: "On-premises hospital server",
      oversight: "Tumour board clinicians & medical record coders",
      summary: "Extracts timeline milestones, staging notations, and prior regimens from multi-year scanned reports to prepare tumour board briefs.",
      challenge: "Patients arriving at tertiary cancer centres frequently carry thick folders of mixed handwritten and printed PDFs from prior hospitals across states.",
      approach: "On-premise OCR and constrained clinical summarisation link every extracted fact directly back to its highlighted page and line citation.",
      governance: "Processed entirely inside hospital infrastructure with source-span verification to catch transcription hallucinations during board review."
    },
    {
      id: "rural-ecg-triage",
      title: "Point-of-Care Rural Cardiac ECG Triage",
      org: "Hub-and-Spoke Cardiac Networks (e.g., Tricog InstaECG)",
      setting: "phc",
      modality: "triage",
      stage: "Scaled in India",
      region: "Clinics & PHCs across 14+ Indian states",
      population: "Walk-in patients presenting with chest discomfort or breathlessness",
      hardware: "Portable 12-lead ECG unit + cellular modem",
      oversight: "24×7 central hub cardiologist confirmation",
      summary: "Transmits rural 12-lead ECG traces for rapid automated arrhythmia screening backed by central cardiologist verification within minutes.",
      challenge: "Delayed recognition of ST-elevation myocardial infarction (STEMI) at rural clinics sharply reduces survival because specialist ECG interpretation is rarely available on site.",
      approach: "Edge signal cleaning removes power-line noise before hybrid algorithmic screening prioritises suspected acute events in the hub cardiologist’s queue.",
      governance: "Combines algorithmic speed with mandatory human cardiologist interpretation and emergency referral coordination to nearby cath labs."
    },
    {
      id: "outbreak-surveillance",
      title: "Vector-Borne Outbreak Early Warning",
      org: "Public Health Epidemiology Partnerships",
      setting: "public",
      modality: "triage",
      stage: "Clinical Pilot",
      region: "Selected monsoon-prone urban & district wards",
      population: "District-level populations vulnerable to dengue & malaria",
      hardware: "District server integrating climate & aggregated OPD counts",
      oversight: "District surveillance officer & municipal health teams",
      summary: "Forecasts localised fever-cluster risk weeks ahead using rainfall, humidity, land-use, and de-identified outpatient syndrome counts.",
      challenge: "Public health vector-control drives often react only after hospital wards overflow during monsoon surges rather than staging preventive interventions earlier.",
      approach: "Spatio-temporal forecasting models operate purely on aggregated ward-level indicators—without identifying individuals—to guide larvicide and testing allocation.",
      governance: "Transparent weekly uncertainty bands accompany every ward map so field teams understand model confidence before deploying resources."
    },
    {
      id: "lab-sample-prioritization",
      title: "Critical-Value Lab Sample Prioritization",
      org: "Diagnostic Reference Hub Collaborations",
      setting: "labs",
      modality: "triage",
      stage: "Research Validation",
      region: "High-throughput metropolitan reference hubs",
      population: "High-volume inpatient & referral lab specimens",
      hardware: "Middleware linked to Laboratory Information System",
      oversight: "Laboratory director & duty biochemist",
      summary: "Re-orders sample processing queues using referral clinical context so likely critical potassium, troponin, or sepsis markers run ahead of routine checks.",
      challenge: "Large reference laboratories processing tens of thousands of daily vials face congestion spikes where urgent rural samples can queue behind routine wellness panels.",
      approach: "Lightweight tabular triage models score order urgency strictly from structured request metadata and prior delta checks.",
      governance: "Under prospective validation to verify that accelerated urgent turnaround never starves routine specimens past agreed service-level windows."
    }
  ];

  const PATHWAY_TIERS = {
    phc: {
      kicker: "Tier 01 · Community & Primary Care",
      title: "Village Health & Wellness Centre / PHC",
      desc: "At the first point of contact in India’s public health pyramid, AI focuses on extending specialist screening reach and removing regional-language documentation friction on affordable, offline-capable hardware.",
      items: [
        { label: "Core AI Roles", value: "Retinal fundus triage, portable 12-lead ECG relay, spoken regional intake notes, and NCD checklist reminders." },
        { label: "Connectivity", value: "Designed for intermittent 3G/4G networks with local store-and-sync queues." },
        { label: "Human Guardrail", value: "Community health workers and nurses screen and escalate; diagnosis remains with the medical officer or hub specialist." },
        { label: "Data Safeguard", value: "Audible, local-language consent before uploading clinical images or voice recordings." }
      ],
      href: "use-cases.html?setting=phc#matrix-explorer",
      cta: "Filter Primary & Rural Cases"
    },
    district: {
      kicker: "Tier 02 · Secondary Referral",
      title: "District Hospital & Diagnostic Hubs",
      desc: "District facilities handle high imaging and laboratory throughput with limited sub-specialty staffing. AI helps triage backlogs, route abnormal scans, and connect remote pathologists.",
      items: [
        { label: "Core AI Roles", value: "Automated TB chest X-ray screening, digital blood smear pre-classification, and thermal breast triage." },
        { label: "Connectivity", value: "Hybrid on-premise edge appliances syncing structured reports to district health portals." },
        { label: "Human Guardrail", value: "Confirmatory molecular tests (CBNAAT/TrueNat) or remote specialist sign-off required prior to therapy." },
        { label: "Data Safeguard", value: "Role-based access controls and de-identified audit logs for routine quality reviews." }
      ],
      href: "use-cases.html?setting=labs#matrix-explorer",
      cta: "Filter Diagnostics & Lab Cases"
    },
    tertiary: {
      kicker: "Tier 03 · Specialist & Teaching Care",
      title: "Tertiary Hospitals & Cancer Centres",
      desc: "Metro multi-specialty hospitals and teaching institutes deploy AI inside PACS, EHR, and ICU pipelines to compress emergency readout times and calibrate risk on Indian patient cohorts.",
      items: [
        { label: "Core AI Roles", value: "Emergency stroke head CT flagging, South Asian cardiac risk scoring, antimicrobial stewardship, and oncology history summarisation." },
        { label: "Connectivity", value: "On-premises hospital servers and HL7 FHIR / DICOM interoperability inside institutional firewalls." },
        { label: "Human Guardrail", value: "Licensing accountability rests firmly with attending specialists and clinical ethics committees." },
        { label: "Data Safeguard", value: "Bias auditing across age, gender, and regional demographics plus zero silent auto-prescribing." }
      ],
      href: "use-cases.html?setting=tertiary#matrix-explorer",
      cta: "Filter Tertiary Hospital Cases"
    },
    public: {
      kicker: "Tier 04 · Population & Standards Layer",
      title: "National Programs & ABDM Interoperability",
      desc: "At population scale, AI adds value only when grounded in interoperable health registries, ethical governance, and aggregated epidemiology rather than isolated vendor silos.",
      items: [
        { label: "Core AI Roles", value: "Ward-level vector-borne outbreak forecasting, municipal TB screening campaigns, and multilingual public health outreach." },
        { label: "Connectivity", value: "Aggregated, de-identified district feeds and consent-governed ABDM health information exchanges." },
        { label: "Human Guardrail", value: "Surveillance officers interpret confidence bands before mobilizing district vector-control or testing resources." },
        { label: "Data Safeguard", value: "Strict compliance with DPDP Act 2023 purpose limitation and ICMR biomedical AI guidelines." }
      ],
      href: "use-cases.html?setting=public#matrix-explorer",
      cta: "Filter Public Health Cases"
    }
  };

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSettingLabel(id) {
    const found = SETTINGS.find(function (s) { return s.id === id; });
    return found ? found.label : id;
  }

  function getModalityLabel(id) {
    const found = MODALITIES.find(function (m) { return m.id === id; });
    return found ? found.label : id;
  }

  function densityBucket(count) {
    if (count <= 0) return "0";
    if (count === 1) return "1";
    if (count === 2) return "2";
    return "3";
  }

  function copyTextToClipboard(text, statusEl, successMsg) {
    const showStatus = function (msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      window.setTimeout(function () {
        if (statusEl.textContent === msg) statusEl.textContent = "";
      }, 3200);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showStatus(successMsg);
      }).catch(function () {
        fallbackCopy(text, showStatus, successMsg);
      });
    } else {
      fallbackCopy(text, showStatus, successMsg);
    }
  }

  function fallbackCopy(text, showStatus, successMsg) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showStatus(successMsg);
    } catch (err) {
      showStatus("Select and copy the text manually.");
    }
    document.body.removeChild(area);
  }

  /* ------------------------------------------------------------------------
     3. Global Mobile Menu
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const panel = document.querySelector("[data-mobile-nav]");
    if (!toggle || !panel) return;

    const closeMenu = function () {
      toggle.setAttribute("aria-expanded", "false");
      panel.classList.remove("is-open");
    };

    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      panel.classList.toggle("is-open", !open);
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Home Page: Care Pathway Explorer + Matrix Snapshot
     ------------------------------------------------------------------------ */

  function initHomePage() {
    const homeMatrix = document.getElementById("home-matrix-body");
    if (homeMatrix) {
      renderHomeMatrix(homeMatrix);
    }

    const tabs = document.querySelectorAll("[data-pathway-tab]");
    const tiers = document.querySelectorAll("[data-pathway-tier]");
    const panel = document.getElementById("pathway-detail-panel");
    if (!tabs.length || !panel) return;

    function selectTier(tierId) {
      const data = PATHWAY_TIERS[tierId];
      if (!data) return;

      tabs.forEach(function (tab) {
        const active = tab.getAttribute("data-pathway-tab") === tierId;
        tab.setAttribute("aria-selected", String(active));
      });

      tiers.forEach(function (node) {
        const id = node.getAttribute("data-pathway-tier");
        const active = id === tierId;
        const rect = node.querySelector("rect");
        const title = node.querySelector("text.tier-title");
        const sub = node.querySelector("text.tier-sub");
        if (rect) {
          rect.setAttribute("fill", active ? "#0b6b68" : "#f5f7f6");
          rect.setAttribute("stroke", active ? "#0d2426" : "#ced8d6");
          rect.setAttribute("stroke-width", active ? "1.5" : "1");
        }
        if (title) title.setAttribute("fill", active ? "#ffffff" : "#0d2426");
        if (sub) sub.setAttribute("fill", active ? "#dceceb" : "#506766");
      });

      const itemsHtml = data.items.map(function (item) {
        return "<li><strong>" + escapeHtml(item.label) + "</strong><span>" + escapeHtml(item.value) + "</span></li>";
      }).join("");

      panel.innerHTML =
        '<p class="kicker">' + escapeHtml(data.kicker) + "</p>" +
        "<h3>" + escapeHtml(data.title) + "</h3>" +
        '<p class="prose">' + escapeHtml(data.desc) + "</p>" +
        '<ul class="pathway-panel-list">' + itemsHtml + "</ul>" +
        '<div style="margin-top:1.35rem">' +
        '<a class="text-link" href="' + escapeHtml(data.href) + '">' + escapeHtml(data.cta) + " &rarr;</a>" +
        "</div>";
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectTier(tab.getAttribute("data-pathway-tab"));
      });
    });

    tiers.forEach(function (tier) {
      tier.addEventListener("click", function () {
        selectTier(tier.getAttribute("data-pathway-tier"));
      });
      tier.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectTier(tier.getAttribute("data-pathway-tier"));
        }
      });
    });

    selectTier("phc");
  }

  function renderHomeMatrix(tbody) {
    const html = MODALITIES.map(function (mod) {
      const cells = SETTINGS.map(function (set) {
        const count = USE_CASES.filter(function (item) {
          return item.modality === mod.id && item.setting === set.id;
        }).length;
        const unit = count === 1 ? "case" : "cases";
        const href = "use-cases.html?setting=" + encodeURIComponent(set.id) +
          "&modality=" + encodeURIComponent(mod.id) + "#matrix-explorer";
        return (
          "<td>" +
          '<a class="matrix-cell-btn" href="' + href + '" data-density="' + densityBucket(count) + '">' +
          '<span class="matrix-cell-count">' + count + "</span>" +
          '<span class="matrix-cell-label">' + (count === 0 ? "No hub entries" : count + " " + unit) + "</span>" +
          "</a>" +
          "</td>"
        );
      }).join("");

      const rowTotal = USE_CASES.filter(function (item) { return item.modality === mod.id; }).length;
      const rowHref = "use-cases.html?modality=" + encodeURIComponent(mod.id) + "#matrix-explorer";
      return (
        "<tr>" +
        '<th scope="row" class="matrix-row-head">' +
        '<a class="matrix-axis-btn" href="' + rowHref + '">' +
        "<span>" + escapeHtml(mod.label) + "</span>" +
        "<small>" + rowTotal + (rowTotal === 1 ? " case" : " cases") + "</small>" +
        "</a>" +
        "</th>" +
        cells +
        "</tr>"
      );
    }).join("");

    tbody.innerHTML = html;

    SETTINGS.forEach(function (set) {
      const colTotalEl = document.querySelector('[data-home-col-count="' + set.id + '"]');
      if (colTotalEl) {
        const count = USE_CASES.filter(function (item) { return item.setting === set.id; }).length;
        colTotalEl.textContent = count + (count === 1 ? " case" : " cases");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Use Cases Page: Full Interactive Matrix Filter Workbench
     ------------------------------------------------------------------------ */

  function initUseCasesPage() {
    const matrixBody = document.getElementById("matrix-body");
    if (!matrixBody) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      setting: SETTINGS.some(function (s) { return s.id === params.get("setting"); }) ? params.get("setting") : "all",
      modality: MODALITIES.some(function (m) { return m.id === params.get("modality"); }) ? params.get("modality") : "all",
      stage: ["Scaled in India", "Clinical Pilot", "Research Validation"].indexOf(params.get("stage")) !== -1 ? params.get("stage") : "all",
      query: params.get("q") || "",
      view: params.get("view") === "table" ? "table" : "cards",
      compare: []
    };

    const searchInput = document.getElementById("case-search");
    const stageButtons = document.querySelectorAll("[data-stage-filter]");
    const viewButtons = document.querySelectorAll("[data-view-toggle]");
    const clearBtn = document.getElementById("clear-filters-btn");
    const summaryEl = document.getElementById("filter-summary");
    const resultsContainer = document.getElementById("cases-results");
    const compareTray = document.getElementById("compare-tray");
    const compareCount = document.getElementById("compare-count");
    const openCompareBtn = document.getElementById("open-compare-btn");
    const clearCompareBtn = document.getElementById("clear-compare-btn");

    const briefModal = document.getElementById("brief-modal");
    const briefContent = document.getElementById("brief-modal-content");
    const compareModal = document.getElementById("compare-modal");
    const compareContent = document.getElementById("compare-modal-content");

    let lastFocus = null;

    if (searchInput) searchInput.value = state.query;

    function syncUrl() {
      const next = new URLSearchParams();
      if (state.setting !== "all") next.set("setting", state.setting);
      if (state.modality !== "all") next.set("modality", state.modality);
      if (state.stage !== "all") next.set("stage", state.stage);
      if (state.query.trim()) next.set("q", state.query.trim());
      if (state.view === "table") next.set("view", "table");
      const qs = next.toString();
      const target = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      try {
        window.history.replaceState(null, "", target);
      } catch (err) {
        // Ignore on restricted file:// origins
      }
    }

    function matchesFilters(item, overrides) {
      const s = overrides && overrides.setting !== undefined ? overrides.setting : state.setting;
      const m = overrides && overrides.modality !== undefined ? overrides.modality : state.modality;
      if (s !== "all" && item.setting !== s) return false;
      if (m !== "all" && item.modality !== m) return false;
      if (state.stage !== "all" && item.stage !== state.stage) return false;
      const q = state.query.trim().toLowerCase();
      if (q) {
        const hay = [
          item.title, item.org, item.summary, item.region,
          item.population, getSettingLabel(item.setting), getModalityLabel(item.modality), item.stage
        ].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }

    function renderMatrix() {
      // Update column header states & counts
      SETTINGS.forEach(function (set) {
        const btn = document.querySelector('[data-matrix-col="' + set.id + '"]');
        if (!btn) return;
        const count = USE_CASES.filter(function (item) {
          return matchesFilters(item, { setting: set.id, modality: "all" });
        }).length;
        const countEl = btn.querySelector("small");
        if (countEl) countEl.textContent = count + (count === 1 ? " case" : " cases");
        const isActive = state.setting === set.id && state.modality === "all";
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(state.setting === set.id));
      });

      matrixBody.innerHTML = MODALITIES.map(function (mod) {
        const rowCount = USE_CASES.filter(function (item) {
          return matchesFilters(item, { setting: "all", modality: mod.id });
        }).length;
        const rowActive = state.modality === mod.id && state.setting === "all";

        const cells = SETTINGS.map(function (set) {
          const cellCount = USE_CASES.filter(function (item) {
            return matchesFilters(item, { setting: set.id, modality: mod.id });
          }).length;
          const active = state.setting === set.id && state.modality === mod.id;
          const label = cellCount === 0 ? "0 matches" : cellCount + (cellCount === 1 ? " case" : " cases");
          return (
            "<td>" +
            '<button type="button" class="matrix-cell-btn' + (active ? " is-active" : "") + '"' +
            ' data-cell-setting="' + set.id + '"' +
            ' data-cell-modality="' + mod.id + '"' +
            ' data-density="' + densityBucket(cellCount) + '"' +
            ' aria-pressed="' + String(active) + '"' +
            ' aria-label="Filter ' + escapeHtml(mod.label) + " in " + escapeHtml(set.label) + ": " + label + '">' +
            '<span class="matrix-cell-count">' + cellCount + "</span>" +
            '<span class="matrix-cell-label">' + label + "</span>" +
            "</button>" +
            "</td>"
          );
        }).join("");

        return (
          "<tr>" +
          '<th scope="row" class="matrix-row-head">' +
          '<button type="button" class="matrix-axis-btn' + (rowActive ? " is-active" : "") + '"' +
          ' data-matrix-row="' + mod.id + '"' +
          ' aria-pressed="' + String(state.modality === mod.id) + '">' +
          "<span>" + escapeHtml(mod.label) + "</span>" +
          "<small>" + rowCount + (rowCount === 1 ? " case" : " cases") + "</small>" +
          "</button>" +
          "</th>" +
          cells +
          "</tr>"
        );
      }).join("");
    }

    function renderToolbarStates() {
      stageButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-stage-filter") === state.stage));
      });
      viewButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view-toggle") === state.view));
      });
    }

    function renderResults() {
      const filtered = USE_CASES.filter(function (item) { return matchesFilters(item); });

      const activeParts = [];
      if (state.modality !== "all") activeParts.push(getModalityLabel(state.modality));
      if (state.setting !== "all") activeParts.push(getSettingLabel(state.setting));
      if (state.stage !== "all") activeParts.push(state.stage);
      if (state.query.trim()) activeParts.push('matching “' + escapeHtml(state.query.trim()) + "”");

      summaryEl.innerHTML =
        "Showing <strong>" + filtered.length + "</strong> of <strong>" + USE_CASES.length + "</strong> curated deployments" +
        (activeParts.length ? " · " + activeParts.join(" · ") : " · All matrix intersections");

      if (clearBtn) {
        const hasFilters = activeParts.length > 0;
        clearBtn.hidden = !hasFilters;
      }

      if (filtered.length === 0) {
        resultsContainer.innerHTML =
          '<div class="empty-state">' +
          "<h3>No deployments match this filter combination</h3>" +
          "<p>This matrix intersection reflects either a strict stage/search filter or a current evidence gap in our curated index. Reset filters to view all 14 cases.</p>" +
          '<button type="button" class="btn btn-secondary" id="empty-reset-btn">Reset All Filters</button>' +
          "</div>";
        const emptyReset = document.getElementById("empty-reset-btn");
        if (emptyReset) emptyReset.addEventListener("click", resetFilters);
        return;
      }

      if (state.view === "table") {
        const rows = filtered.map(function (item) {
          const checked = state.compare.indexOf(item.id) !== -1;
          return (
            "<tr>" +
            '<td><strong>' + escapeHtml(item.title) + '</strong><br><span class="meta-line">' + escapeHtml(item.org) + "</span></td>" +
            "<td>" + escapeHtml(getModalityLabel(item.modality)) + "</td>" +
            "<td>" + escapeHtml(getSettingLabel(item.setting)) + "</td>" +
            '<td><span class="case-stage-text" data-stage="' + escapeHtml(item.stage) + '">' + escapeHtml(item.stage) + "</span></td>" +
            "<td>" + escapeHtml(item.oversight) + "</td>" +
            '<td style="white-space:nowrap">' +
            '<button type="button" class="btn btn-quiet btn-sm" data-open-brief="' + item.id + '">View Brief</button>' +
            '<label class="compare-check" style="margin-left:0.5rem">' +
            '<input type="checkbox" data-compare-id="' + item.id + '"' + (checked ? " checked" : "") + "> Compare" +
            "</label>" +
            "</td>" +
            "</tr>"
          );
        }).join("");

        resultsContainer.innerHTML =
          '<div class="cases-table-wrap">' +
          '<table class="cases-table">' +
          "<thead><tr>" +
          "<th>Initiative</th><th>Modality</th><th>Care Setting</th><th>Stage</th><th>Human Oversight</th><th>Actions</th>" +
          "</tr></thead>" +
          "<tbody>" + rows + "</tbody>" +
          "</table></div>";
      } else {
        const cards = filtered.map(function (item) {
          const checked = state.compare.indexOf(item.id) !== -1;
          return (
            '<article class="case-card' + (checked ? " is-selected" : "") + '">' +
            '<div class="case-card-top">' +
            "<div>" +
            '<div class="meta-line">' + escapeHtml(getModalityLabel(item.modality)) +
            '<span class="sep">&middot;</span>' + escapeHtml(getSettingLabel(item.setting)) + "</div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "</div>" +
            '<span class="case-stage-text" data-stage="' + escapeHtml(item.stage) + '">' + escapeHtml(item.stage) + "</span>" +
            "</div>" +
            '<p class="case-org">' + escapeHtml(item.org) + "</p>" +
            '<p class="case-summary">' + escapeHtml(item.summary) + "</p>" +
            '<div class="case-specs">' +
            '<div><span class="case-spec-label">Footprint</span><span class="case-spec-value">' + escapeHtml(item.region) + "</span></div>" +
            '<div><span class="case-spec-label">Oversight</span><span class="case-spec-value">' + escapeHtml(item.oversight) + "</span></div>" +
            "</div>" +
            '<div class="case-card-footer">' +
            '<label class="compare-check">' +
            '<input type="checkbox" data-compare-id="' + item.id + '"' + (checked ? " checked" : "") + "> Add to comparison" +
            "</label>" +
            '<button type="button" class="btn btn-secondary btn-sm" data-open-brief="' + item.id + '">Executive Brief</button>' +
            "</div>" +
            "</article>"
          );
        }).join("");

        resultsContainer.innerHTML = '<div class="cases-grid">' + cards + "</div>";
      }
    }

    function updateCompareTray() {
      if (!compareTray || !compareCount) return;
      const n = state.compare.length;
      compareCount.textContent = String(n);
      compareTray.hidden = n === 0;
      if (openCompareBtn) openCompareBtn.disabled = n < 2;
    }

    function renderAll() {
      renderToolbarStates();
      renderMatrix();
      renderResults();
      updateCompareTray();
      syncUrl();
    }

    function resetFilters() {
      state.setting = "all";
      state.modality = "all";
      state.stage = "all";
      state.query = "";
      if (searchInput) searchInput.value = "";
      renderAll();
    }

    function openModal(backdrop) {
      if (!backdrop) return;
      lastFocus = document.activeElement;
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = backdrop.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(backdrop) {
      if (!backdrop || backdrop.hidden) return;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    function showBrief(id) {
      const item = USE_CASES.find(function (c) { return c.id === id; });
      if (!item || !briefContent) return;

      briefContent.innerHTML =
        '<div class="modal-head">' +
        "<div>" +
        '<div class="meta-line">' + escapeHtml(getModalityLabel(item.modality)) +
        '<span class="sep">&middot;</span>' + escapeHtml(getSettingLabel(item.setting)) +
        '<span class="sep">&middot;</span>' + escapeHtml(item.stage) + "</div>" +
        '<h2 id="brief-modal-title">' + escapeHtml(item.title) + "</h2>" +
        '<p class="case-org" style="margin-top:0.35rem">' + escapeHtml(item.org) + "</p>" +
        "</div>" +
        '<button type="button" class="modal-close" data-close-modal aria-label="Close brief">&times;</button>' +
        "</div>" +
        '<div class="modal-body">' +
        '<dl class="modal-meta-grid">' +
        "<div><dt>Deployment Footprint</dt><dd>" + escapeHtml(item.region) + "</dd></div>" +
        "<div><dt>Primary Population</dt><dd>" + escapeHtml(item.population) + "</dd></div>" +
        "<div><dt>Hardware Footprint</dt><dd>" + escapeHtml(item.hardware) + "</dd></div>" +
        "</dl>" +
        '<div class="modal-section-block"><h3>Indian Healthcare Challenge</h3><p>' + escapeHtml(item.challenge) + "</p></div>" +
        '<div class="modal-section-block"><h3>Technical Workflow</h3><p>' + escapeHtml(item.approach) + "</p></div>" +
        '<div class="modal-section-block"><h3>Clinical Governance & Oversight</h3><p>' + escapeHtml(item.governance) + "</p></div>" +
        '<div class="modal-footer">' +
        '<a class="text-link" href="ethics.html#checklist">Open Governance Readiness Checklist &rarr;</a>' +
        '<button type="button" class="btn btn-primary btn-sm" data-close-modal>Done</button>' +
        "</div>" +
        "</div>";

      openModal(briefModal);
    }

    function showComparison() {
      const items = state.compare
        .map(function (id) { return USE_CASES.find(function (c) { return c.id === id; }); })
        .filter(Boolean);
      if (items.length < 2 || !compareContent) return;

      const headCols = items.map(function (c) {
        return "<th>" + escapeHtml(c.title) + '</th>';
      }).join("");

      const rows = [
        { label: "Initiative / Context", fn: function (c) { return c.org; } },
        { label: "AI Modality", fn: function (c) { return getModalityLabel(c.modality); } },
        { label: "Care Setting", fn: function (c) { return getSettingLabel(c.setting); } },
        { label: "Maturity Stage", fn: function (c) { return c.stage; } },
        { label: "Hardware Footprint", fn: function (c) { return c.hardware; } },
        { label: "Primary Population", fn: function (c) { return c.population; } },
        { label: "Human Oversight", fn: function (c) { return c.oversight; } }
      ].map(function (row) {
        const tds = items.map(function (c) { return "<td>" + escapeHtml(row.fn(c)) + "</td>"; }).join("");
        return "<tr><th scope=\"row\">" + escapeHtml(row.label) + "</th>" + tds + "</tr>";
      }).join("");

      compareContent.innerHTML =
        '<div class="modal-head">' +
        "<div>" +
        '<div class="meta-line">Side-by-Side Comparison · ' + items.length + " selected deployments</div>" +
        '<h2 id="compare-modal-title">Matrix Deployment Comparison</h2>' +
        "</div>" +
        '<button type="button" class="modal-close" data-close-modal aria-label="Close comparison">&times;</button>' +
        "</div>" +
        '<div class="modal-body" style="overflow-x:auto">' +
        '<table class="compare-table"><thead><tr><th>Dimension</th>' + headCols + "</tr></thead><tbody>" + rows + "</tbody></table>" +
        '<div class="modal-footer">' +
        '<span class="meta-line">Curated by CMR School, Kundapally &amp; Powered by Oroindia.com</span>' +
        '<button type="button" class="btn btn-primary btn-sm" data-close-modal>Close Comparison</button>' +
        "</div>" +
        "</div>";

      openModal(compareModal);
    }

    // Event bindings — Matrix column headers
    document.querySelectorAll("[data-matrix-col]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const col = btn.getAttribute("data-matrix-col");
        if (state.setting === col && state.modality === "all") {
          state.setting = "all";
        } else {
          state.setting = col;
          state.modality = "all";
        }
        renderAll();
      });
    });

    // Matrix body delegation (row headers + cells)
    matrixBody.addEventListener("click", function (event) {
      const cell = event.target.closest("[data-cell-setting]");
      if (cell) {
        const s = cell.getAttribute("data-cell-setting");
        const m = cell.getAttribute("data-cell-modality");
        if (state.setting === s && state.modality === m) {
          state.setting = "all";
          state.modality = "all";
        } else {
          state.setting = s;
          state.modality = m;
        }
        renderAll();
        return;
      }

      const row = event.target.closest("[data-matrix-row]");
      if (row) {
        const m = row.getAttribute("data-matrix-row");
        if (state.modality === m && state.setting === "all") {
          state.modality = "all";
        } else {
          state.modality = m;
          state.setting = "all";
        }
        renderAll();
      }
    });

    stageButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.stage = btn.getAttribute("data-stage-filter");
        renderAll();
      });
    });

    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view-toggle");
        renderAll();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        renderAll();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", resetFilters);
    }

    // Results delegation (brief + compare checkboxes)
    resultsContainer.addEventListener("click", function (event) {
      const briefBtn = event.target.closest("[data-open-brief]");
      if (briefBtn) {
        showBrief(briefBtn.getAttribute("data-open-brief"));
      }
    });

    resultsContainer.addEventListener("change", function (event) {
      const cb = event.target.closest("[data-compare-id]");
      if (!cb) return;
      const id = cb.getAttribute("data-compare-id");
      if (cb.checked) {
        if (state.compare.length >= 3) {
          cb.checked = false;
          const status = document.getElementById("compare-tray-note");
          if (status) status.textContent = "Select up to 3 deployments to compare side by side.";
          return;
        }
        if (state.compare.indexOf(id) === -1) state.compare.push(id);
      } else {
        state.compare = state.compare.filter(function (x) { return x !== id; });
      }
      renderResults();
      updateCompareTray();
    });

    if (openCompareBtn) openCompareBtn.addEventListener("click", showComparison);
    if (clearCompareBtn) {
      clearCompareBtn.addEventListener("click", function () {
        state.compare = [];
        renderResults();
        updateCompareTray();
      });
    }

    [briefModal, compareModal].forEach(function (backdrop) {
      if (!backdrop) return;
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop || event.target.closest("[data-close-modal]")) {
          closeModal(backdrop);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal(briefModal);
        closeModal(compareModal);
      }
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     6. Ethics Page: Reading Progress, Sticky Index, Checklist & Accordions
     ------------------------------------------------------------------------ */

  function initEthicsPage() {
    const progressBar = document.getElementById("reading-progress-bar");
    if (progressBar) {
      const updateProgress = function () {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      updateProgress();
    }

    // Sticky chapter highlighting
    const railLinks = document.querySelectorAll(".rail-nav a[href^='#']");
    if (railLinks.length && "IntersectionObserver" in window) {
      const chapters = Array.from(railLinks)
        .map(function (link) { return document.querySelector(link.getAttribute("href")); })
        .filter(Boolean);

      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            railLinks.forEach(function (l) {
              l.classList.toggle("is-current", l.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

      chapters.forEach(function (ch) { observer.observe(ch); });
    }

    // Interactive Readiness Checklist with localStorage
    const checklistInputs = document.querySelectorAll("[data-check-id]");
    if (checklistInputs.length) {
      const STORAGE_KEY = "ai_india_health_ethics_checks_v1";
      let saved = {};
      try {
        saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}") || {};
      } catch (err) {
        saved = {};
      }

      const filterBtns = document.querySelectorAll("[data-check-filter]");
      const totalLabel = document.getElementById("checklist-total-label");
      const progressFill = document.getElementById("checklist-progress-fill");
      const resetChecksBtn = document.getElementById("reset-checklist-btn");
      const copyChecksBtn = document.getElementById("copy-checklist-btn");
      const printChecksBtn = document.getElementById("print-checklist-btn");
      const checkStatus = document.getElementById("checklist-status");
      let activeFilter = "all";

      checklistInputs.forEach(function (input) {
        const id = input.getAttribute("data-check-id");
        input.checked = Boolean(saved[id]);
      });

      function updateChecklistUI() {
        let total = 0;
        let done = 0;

        checklistInputs.forEach(function (input) {
          total += 1;
          if (input.checked) done += 1;
          const li = input.closest(".check-item");
          if (li) {
            const show =
              activeFilter === "all" ||
              (activeFilter === "done" && input.checked) ||
              (activeFilter === "pending" && !input.checked);
            li.classList.toggle("is-hidden", !show);
          }
        });

        document.querySelectorAll("[data-domain-card]").forEach(function (card) {
          const inputs = card.querySelectorAll("[data-check-id]");
          const dDone = Array.from(inputs).filter(function (i) { return i.checked; }).length;
          const countEl = card.querySelector(".checklist-domain-count");
          if (countEl) countEl.textContent = dDone + " / " + inputs.length;
        });

        if (totalLabel) totalLabel.textContent = done + " of " + total + " checkpoints reviewed";
        if (progressFill) progressFill.style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
      }

      checklistInputs.forEach(function (input) {
        input.addEventListener("change", function () {
          saved[input.getAttribute("data-check-id")] = input.checked;
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
          } catch (err) {
            // Ignore storage errors
          }
          updateChecklistUI();
        });
      });

      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-check-filter");
          filterBtns.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
          });
          updateChecklistUI();
        });
      });

      if (resetChecksBtn) {
        resetChecksBtn.addEventListener("click", function () {
          saved = {};
          checklistInputs.forEach(function (i) { i.checked = false; });
          try {
            window.localStorage.removeItem(STORAGE_KEY);
          } catch (err) {
            // Ignore
          }
          updateChecklistUI();
          if (checkStatus) {
            checkStatus.textContent = "Checklist reset.";
            window.setTimeout(function () { checkStatus.textContent = ""; }, 2400);
          }
        });
      }

      if (copyChecksBtn) {
        copyChecksBtn.addEventListener("click", function () {
          const lines = ["AI in Indian Healthcare Hub — Governance Review Summary", ""];
          document.querySelectorAll("[data-domain-card]").forEach(function (card) {
            const title = card.querySelector("h3").textContent.trim();
            lines.push(title);
            card.querySelectorAll("[data-check-id]").forEach(function (inp) {
              const label = inp.parentElement.textContent.trim();
              lines.push((inp.checked ? "[x] " : "[ ] ") + label);
            });
            lines.push("");
          });
          lines.push("Equally credited to CMR School, Kundapally & Powered by Oroindia.com");
          copyTextToClipboard(lines.join("\n"), checkStatus, "Summary copied to clipboard.");
        });
      }

      if (printChecksBtn) {
        printChecksBtn.addEventListener("click", function () {
          window.print();
        });
      }

      updateChecklistUI();
    }

    initAccordions();
  }

  function initAccordions() {
    document.querySelectorAll("[data-accordion-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
        const icon = btn.querySelector(".accordion-icon");
        if (icon) icon.textContent = expanded ? "+" : "−";
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. About Page: Searchable Glossary & Copy Equal Citation
     ------------------------------------------------------------------------ */

  function initAboutPage() {
    const search = document.getElementById("glossary-search");
    const catBtns = document.querySelectorAll("[data-glossary-cat]");
    const items = document.querySelectorAll("[data-glossary-item]");
    const empty = document.getElementById("glossary-empty");

    if (items.length) {
      let currentCat = "all";

      const filterGlossary = function () {
        const q = search ? search.value.trim().toLowerCase() : "";
        let visible = 0;

        items.forEach(function (item) {
          const cat = item.getAttribute("data-glossary-cat-item");
          const matchCat = currentCat === "all" || cat === currentCat;
          const matchText = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
          const show = matchCat && matchText;
          item.hidden = !show;
          if (show) visible += 1;
        });

        if (empty) empty.hidden = visible > 0;
      };

      if (search) search.addEventListener("input", filterGlossary);

      catBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          currentCat = btn.getAttribute("data-glossary-cat");
          catBtns.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
          });
          filterGlossary();
        });
      });
    }

    const copyBtn = document.getElementById("copy-citation-btn");
    const status = document.getElementById("citation-status");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const citation = "AI in Indian Healthcare Hub. A collaborative digital reference equally credited to CMR School, Kundapally and Powered by Oroindia.com.";
        copyTextToClipboard(citation, status, "Attribution copied.");
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Boot
     ------------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initHomePage();
    initUseCasesPage();
    initEthicsPage();
    initAboutPage();
  });
})();
