var STORAGE_KEY = "vacademy_state_v2";

var ICONS = {
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.2a2.7 2.7 0 015.2-1c.4.7.3 1.6-.3 2.1l-.9.8c-.6.5-1 1.2-1 2v.3"/><path d="M12 17h.01"/>',
  mail: '<path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/>',
  headset: '<path d="M4 13v-1a8 8 0 0116 0v1"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M20 19a4 4 0 01-4 4h-2"/>',
  inbox: '<path d="M3 12h5l2 3h4l2-3h5"/><path d="M5.5 5h13L21 12v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z"/>',
  keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>',
  folder: '<path d="M3 7a1 1 0 011-1h5l2 2h9a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1z"/>',
  clipboard: '<rect x="6" y="4" width="12" height="17" rx="1.5"/><rect x="9" y="2.5" width="6" height="3" rx="1"/><path d="M9 11h6M9 15h6"/>',
  mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M9 21h6"/>',
  check: '<path d="M5 13l4 4L19 7"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9" rx="1.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h5v-6h2v6h5V10"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H12v18H6.5A2.5 2.5 0 014 18.5z"/><path d="M20 5.5A2.5 2.5 0 0017.5 3H12v18h5.5a2.5 2.5 0 002.5-2.5z"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 5H4.5A2.5 2.5 0 007 7.5M17 5h2.5A2.5 2.5 0 0117 7.5"/><path d="M9 20h6M12 15v5"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
  flame: '<path d="M12 2.5c1.8 2.8-1.4 4-1.4 7a3.4 3.4 0 006.8 0c0-1.7-.8-2.6-.8-2.6s-.2 1.7-1.3 1.7c-.9 0-.9-1.3 0-2.6.9-1.3 1.3-2.6-.5-4.5-1 2-3.6 2.6-3.6 5.5" fill="none"/><path d="M9 13a3.4 3.4 0 006.8 0c0-1.7-.8-2.6-.8-2.6s-.2 1.7-1.3 1.7c-.9 0-.9-1.3 0-2.6"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.6-4.4 4 1.3 5.9L12 16.3l-5.4 3.1 1.3-5.9-4.4-4 5.9-.6z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  briefcase: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M3 12h18"/>',
  shuffle: '<path d="M20 12a8 8 0 10-2.7 6"/><path d="M20 6v6h-6"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 12.4a2 2 0 002 1.6h8.6a2 2 0 002-1.6L21 8H6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.5 2.5 2.5 14.5 0 17M12 3.5c-2.5 2.5-2.5 14.5 0 17"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  megaphone: '<path d="M3 10v4h3l6 4V6l-6 4z"/><path d="M17 9a4 4 0 010 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01"/>',
  users: '<circle cx="8.5" cy="8" r="3"/><path d="M2.5 20a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M14.5 20a5 5 0 019 0"/>',
  play: '<path d="M7.5 4.5v15l13-7.5z"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  video: '<rect x="2.5" y="6" width="14" height="12" rx="1.5"/><path d="M16.5 10.5l5-3v9l-5-3z"/>',
  gift: '<rect x="3.5" y="9" width="17" height="12" rx="1"/><path d="M3.5 13h17M12 9v12"/><path d="M12 9C9 9 8 7.5 8 6a2 2 0 014-.5c.5-1.5 4-1.5 4 .5s-1 3-4 3zM12 9c3 0 4-1.5 4-3a2 2 0 00-4-.5c-.5-1.5-4-1.5-4 .5"/>'
};

function icon(name, cls) {
  return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || "") + "</svg>";
}

function initials(name) {
  var parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  var first = parts[0].charAt(0);
  var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
  return (first + last).toUpperCase();
}

function timeGreeting() {
  var h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function personalizedNote() {
  if ((state.streak || 0) >= 1) {
    return { icon: "flame", text: state.streak + "-day streak going \u2014 keep it up!" };
  }
  var nextBadge = BADGES.find(function (b) { return !b.test(); });
  if (nextBadge) {
    return { icon: "star", text: "Next badge: " + nextBadge.label + " \u2014 " + nextBadge.desc };
  }
  return { icon: "trophy", text: "You\u2019ve earned every badge \u2014 amazing work!" };
}

var AVATAR_COLORS = ["ink", "teal", "gold", "green", "red", "purple"];

var TRACK_ACCENT_CATEGORY = {
  ecommerce: "Finance", 
  support: "Communication",
  admin: "Work Setup",
  social: "Social Media"
};

var TYPE_LABEL = { quiz: "Scenario", draft: "Exercise", dataentry: "Task", interview: "Assignment" };
function typeLabel(type) { return TYPE_LABEL[type] || "Exercise"; }

var MODULE_ORDER = ["Communication", "Organization", "Research", "Assessment"];
var MODULE_ICON = { Communication: "mail", Organization: "folder", Research: "search", Assessment: "clipboard" };
var MODULE_BLURB = {
  Communication: "Write clear, professional messages for clients and coworkers.",
  Organization: "Manage inboxes, files, and schedules like a pro.",
  Research: "Sharpen your web research and information-gathering skills.",
  Assessment: "Test your knowledge of VA tools and best practices."
};

function wordCount(text) {
  var m = (text || "").trim().match(/\S+/g);
  return m ? m.length : 0;
}

var DRAFT_MIN_WORDS = 15;
function autoDetectChecklistItem(text, item) {
  if (wordCount(text) < DRAFT_MIN_WORDS) return false;
  var lower = (text || "").toLowerCase();
  return item.keywords.some(function (k) { return lower.indexOf(k.toLowerCase()) !== -1; });
}
function scoreDraftScenario(text, checklist) {
  var found = checklist.filter(function (item) { return autoDetectChecklistItem(text, item); }).length;
  return { found: found, total: checklist.length };
}

var INTERVIEW_MIN_WORDS = 15;

var STEPS = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "practice", label: "Practice Tasks", icon: "book" },
  { id: "interview", label: "Practice Interview", icon: "mic" },
  { id: "toolkit", label: "VA Toolkit", icon: "briefcase" },
  { id: "apply", label: "Application Tracker", icon: "send" }
];
var STEP_LABEL = {};
STEPS.forEach(function (s) { STEP_LABEL[s.id] = s.label; });
STEP_LABEL.profile = "Profile";

var STATUSES = ["Saved", "Applied", "Interviewing", "Offer", "Rejected"];

var STATUS_COLOR_REF = {
  Saved: "Files & Docs", Applied: "Scheduling", Interviewing: "Documents",
  Offer: "Finance", Rejected: "Security"
};
function statusStyle(status) { return categoryStyle(STATUS_COLOR_REF[status] || "Files & Docs"); }

var commTemplates = [
  { category: "Cold Outreach", templates: [
    { title: "Cold pitch to a business owner",
      body: "Hi [Name],\n\nI came across [Company] and love what you're doing with [specific detail — product, content, etc.]. I'm a virtual assistant specializing in [your focus, e.g. e-commerce support], and I help small business owners like you free up time by handling [1–2 tasks you're strong at].\n\nWould you be open to a quick 15-minute call to see if it's a fit? No pressure either way.\n\nBest,\n[Your name]" },
    { title: "Reaching out about a job posting",
      body: "Hi [Name],\n\nI saw your listing for a [role, e.g. e-commerce VA] and wanted to reach out directly. I have experience with [1–2 relevant skills or tools], and I think I could help with [specific need mentioned in the posting].\n\nI've attached my resume/portfolio — happy to answer any questions or hop on a call whenever works for you.\n\nBest,\n[Your name]" },
    { title: "Reaching out through a referral",
      body: "Hi [Name],\n\n[Referrer's name] suggested I reach out — they mentioned you might be looking for support with [task/area]. I'm a virtual assistant with experience in [relevant skill], and I'd love to learn more about what you need.\n\nLet me know if you have 15 minutes this week to chat.\n\nBest,\n[Your name]" }
    ]},
  { category: "Application Follow-ups", templates: [
    { title: "Following up after submitting an application",
      body: "Hi [Name],\n\nI wanted to follow up on my application for the [Position] role, submitted on [date]. I'm still very interested and would love the chance to talk more about how I could support [Company].\n\nLet me know if you need anything else from me in the meantime.\n\nBest,\n[Your name]" },
    { title: "Checking in after no response",
      body: "Hi [Name],\n\nJust checking in on the [Position] role I applied for — I know these things take time, so no worries if there's nothing to share yet. I remain very interested and happy to provide any additional info if it's helpful.\n\nThanks for your time,\n[Your name]" },
    { title: "Following up after a screening call",
      body: "Hi [Name],\n\nThanks again for the chat earlier about the [Position] role — I enjoyed learning more about [Company] and what you're looking for. Just wanted to check in on next steps whenever you have an update.\n\nBest,\n[Your name]" }
    ]},
  { category: "Interview Scheduling", templates: [
    { title: "Confirming an interview time",
      body: "Hi [Name],\n\nThank you for the invitation to interview for the [Position] role. I'm confirming [day, date] at [time] works well for me. Could you let me know if this will be a video or phone call, and whether there's anything I should prepare beforehand?\n\nLooking forward to it,\n[Your name]" },
    { title: "Requesting to reschedule an interview",
      body: "Hi [Name],\n\nSomething unexpected has come up and I'm no longer able to make our interview on [original date/time]. I'm sorry for the short notice. Would [alternative date/time] work instead, or another time that suits your schedule better?\n\nThanks for understanding,\n[Your name]" },
    { title: "Asking a clarifying question before the interview",
      body: "Hi [Name],\n\nAhead of our interview on [date], I wanted to check — should I prepare anything specific, like a sample task or portfolio walkthrough? Just want to make sure I come ready with what's most useful for you.\n\nThanks,\n[Your name]" }
    ]},
  { category: "After the Interview", templates: [
    { title: "Thank-you email after an interview",
      body: "Hi [Name],\n\nThank you for taking the time to speak with me today about the [Position] role. I really enjoyed learning more about [Company] and [something specific discussed] — it confirmed how excited I am about the opportunity.\n\nPlease let me know if you need anything further from me.\n\nBest,\n[Your name]" },
    { title: "Following up after the interview with no response",
      body: "Hi [Name],\n\nI wanted to follow up on our interview from [date] for the [Position] role. I'm still very interested and would love to know if there's an update on timeline or next steps.\n\nThanks again for the opportunity to speak,\n[Your name]" },
    { title: "Following up on a question you fumbled",
      body: "Hi [Name],\n\nAfter our conversation, I wanted to revisit your question about [topic] — I think I can give a clearer answer than I did in the moment: [brief, better answer].\n\nThanks again for the chance to interview, and let me know if there's anything else I can add.\n\nBest,\n[Your name]" }
    ]},
  { category: "Offers & Rate Negotiation", templates: [
    { title: "Responding to a job offer",
      body: "Hi [Name],\n\nThank you so much for the offer for the [Position] role — I'm excited about the opportunity to work with [Company]. Before I confirm, could we go over a couple of details around [scope/hours/rate]?\n\nLooking forward to next steps,\n[Your name]" },
    { title: "Negotiating your rate",
      body: "Hi [Name],\n\nThank you for the offer at [rate]. Based on my experience with [relevant skills/tools] and the scope of work discussed, I was hoping we could land closer to [your target rate]. I'm confident I can deliver strong value for [Company] — let me know your thoughts.\n\nBest,\n[Your name]" },
    { title: "Declining an offer politely",
      body: "Hi [Name],\n\nThank you again for offering me the [Position] role — I really appreciated getting to know [Company] through the process. After careful consideration, I've decided to go in a different direction and won't be accepting the offer.\n\nI'd love to stay in touch in case of future opportunities.\n\nBest,\n[Your name]" }
    ]}
];

var TEMPLATES_FLAT = [];
commTemplates.forEach(function (group, gi) {
  group.templates.forEach(function (t, ti) {
    TEMPLATES_FLAT.push({ key: "tmpl-" + gi + "-" + ti, category: group.category, title: t.title, body: t.body });
  });
});

function fallbackCopy(text) {
  var ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.focus(); ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
}
function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
  } else {
    fallbackCopy(text);
  }
}

var BADGES = [
  { id: "first-steps", label: "First Steps", desc: "Complete your first exercise.", icon: "check",
    test: function () { return Object.keys(state.completed).length >= 1; } },
  { id: "halfway", label: "Halfway There", desc: "Complete half of your track's exercises.", icon: "star",
    test: function () {
      if (!state.trackId) return false;
      var ids = trackLessonIds(getTrack(state.trackId));
      var done = ids.filter(function (id) { return state.completed[id]; }).length;
      return ids.length > 0 && done >= Math.ceil(ids.length / 2);
    } },
  { id: "curriculum-complete", label: "Curriculum Complete", desc: "Finish every exercise in your track.", icon: "trophy",
    test: function () {
      if (!state.trackId) return false;
      var ids = trackLessonIds(getTrack(state.trackId));
      return ids.length > 0 && ids.every(function (id) { return state.completed[id]; });
    } },
  { id: "perfectionist", label: "Perfectionist", desc: "Score 100% on any item.", icon: "star",
    test: function () { return Object.keys(state.lessonXP).some(function (k) { return state.lessonXP[k] >= 100; }); } },
  { id: "on-a-roll", label: "On a Roll", desc: "Reach a 3-day streak.", icon: "flame",
    test: function () { return (state.streak || 0) >= 3; } },
  { id: "dedicated", label: "Dedicated", desc: "Reach a 7-day streak.", icon: "flame",
    test: function () { return (state.streak || 0) >= 7; } },

  { id: "quick-study", label: "Quick Study", desc: "Complete 3 exercises in one day.", icon: "bolt",
    test: function () {
      // ASSUMES: state.completed[id] stores a completion date/timestamp, not just `true`.
      // e.g. state.completed[id] = "2026-08-20". Adjust the date-grouping logic if your
      // shape differs (array of {id, date} entries, etc).
      var byDay = {};
      Object.keys(state.completed).forEach(function (id) {
        var d = state.completed[id];
        if (!d) return;
        var day = typeof d === "string" ? d.slice(0, 10) : new Date(d).toISOString().slice(0, 10);
        byDay[day] = (byDay[day] || 0) + 1;
      });
      return Object.keys(byDay).some(function (day) { return byDay[day] >= 3; });
    } },

  { id: "sharp-shooter", label: "Sharp Shooter", desc: "Score 90%+ on 5 different exercises.", icon: "target",
    test: function () {
      return Object.keys(state.lessonXP).filter(function (k) { return state.lessonXP[k] >= 90; }).length >= 5;
    } },

  { id: "interview-ready", label: "Interview Ready", desc: "Answer every question in the Question Bank.", icon: "mic",
    test: function () {
      // ASSUMES: an `INTERVIEW_CATS` list (seen in renderQuestionBank) plus a
      // state.interviewAnswered map keyed the same way as state.completed,
      // e.g. state.interviewAnswered[catId + ":" + idx] = true.
      var total = 0, done = 0;
      INTERVIEW_CATS.forEach(function (cat) {
        cat.source().forEach(function (item, i) {
          total++;
          if (state.interviewAnswered && state.interviewAnswered[cat.id + ":" + i]) done++;
        });
      });
      return total > 0 && done === total;
    } },

  { id: "mock-trial", label: "Mock Trial", desc: "Complete your first Mock Interview.", icon: "video",
    test: function () {
      // ASSUMES: state.mockInterviewsCompleted is a count (or state.mockInterviews array).
      return (state.mockInterviewsCompleted || 0) >= 1;
    } },

  { id: "job-hunter", label: "Job Hunter", desc: "Log your first application in the Application Tracker.", icon: "send",
    test: function () {
      // ASSUMES: state.applications is an array of tracked applications.
      return (state.applications || []).length >= 1;
    } },

  { id: "offer-season", label: "Offer Season", desc: "Move an application to Offer status.", icon: "gift",
    test: function () {
      // ASSUMES: each application has a `.status` field, with "offer" as one value.
      return (state.applications || []).some(function (a) { return a.status === "offer"; });
    } },

  { id: "well-equipped", label: "Well-Equipped", desc: "Open all three VA Toolkit tabs.", icon: "briefcase",
    test: function () {
      // ASSUMES: state.toolkitTabsViewed is a set/array of visited tab ids,
      // e.g. ["tools", "terms", "templates"]. Populate it wherever your
      // toolkit-tab click handler runs.
      var seen = state.toolkitTabsViewed || [];
      return ["tools", "terms", "templates"].every(function (t) { return seen.indexOf(t) !== -1; });
    } },

  { id: "two-weeks-strong", label: "Two Weeks Strong", desc: "Reach a 14-day streak.", icon: "flame",
    test: function () { return (state.streak || 0) >= 14; } },

  { id: "marathoner", label: "Marathoner", desc: "Reach a 30-day streak.", icon: "flame",
    test: function () { return (state.streak || 0) >= 30; } }
];

function defaultState() {
  return {
    trackId: null,
    profileName: "",
    avatarColor: "ink",
    joinedAt: null,
    traineeId: generateTraineeId(),
    completed: {},
    lessonXP: {},
    activity: [],
    streak: 0,
    bestStreak: 0,
    lastActive: null,
    checklist: { apply: {} },
    applications: [],
    mockAnswers: {},
    wordHuntBestStreak: 0,
wordHuntStreak: 0,
wordHuntLastPlayed: null,
wordHuntHistory: {},
wordHuntBestTime: null,
wordHuntTimesBeaten: 0
  };
}

function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    var parsed = JSON.parse(raw);
    var merged = Object.assign(defaultState(), parsed);
    merged.checklist = Object.assign({ apply: {} }, parsed.checklist || {});
    merged.mockAnswers = Object.assign({}, parsed.mockAnswers || {});
    if (!parsed.traineeId) merged.traineeId = generateTraineeId();
    return merged;
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

var state = loadState();

function todayStr() { return new Date().toISOString().slice(0, 10); }
function formatTrackerDate(iso) {
  var parts = (iso || "").split("-");
  if (parts.length !== 3) return iso;
  var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function updateStreak() {
  var today = todayStr();
  if (state.lastActive === today) return;
  var y = new Date();
  y.setDate(y.getDate() - 1);
  var yesterday = y.toISOString().slice(0, 10);
  state.streak = (state.lastActive === yesterday) ? (state.streak || 0) + 1 : 1;
  state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
  state.lastActive = today;
  saveState();
}
updateStreak();
if (!state.joinedAt) { state.joinedAt = todayStr(); saveState(); }

var ui = { page: "dashboard", view: "app",
  interviewCategory: "warmup", toolkitRevealed: {}, interviewTab: "bank", interviewFocus: null,
  toolkitTab: "tools", practiceTab: "knowledge", whereToLookOpen: false, applicationDetailId: null,
  toolsFilter: "all", toolsQuery: "", termsQuery: "", templatesQuery: "", templatesSelected: null, templatesMobileView: "list",
  addApplicationOpen: false,
  pathDetailId: null,
  showAllBadges: false,
  wordHuntOpen: false, wordHuntFound: [], wordHuntStartTime: null,
  audio: { recording: false, mediaRecorder: null, stream: null, chunks: [], url: null, permissionDenied: false, unsupported: false },
  timer: { total: 60, remaining: 60, running: false },
  practice: { active: false, catId: null, idx: null, key: null } };

var timerHandle = null;
var whTimerHandle = null;

function formatTime(sec) {
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ":" + (s < 10 ? "0" : "") + s;
}
function clearTimerHandle() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

function stopAudioStream() {
  if (ui.audio.stream) { ui.audio.stream.getTracks().forEach(function (t) { t.stop(); }); ui.audio.stream = null; }
}
function discardAudioRecording() {
  if (ui.audio.url) URL.revokeObjectURL(ui.audio.url);
  ui.audio.url = null;
  ui.audio.chunks = [];
  ui.audio.recording = false;
  ui.audio.mediaRecorder = null;
  stopAudioStream();
}
function hardStopAudioRecording() {
  if (ui.audio.mediaRecorder) {
    ui.audio.mediaRecorder.onstop = null;
    try { if (ui.audio.mediaRecorder.state !== "inactive") ui.audio.mediaRecorder.stop(); } catch (e) {}
  }
  discardAudioRecording();
}
function beginAudioRecording() {
  discardAudioRecording();
  if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) || typeof MediaRecorder === "undefined") {
    ui.audio.unsupported = true; render(); return;
  }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    ui.audio.stream = stream;
    ui.audio.chunks = [];
    var mr = new MediaRecorder(stream);
    mr.ondataavailable = function (e) { if (e.data && e.data.size > 0) ui.audio.chunks.push(e.data); };
    mr.onstop = function () {
      var blob = new Blob(ui.audio.chunks, { type: mr.mimeType || "audio/webm" });
      ui.audio.url = URL.createObjectURL(blob);
      ui.audio.recording = false;
      stopAudioStream();
      render();
    };
    ui.audio.mediaRecorder = mr;
    ui.audio.permissionDenied = false;
    ui.audio.unsupported = false;
    mr.start();
    ui.audio.recording = true;
    render();
  }).catch(function () {
    ui.audio.permissionDenied = true;
    ui.audio.recording = false;
    render();
  });
}
function finishAudioRecording() {
  if (ui.audio.mediaRecorder && ui.audio.mediaRecorder.state !== "inactive") {
    ui.audio.mediaRecorder.stop();
  }
}

function timerTick() {
  if (ui.timer.remaining <= 0) { ui.timer.running = false; clearTimerHandle(); render(); return; }
  ui.timer.remaining--;
  if (ui.timer.remaining <= 0) {
    ui.timer.running = false;
    clearTimerHandle();
    ui.audio.recording = false;
    finishAudioRecording();
  }
  render();
}
function timerStart() {
  if (ui.timer.remaining <= 0) ui.timer.remaining = ui.timer.total;
  ui.timer.running = true;
  clearTimerHandle();
  timerHandle = setInterval(timerTick, 1000);
  beginAudioRecording();
  render();
}
function timerPause() {
  ui.timer.running = false; clearTimerHandle();
  ui.audio.recording = false;
  finishAudioRecording();
  render();
}
function timerReset() {
  ui.timer.remaining = ui.timer.total; ui.timer.running = false; clearTimerHandle();
  hardStopAudioRecording();
  render();
}

function pickRandomQuestion(cat) {
  hardStopAudioRecording();
  var qs = cat.source();
  if (!qs.length) { ui.practice = { active: false, catId: cat.id, idx: null, key: null }; return; }
  var idx;
  if (qs.length === 1) idx = 0;
  else { do { idx = Math.floor(Math.random() * qs.length); } while (ui.practice.catId === cat.id && ui.practice.idx === idx); }
  var key = cat.id + "-" + idx;
  ui.practice = { active: true, catId: cat.id, idx: idx, key: key };
  ui.toolkitRevealed[key] = false;
  ui.timer.remaining = ui.timer.total;
  ui.timer.running = false;
  clearTimerHandle();
}
var lessonState = {};

var TRACK_QUIZZES = {
  ecommerce: ["inbox-1", "inbox-2", "files-1", "files-2", "tools-1", "tools-2", "ecommerce-quiz-1", "ecommerce-quiz-2"],
  support: ["inbox-1", "inbox-2", "tools-1", "tools-2", "support-quiz-1", "support-quiz-2"],
  admin: ["calendar-1", "calendar-2", "inbox-1", "inbox-2", "files-1", "files-2", "tools-1", "tools-2", "admin-quiz-1", "admin-quiz-2"],
  social: ["research-1", "research-2", "tools-1", "tools-2", "social-quiz-1", "social-quiz-2"]
};
var TRACK_SKILLS = {
  ecommerce: ["email-1", "email-2", "support-1", "support-2", "dataentry-1", "dataentry-2"],
  support: ["email-1", "email-2", "support-1", "support-2"],
  admin: ["email-1", "email-2", "dataentry-1", "dataentry-2"],
  social: ["email-1", "email-2", "social-1", "social-2"]
};
// True if this lesson id appears in more than one track's order array.
function isLessonInMultipleTracks(id) {
  var count = TRACKS.reduce(function (n, t) { return n + (t.order.indexOf(id) !== -1 ? 1 : 0); }, 0);
  return count > 1;
}

function trackLessonIds(track) {
  var quizAllowed = TRACK_QUIZZES[track.id];
  var skillsAllowed = TRACK_SKILLS[track.id];
  return track.order.filter(function (id) {
    var lesson = getLesson(id);
    if (lesson.type === "quiz") return !quizAllowed || quizAllowed.indexOf(id) !== -1;
    if (lesson.type === "interview") return true;
    return !skillsAllowed || skillsAllowed.indexOf(id) !== -1;
  });
}
function autoDetectChecklistItem(text, item) {
  if (wordCount(text) < DRAFT_MIN_WORDS) return false;
  var lower = (text || "").toLowerCase();
  return item.keywords.some(function (k) { return lower.indexOf(k.toLowerCase()) !== -1; });
}

function getTrack(id) { return TRACKS.find(function (t) { return t.id === id; }); }
function getLesson(id) { return LESSONS.find(function (l) { return l.id === id; }); }
function orderedLessons(track) { return trackLessonIds(track).map(getLesson); }
function globalCompletedCount() { return Object.keys(state.completed).length; }
function totalXP() { return Object.keys(state.lessonXP).reduce(function (s, id) { return s + state.lessonXP[id]; }, 0); }
function nextLessonId(track) { var f = trackLessonIds(track).find(function (id) { return !state.completed[id]; }); return f || null; }
function levelForCount(n) { return Math.floor(n / 5) + 1; }

function lessonsByModule(track) {
  var order = orderedLessons(track);
  return MODULE_ORDER.map(function (cat) {
    return { category: cat, lessons: order.filter(function (l) { return l.category === cat; }) };
  }).filter(function (m) { return m.lessons.length; });
}

function nextInModule(lessons) { return lessons.find(function (l) { return !state.completed[l.id]; }) || null; }

function lessonBlurb(lesson) {
  var n = lesson.data.length;
  switch (lesson.type) {
    case "quiz": return n + " scenario question" + (n === 1 ? "" : "s");
    case "draft": return (n === 1 ? "1 reply" : n + " replies") + " to write";
    case "dataentry": return n + " record" + (n === 1 ? "" : "s") + " to enter";
    case "interview": return n + " interview question" + (n === 1 ? "" : "s") + " to answer";
    default: return "";
  }
}

function formatActivityDate(iso) {
  var d = new Date(iso), today = new Date();
  if (d.toDateString() === today.toDateString()) return "Today, " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  var y = new Date(today); y.setDate(y.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function render() {
  var app = document.getElementById("app");
  app.innerHTML =
    '<div class="shell">' +
      renderSidebar() +
      '<main class="main">' +
        renderTopbar() +
        '<div class="main-scroll">' +
          (ui.view === "lesson" ? renderLessonPage() : ui.view === "profile" ? renderProfilePage() : renderPage(ui.page)) +
        '</div>' +
      '</main>' +
      (ui.view === "app" ? renderBottomNav() : "") +
(ui.view === "app" && ui.page === "dashboard" ? renderWordHuntFab() : "") +
      (ui.view === "app" && ui.page === "apply" ? renderAddApplicationFab() : "") +
      (ui.whereToLookOpen ? renderWhereToLookPanel() : "") +
      (ui.addApplicationOpen ? renderAddApplicationPanel() : "") +
      (ui.pathDetailId ? renderPathDetailPanel(getTrack(ui.pathDetailId)) : "") +
      (ui.wordHuntOpen ? renderWordHuntModal() : "") +
      (ui.applicationDetailId ? (function () {
        var app = state.applications.find(function (a) { return a.id === ui.applicationDetailId; });
        return app ? renderApplicationDetailPanel(app) : "";
      })() : "") +
    '</div>';
  bindEvents(app);
  if (ui.wordHuntOpen) initWordHuntGrid();
  else stopWordHuntTimer();
}

function update() { saveState(); render(); }

function renderTopbar() {
  var trackOrder = state.trackId ? orderedLessons(getTrack(state.trackId)) : [];
  var pct = trackOrder.length ? Math.round((trackOrder.filter(function (l) { return state.completed[l.id]; }).length / trackOrder.length) * 100) : 0;
  var overlay = ui.view === "lesson" || ui.view === "profile";
  var title = overlay ? "Back to " + STEP_LABEL[ui.page] : STEP_LABEL[ui.page];
  var showStats = ui.view === "app" && ui.page === "dashboard";
  var showHelp = ui.view === "app" && ui.page === "apply";
  var isDashboard = !overlay && ui.page === "dashboard";
 var dashboardGreeting =
  '<div class="topbar-greeting">' +
    (state.profileName
      ? '<div class="dashboard-greeting-label">' + timeGreeting() + ',</div><div class="dashboard-greeting-name">' + state.profileName + '</div>'
      : '<div class="dashboard-greeting-name">' + timeGreeting() + '</div>') +
  '</div>';
  return (
    '<div class="topbar" style="--pct:' + pct + '%"><div class="topbar-fill"></div></div>' +
    '<div class="main-topbar">' +
      (overlay
        ? '<button class="link-btn back-link" data-action="back">' + icon("arrow", "back-arrow") + ' ' + title + '</button>'
        : isDashboard ? dashboardGreeting : '<h1 class="page-title">' + title + '</h1>') +
      '<div class="topbar-right">' +
        (showStats && state.streak > 0 ? '<div class="streak-pill">' + icon("flame", "streak-icon") + state.streak + '</div>' : "") +
        (showHelp ? '<button class="help-btn" data-action="toggle-where-to-look" aria-label="Where to find VA jobs">' + icon("help") + '</button>' : "") +
        '<button class="profile-avatar-btn avatar-' + (state.avatarColor || "ink") + (ui.view === "profile" ? " active" : "") + '" data-action="open-profile" aria-label="Profile">' + (state.profileName ? '<span class="profile-avatar-initials-sm">' + initials(state.profileName) + '</span>' : icon("user")) + '</button>' +
      '</div>' +
    '</div>'
  );
}

function renderSidebar() {
  return (
    '<aside class="sidebar">' +
      '<div class="sidebar-head">' +
        '<div class="brand-badge">VA</div>' +
        '<div><div class="brand-name">VAcademy</div><div class="brand-sub">Practice hub for aspiring VAs</div></div>' +
      '</div>' +
      '<nav class="step-nav">' +
        STEPS.map(function (s) {
          var locked = s.id !== "dashboard" && !state.trackId;
          var activeStep = ui.view === "app" && ui.page === s.id;
          var badge = "";
          if (s.id === "practice" && state.trackId) {
            var trackLessons = orderedLessons(getTrack(state.trackId));
            var c = trackLessons.filter(function (l) { return state.completed[l.id]; }).length;
            badge = '<span class="step-count">' + c + '/' + trackLessons.length + '</span>';
          }
          return (
            '<button class="step-nav-item' + (activeStep ? " active" : "") + (locked ? " locked" : "") + '" ' +
              'data-action="nav-page" data-page="' + s.id + '" ' + (locked ? "disabled" : "") + '>' +
              icon(s.icon, "step-icon") +
              '<span class="step-label">' + s.label + '</span>' +
              badge +
            '</button>'
          );
        }).join("") +
        '<div class="step-nav-divider"></div>' +
        '<button class="step-nav-item' + (ui.view === "profile" ? " active" : "") + '" data-action="open-profile">' +
          icon("user", "step-icon") +
          '<span class="step-label">Profile</span>' +
          '<span class="step-count">' + (state.trackId ? getTrack(state.trackId).title.replace(" VA", "") : "Set up") + '</span>' +
        '</button>' +
      '</nav>' +
    '</aside>'
  );
}

var BOTTOM_NAV_LABEL = {
  dashboard: "Home",
  practice: "Practice",
  interview: "Interview",
  toolkit: "Toolkit",
  apply: "Tracker"
};

function renderBottomNav() {
  return (
    '<nav class="bottom-nav">' +
      STEPS.map(function (s) {
        var locked = s.id !== "dashboard" && !state.trackId;
        var activeStep = ui.page === s.id;
        return (
          '<button class="bottom-nav-item' + (activeStep ? " active" : "") + (locked ? " locked" : "") + '" ' +
            'data-action="nav-page" data-page="' + s.id + '" ' + (locked ? "disabled" : "") + '>' +
            icon(s.icon, "bottom-nav-icon") +
            '<span class="bottom-nav-label">' + (BOTTOM_NAV_LABEL[s.id] || s.label) + '</span>' +
          '</button>'
        );
      }).join("") +
    '</nav>'
  );
}

function renderPage(page) {
  if (page === "dashboard") return renderDashboardPage();
  if (page === "practice") return renderPracticePage();
  if (page === "interview") return renderInterviewPage();
  if (page === "toolkit") return renderToolkitPage();
  if (page === "apply") return renderApplyPage();
  return renderDashboardPage();
}

function renderProfilePage() {
  var current = state.trackId;
  var track = current ? getTrack(current) : null;
  var completedCount = globalCompletedCount();
  var earnedBadges = BADGES.filter(function (b) { return b.test(); }).length;
  var level = levelForCount(completedCount);
  var note = personalizedNote();
  var avatarColor = state.avatarColor || "ink";

  return (
    '<div class="path-page">' +
      '<div class="id-card">' +
        '<div class="id-tab"><span>VAcademy Trainee Card</span><span class="id-tab-dot"></span></div>' +
        '<div class="id-body">' +
          '<div class="id-top">' +
            '<div class="id-photo avatar-' + avatarColor + '">' + (state.profileName ? '<span class="profile-avatar-initials">' + initials(state.profileName) + '</span>' : icon("user")) + '</div>' +
            '<div class="id-name-block">' +
              '<input class="id-name-input" type="text" placeholder="Add your name" value="' + (state.profileName || "").replace(/"/g, "&quot;") + '" data-action="profile-name-input">' +
              '<div class="id-role">' + (track ? track.title : "No path selected yet") + (state.joinedAt ? ' \u00b7 Trainee since ' + formatTrackerDate(state.joinedAt) : "") + '</div>' +
              '<div class="id-serial">ID NO. ' + trainerId() + '</div>' +
            '</div>' +
            '<div class="id-stamp"><div class="id-stamp-num">Lv' + level + '</div><div class="id-stamp-label">Rank</div></div>' +
          '</div>' +
          '<div class="id-streak">' + icon(note.icon, "id-streak-icon") + '<span>' + note.text + '</span></div>' +
          '<div class="id-divider"><span class="id-divider-hole"></span></div>' +
          '<div class="id-stats">' +
            '<div class="id-stat"><div class="id-stat-num">' + totalXP() + '</div><div class="id-stat-label">XP</div></div>' +
            '<div class="id-stat"><div class="id-stat-num">' + completedCount + '</div><div class="id-stat-label">Completed</div></div>' +
            '<div class="id-stat"><div class="id-stat-num">' + (state.streak || 0) + '</div><div class="id-stat-label">Streak</div></div>' +
            '<div class="id-stat"><div class="id-stat-num">' + earnedBadges + '/' + BADGES.length + '</div><div class="id-stat-label">Badges</div></div>' +
          '</div>' +
       
'<div class="id-footer">' +
  '<div class="id-issuer">Issued by VAcademy<br>Practice Hub for Aspiring VAs</div>' +
  '<div class="id-barcode"></div>' +
  '</div>' +
        '</div>' +
      '</div>' +
      '<div class="eyebrow" style="margin:26px 0 10px;">Your path</div>' +
      '<p class="info-text" style="max-width:520px;">Four niches, no set order \u2014 pick whichever fits you. Every path shares the same core VA skills, plus the knowledge quizzes most relevant to it. Switch anytime; anything you\u2019ve already completed stays completed.</p>' +
      '<div class="path-grid">' +
        TRACKS.map(function (t) {
          var active = t.id === current;
          var catName = TRACK_ACCENT_CATEGORY[t.id] || "Files & Docs";
          return (
            '<div class="path-card' + (active ? " active" : "") + '">' +
              '<button class="path-card-select" data-action="open-path-detail" data-track="' + t.id + '">' +
                (active ? '<span class="path-card-picked" aria-label="Currently selected">' + icon("check") + '</span>' : "") +
                '<div class="path-card-top">' +
                  '<div class="path-card-icon" style="' + categoryStyle(catName) + '">' + icon(t.icon) + '</div>' +
                  '<div class="path-card-top-text">' +
                    (t.badge ? '<span class="path-card-badge badge-' + (t.badgeVariant || "neutral") + '">' + t.badge + '</span>' : "") +
                    '<h3>' + t.title + '</h3>' +
                  '</div>' +
                '</div>' +
                '<span class="path-card-status">' + (active ? "Training now" : "Available") + '</span>' +
                icon("chevron", "path-card-toggle-icon") +
              '</button>' +
            '</div>'
          );
        }).join("") +
      '</div>' +
      (current ? '<button class="btn btn-primary path-continue" data-action="nav-page" data-page="practice">Continue to Practice Tasks ' + icon("arrow", "btn-arrow") + '</button>' : "") +
      '<div class="profile-danger-zone">' +
        '<div class="eyebrow">Danger zone</div>' +
        '<p class="info-text">Resetting clears all XP, completed exercises, badges, and saved activity. This can\u2019t be undone.</p>' +
        '<button class="btn btn-danger" data-action="reset">Reset progress</button>' +
        '<p class="storage-note">' + icon("help", "storage-note-icon") + 'Your progress is saved only on this device and browser \u2014 it won\u2019t carry over if you switch devices, clear your browser data, or use a different browser.</p>' +
      '</div>' +
    '</div>'
  );
}

/* ---------- Dashboard v2 (mockup-matched) ---------- */

function badgeProgress(b) {
  if (b.id === "first-steps") {
    var c0 = Object.keys(state.completed).length > 0 ? 1 : 0;
    return { current: c0, total: 1, text: "Complete your first exercise" };
  }
  if (b.id === "halfway" || b.id === "curriculum-complete") {
    if (!state.trackId) return { current: 0, total: 1, text: "Pick a path to start" };
    var ids = trackLessonIds(getTrack(state.trackId));
    var done = ids.filter(function (id) { return state.completed[id]; }).length;
    var target = b.id === "halfway" ? Math.ceil(ids.length / 2) : ids.length;
    return { current: Math.min(done, target), total: target, text: Math.min(done, target) + " / " + target + " lessons" };
  }
  if (b.id === "on-a-roll" || b.id === "dedicated" || b.id === "two-weeks-strong" || b.id === "marathoner") {
    var target2 = b.id === "on-a-roll" ? 3 : b.id === "dedicated" ? 7 : b.id === "two-weeks-strong" ? 14 : 30;
    var cur2 = Math.min(state.streak || 0, target2);
    return { current: cur2, total: target2, text: cur2 + " / " + target2 + " day streak" };
  }
  if (b.id === "perfectionist") {
    var has = Object.keys(state.lessonXP).some(function (k) { return state.lessonXP[k] >= 100; });
    return { current: has ? 1 : 0, total: 1, text: "Score 100% on any item" };
  }
  if (b.id === "quick-study") {
    var byDay = {};
    (state.activity || []).forEach(function (a) { var d = a.date.slice(0, 10); byDay[d] = (byDay[d] || 0) + 1; });
    var best = Object.keys(byDay).reduce(function (m, d) { return Math.max(m, byDay[d]); }, 0);
    return { current: Math.min(best, 3), total: 3, text: Math.min(best, 3) + " / 3 exercises in one day" };
  }
  if (b.id === "sharp-shooter") {
    var curS = Math.min(Object.keys(state.lessonXP).filter(function (k) { return state.lessonXP[k] >= 90; }).length, 5);
    return { current: curS, total: 5, text: curS + " / 5 exercises at 90%+" };
  }
  if (b.id === "interview-ready") {
    var totalQ = 0, doneQ = 0;
    INTERVIEW_CATS.forEach(function (cat) {
      cat.source().forEach(function (item, i) {
        totalQ++;
        if (wordCount((state.mockAnswers || {})[cat.id + "-" + i] || "") >= INTERVIEW_MIN_WORDS) doneQ++;
      });
    });
    return { current: doneQ, total: totalQ || 1, text: doneQ + " / " + totalQ + " questions answered" };
  }
  if (b.id === "mock-trial") {
    var curM = Math.min(state.mockInterviewsCompleted || 0, 1);
    return { current: curM, total: 1, text: "Complete a timed mock round" };
  }
  if (b.id === "job-hunter") {
    var curJ = Math.min((state.applications || []).length, 1);
    return { current: curJ, total: 1, text: "Log your first application" };
  }
  if (b.id === "offer-season") {
    var hasO = (state.applications || []).some(function (a) { return a.status === "Offer"; });
    return { current: hasO ? 1 : 0, total: 1, text: "Move an application to Offer" };
  }
  if (b.id === "well-equipped") {
    var seen = state.toolkitTabsViewed || [];
    var need = ["tools", "terms", "templates"];
    var curW = need.filter(function (t) { return seen.indexOf(t) !== -1; }).length;
    return { current: curW, total: need.length, text: curW + " / " + need.length + " toolkit tabs viewed" };
  }
  return { current: 0, total: 1, text: b.desc };
}

function closestBadges(n) {
  var unearned = BADGES.filter(function (b) { return !b.test(); });
  var withProgress = unearned.map(function (b) {
    var p = badgeProgress(b);
    var frac = p.total ? p.current / p.total : 0;
    return { badge: b, progress: p, frac: frac };
  });
  withProgress.sort(function (a, b2) { return b2.frac - a.frac; });
  return withProgress.slice(0, n);
}

function renderDashboardPage() {
  if (!state.trackId) {
    return (
      '<div class="card continue-card continue-empty">' +
        '<div class="continue-icon">' + icon("user") + '</div>' +
        '<div class="continue-body">' +
          '<h2 class="continue-title">Choose your path to get started</h2>' +
          '<p class="continue-blurb">Head to your Profile and pick the VA role you want to train for \u2014 that unlocks Practice Tasks, Interview practice, and the rest.</p>' +
        '</div>' +
        '<button class="btn btn-primary" data-action="open-profile">Go to Profile ' + icon("arrow", "btn-arrow") + '</button>' +
      '</div>'
    );
  }
  var track = getTrack(state.trackId);
  var order = orderedLessons(track);
  var nextId = nextLessonId(track);
  return (
    renderDashboardHero(track, order) +
    renderDashboardContinueButton(track, nextId, order) +
    renderDashboardStatRow() +
    renderDashboardBadgesSection() +
    '<div class="eyebrow" style="margin:26px 0 10px;">Recent Activity</div>' +
    renderActivityList()
  );
}

function renderDashboardHero(track, order) {
  var completed = order.filter(function (l) { return state.completed[l.id]; }).length;
  var pct = order.length ? Math.round((completed / order.length) * 100) : 0;
  var xp = totalXP();
  var level = levelForXP(xp);
  var toNext = xpToNextLevel(xp);
  var topBadge = closestBadges(1)[0];
  var footTag = topBadge
    ? icon(topBadge.badge.icon) + '<span>' + topBadge.badge.label + '</span>'
    : icon("trophy") + '<span>All badges earned</span>';
  return (
    '<div class="dash-hero">' +
      '<div class="dash-hero-top">' +
        '<div class="dash-hero-ring" style="--pct:' + pct + '">' +
          '<span class="dash-hero-ring-inner">' + (state.profileName ? initials(state.profileName) : icon("user")) + '</span>' +
        '</div>' +
        '<div class="dash-hero-info">' +
          '<span class="dash-hero-level-pill">LEVEL ' + level + ' \u00b7 ' + xp + ' XP</span>' +
          '<h2 class="dash-hero-title">' + track.title + '</h2>' +
          '<div class="dash-hero-sub">' + completed + ' of ' + order.length + ' lessons complete</div>' +
        '</div>' +
      '</div>' +
      '<div class="dash-hero-divider"></div>' +
      '<div class="dash-hero-foot">' +
        '<span>' + (toNext !== null ? toNext + ' XP to Level ' + (level + 1) : 'Max level reached') + '</span>' +
        '<span class="dash-hero-badge-tag">' + footTag + '</span>' +
      '</div>' +
    '</div>'
  );
}

function renderDashboardContinueButton(track, nextId, order) {
  if (!nextId) {
    return (
      '<div class="card continue-card continue-done">' +
        '<h2 class="continue-title">Nice work \u2014 you finished every lesson.</h2>' +
        '<p class="continue-blurb">You\u2019ve earned ' + totalXP() + ' XP on the ' + track.title + ' track. Replay anything below to push your score up.</p>' +
      '</div>'
    );
  }
  var lesson = getLesson(nextId);
  var idx = order.findIndex(function (l) { return l.id === nextId; });
  var started = globalCompletedCount() > 0;
  var label = (started ? "Continue lesson " : "Start lesson ");
  return (
    '<button class="btn btn-primary dash-continue-btn" data-action="open-lesson" data-id="' + lesson.id + '">' +
      icon("play", "btn-arrow") + label +
    '</button>'
  );
}

function renderDashboardStatRow() {
  var completedCount = globalCompletedCount();
  var avg = completedCount ? Math.round(totalXP() / completedCount) : 0;
  return (
    '<div class="dash-stat-row">' +
      '<div class="dash-stat-card"><div class="stat-num">' + totalXP() + '</div><div class="stat-label">Total XP</div></div>' +
      '<div class="dash-stat-card"><div class="stat-num">' + completedCount + '</div><div class="stat-label">Completed</div></div>' +
      '<div class="dash-stat-card"><div class="stat-num">' + avg + '</div><div class="stat-label">Avg score</div></div>' +
    '</div>'
  );
}

var BADGE_TARGET_PAGE = {
  "first-steps": "practice", "halfway": "practice", "curriculum-complete": "practice",
  "perfectionist": "practice", "quick-study": "practice", "sharp-shooter": "practice",
  "interview-ready": "interview", "mock-trial": "interview",
  "job-hunter": "apply", "offer-season": "apply",
  "well-equipped": "toolkit",
  "on-a-roll": "practice", "dedicated": "practice", "two-weeks-strong": "practice", "marathoner": "practice"
};

function renderDashboardBadgesSection() {
  if (ui.showAllBadges) {
    return (
      '<div class="dash-section-head"><div class="eyebrow" style="margin:0;">All Badges</div>' +
        '<button class="link-btn dash-section-link" data-action="toggle-badges">Show less</button></div>' +
      renderBadgesGrid()
    );
  }
  var top = closestBadges(3);
  if (!top.length) {
    return (
      '<div class="dash-section-head"><div class="eyebrow" style="margin:0;">Badges</div>' +
        '<button class="link-btn dash-section-link" data-action="toggle-badges">Full collection ' + icon("chevron") + '</button></div>' +
      '<div class="dash-badges-complete">' +
        '<div class="dash-badges-complete-icon">' + icon("trophy") + '</div>' +
        '<div><p class="dash-badges-complete-title">Every badge, earned.</p>' +
        '<p class="dash-badges-complete-sub">You\u2019ve cleared the full collection \u2014 nice work.</p></div>' +
      '</div>'
    );
  }
  return (
    '<div class="dash-section-head"><div class="eyebrow" style="margin:0;">Closest Badges</div>' +
      '<button class="link-btn dash-section-link" data-action="toggle-badges">Full collection ' + icon("chevron") + '</button></div>' +
    '<div class="dash-badge-mini-grid">' +
      top.map(function (entry) {
        var b = entry.badge, p = entry.progress;
        var pct = p.total ? Math.round((p.current / p.total) * 100) : 0;
        return (
          '<div class="dash-badge-mini">' +
            '<div class="dash-badge-mini-head">' +
              '<div class="dash-badge-mini-icon">' + icon(b.icon) + '</div>' +
              '<div><div class="dash-badge-mini-label">' + b.label + '</div>' +
              '<div class="dash-badge-mini-remain">' + (p.total - p.current) + ' to go</div></div>' +
            '</div>' +
            '<div class="dash-badge-mini-track"><div class="dash-badge-mini-fill" style="width:' + pct + '%"></div></div>' +
            '<div class="dash-badge-mini-text">' + p.text + '</div>' +
          '</div>'
        );
      }).join("") +
    '</div>'
  );
}

function renderBadgesGrid() {
  return (
    '<div class="badge-grid">' +
      BADGES.map(function (b) {
        var earned = b.test();
        return (
          '<div class="badge-card' + (earned ? " earned" : "") + '">' +
            '<div class="badge-icon">' + icon(earned ? b.icon : "lock") + '</div>' +
            '<div class="badge-label">' + b.label + '</div>' +
            '<div class="badge-desc">' + b.desc + '</div>' +
          '</div>'
        );
      }).join("") +
    '</div>'
  );
}

function renderActivityList() {
  if (!state.activity.length) {
    return '<div class="card empty-card">Nothing completed yet \u2014 finish your first exercise in Practice Tasks to see activity here.</div>';
  }
  return (
    '<div class="card activity-card">' +
      state.activity.slice(0, 3).map(function (a) {
        var lesson = getLesson(a.id);
        if (!lesson) return "";
        return (
          '<div class="activity-row">' +
            '<div class="activity-icon">' + icon(lesson.icon) + '</div>' +
            '<div class="activity-text"><div class="activity-title">' + lesson.title + '</div>' +
            '<div class="activity-meta">' + typeLabel(lesson.type) + ' \u00b7 ' + formatActivityDate(a.date) + '</div></div>' +
            '<div class="activity-xp">+' + a.xp + ' XP</div>' +
          '</div>'
        );
      }).join("") +
    '</div>'
  );
}

var PRACTICE_TYPE_META = {
  knowledge: { title: "Knowledge Practice", blurb: "Test what you know \u2014 multiple choice and true/false quizzes.", icon: "clipboard" },
  skills: { title: "Skills Practice", blurb: "Put what you\u2019ve learned into practice \u2014 hands-on tasks like email writing and data entry.", icon: "keyboard" }
};

function splitModulesByType(modules, predicate) {
  return modules.map(function (m) {
    return { category: m.category, lessons: m.lessons.filter(predicate) };
  }).filter(function (m) { return m.lessons.length; });
}

function moduleListCount(moduleList) {
  var total = moduleList.reduce(function (s, m) { return s + m.lessons.length; }, 0);
  var done = moduleList.reduce(function (s, m) {
    return s + m.lessons.filter(function (l) { return state.completed[l.id]; }).length;
  }, 0);
  return done + "/" + total;
}

function renderPracticeTypeTabs(activeTab, knowledgeModules, skillModules) {
  var tabs = [];
  if (knowledgeModules.length) tabs.push({ id: "knowledge", label: PRACTICE_TYPE_META.knowledge.title, count: moduleListCount(knowledgeModules) });
  if (skillModules.length) tabs.push({ id: "skills", label: PRACTICE_TYPE_META.skills.title, count: moduleListCount(skillModules) });
  if (tabs.length < 2) return "";
  return (
    '<div class="pt-tabs">' +
      tabs.map(function (t) {
        return '<button class="pt-tab' + (t.id === activeTab ? " active" : "") + '" data-action="practice-type-tab" data-tab="' + t.id + '">' +
          t.label + ' <span class="pt-tab-count">' + t.count + '</span>' +
        '</button>';
      }).join("") +
    '</div>'
  );
}

function renderPracticeTypeSection(key, moduleList) {
  if (!moduleList.length) return '<p class="info-text" style="margin-top:16px;">Nothing here yet.</p>';

  var total = moduleList.reduce(function (s, m) { return s + m.lessons.length; }, 0);
  var done = moduleList.reduce(function (s, m) {
    return s + m.lessons.filter(function (l) { return state.completed[l.id]; }).length;
  }, 0);
  var sectionLabel = PRACTICE_TYPE_META[key].title;

  var banner = (total > 0 && done === total)
    ? '<div class="pt-section-complete">' +
        icon("check", "pt-section-complete-icon") +
        '<span>' + sectionLabel + ' complete \u2014 ' + total + '/' + total + '. Replay anything below to push your score up.</span>' +
      '</div>'
    : "";

  return banner + '<div class="module-list" style="margin-top:16px;">' + moduleList.map(function (m) { return renderModuleSection(m); }).join("") + '</div>';
}

function renderPracticePage() {
  var track = getTrack(state.trackId);
  var order = orderedLessons(track);
  var nextId = nextLessonId(track);
  var modules = lessonsByModule(track);
  var knowledgeModules = splitModulesByType(modules, function (l) { return l.type === "quiz"; });
  var skillModules = splitModulesByType(modules, function (l) { return l.type !== "quiz"; });

  var activeTab = ui.practiceTab;
  if (activeTab === "knowledge" && !knowledgeModules.length) activeTab = "skills";
  if (activeTab === "skills" && !skillModules.length) activeTab = "knowledge";
  var activeModules = activeTab === "knowledge" ? knowledgeModules : skillModules;

  return (
    renderContinueCard(track, nextId, order.length) +
    renderCarriedOverBanner(track, order, activeModules) +
    renderPracticeTypeTabs(activeTab, knowledgeModules, skillModules) +
    renderPracticeTypeSection(activeTab, activeModules)
  );
}
function renderCarriedOverBanner(track, order, activeModules) {
  var carried = order.filter(function (l) { return state.completed[l.id] && isLessonInMultipleTracks(l.id); });
  if (!carried.length) return "";

  // Don't show this if the currently active tab (Knowledge or Skills) is
  // already fully complete — the section-complete banner right below
  // already communicates "done," so restating "some carried over" here
  // is redundant in that specific state.
  var activeLessons = activeModules.reduce(function (acc, m) { return acc.concat(m.lessons); }, []);
  var activeTotal = activeLessons.length;
  var activeDone = activeLessons.filter(function (l) { return state.completed[l.id]; }).length;
  if (activeTotal > 0 && activeDone === activeTotal) return "";

  var newCount = order.length - carried.length;
  return (
    '<div class="carried-over-banner">' +
      icon("layers", "carried-over-icon") +
      '<div>' +
        '<p class="carried-over-title">' + carried.length + ' of ' + order.length + ' lessons already done \u2014 carried over from a track you\u2019ve studied before.</p>' +
        '<p class="carried-over-sub">' + (newCount > 0 ? newCount + ' lesson' + (newCount === 1 ? "" : "s") + ' below ' + (newCount === 1 ? "is" : "are") + ' new to ' + track.title + '.' : 'Every lesson here overlaps with a track you\u2019ve already completed.') + '</p>' +
      '</div>' +
    '</div>'
  );
}

function renderContinueCard(track, nextId, total) {
  if (!nextId) {
    return (
      '<div class="pt-continue-card pt-continue-done">' +
        '<h2 class="continue-title">Nice work \u2014 you finished all ' + total + ' exercises.</h2>' +
        '<p class="continue-blurb">You\u2019ve earned ' + totalXP() + ' XP on the ' + track.title + ' track. Replay anything below to push your score up, or head to your next step.</p>' +
      '</div>'
    );
  }
  var lesson = getLesson(nextId);
  var term = typeLabel(lesson.type);
  var started = globalCompletedCount() > 0;
  var sectionLabel = PRACTICE_TYPE_META[lesson.type === "quiz" ? "knowledge" : "skills"].title;
  return (
    '<div class="pt-continue-card">' +
      '<div class="pt-continue-eyebrow">Up next \u00b7 ' + sectionLabel + '</div>' +
      '<div class="pt-continue-row">' +
        '<div class="pt-continue-icon">' + icon(lesson.icon) + '</div>' +
        '<div class="pt-continue-text">' +
          '<p class="pt-continue-title">' + lesson.title + '</p>' +
          '<p class="pt-continue-meta">' + lessonBlurb(lesson) + ' \u00b7 Up to 100 XP.</p>' +
        '</div>' +
        '<button class="btn btn-primary pt-continue-btn" data-action="open-lesson" data-id="' + lesson.id + '">' +
          (started ? "Continue" : "Start " + term.toLowerCase()) + icon("arrow", "btn-arrow") +
        '</button>' +
      '</div>' +
    '</div>'
  );
}

function renderModuleSection(mod) {
  var lessons = mod.lessons;
  var completedCount = lessons.filter(function (l) { return state.completed[l.id]; }).length;
  var pct = Math.round((completedCount / lessons.length) * 100);
  var moduleNextId = nextInModule(lessons) ? nextInModule(lessons).id : null;

  var rows = lessons.map(function (lesson, i) {
    var done = !!state.completed[lesson.id];
    var current = lesson.id === moduleNextId;
    var locked = !done && !current;
    var term = typeLabel(lesson.type);
    var carriedOver = done && isLessonInMultipleTracks(lesson.id);
    var ringHtml = done
      ? '<div class="pt-ring pt-ring-done">' + icon("check") + '</div>'
      : current
        ? '<div class="pt-ring pt-ring-current"></div>'
        : '<div class="pt-ring pt-ring-locked">' + icon("lock") + '</div>';
    var rightHtml = done
      ? '<span class="pt-xp">+' + state.lessonXP[lesson.id] + ' XP</span><button class="pt-row-btn" data-action="open-lesson" data-id="' + lesson.id + '">Review</button>'
      : current
        ? '<button class="pt-row-btn pt-row-btn-primary" data-action="open-lesson" data-id="' + lesson.id + '">Start</button>'
        : '';
    return (
      '<div class="pt-row' + (locked ? " pt-row-locked" : "") + '">' +
        ringHtml +
        '<div class="pt-row-text">' +
          '<span class="pt-row-index">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<div class="pt-row-title">' + lesson.title + (carriedOver ? '<span class="carried-over-tag">Carried over</span>' : '') + '</div>' +
          '<div class="pt-row-meta">' + term + ' \u00b7 ' + lesson.skill + '</div>' +
        '</div>' +
        '<div class="pt-row-right">' + rightHtml + '</div>' +
      '</div>'
    );
  }).join("");

  return (
    '<div class="pt-module">' +
      '<div class="pt-module-head">' +
        '<div class="pt-module-icon">' + icon(MODULE_ICON[mod.category] || "clipboard") + '</div>' +
        '<div>' +
          '<h2 class="pt-module-title">' + mod.category + '</h2>' +
          '<p class="pt-module-blurb">' + (MODULE_BLURB[mod.category] || "") + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="pt-module-progress-row">' +
        '<div class="progress-track pt-progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="pt-progress-count">' + completedCount + '/' + lessons.length + '</span>' +
      '</div>' +
      '<div class="pt-task-list">' + rows + '</div>' +
    '</div>'
  );
}

function shuffleArray(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function buildShuffledLessonData(lesson) {
  if (lesson.type === "quiz") {
    return shuffleArray(lesson.data).map(function (q) {
      var order = shuffleArray(q.options.map(function (_, i) { return i; }));
      return {
        q: q.q,
        options: order.map(function (i) { return q.options[i]; }),
        correct: order.indexOf(q.correct),
        explain: q.explain
      };
    });
  }
  if (lesson.type === "draft" || lesson.type === "interview") {
    return shuffleArray(lesson.data);
  }
  return lesson.data;
}

var INTERVIEW_CATS = [
  { id: "warmup", label: "Warm-up", source: function () { return interviewQuestions.slice(0, 5); } },
  { id: "behavioral", label: "Behavioral", source: function () { return interviewQuestions.slice(5); } },
  { id: "role", label: "Role-specific", source: function () { return roleInterviewQuestions[state.trackId] || []; } },
  { id: "scenario", label: "Scenario-based", source: function () { return scenarioInterviewQuestions; } }
];

var INTERVIEW_DIFFICULTY = { warmup: "Beginner", behavioral: "Intermediate", role: "Intermediate", scenario: "Advanced" };
function questionMeta(catId, item) {
  var words = wordCount(item.q);
  var mins = words > 14 ? 3 : words > 8 ? 2 : 1;
  return { difficulty: INTERVIEW_DIFFICULTY[catId] || "Beginner", time: mins };
}

function renderInterviewPage() {
  var topTabs =
    '<div class="toolkit-tabs toolkit-tabs-fixed">' +
      '<button class="toolkit-tab' + (ui.interviewTab === "bank" ? " active" : "") + '" data-action="interview-tab" data-tab="bank">Question Bank</button>' +
      '<button class="toolkit-tab' + (ui.interviewTab === "mock" ? " active" : "") + '" data-action="interview-tab" data-tab="mock">Mock Interview</button>' +
    '</div>';
  return topTabs + (ui.interviewTab === "mock" ? renderMockInterview() : renderQuestionBank());
}

function renderQuestionBank() {
  if (ui.interviewFocus) return renderQuestionFocus();

  var combined = [];
  INTERVIEW_CATS.forEach(function (cat) {
    cat.source().forEach(function (item, i) {
      combined.push({ cat: cat, item: item, idx: i });
    });
  });

  if (!combined.length) {
    return '<p class="info-text" style="margin-top:16px;">Pick a path in your Profile to see interview questions.</p>';
  }

  var rows = combined.map(function (entry, i) {
    var meta = questionMeta(entry.cat.id, entry.item);
    var trackTag = entry.cat.id === "role"
      ? '<div class="track-tag">' + icon("check", "track-tag-icon") + 'Tailored to your track</div>'
      : "";
    return (
      '<div class="task-row">' +
        '<div class="task-row-text">' +
          '<div class="task-row-title">' + (i + 1) + '. ' + entry.item.q + '</div>' +
          '<div class="task-row-meta">' + entry.cat.label + ' \u00b7 ' + meta.difficulty + ' \u00b7 ~' + meta.time + ' min</div>' +
          trackTag +
        '</div>' +
        '<button class="btn btn-ghost btn-sm" data-action="qbank-practice" data-cat="' + entry.cat.id + '" data-i="' + entry.idx + '">Practice ' + icon("arrow", "btn-arrow") + '</button>' +
      '</div>'
    );
  }).join("");

  return '<p class="info-text" style="margin:16px 0 14px;">Write out your answer to each question so you have the wording ready before the real interview.</p>' +
    '<div class="eyebrow" style="margin:0 0 10px;">' + combined.length + ' question' + (combined.length === 1 ? "" : "s") + '</div>' +
    '<div class="card task-list">' + rows + '</div>';
}

function combinedQuestionEntries() {
  var list = [];
  INTERVIEW_CATS.forEach(function (cat) {
    cat.source().forEach(function (item, i) { list.push({ catId: cat.id, idx: i }); });
  });
  return list;
}

function renderQuestionFocus() {
  var cat = INTERVIEW_CATS.find(function (c) { return c.id === ui.interviewFocus.catId; }) || INTERVIEW_CATS[0];
  var qs = cat.source();
  var idx = ui.interviewFocus.idx;
  if (!qs.length || !qs[idx]) { ui.interviewFocus = null; return renderQuestionBank(); }

  var entries = combinedQuestionEntries();
  var pos = entries.findIndex(function (e) { return e.catId === ui.interviewFocus.catId && e.idx === ui.interviewFocus.idx; });
  var next = pos !== -1 && pos < entries.length - 1 ? entries[pos + 1] : null;

  return (
    '<button class="link-btn back-link" data-action="qbank-back" style="margin:0 0 16px;">' + icon("arrow", "back-arrow") + ' Back to Question Bank</button>' +
    (pos !== -1 ? '<div class="qbank-progress mono">Question ' + (pos + 1) + ' of ' + entries.length + '</div>' : "") +
    '<div class="practice-panel">' +
      renderQuestionPractice(cat, idx) +
      (next
        ? '<button class="btn btn-ghost" data-action="qbank-next" data-cat="' + next.catId + '" data-i="' + next.idx + '">Next question ' + icon("arrow", "btn-arrow") + '</button>'
        : '<p class="info-text" style="margin:0;">That\u2019s the last question in the bank \u2014 nice work.</p>') +
    '</div>'
  );
}

function renderMockInterview() {
  var cat = INTERVIEW_CATS.find(function (c) { return c.id === ui.interviewCategory; }) || INTERVIEW_CATS[0];
  var catTabs =
    '<div class="toolkit-tabs" style="margin-top:16px;">' +
      INTERVIEW_CATS.map(function (c) {
        return '<button class="toolkit-tab' + (c.id === cat.id ? " active" : "") + '" data-action="toolkit-category" data-cat="' + c.id + '">' + c.label + '</button>';
      }).join("") +
    '</div>';
  return (
    '<p class="info-text" style="margin:16px 0 0;">Pick a category and try to answer the question within 60 seconds.' +
    '</p>' +
    catTabs +
    renderPracticePanel(cat)
  );
}

function renderAudioStatus() {
  var a = ui.audio;
  if (a.unsupported) {
    return '<p class="mic-note">Audio recording isn\u2019t supported in this browser \u2014 you can still practice by typing or speaking along.</p>';
  }
  if (a.permissionDenied) {
    return '<p class="mic-note">Microphone access was denied \u2014 you can still practice, just without playback.</p>';
  }
  if (a.recording) {
    return '<div class="mic-status"><span class="mic-dot"></span>Recording your answer\u2026</div>';
  }
  if (a.url) {
    return (
      '<div class="mic-playback">' +
        '<div class="mic-playback-label">' + icon("mic", "mic-playback-icon") + 'Listen back to your answer</div>' +
        '<audio class="mic-audio" controls src="' + a.url + '"></audio>' +
      '</div>'
    );
  }
  return "";
}

function renderPracticePanel(cat) {
  var qs = cat.source();
  if (!qs.length) {
    return '<div class="card"><p class="info-text">Pick a path in your Profile to see role-specific questions for it.</p></div>';
  }
  if (!ui.practice.active || ui.practice.catId !== cat.id) pickRandomQuestion(cat);

  var t = ui.timer;
  var pct = Math.round((t.remaining / t.total) * 100);
  var timeUp = t.remaining <= 0;

  return (
    '<div class="practice-panel">' +
      renderMockQuestionCard(cat, ui.practice.idx, timeUp) +
      '<div class="practice-timer">' +
        '<div class="timer-ring-wrap"><div class="timer-ring" style="--pct:' + pct + '"><span class="timer-text' + (timeUp ? " time-up" : "") + '">' + formatTime(t.remaining) + '</span></div></div>' +
        '<div class="timer-controls">' +
          (t.running
            ? '<button class="btn btn-ghost btn-sm" data-action="timer-pause">Pause</button>'
            : '<button class="btn btn-primary btn-sm" data-action="timer-start">' + (t.remaining < t.total && t.remaining > 0 ? "Resume" : "Start") + '</button>') +
          '<button class="btn btn-ghost btn-sm" data-action="timer-reset">Reset</button>' +
        '</div>' +
        renderAudioStatus() +
      '</div>' +
      '<button class="btn btn-ghost" data-action="practice-shuffle">' + icon("shuffle", "btn-arrow") + ' Next question</button>' +
    '</div>'
  );
}

function renderMockQuestionCard(cat, idx, timeUp) {
  var qs = cat.source();
  var q = qs[idx];
  var key = cat.id + "-" + idx;
  var revealed = !!ui.toolkitRevealed[key];
  var visualCat = INTERVIEW_CAT_VISUAL[cat.id] || "Files & Docs";
  return (
    '<div class="practice-question-card' + (timeUp ? " time-up-card" : "") + '" style="' + categoryBorderStyle(visualCat) + '">' +
      '<div class="practice-q-icon" style="' + categoryStyle(visualCat) + '">' + icon(INTERVIEW_CAT_ICON[cat.id] || "mic") + '</div>' +
      '<div class="eyebrow" style="color:var(--cat-' + categorySlug(visualCat) + '-fg);">' + cat.label + '</div>' +
      '<p class="practice-q">' + q.q + '</p>' +
      '<button class="link-btn" data-action="toolkit-interview-reveal" data-key="' + key + '">' + (revealed ? "Hide tip" : "Show tip") + '</button>' +
      (revealed ? '<div class="interview-tip">' + q.tip + '</div>' : "") +
    '</div>'
  );
}

function renderQuestionPractice(cat, idx) {
  var qs = cat.source();
  var q = qs[idx];
  var key = cat.id + "-" + idx;
  var revealed = !!ui.toolkitRevealed[key];
  var text = state.mockAnswers[key] || "";
  var words = wordCount(text);
  var sufficient = words >= INTERVIEW_MIN_WORDS;
  var visualCat = INTERVIEW_CAT_VISUAL[cat.id] || "Files & Docs";
  return (
    '<div class="practice-question-card" style="' + categoryBorderStyle(visualCat) + '">' +
      '<div class="practice-q-icon" style="' + categoryStyle(visualCat) + '">' + icon(INTERVIEW_CAT_ICON[cat.id] || "mic") + '</div>' +
      '<div class="eyebrow" style="color:var(--cat-' + categorySlug(visualCat) + '-fg);">' + cat.label + '</div>' +
      '<p class="practice-q">' + q.q + '</p>' +
      '<button class="link-btn" data-action="toolkit-interview-reveal" data-key="' + key + '">' + (revealed ? "Hide tip" : "Show tip") + '</button>' +
      (revealed ? '<div class="interview-tip">' + q.tip + '</div>' : "") +
      '<textarea class="draft-textarea interview-answer" rows="5" placeholder="Type the answer you\u2019d actually give\u2026" data-action="mock-answer" data-key="' + key + '">' + text + '</textarea>' +
      '<div class="draft-wordcount' + (sufficient ? "" : " low") + '">' + words + ' word' + (words === 1 ? "" : "s") + (sufficient ? " \u2014 that counts as a real answer" : " \u2014 aim for at least " + INTERVIEW_MIN_WORDS + " words") + '</div>' +
    '</div>'
  );
}
var TOOLKIT_TABS = [
  { id: "tools", label: "Common Tools" },
  { id: "terms", label: "Job Terms" },
  { id: "templates", label: "Communication Templates" },
];

function renderToolkitPage() {
  var active = ui.toolkitTab;
  var body = active === "terms" ? renderJobTerms() : active === "templates" ? renderTemplates() : renderToolsGuide();
  return (
    '<div class="toolkit-tabs toolkit-tabs-fixed">' +
      TOOLKIT_TABS.map(function (t) { return '<button class="toolkit-tab' + (t.id === active ? " active" : "") + '" data-action="toolkit-section" data-tab="' + t.id + '">' + t.label + '</button>'; }).join("") +
    '</div>' + body
  );
}

function renderTemplates() {
  var query = (ui.templatesQuery || "").trim().toLowerCase();
  var search =
    '<input id="templatesSearchInput" class="terms-search" type="text" placeholder="Search templates\u2026" ' +
      'value="' + (ui.templatesQuery || "").replace(/"/g, "&quot;") + '" data-action="templates-search">';

  var filteredGroups = commTemplates.map(function (group, gi) {
    var entries = group.templates
      .map(function (t, ti) { return { t: t, key: "tmpl-" + gi + "-" + ti }; })
      .filter(function (entry) {
        return !query ||
          entry.t.title.toLowerCase().indexOf(query) !== -1 ||
          entry.t.body.toLowerCase().indexOf(query) !== -1 ||
          group.category.toLowerCase().indexOf(query) !== -1;
      });
    return { category: group.category, entries: entries };
  }).filter(function (g) { return g.entries.length; });

  if (!filteredGroups.length) {
    return search + '<p class="info-text" style="margin-top:16px;">No templates match \u201c' + (ui.templatesQuery || "") + '\u201d.</p>';
  }

  var flatVisible = [];
  filteredGroups.forEach(function (g) { g.entries.forEach(function (e) { flatVisible.push(e); }); });

  var selectedKey = ui.templatesSelected;
  if (!flatVisible.some(function (e) { return e.key === selectedKey; })) {
    selectedKey = flatVisible[0].key;
  }
  var selectedGroup = filteredGroups.find(function (g) { return g.entries.some(function (e) { return e.key === selectedKey; }); });
  var selected = selectedGroup.entries.find(function (e) { return e.key === selectedKey; });

  var listHtml = filteredGroups.map(function (g) {
    var items = g.entries.map(function (entry) {
      var active = entry.key === selectedKey;
      return '<button class="tmpl-list-item' + (active ? " active" : "") + '" data-action="tmpl-select" data-key="' + entry.key + '">' + entry.t.title + '</button>';
    }).join("");
    return '<div class="tmpl-list-group"><div class="tmpl-list-label">' + g.category + '</div>' + items + '</div>';
  }).join("");

  var bodyHtml = selected.t.body
    .replace(/\[([^\]]+)\]/g, '<span class="tmpl-placeholder">[$1]</span>')
    .replace(/\n/g, "<br>");

  var previewHtml =
    '<button class="tmpl-back-link" data-action="tmpl-back">' + icon("arrow", "back-arrow") + ' All templates</button>' +
    '<div class="tmpl-preview-head">' +
      '<div>' +
        '<div class="eyebrow">' + selectedGroup.category + '</div>' +
        '<h3 class="tmpl-preview-title">' + selected.t.title + '</h3>' +
      '</div>' +
      '<button class="btn btn-ghost btn-sm" data-action="tmpl-copy" data-key="' + selected.key + '">' + icon("clipboard", "btn-arrow") + ' Copy</button>' +
    '</div>' +
    '<div class="tmpl-preview-divider"></div>' +
    '<div class="tmpl-preview-body">' + bodyHtml + '</div>';

  var mobileView = ui.templatesMobileView || "list";
  return (
    search +
    '<div class="tmpl-layout tmpl-mobile-' + mobileView + '">' +
      '<div class="tmpl-list">' + listHtml + '</div>' +
      '<div class="tmpl-preview">' + previewHtml + '</div>' +
    '</div>'
  );
}

function renderChecklistCard(listKey, items) {
  var listState = state.checklist[listKey] || {};
  var checkedCount = Object.keys(listState).filter(function (k) { return listState[k]; }).length;
  return (
    '<div class="card checklist-card">' +
      '<div class="checklist-progress">' + checkedCount + '/' + items.length + ' checked</div>' +
      items.map(function (item, i) {
        var checked = !!listState[i];
        return '<label class="check-row toolkit-check-row"><input type="checkbox" data-action="toolkit-check" data-list="' + listKey + '" data-i="' + i + '" ' + (checked ? "checked" : "") + '><span>' + item + '</span></label>';
      }).join("") +
    '</div>'
  );
}

function categorySlug(name) { return name.toLowerCase().replace(/[^a-z0-9]/g, ""); }
function categoryStyle(name) {
  var slug = categorySlug(name);
  return "background:var(--cat-" + slug + "-bg);color:var(--cat-" + slug + "-fg);";
}

var TOOLS_BY_NAME = {};
toolsGuide.forEach(function (t) { TOOLS_BY_NAME[t.name] = t; });

function renderRecommendedTool(lesson) {
  if (!lesson.tool) return "";
  var t = TOOLS_BY_NAME[lesson.tool];
  if (!t) return "";
  return (
    '<div class="recommended-tool">' +
      '<div class="recommended-tool-label">Tool to learn next</div>' +
      '<div class="recommended-tool-row">' +
        '<div class="tool-card-icon recommended-tool-icon" style="' + categoryStyle(t.category) + '">' + icon(TOOL_CATEGORY_ICON[t.category] || "clipboard") + '</div>' +
        '<div class="recommended-tool-body">' +
          '<div class="recommended-tool-intro">Here\u2019s the tool VAs actually use for this:</div>' +
          '<div class="tool-card-name">' + t.name + '</div>' +
          '<div class="tool-card-desc">' + t.desc + '</div>' +
        '</div>' +
      '</div>' +
      '<button class="btn btn-ghost btn-sm recommended-tool-btn" data-action="goto-tool" data-cat="' + t.category + '">See more ' + t.category + ' tools' + icon("arrow", "btn-arrow") + '</button>' +
    '</div>'
  );
}

var TOOL_CATEGORY_ICON = {
  "Scheduling": "calendar", "Project Management": "clipboard", "Documents": "folder",
  "Communication": "headset", "Security": "lock", "Automation": "shuffle",
  "Design": "star", "Finance": "briefcase", "Files & Docs": "folder",
  "E-commerce": "cart", "Website & CMS": "globe", "Productivity": "layers",
  "Marketing": "megaphone", "Social Media": "send"
};

function toolCategories() {
  var seen = {}, cats = [];
  toolsGuide.forEach(function (t) { if (!seen[t.category]) { seen[t.category] = true; cats.push(t.category); } });
  return cats;
}

function toolMatchesQuery(t, query) {
  if (!query) return true;
  return t.name.toLowerCase().indexOf(query) !== -1 ||
    t.desc.toLowerCase().indexOf(query) !== -1 ||
    t.category.toLowerCase().indexOf(query) !== -1;
}

function renderToolCard(t) {
  return (
    '<div class="tool-card-v2">' +
      '<div class="tool-card-head">' +
        '<div class="tool-card-icon" style="' + categoryStyle(t.category) + '">' + icon(TOOL_CATEGORY_ICON[t.category] || "clipboard") + '</div>' +
        '<div class="tool-card-name-col">' +
          '<div class="tool-card-name">' + t.name + '</div>' +
          '<span class="tool-card-cat" style="' + categoryTextStyle(t.category) + '">' + t.category + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="tool-card-desc">' + t.desc + '</div>' +
    '</div>'
  );
}

function categoryTextStyle(category) {
  var key = category.replace(/\s+/g, '').toLowerCase();
  return 'color:var(--cat-' + key + '-fg)';
}
// toolsGuide has no niche tagging of its own, so relevance per track is
// curated here rather than in data.js. Track ids match TRACKS in data.js.
var TRACK_TOOLS = {
  ecommerce: ["Shopify", "QuickBooks", "Stripe", "Canva", "Zapier", "Slack", "Google Workspace", "Dropbox", "DocuSign"],
  support: ["Slack", "Zoom", "Grammarly", "Google Workspace", "Zapier", "Notion", "1Password / LastPass", "Loom"],
  admin: ["Calendly", "Google Workspace", "Trello", "Asana", "QuickBooks", "DocuSign", "Slack", "Zoom", "Notion", "Dropbox", "Typeform", "Toggl"],
  social: ["Canva", "Buffer", "Mailchimp", "Notion", "Airtable", "Google Workspace", "Slack", "Zoom", "Typeform", "Loom"]
};

function renderToolsGuide() {
  var query = (ui.toolsQuery || "").trim().toLowerCase();

  var search =
    '<input id="toolsSearchInput" class="terms-search" type="text" placeholder="Search tools\u2026" ' +
      'value="' + (ui.toolsQuery || "").replace(/"/g, "&quot;") + '" data-action="tools-search">';

  var relevantNames = TRACK_TOOLS[state.trackId];
  var scoped = relevantNames ? toolsGuide.filter(function (t) { return relevantNames.indexOf(t.name) !== -1; }) : toolsGuide;

  var popular = scoped.filter(function (t) { return t.popular && toolMatchesQuery(t, query); });
  var all = scoped.filter(function (t) { return toolMatchesQuery(t, query); });

  var trackNote = relevantNames
    ? '<p class="info-text" style="margin:12px 0 0;">Showing relevant tools for ' + getTrack(state.trackId).title + '.</p>'
    : "";

  if (!all.length) {
    return search + trackNote + '<p class="info-text" style="margin-top:16px;">No tools match \u201c' + (ui.toolsQuery || "") + '\u201d.</p>';
  }

  var popularHtml = popular.length
    ? '<div class="eyebrow" style="margin:16px 0 10px;">Popular Tools</div><div class="tool-grid">' + popular.map(renderToolCard).join("") + '</div>'
    : "";

  var allHtml = '<div class="eyebrow" style="margin:' + (popular.length ? "26px" : "16px") + ' 0 10px;">All Tools</div><div class="tool-grid">' + all.map(renderToolCard).join("") + '</div>';

  return search + trackNote + popularHtml + allHtml;
}

var JOB_TERM_GROUP_ICON = {
  "Legal & Contracts": "folder", "Work Setup": "user", "Client Process": "briefcase", "Tools & Metrics": "clipboard",  "Job Hunting": "send"
};

var JOB_TERM_ABBR = {
  "Legal & Contracts": "leg.",
  "Work Setup": "work",
  "Client Process": "proc.",
  "Tools & Metrics": "tool.",
  "Job Hunting": "hunt"
};

function termLetter(term) {
  var c = term.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : "#";
}

function renderJobTerms() {
  var query = (ui.termsQuery || "").trim().toLowerCase();
  var search =
    '<input id="termsSearchInput" class="terms-search" type="text" placeholder="Search terms\u2026" ' +
      'value="' + (ui.termsQuery || "").replace(/"/g, "&quot;") + '" data-action="terms-search">';

  var filtered = jobTerms
    .filter(function (t) { return !query || t.term.toLowerCase().indexOf(query) !== -1 || t.def.toLowerCase().indexOf(query) !== -1; })
    .slice()
    .sort(function (a, b) { return a.term.localeCompare(b.term); });

  if (!filtered.length) {
    return search + '<p class="info-text" style="margin-top:16px;">No terms match \u201c' + (ui.termsQuery || "") + '\u201d.</p>';
  }

  var byLetter = {};
  filtered.forEach(function (t) {
    var L = termLetter(t.term);
    if (!byLetter[L]) byLetter[L] = [];
    byLetter[L].push(t);
  });
  var activeLetters = Object.keys(byLetter).sort();

  var railHtml =
    '<div class="dict-rail">' +
      activeLetters.map(function (L) {
        return '<a class="dict-rail-letter" href="#dict-' + L + '">' + L + '</a>';
      }).join("") +
    '</div>';

  var bodyHtml = activeLetters.map(function (L) {
    var entries = byLetter[L].map(function (t) {
      var abbr = JOB_TERM_ABBR[t.category] || t.category.toLowerCase();
      return (
        '<div class="dict-entry">' +
          '<div class="dict-entry-head"><span class="dict-term">' + t.term + '</span><span class="dict-pos">' + abbr + '</span></div>' +
          '<p class="dict-def">' + t.def + '</p>' +
        '</div>'
      );
    }).join("");
    return '<div class="dict-section" id="dict-' + L + '"><div class="dict-letter">' + L + '</div>' + entries + '</div>';
  }).join("");

  return (
    search +
    '<div class="dict-layout">' +
      '<div class="dict-body card">' + bodyHtml + '</div>' +
      railHtml +
    '</div>'
  );
}

var PLATFORM_META = {
  "Freelance marketplaces": { icon: "briefcase", label: "Freelance marketplaces", cat: "Finance" },
  "VA staffing agencies": { icon: "building", label: "VA staffing agencies", cat: "Work Setup" },
  "Filipino VA job platforms": { icon: "globe", label: "Filipino VA job platforms", cat: "Website & CMS" },
  "Direct outreach": { icon: "users", label: "Direct outreach", cat: "Social Media" }
};

function renderPlatformGrid() {
  return (
    '<div class="platform-grid">' +
      jobPlatforms.map(function (p) {
        var meta = PLATFORM_META[p.name] || { icon: "briefcase", label: p.name, cat: "Files & Docs" };
        var examples = p.examples.replace(/^e\.g\.\s*/i, "");
        var tags = examples.split(",").map(function (e) { return e.trim(); }).filter(Boolean);
        return (
          '<div class="platform-card">' +
            '<div class="platform-head">' +
              '<div class="platform-icon" style="' + categoryStyle(meta.cat) + '">' + icon(meta.icon) + '</div>' +
              '<div class="platform-name">' + meta.label + '</div>' +
            '</div>' +
            (p.desc ? '<p class="platform-desc">' + p.desc + '</p>' : '') +
            '<div class="platform-chips">' + tags.map(function (t) { return '<span class="platform-chip">' + t + '</span>'; }).join("") + '</div>' +
          '</div>'
        );
      }).join("") +
    '</div>'
  );
}

function renderWhereToLookPanel() {
  return (
    '<div class="help-backdrop" data-action="close-where-to-look"></div>' +
    '<div class="help-panel">' +
      '<div class="help-panel-head">' +
        '<h2 class="help-panel-title">Where to look</h2>' +
        '<button class="help-panel-close" data-action="close-where-to-look" aria-label="Close">' + icon("close") + '</button>' +
      '</div>' +
      '<div class="help-panel-body">' + renderPlatformGrid() + '</div>' +
    '</div>'
  );
}

function renderApplyPage() {
  return renderTrackerStats() + renderTrackerTip() + renderApplicationTracker();
}

function statusFgStyle(status) {
  var cat = STATUS_COLOR_REF[status] || "Files & Docs";
  return "color:var(--cat-" + categorySlug(cat) + "-fg);";
}

function renderTrackerStats() {
  if (!state.applications.length) return "";
  var counts = {};
  STATUSES.forEach(function (s) { counts[s] = 0; });
  state.applications.forEach(function (a) { counts[a.status] = (counts[a.status] || 0) + 1; });
  return (
    '<div class="tracker-stats-card">' +
      STATUSES.map(function (s) {
        return (
          '<div class="tracker-stat-pill">' +
            '<span class="tracker-stat-num" style="' + statusFgStyle(s) + '">' + counts[s] + '</span>' +
            '<span class="tracker-stat-label">' + s + '</span>' +
          '</div>'
        );
      }).join("") +
    '</div>'
  );
}

function renderTrackerTip() {
  if (!state.applications.length) return "";
  return (
    '<div class="tracker-tip-compact">' +
      icon("megaphone", "tracker-tip-compact-icon") +
      '<span>Follow up on applications you haven\u2019t heard back from in a week \u2014 see Toolkit templates.</span>' +
    '</div>'
  );
}

function renderApplicationTracker() {
  var count = state.applications.length;
  return (
    (count ? '<div class="eyebrow" style="margin:18px 0 10px;">' + count + ' application' + (count === 1 ? "" : "s") + ' tracked</div>' : '') +
    '<div class="card tracker-card">' +
      (state.applications.length
        ? state.applications.map(function (a) {
            var colorIdx = Math.abs(a.company.split("").reduce(function (s, c) { return s + c.charCodeAt(0); }, 0)) % AVATAR_COLORS.length;
            var avatarColor = AVATAR_COLORS[colorIdx];
            return (
              '<button class="tracker-row" data-action="open-application-detail" data-id="' + a.id + '">' +
                '<div class="tracker-icon avatar-' + avatarColor + '"><span class="tracker-icon-initials">' + initials(a.company) + '</span></div>' +
                '<div class="tracker-text">' +
                  '<div class="tracker-title-combo">' +
                    '<span class="tracker-company">' + a.company + '</span>' +
                    (a.role ? ' <span class="tracker-sep">\u2014</span> <span class="tracker-role">' + a.role + '</span>' : '') +
                  '</div>' +
                  '<div class="tracker-row-meta">' +
                    '<span class="tracker-status-dot" style="' + statusStyle(a.status) + '"></span>' + a.status +
                    ' \u00b7 ' + formatTrackerDate(a.date) +
                    (a.notes ? ' \u00b7 ' + icon("clipboard", "tracker-note-icon") : '') +
                  '</div>' +
                '</div>' +
                icon("chevron", "tracker-row-chevron") +
              '</button>'
            );
          }).join("")
        : '<p class="info-text" style="margin-top:14px;">Nothing tracked yet \u2014 add a job you\u2019re applying to above.</p>') +
    '</div>'
  );
}

function renderAddApplicationFab() {
  return (
    '<button class="fab-add-btn" data-action="open-add-application" aria-label="Add application">' +
      icon("plus", "fab-add-icon") +
    '</button>'
  );
}

function renderAddApplicationPanel() {
  return (
    '<div class="help-backdrop" data-action="close-add-application"></div>' +
    '<div class="help-panel">' +
      '<div class="help-panel-head">' +
        '<h2 class="help-panel-title">Add application</h2>' +
        '<button class="help-panel-close" data-action="close-add-application" aria-label="Close">' + icon("close") + '</button>' +
      '</div>' +
      '<div class="help-panel-body">' +
        '<div class="app-detail-notes" style="padding-top:0;">' +
          '<label class="app-detail-label">Company</label>' +
          '<input id="newAppCompany" class="de-input" style="width:100%;margin-top:8px;" placeholder="e.g. Acme Co.">' +
        '</div>' +
        '<div class="app-detail-notes">' +
          '<label class="app-detail-label">Role or task</label>' +
          '<input id="newAppRole" class="de-input" style="width:100%;margin-top:8px;" placeholder="e.g. Inbox management">' +
        '</div>' +
        '<div class="app-detail-row">' +
          '<label class="app-detail-label">Status</label>' +
          '<select id="newAppStatus" class="tracker-status-pill" data-action="new-app-status" style="' + statusStyle("Saved") + '">' +
            STATUSES.map(function (s) { return '<option' + (s === "Saved" ? " selected" : "") + '>' + s + '</option>'; }).join("") +
          '</select>' +
        '</div>' +
        '<div class="app-detail-notes">' +
          '<label class="app-detail-label">Notes</label>' +
          '<textarea id="newAppNotes" class="app-notes-textarea" rows="4" placeholder="Add notes about this application\u2026"></textarea>' +
        '</div>' +
        '<button class="btn btn-primary app-detail-delete" data-action="add-application">Add application</button>' +
      '</div>' +
    '</div>'
  );
}

function renderApplicationDetailPanel(app) {
  return (
    '<div class="help-backdrop" data-action="close-application-detail"></div>' +
    '<div class="help-panel">' +
      '<div class="help-panel-head">' +
        '<div>' +
          '<h2 class="help-panel-title">' + app.company + '</h2>' +
          (app.role ? '<p class="app-detail-role">' + app.role + '</p>' : '') +
        '</div>' +
        '<button class="help-panel-close" data-action="close-application-detail" aria-label="Close">' + icon("close") + '</button>' +
      '</div>' +
      '<div class="help-panel-body">' +
        '<div class="app-detail-row">' +
          '<label class="app-detail-label">Status</label>' +
          '<select class="tracker-status-pill" style="' + statusStyle(app.status) + '" data-action="update-application-status" data-id="' + app.id + '">' +
            STATUSES.map(function (s) { return '<option' + (s === app.status ? " selected" : "") + '>' + s + '</option>'; }).join("") +
          '</select>' +
        '</div>' +
        '<div class="app-detail-row">' +
          '<label class="app-detail-label">Date added</label>' +
          '<span class="tracker-date">' + formatTrackerDate(app.date) + '</span>' +
        '</div>' +
        '<div class="app-detail-notes">' +
          '<label class="app-detail-label">Notes</label>' +
          '<textarea class="app-notes-textarea" rows="4" placeholder="Add notes about this application\u2026" data-action="update-application-notes" data-id="' + app.id + '">' + (app.notes || "") + '</textarea>' +
        '</div>' +
        '<button class="btn btn-danger app-detail-delete" data-action="remove-application-from-detail" data-id="' + app.id + '">Delete application</button>' +
      '</div>' +
    '</div>'
  );
}

function renderPathDetailPanel(track) {
  var active = track.id === state.trackId;
  var catName = TRACK_ACCENT_CATEGORY[track.id] || "Files & Docs";
  return (
    '<div class="help-backdrop" data-action="close-path-detail"></div>' +
    '<div class="help-panel path-detail-panel">' +
      '<div class="help-panel-head">' +
        '<div class="path-detail-head-info">' +
          '<div class="path-card-icon" style="' + categoryStyle(catName) + '">' + icon(track.icon) + '</div>' +
          '<div>' +
            (track.badge ? '<span class="path-card-badge badge-' + (track.badgeVariant || "neutral") + '">' + track.badge + '</span>' : "") +
            '<h2 class="help-panel-title">' + track.title + '</h2>' +
          '</div>' +
        '</div>' +
        '<button class="help-panel-close" data-action="close-path-detail" aria-label="Close">' + icon("close") + '</button>' +
      '</div>' +
      '<div class="help-panel-body">' +
        '<p class="path-detail-blurb">' + track.blurb + '</p>' +
        (track.hook ? '<div class="path-card-why">' + icon("star") + '<span>' + track.hook + '</span></div>' : "") +
        (track.tasks ? '<div class="path-card-tasks">' + track.tasks.map(function (task) { return '<span class="path-card-task" style="' + categoryStyle(catName) + '">' + task + '</span>'; }).join("") + '</div>' : "") +
        '<button class="btn btn-primary path-card-choose" data-action="pick-path" data-track="' + track.id + '" ' + (active ? "disabled" : "") + '>' +
          (active ? "Currently selected" : "Choose this path") + (active ? "" : icon("arrow", "btn-arrow")) +
        '</button>' +
      '</div>' +
    '</div>'
  );
}

function openLesson(id) {
  ui.view = "lesson";
  ui.activeLessonId = id;
  var lesson = getLesson(id);
  lessonState = { qIndex: 0, qSelected: null, qCorrectCount: 0, qDone: false,
    drafts: {}, draftChecked: false, revealed: {}, entries: {}, checkedEntries: false,
    answers: {},
    lessonData: buildShuffledLessonData(lesson) };
  render();
  window.scrollTo(0, 0);
}

function closeOverlay() { ui.view = "app"; render(); window.scrollTo(0, 0); }

function renderLessonPage() {
  var lesson = getLesson(ui.activeLessonId);
  var track = getTrack(state.trackId);
  var idx = track.order.indexOf(lesson.id);
  var term = typeLabel(lesson.type);

  var body;
  if (lesson.type === "quiz") body = renderQuiz(lesson, term);
  else if (lesson.type === "draft") body = renderDraft(lesson, term);
  else if (lesson.type === "dataentry") body = renderDataEntry(lesson, term);
  else body = renderInterview(lesson, term);

  return (
    '<div class="lesson-page">' +
      '<div class="lesson-head">' +
        '<div class="continue-icon">' + icon(lesson.icon) + '</div>' +
        '<div>' +
          '<div class="eyebrow">' + term + (idx >= 0 ? ' \u00b7 Item ' + (idx + 1) + ' of ' + track.order.length : '') + ' \u00b7 ' + lesson.skill + '</div>' +
          '<h1 class="lesson-title">' + lesson.title + '</h1>' +
        '</div>' +
      '</div>' +
      body +
    '</div>'
  );
}

function completeLesson(xp) {
  var id = ui.activeLessonId;
  state.completed[id] = true;
  state.lessonXP[id] = xp;
  state.activity.unshift({ id: id, xp: xp, date: new Date().toISOString() });
  state.activity = state.activity.slice(0, 20);
  saveState();
  closeOverlay();
}

function renderQuiz(lesson, term) {
  var data = lessonState.lessonData;
  var q = data[lessonState.qIndex];
  var total = data.length;
  var sel = lessonState.qSelected;
  var answered = sel !== null;

  var options = q.options.map(function (opt, i) {
    var cls = "quiz-option";
    if (answered) {
      if (i === q.correct) cls += " correct";
      else if (i === sel) cls += " incorrect";
    }
    return '<button class="' + cls + '" data-action="quiz-select" data-i="' + i + '" ' + (answered ? "disabled" : "") + '>' +
      '<span class="quiz-option-text">' + opt + '</span></button>';
  }).join("");

  var feedback = answered
    ? '<div class="quiz-explain"><div class="quiz-explain-label">' + (sel === q.correct ? "Correct." : "Not quite.") + '</div><p>' + q.explain + '</p></div>'
    : "";

  var footer;
  if (!lessonState.qDone) {
    footer = '<button class="btn btn-primary" data-action="quiz-next" ' + (answered ? "" : "disabled") + '>' +
      (lessonState.qIndex === total - 1 ? "See results" : "Next question") + icon("arrow", "btn-arrow") + '</button>';
  } else {
    var xp = Math.round((lessonState.qCorrectCount / total) * 100);
    footer = '<div class="lesson-result"><div class="lesson-result-score">' + lessonState.qCorrectCount + ' / ' + total + ' correct</div>' +
      '<button class="btn btn-primary" data-action="complete-lesson" data-xp="' + xp + '">Complete ' + term.toLowerCase() + ' \u00b7 +' + xp + ' XP</button></div>';
  }

  return (
    '<div class="lesson-body">' +
      (!lessonState.qDone ?
        '<div class="quiz-progress">Question ' + (lessonState.qIndex + 1) + ' of ' + total + '</div>' +
        '<p class="quiz-question">' + q.q + '</p>' +
        '<div class="quiz-options">' + options + '</div>' + feedback
      : renderLessonCompleteHeader(term) + renderRecommendedTool(lesson)) +
    '</div><div class="lesson-footer">' + footer + '</div>'
  );
}

function renderLessonCompleteHeader(term) {
  return (
    '<div class="lesson-complete-header">' +
      '<div class="lesson-complete-icon">' + icon("check") + '</div>' +
      '<div>' +
        '<h2 class="lesson-complete-title">' + term + ' complete</h2>' +
        '<p class="lesson-complete-sub">Nice work \u2014 check your score below.</p>' +
      '</div>' +
    '</div>'
  );
}

function renderDraft(lesson, term) {
  var data = lessonState.lessonData;
  var checked = lessonState.draftChecked;

  var scenarios = data.map(function (sc, i) {
    var text = lessonState.drafts[i] || "";
    var words = wordCount(text);
    var longEnough = words >= DRAFT_MIN_WORDS;
    var revealed = !!lessonState.revealed[i];

    var checklistHtml = sc.checklist.map(function (item) {
      if (!checked) {
        return '<div class="draft-check-row pending"><span class="check-dot"></span><span>' + item.label + '</span></div>';
      }
      var found = autoDetectChecklistItem(text, item);
      return '<div class="draft-check-row ' + (found ? "found" : "missing") + '">' +
        icon(found ? "check" : "close", "check-row-icon") + '<span>' + item.label + '</span></div>';
    }).join("");

    var wordNote = checked
      ? '<div class="draft-wordcount' + (longEnough ? "" : " low") + '">' + words + ' word' + (words === 1 ? "" : "s") +
        (longEnough ? "" : " \u2014 add more detail so we can actually check it against the list below") + '</div>'
      : "";

    return (
      '<div class="draft-scenario">' +
        '<div class="draft-prompt-label">Item ' + (i + 1) + '</div>' +
        '<p class="draft-prompt">' + sc.prompt + '</p>' +
        '<textarea class="draft-textarea" rows="6" placeholder="Write your reply here\u2026" data-action="draft-input" data-i="' + i + '" ' + (checked ? "readonly" : "") + '>' + (lessonState.drafts[i] || "") + '</textarea>' +
        wordNote +
        '<button class="link-btn" data-action="draft-reveal" data-i="' + i + '">' + (revealed ? "Hide sample answer" : "Compare to a sample answer") + '</button>' +
        (revealed ? '<div class="draft-sample">' + sc.sample.replace(/\n/g, "<br>") + '</div>' : "") +
        '<div class="draft-checklist"><div class="draft-checklist-label">' + (checked ? "What we found in your reply" : "We\u2019ll check your reply for these") + '</div>' + checklistHtml + '</div>' +
      '</div>'
    );
  }).join("");

  var totalItems = data.reduce(function (s, sc) { return s + sc.checklist.length; }, 0);
  var foundItems = 0;
  if (checked) {
    data.forEach(function (sc, i) {
      var text = lessonState.drafts[i] || "";
      foundItems += scoreDraftScenario(text, sc.checklist).found;
    });
  }
  var xp = totalItems ? Math.round((foundItems / totalItems) * 100) : 100;

  var unwrittenCount = data.filter(function (sc, i) {
    return wordCount(lessonState.drafts[i] || "") < DRAFT_MIN_WORDS;
  }).length;
  var allWritten = unwrittenCount === 0;

  var footer = !checked
    ? '<button class="btn btn-primary" data-action="draft-check" ' + (allWritten ? "" : "disabled") + '>' +
        (allWritten ? "Check my replies" : "Write at least " + DRAFT_MIN_WORDS + " words for each reply to check \u00b7 " + (data.length - unwrittenCount) + "/" + data.length + " ready") +
      '</button>'
    : '<div class="lesson-result"><div class="lesson-result-score">' + foundItems + ' / ' + totalItems + ' elements found</div>' +
      '<button class="btn btn-primary" data-action="complete-lesson" data-xp="' + xp + '">Complete ' + term.toLowerCase() + ' \u00b7 +' + xp + ' XP</button></div>';

  return '<div class="lesson-body">' + scenarios + (checked ? renderRecommendedTool(lesson) : "") + '</div><div class="lesson-footer">' + footer + '</div>';
}
function renderDataEntry(lesson, term) {
  var fields = Object.keys(lesson.data[0]);
  var checked = lessonState.checkedEntries;

  var reference = '<div class="de-reference"><div class="de-reference-label">Source records \u2014 copy these into the form</div><div class="de-reference-grid">' +
    lesson.data.map(function (rec) {
      return '<div class="de-reference-card">' + fields.map(function (f) { return '<div><span class="de-field-label">' + f + ':</span> ' + rec[f] + '</div>'; }).join("") + '</div>';
    }).join("") + '</div></div>';

  var form = '<div class="de-form-label">Enter the records below</div>' +
    lesson.data.map(function (rec, ri) {
      var inputs = fields.map(function (f) {
        var key = ri + "-" + f;
        var val = lessonState.entries[key] || "";
        var correct = checked && val.trim().toLowerCase() === String(rec[f]).trim().toLowerCase();
        var wrong = checked && !correct;
        return '<input class="de-input' + (correct ? " de-correct" : "") + (wrong ? " de-wrong" : "") + '" placeholder="' + f + '" data-action="de-input" data-key="' + key + '" value="' + val.replace(/"/g, "&quot;") + '" ' + (checked ? "readonly" : "") + '>';
      }).join("");
      return '<div class="de-form-record"><div class="de-form-record-label">Record ' + (ri + 1) + '</div><div class="de-form-row">' + inputs + '</div></div>';
    }).join("");

  var totalFields = lesson.data.length * fields.length;
  var filledFields = 0;
  lesson.data.forEach(function (rec, ri) {
    fields.forEach(function (f) {
      if ((lessonState.entries[ri + "-" + f] || "").trim()) filledFields++;
    });
  });
  var allFilled = filledFields === totalFields;

  var correctFields = 0;
  if (checked) {
    lesson.data.forEach(function (rec, ri) {
      fields.forEach(function (f) {
        var key = ri + "-" + f;
        var val = lessonState.entries[key] || "";
        if (val.trim().toLowerCase() === String(rec[f]).trim().toLowerCase()) correctFields++;
      });
    });
  }
  var xp = Math.round((correctFields / totalFields) * 100);

  var footer = !checked
    ? '<button class="btn btn-primary" data-action="de-check" ' + (allFilled ? "" : "disabled") + '>' +
        (allFilled ? "Check answers" : "Submit answer \u00b7 " + filledFields + "/" + totalFields) +
      '</button>'
    : '<div class="lesson-result"><div class="lesson-result-score">' + correctFields + ' / ' + totalFields + ' fields correct</div>' +
      '<button class="btn btn-primary" data-action="complete-lesson" data-xp="' + xp + '">Complete ' + term.toLowerCase() + ' \u00b7 +' + xp + ' XP</button></div>';

  return '<div class="lesson-body">' + reference + '<div class="de-form">' + form + '</div>' + (checked ? renderRecommendedTool(lesson) : "") + '</div><div class="lesson-footer">' + footer + '</div>';
}

function renderInterview(lesson, term) {
    var data = lessonState.lessonData;
  var items = lesson.data.map(function (item, i) {
    var revealed = !!lessonState.revealed[i];
    var text = lessonState.answers[i] || "";
    var words = wordCount(text);
    var sufficient = words >= INTERVIEW_MIN_WORDS;
    return (
      '<div class="interview-item">' +
        '<p class="interview-q">' + item.q + '</p>' +
        '<button class="link-btn" data-action="int-reveal" data-i="' + i + '">' + (revealed ? "Hide tip" : "Show tip") + '</button>' +
        (revealed ? '<div class="interview-tip">' + item.tip + '</div>' : "") +
        '<textarea class="draft-textarea interview-answer" rows="3" placeholder="Type the answer you\u2019d actually give, a few sentences\u2026" data-action="int-answer" data-i="' + i + '">' + text + '</textarea>' +
        '<div class="draft-wordcount' + (sufficient ? "" : " low") + '">' + words + ' word' + (words === 1 ? "" : "s") + (sufficient ? " \u2014 that counts as a real answer" : " \u2014 aim for at least " + INTERVIEW_MIN_WORDS + " words") + '</div>' +
      '</div>'
    );
  }).join("");

 var total = data.length;
  var answeredCount = data.filter(function (item, i) { return wordCount(lessonState.answers[i] || "") >= INTERVIEW_MIN_WORDS; }).length;
  var xp = Math.round((answeredCount / total) * 100);
  var allAnswered = answeredCount === total;

  return '<div class="lesson-body">' + items + (answeredCount > 0 ? renderRecommendedTool(lesson) : "") + '</div><div class="lesson-footer">' +
    '<div class="lesson-result"><div class="lesson-result-score">' + answeredCount + ' / ' + total + ' answered</div>' +
    '<button class="btn btn-primary" data-action="complete-lesson" data-xp="' + xp + '" ' + (allAnswered ? "" : "disabled") + '>' +
      (allAnswered ? "Complete " + term.toLowerCase() + " \u00b7 +" + xp + " XP" : "Answer all " + total + " questions to complete") +
    '</button></div></div>';
}

function bindEvents(root) {
  root.querySelectorAll("[data-action]").forEach(function (el) {
    var action = el.getAttribute("data-action");

    /* Typing into a draft/answer textarea doesn't trigger a full
       re-render (would fight the cursor). It re-renders on blur so
       word counts / scoring shown elsewhere stay reasonably fresh. */
    if (action === "draft-input") {
      el.oninput = function () { lessonState.drafts[el.getAttribute("data-i")] = el.value; };
      el.onblur = function () { render(); };
      return;
    }
    if (action === "int-answer") {
      el.oninput = function () { lessonState.answers[el.getAttribute("data-i")] = el.value; };
      el.onblur = function () { render(); };
      return;
    }
    if (action === "de-input") { el.oninput = function () { lessonState.entries[el.getAttribute("data-key")] = el.value; }; return; }
    if (action === "mock-answer") {
      el.oninput = function () { state.mockAnswers[el.getAttribute("data-key")] = el.value; };
      el.onblur = function () { saveState(); render(); };
      return;
    }
    if (action === "update-application-notes") {
      el.oninput = function () {
        var idn = el.getAttribute("data-id");
        var appn = state.applications.find(function (a) { return a.id === idn; });
        if (appn) appn.notes = el.value;
      };
      el.onblur = function () { saveState(); };
      return;
    }
    if (action === "profile-name-input") {
      el.oninput = function () { state.profileName = el.value; };
      el.onblur = function () { saveState(); render(); };
      return;
    }
    if (action === "terms-search") {
      el.oninput = function () {
        ui.termsQuery = el.value;
        var caret = el.selectionStart;
        render();
        var el2 = document.getElementById("termsSearchInput");
        if (el2) { el2.focus(); el2.setSelectionRange(caret, caret); }
      };
      return;
    }
    if (action === "tools-search") {
      el.oninput = function () {
        ui.toolsQuery = el.value;
        var caret = el.selectionStart;
        render();
        var el2 = document.getElementById("toolsSearchInput");
        if (el2) { el2.focus(); el2.setSelectionRange(caret, caret); }
      };
      return;
    }
    if (action === "new-app-status") {
      el.onchange = function () { el.setAttribute("style", statusStyle(el.value)); };
      return;
    }
    if (action === "templates-search") {
      el.oninput = function () {
        ui.templatesQuery = el.value;
        var caret = el.selectionStart;
        render();
        var el2 = document.getElementById("templatesSearchInput");
        if (el2) { el2.focus(); el2.setSelectionRange(caret, caret); }
      };
      return;
    }

    var evt = (el.tagName === "INPUT" || el.tagName === "SELECT") ? "change" : "click";
    el.addEventListener(evt, function () {
      switch (action) {
        case "nav-page": {
          var pid = el.getAttribute("data-page");
          if (pid !== "dashboard" && !state.trackId) break;
          hardStopAudioRecording();
          ui.page = pid; ui.view = "app";
          ui.interviewFocus = null;
          ui.whereToLookOpen = false;
          render(); window.scrollTo(0, 0);
          break;
        }
        case "open-profile":
          ui.view = "profile";
          render(); window.scrollTo(0, 0);
          break;
        case "pick-path":
          state.trackId = el.getAttribute("data-track");
          ui.pathDetailId = null;
          update();
          break;
        case "open-path-detail":
          ui.pathDetailId = el.getAttribute("data-track");
          render();
          break;
        case "close-path-detail":
          ui.pathDetailId = null;
          render();
          break;
        case "set-avatar-color":
          state.avatarColor = el.getAttribute("data-color");
          update();
          break;
        case "reset":
          if (confirm("Reset all progress and XP? This can't be undone.")) {
            clearTimerHandle();
            hardStopAudioRecording();
            ui.interviewTab = "bank";
            ui.interviewFocus = null;
            ui.practice = { active: false, catId: null, idx: null, key: null };
            state = defaultState(); updateStreak();
            ui.page = "dashboard"; ui.view = "app";
            update();
          }
          break;
        case "toolkit-section": ui.toolkitTab = el.getAttribute("data-tab"); render(); break;
        case "practice-type-tab": ui.practiceTab = el.getAttribute("data-tab"); render(); break;
        case "toggle-where-to-look": ui.whereToLookOpen = !ui.whereToLookOpen; render(); break;
        case "close-where-to-look": ui.whereToLookOpen = false; render(); break;
        case "toggle-badges": ui.showAllBadges = !ui.showAllBadges; render(); break;
        case "tools-filter": ui.toolsFilter = el.getAttribute("data-cat"); render(); break;
        case "tmpl-select": {
          ui.templatesSelected = el.getAttribute("data-key");
          ui.templatesMobileView = "preview";
          render();
          break;
        }
        case "tmpl-back": {
          ui.templatesMobileView = "list";
          render();
          break;
        }
        case "tmpl-copy": {
          var tkey = el.getAttribute("data-key");
          var tmpl = TEMPLATES_FLAT.find(function (x) { return x.key === tkey; });
          if (tmpl) {
            copyToClipboard(tmpl.body);
            var original = el.innerHTML;
            el.innerHTML = icon("check", "btn-arrow") + " Copied";
            setTimeout(function () { el.innerHTML = original; }, 1500);
          }
          break;
        }
        case "toolkit-check": {
          var list = el.getAttribute("data-list"), ti = el.getAttribute("data-i");
          if (!state.checklist[list]) state.checklist[list] = {};
          state.checklist[list][ti] = el.checked;
          update();
          break;
        }
        case "toolkit-category":
          ui.interviewCategory = el.getAttribute("data-cat");
          if (ui.interviewTab === "mock") {
            var catX = INTERVIEW_CATS.find(function (c) { return c.id === ui.interviewCategory; }) || INTERVIEW_CATS[0];
            pickRandomQuestion(catX);
          }
          render();
          break;
        case "toolkit-interview-reveal": {
          var tk = el.getAttribute("data-key");
          ui.toolkitRevealed[tk] = !ui.toolkitRevealed[tk];
          render();
          break;
        }
        case "interview-tab":
          ui.interviewTab = el.getAttribute("data-tab");
          ui.interviewFocus = null;
          hardStopAudioRecording();
          if (ui.interviewTab === "mock") {
            var catY = INTERVIEW_CATS.find(function (c) { return c.id === ui.interviewCategory; }) || INTERVIEW_CATS[0];
            pickRandomQuestion(catY);
          }
          render();
          break;
        case "qbank-practice":
          ui.interviewFocus = { catId: el.getAttribute("data-cat"), idx: parseInt(el.getAttribute("data-i"), 10) };
          render(); window.scrollTo(0, 0);
          break;
        case "qbank-next":
          ui.interviewFocus = { catId: el.getAttribute("data-cat"), idx: parseInt(el.getAttribute("data-i"), 10) };
          render(); window.scrollTo(0, 0);
          break;
        case "qbank-back":
          ui.interviewFocus = null;
          render();
          break;
        case "practice-shuffle": {
          var catZ = INTERVIEW_CATS.find(function (c) { return c.id === ui.interviewCategory; }) || INTERVIEW_CATS[0];
          pickRandomQuestion(catZ);
          render();
          break;
        }
        case "timer-start": timerStart(); break;
        case "timer-pause": timerPause(); break;
        case "timer-reset": timerReset(); break;
        case "discard-recording": hardStopAudioRecording(); render(); break;
        case "open-lesson": openLesson(el.getAttribute("data-id")); break;
        case "locked-node": break;
        case "goto-tool": {
          ui.page = "toolkit"; ui.toolkitTab = "tools";
          ui.toolsQuery = el.getAttribute("data-cat") || "";
          ui.view = "app";
          render(); window.scrollTo(0, 0);
          break;
        }
        case "back": closeOverlay(); break;
        case "quiz-select":
  if (lessonState.qSelected === null) {
    var i = parseInt(el.getAttribute("data-i"), 10);
    lessonState.qSelected = i;
    if (i === lessonState.lessonData[lessonState.qIndex].correct) lessonState.qCorrectCount++;
    render();
  }
  break;
case "quiz-next": {
  if (lessonState.qIndex < lessonState.lessonData.length - 1) { lessonState.qIndex++; lessonState.qSelected = null; }
  else { lessonState.qDone = true; }
  render();
  break;
}
        case "draft-reveal": { var i2 = el.getAttribute("data-i"); lessonState.revealed[i2] = !lessonState.revealed[i2]; render(); break; }
        case "draft-check": lessonState.draftChecked = true; render(); break;
        case "de-check": lessonState.checkedEntries = true; render(); break;
        case "int-reveal": { var i3 = el.getAttribute("data-i"); lessonState.revealed[i3] = !lessonState.revealed[i3]; render(); break; }
        case "complete-lesson": completeLesson(parseInt(el.getAttribute("data-xp"), 10)); break;
        case "open-add-application": ui.addApplicationOpen = true; render(); break;
        case "close-add-application": ui.addApplicationOpen = false; render(); break;
        case "open-word-hunt":
  ui.wordHuntOpen = true;
  render();
  break;
case "close-word-hunt":
  ui.wordHuntOpen = false;
  stopWordHuntTimer();
  render();
  break;
case "wh-share": {
  var todayS = todayStr();
  var puzzleS = generateDailyWordSearch(todayS);
  var recS = state.wordHuntHistory[todayS];
  if (recS) {
    var text = 'VA Word Hunt #' + puzzleS.dayNumber + ' \u2014 Found ' + recS.foundCount + '/' + recS.total + ' in ' + formatTime(recS.seconds) + ' ' + '\ud83d\udfe9'.repeat(recS.foundCount) + '\u2b1c'.repeat(recS.total - recS.foundCount);
    copyToClipboard(text);
    var original = el.innerHTML;
    el.innerHTML = icon("check", "btn-arrow") + " Copied";
    setTimeout(function () { el.innerHTML = original; }, 1500);
  }
  break;
}
        case "add-application": {
          var companyEl = document.getElementById("newAppCompany");
          var roleEl = document.getElementById("newAppRole");
          var statusEl = document.getElementById("newAppStatus");
          var notesEl = document.getElementById("newAppNotes");
          var company = companyEl.value.trim();
          var role = roleEl.value.trim();
          if (!company && !role) break;
          state.applications.unshift({
            id: Date.now() + "",
            company: company || "(no company)",
            role: role || "(no role)",
            status: (statusEl && statusEl.value) || "Saved",
            date: todayStr(),
            notes: (notesEl && notesEl.value.trim()) || ""
          });
          ui.addApplicationOpen = false;
          update();
          break;
        }
        case "update-application-status": {
          var idu = el.getAttribute("data-id");
          var appu = state.applications.find(function (a) { return a.id === idu; });
          if (appu) { appu.status = el.value; update(); }
          break;
        }
        case "open-application-detail": ui.applicationDetailId = el.getAttribute("data-id"); render(); break;
        case "close-application-detail": ui.applicationDetailId = null; render(); break;
        case "remove-application-from-detail": {
          var idr = el.getAttribute("data-id");
          state.applications = state.applications.filter(function (a) { return a.id !== idr; });
          ui.applicationDetailId = null;
          update();
          break;
        }
      }
    });
  });
}
var INTERVIEW_CAT_ICON = { warmup: "star", behavioral: "users", role: "briefcase", scenario: "layers" };

var INTERVIEW_CAT_VISUAL = { warmup: "Productivity", behavioral: "Communication", role: "Documents", scenario: "Security" };

function categoryBorderStyle(name) {
  var slug = categorySlug(name);
  return "border-top-color:var(--cat-" + slug + "-fg);";
}

var LEVEL_THRESHOLDS = [0, 250, 600, 1050, 1600, 2250, 3000, 3850, 4800, 5850];

function levelForXP(xp) {
  var level = 1;
  for (var i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
    else break;
  }
  return level;
}

function xpForLevel(level) {
  var idx = level - 1;
  return idx < LEVEL_THRESHOLDS.length ? LEVEL_THRESHOLDS[idx] : LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
}

function xpToNextLevel(xp) {
  var level = levelForXP(xp);
  var nextThreshold = xpForLevel(level + 1);
  if (level >= LEVEL_THRESHOLDS.length) return null;  
  return Math.max(0, nextThreshold - xp);
}

// Simple seeded PRNG so today's puzzle is identical for every visitor,
// but changes automatically each day based on the date string.
function seededRandom(seed) {
  var s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
function dateSeed(dateStr) {
  var s = 0;
  for (var i = 0; i < dateStr.length; i++) s = (s * 31 + dateStr.charCodeAt(i)) % 1000000;
  return s;
}

function dailyWordPool() {
  return jobTerms
    .map(function (t) { return t.term.split(/[\s()\/]+/)[0].toUpperCase(); })
    .filter(function (w) { return /^[A-Z]{3,10}$/.test(w); });
}

var WS_SIZE = 11;
var WS_DIRS = [[0,1],[1,0],[1,1],[0,-1],[-1,0],[-1,-1],[1,-1],[-1,1]];
var WS_WORDS_PER_DAY = 6;

function generateDailyWordSearch(dateStr) {
  var rng = seededRandom(dateSeed(dateStr));
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  var words = shuffled(dailyWordPool()).slice(0, WS_WORDS_PER_DAY);
  var grid = Array.from({length: WS_SIZE}, function () { return Array(WS_SIZE).fill(null); });
  var placed = [];
  words.forEach(function (word) {
    if (word.length > WS_SIZE) return;
    for (var attempt = 0; attempt < 60; attempt++) {
      var dir = WS_DIRS[Math.floor(rng() * WS_DIRS.length)];
      var row = Math.floor(rng() * WS_SIZE);
      var col = Math.floor(rng() * WS_SIZE);
      var endRow = row + dir[0] * (word.length - 1);
      var endCol = col + dir[1] * (word.length - 1);
      if (endRow < 0 || endRow >= WS_SIZE || endCol < 0 || endCol >= WS_SIZE) continue;
      var fits = true;
      for (var i = 0; i < word.length; i++) {
        var r = row + dir[0]*i, c = col + dir[1]*i;
        if (grid[r][c] !== null && grid[r][c] !== word[i]) { fits = false; break; }
      }
      if (!fits) continue;
      for (var i2 = 0; i2 < word.length; i2++) {
        var r2 = row + dir[0]*i2, c2 = col + dir[1]*i2;
        grid[r2][c2] = word[i2];
      }
      placed.push({ word: word, row: row, col: col, dir: dir });
      break;
    }
  });
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (var r3 = 0; r3 < WS_SIZE; r3++)
    for (var c3 = 0; c3 < WS_SIZE; c3++)
      if (grid[r3][c3] === null) grid[r3][c3] = LETTERS[Math.floor(rng() * LETTERS.length)];
  return { grid: grid, words: words, placed: placed, dayNumber: dailyPuzzleNumber(dateStr) };
}

var WORD_HUNT_EPOCH = "2026-08-26";
function dailyPuzzleNumber(dateStr) {
  var d = new Date(dateStr), epoch = new Date(WORD_HUNT_EPOCH);
  return Math.floor((d - epoch) / 86400000) + 1;
}

function renderWordHuntFab() {
  var today = todayStr();
  var done = state.wordHuntHistory[today] && state.wordHuntHistory[today].completed;
  return (
    '<button class="wh-fab-btn' + (done ? " done" : "") + '" data-action="open-word-hunt" aria-label="VA Word Hunt">' +
      (done ? icon("check") : icon("search")) +
      '<span class="wh-fab-label">Word Hunt</span>' +
    '</button>'
  );
}

function renderWordHunt() {
  var today = todayStr();
  var puzzle = generateDailyWordSearch(today);
  var record = state.wordHuntHistory[today];
  var alreadyDone = !!(record && record.completed);

  var header =
    '<div class="wh-header">' +
      '<div><div class="eyebrow">VA Word Hunt \u00b7 #' + puzzle.dayNumber + '</div>' +
      '<p class="info-text" style="margin:4px 0 0;">Find all ' + puzzle.words.length + ' terms hidden in the grid. New puzzle every day.</p></div>' +
      '<div class="wh-streak"><span class="wh-streak-num">' + (state.wordHuntBestStreak || 0) + '</span><span class="wh-streak-label">best streak</span></div>' +
    '</div>';

  if (alreadyDone) {
    return header + renderWordHuntResult(puzzle, record, true);
  }

  return header +
    '<div class="wh-word-list">' + puzzle.words.map(function (w, i) {
      var found = (ui.wordHuntFound || []).indexOf(w) !== -1;
      return '<span class="wh-word-chip' + (found ? ' found' : '') + '">' + w + '</span>';
    }).join("") + '</div>' +
    '<div class="wh-grid" id="whGrid" data-cols="' + WS_SIZE + '">' +
      puzzle.grid.map(function (row, r) {
        return row.map(function (letter, c) {
          return '<div class="wh-cell" data-r="' + r + '" data-c="' + c + '">' + letter + '</div>';
        }).join("");
      }).join("") +
    '</div>';
}

function renderWordHuntResult(puzzle, record, alreadyKnew) {
  var day = state.wordHuntStreak || 1;
  var dayText = day > 1 ? "Day " + day + " on the clock" : "First shift logged";
  var recordLine = record.isBest
    ? '<div class="wh-record wh-record-new">' + icon("star", "wh-record-icon") + 'New personal best \u2014 ' + formatTime(record.seconds) + '</div>'
    : (state.wordHuntBestTime != null
        ? '<div class="wh-record">Personal best: ' + formatTime(state.wordHuntBestTime) + '</div>'
        : "");

  return (
    '<div class="wh-result">' +
      '<div class="wh-result-icon">' + icon("check") + '</div>' +
      '<h3>' + (alreadyKnew ? "Today\u2019s shift is already wrapped" : "Shift complete!") + '</h3>' +
      '<p class="wh-result-meta">' + record.foundCount + ' / ' + record.total + ' terms found in ' + formatTime(record.seconds) + ' \u00b7 ' + dayText + '</p>' +
      recordLine +
      '<p class="wh-result-note">Clock back in tomorrow for a new shift.</p>' +
    '</div>'
  );
}

function cellFoundSet(puzzle) {
  var set = {};
  (ui.wordHuntFound || []).forEach(function (word) {
    var info = puzzle.placed.find(function (p) { return p.word === word; });
    if (!info) return;
    for (var i = 0; i < info.word.length; i++) {
      var r = info.row + info.dir[0] * i, c = info.col + info.dir[1] * i;
      set[r + "," + c] = true;
    }
  });
  return set;
}

function renderWordHuntModal() {
  var today = todayStr();
  var puzzle = generateDailyWordSearch(today);
  var record = state.wordHuntHistory[today];
  var alreadyDone = !!(record && record.completed);

  var header =
    '<div class="wh-modal-head">' +
      '<div><div class="eyebrow">VA Word Hunt \u00b7 Shift #' + puzzle.dayNumber + '</div>' +
      '<h2 class="wh-modal-title">Find all ' + puzzle.words.length + ' terms</h2></div>' +
      '<div class="wh-modal-right">' +
        (!alreadyDone ? '<div class="wh-timer" id="whTimer">0:00</div>' : "") +
        '<button class="help-panel-close" data-action="close-word-hunt" aria-label="Close">' + icon("close") + '</button>' +
      '</div>' +
    '</div>';

  var body;
  if (alreadyDone) {
    body = renderWordHuntResult(puzzle, record, true);
  } else {
    var foundSet = cellFoundSet(puzzle);
    body =
      '<div class="wh-word-list">' + puzzle.words.map(function (w) {
        var found = (ui.wordHuntFound || []).indexOf(w) !== -1;
        return '<span class="wh-word-chip' + (found ? ' found' : '') + '">' + w + '</span>';
      }).join("") + '</div>' +
      '<div class="wh-grid" id="whGrid">' +
        puzzle.grid.map(function (row, r) {
          return row.map(function (letter, c) {
            var isFound = foundSet[r + "," + c];
            return '<div class="wh-cell' + (isFound ? ' found' : '') + '" data-r="' + r + '" data-c="' + c + '">' + letter + '</div>';
          }).join("");
        }).join("") +
      '</div>';
  }

  return (
    '<div class="wh-modal-backdrop" data-action="close-word-hunt"></div>' +
    '<div class="wh-modal">' + header + '<div class="wh-modal-body">' + body + '</div></div>'
  );
}

function renderWordHuntResult(puzzle, record, alreadyKnew) {
  var day = state.wordHuntStreak || 1;
  var dayText = day > 1 ? "Day " + day + " on the clock" : "First shift logged";
  var recordLine = record.isBest
    ? '<div class="wh-record wh-record-new">' + icon("star", "wh-record-icon") + 'New personal best \u2014 ' + formatTime(record.seconds) + '</div>'
    : (state.wordHuntBestTime != null
        ? '<div class="wh-record">Personal best: ' + formatTime(state.wordHuntBestTime) + '</div>'
        : "");

  return (
    '<div class="wh-result">' +
      '<div class="wh-result-icon">' + icon("check") + '</div>' +
      '<h3>' + (alreadyKnew ? "Today\u2019s shift is already wrapped" : "Shift complete!") + '</h3>' +
      '<p class="wh-result-meta">' + record.foundCount + ' / ' + record.total + ' terms found in ' + formatTime(record.seconds) + ' \u00b7 ' + dayText + '</p>' +
      recordLine +
      '<p class="wh-result-note">Clock back in tomorrow for a new shift.</p>' +
    '</div>'
  );
}

function startWordHuntTimer() {
  stopWordHuntTimer();
  whTimerHandle = setInterval(function () {
    var el = document.getElementById("whTimer");
    if (!el || !ui.wordHuntStartTime) return;
    var seconds = Math.round((Date.now() - ui.wordHuntStartTime) / 1000);
    el.textContent = formatTime(seconds);
  }, 1000);
}
function stopWordHuntTimer() {
  if (whTimerHandle) { clearInterval(whTimerHandle); whTimerHandle = null; }
}

// Called from render() only when the word hunt tab is active and not yet solved.
function initWordHuntGrid() {
  var gridEl = document.getElementById("whGrid");
  if (!gridEl) { stopWordHuntTimer(); return; }

  var today = todayStr();
  if (state.wordHuntHistory[today] && state.wordHuntHistory[today].completed) { stopWordHuntTimer(); return; }

  var puzzle = generateDailyWordSearch(today);
  if (!ui.wordHuntStartTime) ui.wordHuntStartTime = Date.now();
  startWordHuntTimer();

  if (window._whCleanup) window._whCleanup();

  var dragging = false, startCell = null, currentPath = [];

  function cellAt(clientX, clientY) {
    var el = document.elementFromPoint(clientX, clientY);
    var cellEl = el && el.closest(".wh-cell");
    return cellEl ? { r: parseInt(cellEl.dataset.r, 10), c: parseInt(cellEl.dataset.c, 10) } : null;
  }
  function clearSelectionStyles() {
    gridEl.querySelectorAll(".wh-cell.selected").forEach(function (el) { el.classList.remove("selected"); });
  }
  function pathBetween(a, b) {
    var dr = Math.sign(b.r - a.r), dc = Math.sign(b.c - a.c);
    if (dr !== 0 && dc !== 0 && Math.abs(b.r - a.r) !== Math.abs(b.c - a.c)) return null;
    var len = Math.max(Math.abs(b.r - a.r), Math.abs(b.c - a.c)) + 1;
    var path = [];
    for (var i = 0; i < len; i++) path.push({ r: a.r + dr * i, c: a.c + dc * i });
    return path;
  }
  function paintPath(path) {
    clearSelectionStyles();
    path.forEach(function (p) {
      var el = gridEl.querySelector('.wh-cell[data-r="' + p.r + '"][data-c="' + p.c + '"]');
      if (el && !el.classList.contains("found")) el.classList.add("selected");
    });
  }
  function matchWord(path) {
    var letters = path.map(function (p) { return puzzle.grid[p.r][p.c]; }).join("");
    var reversed = letters.split("").reverse().join("");
    return puzzle.placed.find(function (p) { return p.word === letters || p.word === reversed; }) || null;
  }

  function onDown(e) {
    var point = e.touches ? e.touches[0] : e;
    var cell = cellAt(point.clientX, point.clientY);
    if (!cell) return;
    dragging = true; startCell = cell; currentPath = [cell]; paintPath(currentPath);
    e.preventDefault();
  }
  function onMove(e) {
    if (!dragging) return;
    var point = e.touches ? e.touches[0] : e;
    var cell = cellAt(point.clientX, point.clientY);
    if (!cell) return;
    var path = pathBetween(startCell, cell);
    if (path) { currentPath = path; paintPath(currentPath); }
    e.preventDefault();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    var match = matchWord(currentPath);
    if (match && ui.wordHuntFound.indexOf(match.word) === -1) {
      ui.wordHuntFound.push(match.word);
      if (ui.wordHuntFound.length === puzzle.words.length) {
        setTimeout(function () { finishWordHunt(puzzle, ui.wordHuntStartTime); }, 300);
      } else {
        render();
      }
    } else {
      clearSelectionStyles();
    }
    startCell = null; currentPath = [];
  }

  gridEl.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window._whCleanup = function () {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  };
}

function finishWordHunt(puzzle, startTime) {
  stopWordHuntTimer();
  var seconds = Math.round((Date.now() - startTime) / 1000);
  var today = todayStr();
  var y = new Date(); y.setDate(y.getDate() - 1);
  var yesterday = y.toISOString().slice(0, 10);
  var prevPlayed = state.wordHuntLastPlayed;
  state.wordHuntStreak = (prevPlayed === yesterday) ? (state.wordHuntStreak || 0) + 1 : 1;
  state.wordHuntBestStreak = Math.max(state.wordHuntBestStreak || 0, state.wordHuntStreak);
  state.wordHuntLastPlayed = today;

  var beatRecord = state.wordHuntBestTime == null || seconds < state.wordHuntBestTime;
  if (beatRecord) {
    state.wordHuntBestTime = seconds;
    state.wordHuntTimesBeaten = (state.wordHuntTimesBeaten || 0) + 1;
  }

  state.wordHuntHistory[today] = { foundCount: puzzle.words.length, total: puzzle.words.length, seconds: seconds, completed: true, isBest: beatRecord };
  ui.wordHuntFound = [];
  ui.wordHuntStartTime = null;
  saveState();
  render();
}
function generateTraineeId() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I, avoids visual confusion
  var code = "";
  for (var i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function trainerId() {
  var base = (state.joinedAt || "20260101").replace(/-/g, "").slice(2, 6); // YYMM
  return "VAC-" + base + "-" + (state.traineeId || generateTraineeId());
}

render();