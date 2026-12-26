/* Divank Bhardwaj – portfolio. Plain JavaScript, no build step. */
'use strict';

const TEXT = {
  de: {
    available: 'Offen für Werkstudentenstellen',
    title1: 'Ich baue Backends.', title2: 'Also ist mein Portfolio eine API.',
    sub: 'Wähle links einen Endpoint und klick auf Send – so wie in Postman.',
    collection: 'Portfolio API · v1',
    hint: 'Tipp: Schalte auf „JSON“, um die echte Antwort zu sehen.',
    sending: 'Request wird gesendet …',
    bodyFrom: 'du@firma.de', bodyMsg: 'Wir suchen eine Werkstudentin oder einen Werkstudenten!',
    aboutLine: 'Wirtschaftsinformatik-Student an der FAU. Ich baue Backends mit Java und Spring Boot, die echte Menschen jede Woche benutzen.',
    kStudy: 'Studium', vStudy: 'B.Sc. Wirtschaftsinformatik, FAU',
    kLooking: 'Sucht', vLooking: 'Werkstudentenstelle Backend',
    kStack: 'Stack', kLocation: 'Ort', kLang: 'Sprachen', vLang: 'Deutsch (C1), Englisch (C1)',
    liveUsed: 'Live – meine WG nutzt die App jede Woche',
    projIntro: 'Ein fairer Putzplan für Wohngemeinschaften: Aufgaben rotieren automatisch, Push-Erinnerungen per Spring @Scheduled.',
    liveApp: 'Live-App öffnen',
    tabWeek: 'Diese Woche', tabRotation: 'Rotation',
    altWeek: 'Ansicht „Diese Woche“ der WG Putzplan App', altRotation: 'Rotationsansicht der nächsten vier Wochen',
    problem: 'Problem', fix: 'Lösung',
    s1t: 'Doppelte Wochenpläne',
    s1p: 'Zwei gleichzeitige Requests legten beide einen Plan an.',
    s1f: 'synchronized getPlan() plus Unique Constraint in der Datenbank.',
    s2t: 'Mitbewohner vergaßen die App',
    s2p: 'Auf Nachfrage: Niemand mochte die App nicht – sie wurde einfach vergessen.',
    s2f: 'Web-Push mit Wochenplan: Mo, Mi, So 10:00 und So 19:00.',
    frontendNote: 'Backend selbst gebaut. Frontend (React + TypeScript) mit KI-Unterstützung erstellt – Features, Design und Tests mit echten Nutzern von mir.',
    notifTitle: 'Das Backend erinnert selbst.',
    notifText: 'Meine Mitbewohner haben die App nicht abgelehnt – sie haben sie vergessen. Deshalb verschickt ein Spring-Scheduler jetzt jede Woche Push-Nachrichten.',
    lockDate: 'Sonntag',
    when: ['Mo 08:00', 'Mi 08:00', 'So 10:00', 'So 19:00'],
    who: ['alle: neue Aufgabe der Woche', 'alle: „gut gemacht“ oder Erinnerung', 'nur wer noch offen ist', 'alle: Zusammenfassung mit Namen'],
    updTitle: 'Was ich zuletzt gepusht habe',
    updText: 'Jeder Commit auf GitHub landet hier – so sieht man, woran ich gerade arbeite.',
    updSource: 'aus GitHub',
    months: ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ideaTitle: 'Die Idee',
    ideaText: 'In einer WG muss jede Woche geklärt werden, wer Küche, Bad und Müll übernimmt. Ich wollte, dass das fair und automatisch passiert, ohne dass jemand den Plan von Hand pflegen muss. Also habe ich eine App gebaut – und meine eigene WG ist seitdem der Testfall.',
    journeyTitle: 'Wie sich das Projekt entwickelt hat',
    steps: [
      ['11. Dez 2026', 'Version 1 geht live', 'Spring-Boot-Backend auf Railway, Frontend auf Vercel. WG erstellen, Mitbewohner per Einladungscode dazuholen, Aufgaben anlegen – jeden Montag rotiert der Plan automatisch.'],
      ['14. Dez 2026', 'Woche selbst festlegen', 'Meine WG hatte schon einen bestehenden Plan. Damit die App dazu passt, kann man jetzt eine Woche manuell setzen – die Rotation läuft ab dort weiter.'],
      ['15. Dez 2026', 'Der erste echte Bug', 'Zwei Mitbewohner öffneten die App gleichzeitig, beide Requests legten einen Wochenplan an – jede Aufgabe stand doppelt da. Lösung: getPlan() ist synchronized, dazu ein Unique Constraint in der Datenbank.'],
      ['24.–26. Dez 2026', 'Push-Benachrichtigungen', 'Ich habe meine Mitbewohner gefragt, wie sie die App nutzen. Ergebnis: Sie hatten nichts gegen die App – sie haben sie vergessen. Jetzt verschickt ein Spring-Scheduler jede Woche Erinnerungen, auch aufs iPhone über den Home-Bildschirm.'],
      ['Als Nächstes', 'Was noch kommt', 'Unit-Tests für die Rotationslogik (JUnit 5 + Mockito), Docker und ein richtiger Login.']
    ],
    flowTitle: 'So läuft dein Request durch ein Spring-Boot-Backend', flowBrowser: 'Dein Browser', flowDb: 'Datenbank',
    eduTitle: 'Bildungsweg',
    eduNotes: ['Studium komplett auf Deutsch – Informatik und Wirtschaft in einem Fach.', 'Hochschulzugangsberechtigung für das Studium in Deutschland.'],
    nowLabel: 'aktuell',
    langTitle2: 'Sprachen', langNote: 'Ich studiere und arbeite auf Deutsch.',
    selfTitle: 'Neben dem Studium gelernt', selfText: 'Durch mein eigenes Projekt – vom ersten Endpoint bis zum Deployment.',
    aboutMeTitle: 'Über mich',
    aboutMeText: 'Ich programmiere am liebsten Dinge, die echte Menschen benutzen. Mit WG Putzplan habe ich ein Backend mit Java, Spring Boot, Hibernate/JPA und MySQL gebaut, es live gestellt und mit dem Feedback meiner Mitbewohner Schritt für Schritt verbessert. Neben Studium und Job lerne ich so jede Woche etwas Neues dazu.',
    bringTitle: 'Was ich mitbringe',
    b1t: 'Backend-Grundlagen', b1x: 'REST-APIs mit Spring Boot, Datenbanken mit JPA/Hibernate und MySQL, Validierung und Fehlerbehandlung.',
    b2t: 'Denken an Nutzer', b2x: 'Ich frage nach, wie Leute meine App wirklich nutzen – und baue danach die nächsten Features.',
    b3t: 'Zuverlässigkeit', b3x: 'Aus dem Job im Verkauf: Verantwortung an der Kasse, Kundenkontakt und Arbeiten im Team.',
    featProject: 'Aktuelles Projekt', featProjectSub: 'Live – meine WG nutzt die App jede Woche',
    latestUpdate: 'Letztes Update',
    carryTitle: 'Was ich mitnehme', carryText: 'Freundlich bleiben, wenn es voll wird, sorgfältig mit Geld umgehen und im Team mitdenken – das hilft mir auch im Code.',
    sideProject: 'Neben Studium und Job',
    lidlTags: ['Kundenservice', 'Kasse', 'Teamarbeit'], shoeTags: ['Beratung', 'Kasse', 'Warenpflege'],
    edu: [
      { when: 'seit Okt 2026', title: 'Bachelor of Science Wirtschaftsinformatik', where: 'Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)' },
      { when: 'Mai 2025 – Mai 2026', title: 'Feststellungsprüfung (Schwerpunkt T)', where: 'Studienkolleg an der Universität Paderborn' }
    ],
    expTitle: 'Berufserfahrung',
    studyTitle: 'B.Sc. Wirtschaftsinformatik', studySince: 'seit WS 2026/27',
    jobTitle: 'Werkstudent Verkauf',
    jobNote: 'Kasse, Kundenberatung und Warenverräumung im Filialalltag.',
    lidlSince: 'seit Okt 2026',
    lidlPoints: ['Kassentätigkeit und Abwicklung von Verkaufsvorgängen', 'Kundenberatung und freundlicher Kundenservice', 'Warenverräumung und Unterstützung im Filialalltag'],
    shoePoints: ['Kundenberatung bei der Auswahl von Schuhen und Zubehör', 'Kassentätigkeit und Abwicklung von Verkaufsvorgängen', 'Warenpflege, Warenauffüllung und Unterstützung im Filialalltag'],
    shoeTitle: 'Verkäufer', shoeWhen: 'Apr – Sep 2026', shoeNote: 'Kundenberatung zu Schuhen und Zubehör, Kasse und Warenpflege.',
    sideTitle: 'WG Putzplan', sideNote: 'Eigenes Projekt mit echten Nutzern: Spring Boot, MySQL, Railway.',
    contactTitle: 'Antwort: 201 Created.',
    contactText: 'Deine Nachricht kommt direkt bei mir an. Am schnellsten per E-Mail.',
    phoneLabel: 'Telefon', cvLabel: 'Lebenslauf', cvValue: 'PDF herunterladen',
    footer: 'Gebaut von Divank · Nürnberg / München',
    groups: ['Sprache', 'Frameworks', 'Datenbank', 'Tools', 'Als Nächstes']
  },
  en: {
    available: 'Open to working-student roles',
    title1: 'I build backends.', title2: 'So my portfolio is an API.',
    sub: 'Pick an endpoint on the left and hit Send – just like in Postman.',
    collection: 'Portfolio API · v1',
    hint: 'Tip: switch to "JSON" to see the raw response.',
    sending: 'Sending request …',
    bodyFrom: 'you@company.com', bodyMsg: 'We are hiring a working student!',
    aboutLine: 'Business informatics student at FAU. I build backends with Java and Spring Boot that real people use every week.',
    kStudy: 'Study', vStudy: 'B.Sc. Business Informatics, FAU',
    kLooking: 'Looking for', vLooking: 'Working-student role, backend',
    kStack: 'Stack', kLocation: 'Location', kLang: 'Languages', vLang: 'German (C1), English (C1)',
    liveUsed: 'Live – my flatmates use it every week',
    projIntro: 'A fair cleaning rotation for shared flats: chores rotate automatically, push reminders via Spring @Scheduled.',
    liveApp: 'Open live app',
    tabWeek: 'This week', tabRotation: 'Rotation',
    altWeek: 'This week view of the WG Putzplan app', altRotation: 'Rotation view of the next four weeks',
    problem: 'Problem', fix: 'Fix',
    s1t: 'Duplicate weekly plans',
    s1p: 'Two requests at the same moment both created a plan.',
    s1f: 'synchronized getPlan() plus a unique constraint in the database.',
    s2t: 'Flatmates forgot the app',
    s2p: 'When I asked: nobody disliked it – they just forgot about it.',
    s2f: 'Web push on a weekly schedule: Mon, Wed, Sun 10:00 and Sun 19:00.',
    frontendNote: 'Backend built by me. Frontend (React + TypeScript) built with AI support – features, design and testing with real users by me.',
    notifTitle: 'The backend reminds people itself.',
    notifText: 'My flatmates didn\u2019t dislike the app – they forgot it. So a Spring scheduler now sends push messages every week.',
    lockDate: 'Sunday',
    when: ['Mon 08:00', 'Wed 08:00', 'Sun 10:00', 'Sun 19:00'],
    who: ['everyone: new chore of the week', 'everyone: "well done" or a reminder', 'only people with open chores', 'everyone: summary with names'],
    updTitle: 'What I pushed lately',
    updText: 'Every commit on GitHub shows up here – so you can see what I am working on right now.',
    updSource: 'from GitHub',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ideaTitle: 'The idea',
    ideaText: 'In a shared flat, someone has to sort out every week who does the kitchen, the bathroom and the trash. I wanted that to happen fairly and automatically, without anyone keeping the plan up to date by hand. So I built an app – and my own flat has been the test case ever since.',
    journeyTitle: 'How the project grew',
    steps: [
      ['Dec 11, 2026', 'Version 1 goes live', 'Spring Boot backend on Railway, frontend on Vercel. Create a flat, invite flatmates with a code, add chores – and every Monday the plan rotates automatically.'],
      ['Dec 14, 2026', 'Set a week by hand', 'My flat already had an existing plan. So the app fits it, you can now set a week manually – the rotation continues from there.'],
      ['Dec 15, 2026', 'The first real bug', 'Two flatmates opened the app at the same moment, both requests created a weekly plan – every chore showed up twice. Fix: getPlan() is synchronized, plus a unique constraint in the database.'],
      ['Dec 24–26, 2026', 'Push notifications', 'I asked my flatmates how they use the app. The answer: they didn\u2019t dislike it – they forgot it. Now a Spring scheduler sends reminders every week, also to iPhones via the Home Screen.'],
      ['Next', 'What\u2019s coming', 'Unit tests for the rotation logic (JUnit 5 + Mockito), Docker and a proper login.']
    ],
    flowTitle: 'How your request travels through a Spring Boot backend', flowBrowser: 'Your browser', flowDb: 'Database',
    eduTitle: 'Education',
    eduNotes: ['Studying entirely in German – computer science and business in one degree.', 'University entrance qualification for studying in Germany.'],
    nowLabel: 'current',
    langTitle2: 'Languages', langNote: 'I study and work in German.',
    selfTitle: 'Learned alongside my studies', selfText: 'Through my own project – from the first endpoint to deployment.',
    aboutMeTitle: 'About me',
    aboutMeText: 'I like building things real people use. With WG Putzplan I built a backend with Java, Spring Boot, Hibernate/JPA and MySQL, put it live and improved it step by step with feedback from my flatmates. Next to my studies and my job, that way I learn something new every week.',
    bringTitle: 'What I bring',
    b1t: 'Backend basics', b1x: 'REST APIs with Spring Boot, databases with JPA/Hibernate and MySQL, validation and error handling.',
    b2t: 'Thinking about users', b2x: 'I ask how people really use my app – and build the next features from that.',
    b3t: 'Reliability', b3x: 'From working in sales: responsibility at the checkout, customer contact and teamwork.',
    featProject: 'Current project', featProjectSub: 'Live – my flatmates use it every week',
    latestUpdate: 'Latest update',
    carryTitle: 'What I take from it', carryText: 'Staying friendly when it gets busy, being careful with money and thinking along in a team – that helps me in code too.',
    sideProject: 'Next to studies and work',
    lidlTags: ['Customer service', 'Checkout', 'Teamwork'], shoeTags: ['Advice', 'Checkout', 'Stock care'],
    edu: [
      { when: 'since Oct 2026', title: 'Bachelor of Science in Business Informatics', where: 'Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)' },
      { when: 'May 2025 – May 2026', title: 'University entrance exam (Feststellungsprüfung, T course)', where: 'Studienkolleg at Paderborn University' }
    ],
    expTitle: 'Work experience',
    studyTitle: 'B.Sc. Business Informatics', studySince: 'since winter 2026/27',
    jobTitle: 'Working student, sales',
    jobNote: 'Checkout, customer service and restocking in daily store work.',
    lidlSince: 'since Oct 2026',
    lidlPoints: ['Working the checkout and handling sales', 'Advising customers and friendly customer service', 'Restocking shelves and supporting daily store operations'],
    shoePoints: ['Advising customers on choosing shoes and accessories', 'Working the checkout and handling sales', 'Stock care, restocking and supporting daily store operations'],
    shoeTitle: 'Sales assistant', shoeWhen: 'Apr – Sep 2026', shoeNote: 'Advising customers on shoes and accessories, checkout and stock care.',
    sideTitle: 'WG Putzplan', sideNote: 'Own project with real users: Spring Boot, MySQL, Railway.',
    contactTitle: 'Response: 201 Created.',
    contactText: 'Your message goes straight to me. Fastest by email.',
    phoneLabel: 'Phone', cvLabel: 'CV', cvValue: 'Download PDF',
    footer: 'Built by Divank · Nuremberg / Munich',
    groups: ['Language', 'Frameworks', 'Database', 'Tools', 'Next up']
  }
};
const ITEMS = [['Java 21'], ['Spring Boot', 'Spring Web', 'Spring Data JPA', 'Bean Validation'], ['MySQL', 'Hibernate', 'SQL'], ['Git / GitHub', 'IntelliJ', 'Postman', 'DBeaver', 'Railway', 'Vercel'], ['JUnit 5', 'Mockito', 'Docker']];
const EPS = [
  { id: 'about', method: 'GET', path: '/about' },
  { id: 'projects', method: 'GET', path: '/projects' },
  { id: 'updates', method: 'GET', path: '/updates' },
  { id: 'skills', method: 'GET', path: '/skills' },
  { id: 'experience', method: 'GET', path: '/experience' },
  { id: 'education', method: 'GET', path: '/education' },
  { id: 'contact', method: 'POST', path: '/contact' }
];
const CRON = ['0 0 8 * * MON', '0 0 8 * * WED', '0 0 10 * * SUN', '0 0 19 * * SUN'];
const MSGS = ['New week! Your chore: Kitchen', 'Well done! Trash is finished', 'Last reminder: Bathroom is still open, the week ends today!', 'Still open this week: Ben (Bathroom)'];
const NSTYLE = 'display: flex; gap: 12px; align-items: flex-start; padding: 11px 13px; border-radius: 15px; background: #18202D; border: 1px solid #28334A; animation-delay: ';
const B = 'wg-putzplan', F = 'wg-putzplan-frontend';
const UPDATES = [
  [B, '08abd4e', '2026-12-26', 'Add weekly push scheduler'],
  [F, '5953cc6', '2026-12-26', "Add 'already in a WG' login"],
  [B, '7c949a9', '2026-12-26', 'Add get household by invite code, remove test endpoint'],
  [F, 'f466dde', '2026-12-26', 'add Ios webtags'],
  [B, 'cbccbdf', '2026-12-26', 'Add sendToFlatmate method'],
  [F, 'f97550b', '2026-12-26', 'Add push notifications'],
  [B, '272a9db', '2026-12-24', 'Configure web push sender with VAPID keys'],
  [B, 'd8e2459', '2026-12-24', 'Add PushController with subscribe endpoint'],
  [B, '67f18bc', '2026-12-24', 'Add PushService with subscribe method'],
  [B, 'af48bb7', '2026-12-24', 'Add PushSubscription entity and repository'],
  [B, '41c1ead', '2026-12-15', 'Prevent duplicate weekly plans: synchronized getPlan and unique constraint'],
  [B, '63d94f5', '2026-12-14', 'Add edit week feature and continue rotation from the previous week'],
  [F, 'c2e0cd7', '2026-12-14', 'Add edit week to the rotation page']
];
const BADGE = 'flex: none; padding: 2px 9px; border-radius: 6px; font-size: 12px; font-weight: 600; ';
function fmtDate(iso, t, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'de' ? d + '. ' + t.months[m - 1] + ' ' + y : t.months[m - 1] + ' ' + d + ', ' + y;
}
const MCOL = { GET: '#6EE7A0', POST: '#F2C46D' };
const PILL = 'min-height: 32px; min-width: 44px; padding: 0 12px; border: 0; border-radius: 999px; font: 600 13px Inter, sans-serif; cursor: pointer; ';
const TAB = 'min-height: 32px; padding: 0 14px; border: 0; border-radius: 7px; font: 600 13px Inter, sans-serif; cursor: pointer; ';
const IMG = 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: ';
const ON = 'background: #E8ECF3; color: #0B0F15';
const OFF = 'background: transparent; color: #AEB8C8';

function data(id, t, lang) {
  const de = lang === 'de';
  if (id === 'about') return { name: 'Divank Bhardwaj', study: t.vStudy, stack: ['Java', 'Spring Boot', 'MySQL'], location: 'Nürnberg / München', languages: de ? ['Deutsch (C1)', 'Englisch (C1)'] : ['German (C1)', 'English (C1)'], openToWork: true };
  if (id === 'projects') return [{ name: 'WG Putzplan', status: 'live', usedBy: de ? 'meine WG, jede Woche' : 'my flatmates, every week', backend: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Web Push'], frontend: de ? 'React + TypeScript, mit KI-Unterstützung' : 'React + TypeScript, built with AI support', timeline: t.steps.map((st) => ({ date: st[0], step: st[1] })), pushSchedule: CRON, links: { live: 'wg-putzplan-frontend.vercel.app', github: 'github.com/bdivank-rgb/wg-putzplan' } }];
  if (id === 'updates') return UPDATES.slice(0, 8).map(([repo, sha, date, msg]) => ({ repo, commit: sha, date, message: msg }));
  if (id === 'skills') return { language: ITEMS[0], frameworks: ITEMS[1], database: ITEMS[2], tools: ITEMS[3], nextUp: ITEMS[4] };
  if (id === 'education') return t.edu.map((e) => ({ period: e.when, degree: e.title, school: e.where }));
  if (id === 'experience') return [{ role: t.jobTitle, at: 'Lidl', city: 'Fürth', since: t.lidlSince, tasks: t.lidlPoints }, { role: t.shoeTitle, at: 'Shoe4You', period: t.shoeWhen, tasks: t.shoePoints }];
  return { status: 201, email: 'divankbhardwaj5@gmail.com', linkedin: 'linkedin.com/in/divank-bhardwaj-0783a542a', github: 'github.com/bdivank-rgb' };
}
const C = { key: 'color: #7CC8FF', str: 'color: #9EE0A8', lit: 'color: #F2C46D', p: 'color: #C3CBD8' };
function colorize(obj) {
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\b\d+(?:\.\d+)?\b/g;
  return JSON.stringify(obj, null, 2).split('\n').map((line, i) => {
    const segs = []; let last = 0; let m;
    re.lastIndex = 0;
    while ((m = re.exec(line))) {
      if (m.index > last) segs.push({ x: line.slice(last, m.index), c: C.p });
      if (m[1] && m[2]) { segs.push({ x: m[1], c: C.key }); segs.push({ x: m[2], c: C.p }); }
      else if (m[1]) segs.push({ x: m[1], c: C.str });
      else segs.push({ x: m[0], c: C.lit });
      last = re.lastIndex;
    }
    if (last < line.length) segs.push({ x: line.slice(last), c: C.p });
    if (!segs.length) segs.push({ x: ' ', c: C.p });
    return { segs, style: 'min-height: 1.75em; animation-delay: ' + Math.min(i * 0.025, 0.8).toFixed(3) + 's' };
  });
}

/* ---------- tiny template renderer ----------
   The markup lives in <template data-region="..."> blocks in index.html.
   {{path}} inserts a value, <sc-if value="{{x}}"> shows its content when x is true,
   <sc-for list="{{items}}" as="item"> repeats its content, onClick="{{fn}}" adds a click handler. */
var WHOLE = /^\{\{([^}]+)\}\}$/;
function lookup(scope, path) {
  path = path.trim();
  if (path === 'true') return true;
  if (path === 'false') return false;
  return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
}
function interp(str, scope) {
  return str.replace(/\{\{([^}]+)\}\}/g, function (_, p) { var v = lookup(scope, p); return v == null ? '' : String(v); });
}
function renderNodes(nodes, scope, out) { for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, out); }
function renderNode(n, scope, out) {
  if (n.nodeType === 3) { out.push(document.createTextNode(interp(n.nodeValue, scope))); return; }
  if (n.nodeType !== 1) return;
  var tag = n.localName;
  if (tag === 'sc-if') {
    var m = (n.getAttribute('value') || '').match(WHOLE);
    if (m && lookup(scope, m[1])) renderNodes(n.childNodes, scope, out);
    return;
  }
  if (tag === 'sc-for') {
    var lm = (n.getAttribute('list') || '').match(WHOLE);
    var list = (lm && lookup(scope, lm[1])) || [];
    var as = n.getAttribute('as');
    list.forEach(function (item, i) {
      var child = Object.create(scope); child[as] = item; child.$index = i;
      renderNodes(n.childNodes, child, out);
    });
    return;
  }
  var el = n.cloneNode(false);
  Array.prototype.slice.call(n.attributes).forEach(function (a) {
    var name = a.name, val = a.value;
    if (name.indexOf('hint-') === 0) { el.removeAttribute(name); return; }
    if (name.indexOf('on') === 0) {
      el.removeAttribute(name);
      var w = val.match(WHOLE); var fn = w && lookup(scope, w[1]);
      if (typeof fn === 'function') el.addEventListener(name.slice(2), fn);
      return;
    }
    if (val.indexOf('{{') !== -1) el.setAttribute(name, interp(val, scope));
  });
  var kids = []; renderNodes(n.childNodes, scope, kids);
  kids.forEach(function (k) { el.appendChild(k); });
  out.push(el);
}
var TPL = {};
document.querySelectorAll('template[data-region]').forEach(function (t) { TPL[t.getAttribute('data-region')] = t; });
function renderRegion(name, vals) {
  var host = document.getElementById('r-' + name);
  var out = []; renderNodes(TPL[name].content.childNodes, vals, out);
  host.replaceChildren.apply(host, out);
}

/* ---------- small state base class ---------- */
var REGIONS_FOR = {
  lang: ['header', 'hero', 'nav', 'req', 'flow', 'cbody', 'status', 'body', 'footer'],
  ep: ['nav', 'req', 'cbody', 'status', 'body'],
  loading: ['status', 'body'],
  ms: ['status'],
  view: ['status', 'body'],
  flow: ['flow'],
  updates: ['body']
};
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; this.mounted = false; }
  setState(patch) {
    var changed = Object.keys(patch).filter((k) => this.state[k] !== patch[k]);
    this.state = Object.assign({}, this.state, patch);
    if (this.mounted) this.update(changed);
  }
  update(changed) {
    var vals = this.renderVals();
    var regions = {};
    changed.forEach(function (k) { (REGIONS_FOR[k] || []).forEach(function (r) { regions[r] = true; }); });
    Object.keys(regions).forEach(function (r) { renderRegion(r, vals); });
    if (changed.indexOf('shot') !== -1 && !regions.body) this.updateShot(vals);
    if (regions.header) document.documentElement.lang = this.state.lang || this.props.startLang;
  }
  updateShot(vals) {
    var shot = this.state.shot || 'week';
    document.querySelectorAll('[data-shotimg]').forEach(function (img) { img.style.opacity = img.getAttribute('data-shotimg') === shot ? '1' : '0'; });
    document.querySelectorAll('[data-shottab]').forEach(function (b) {
      var on = b.getAttribute('data-shottab') === shot;
      b.setAttribute('style', TAB + (on ? ON : OFF));
      b.setAttribute('aria-selected', String(on));
    });
  }
  mount() {
    var vals = this.renderVals();
    Object.keys(TPL).forEach(function (r) { renderRegion(r, vals); });
    this.mounted = true;
    if (this.componentDidMount) this.componentDidMount();
  }
}

class Component extends DCLogic {
  componentDidMount() { this.go('about'); }
  componentWillUnmount() { clearTimeout(this.timer); }
  pulse() {
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const req = document.getElementById('flash-req'), res = document.getElementById('flash-res');
    if (req && req.animate) req.animate([{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], { duration: 1100, easing: 'ease-out' });
    if (res && res.animate) res.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 1400, delay: 550, easing: 'ease-out' });
  }
  go(id) {
    clearTimeout(this.timer);
    this.setState({ ep: id, loading: true, shot: 'week', flow: ((this.state && this.state.flow) || 0) + 1 });
    this.pulse();
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.timer = setTimeout(() => this.setState({ loading: false, ms: 18 + Math.floor(Math.random() * 40) }), reduce ? 0 : 900);
  }
  renderVals() {
    const s = this.state || {};
    const lang = s.lang || this.props.startLang || 'de';
    const t = TEXT[lang];
    const ep = s.ep || 'about';
    const view = s.view || 'preview';
    const loading = !!s.loading;
    const shot = s.shot || 'week';
    const cur = EPS.find((e) => e.id === ep);
    const done = !loading;
    const pv = (id) => done && view === 'preview' && ep === id;
    return {
      t, cur, loading, done,
      flowA: (s.flow || 0) % 2 === 0, flowB: (s.flow || 0) % 2 === 1,
      isDe: lang === 'de', isEn: lang === 'en',
      deStyle: PILL + (lang === 'de' ? ON : OFF), enStyle: PILL + (lang === 'en' ? ON : OFF),
      setDe: () => this.setState({ lang: 'de' }), setEn: () => this.setState({ lang: 'en' }),
      endpoints: EPS.map((e) => ({
        ...e,
        current: e.id === ep ? 'page' : 'false',
        pick: () => this.go(e.id),
        style: 'display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 0 12px; border-radius: 9px; border: 1px solid ' + (e.id === ep ? '#2E3B52' : 'transparent') + '; background: ' + (e.id === ep ? '#18202D' : 'transparent') + '; color: ' + (e.id === ep ? '#FFFFFF' : '#C3CBD8') + '; font: 500 14px JetBrains Mono, monospace; text-align: left; cursor: pointer',
        methodStyle: 'flex: none; width: 40px; font-size: 12px; font-weight: 600; color: ' + MCOL[e.method]
      })),
      reqMethodStyle: 'font-weight: 600; color: ' + MCOL[cur.method],
      send: () => this.go(ep),
      isContact: ep === 'contact',
      status: ep === 'contact' ? '201 Created' : '200 OK',
      ms: s.ms || 32,
      isPreview: view === 'preview', isJson: view === 'json',
      previewTab: TAB + (view === 'preview' ? ON : OFF), jsonTab: TAB + (view === 'json' ? ON : OFF),
      showPreview: () => this.setState({ view: 'preview' }), showJson: () => this.setState({ view: 'json' }),
      showJsonBody: done && view === 'json',
      jsonLines: colorize(data(ep, t, lang)),
      pvAbout: pv('about'), pvProjects: pv('projects'), pvSkills: pv('skills'), pvNotif: pv('notifications'), pvUpdates: pv('updates'),
      updateDays: [...new Set(UPDATES.map((u) => u[2]))].map((date) => ({
        label: fmtDate(date, t, lang),
        items: UPDATES.filter((u) => u[2] === date).map(([repo, sha, , msg]) => ({
          msg, sha,
          url: 'https://github.com/bdivank-rgb/' + repo + '/commit/' + sha,
          repoLabel: repo === B ? 'Backend' : 'Frontend',
          badge: BADGE + (repo === B ? 'background: #12263A; color: #9FD6FF' : 'background: #251A3A; color: #D7B8FF')
        }))
      })),
      schedule: CRON.map((cron, i) => ({ cron, who: t.when[i] + ' · ' + t.who[i] })),
      notifs: MSGS.map((text, i) => ({ text, when: t.when[i], style: NSTYLE + (0.3 + i * 0.4).toFixed(2) + 's' })), pvExperience: pv('experience'), pvEducation: pv('education'),
      goUpdates: () => this.go('updates'),
      latest: { msg: UPDATES[0][3], date: fmtDate(UPDATES[0][2], t, lang) },
      eduCards: t.edu.map((e, i) => ({
        ...e, note: t.eduNotes[i],
        style: 'animation-delay: ' + (0.06 + i * 0.08).toFixed(2) + 's; padding: 22px 24px; background: #0E131B; border: 1px solid #222C3D; border-radius: 14px',
        badge: 'flex: none; padding: 3px 10px; border-radius: 999px; font-size: 12.5px; font-weight: 600; ' + (i === 0 ? 'background: #12241A; color: #8FE3B0' : 'background: #161D29; color: #AEB8C8')
      })),
      langs: (lang === 'de' ? ['Deutsch', 'Englisch'] : ['German', 'English']).map((name, li) => ({
        name,
        segs: [0, 1, 2, 3, 4, 5].map((k) => 'display: block; height: 8px; border-radius: 3px; background: ' + (k < 5 ? '#7CC8FF' : '#222C3D') + '; animation-delay: ' + (0.25 + li * 0.15 + k * 0.07).toFixed(2) + 's')
      })),
      selfTaught: ['Spring Boot', 'REST-APIs', 'JPA / Hibernate', 'MySQL', 'Web Push', 'Git', 'Railway', 'Vercel'], pvContact: pv('contact'),
      goProjects: () => this.go('projects'), goContact: () => this.go('contact'),
      isWeek: shot === 'week', isRot: shot === 'rot',
      weekTab: TAB + (shot === 'week' ? ON : OFF), rotTab: TAB + (shot === 'rot' ? ON : OFF),
      showWeek: () => this.setState({ shot: 'week' }), showRot: () => this.setState({ shot: 'rot' }),
      weekImg: IMG + (shot === 'week' ? 1 : 0), rotImg: IMG + (shot === 'rot' ? 1 : 0),
      journey: t.steps.map((st, i) => ({
        date: st[0], title: st[1], text: st[2], isPush: i === 3,
        dot: 'position: absolute; left: -36px; top: 5px; width: 13px; height: 13px; border-radius: 50%; background: #10151E; border: 2px solid ' + (i === t.steps.length - 1 ? '#4A5872' : '#7CC8FF')
      })),
      skillGroups: t.groups.map((label, i) => ({ label, items: ITEMS[i] }))
    };
  }
}

/* ---------- live updates from GitHub ----------
   Loads the latest commits of both public repos. If GitHub can't be reached,
   the list above (UPDATES) stays as it is. */
function loadUpdates(app) {
  var CACHE = 'gh-updates-v1';
  function apply(list) {
    if (!list || !list.length) return;
    UPDATES.length = 0;
    list.forEach(function (u) { UPDATES.push(u); });
    app.setState({ updates: Date.now() });
  }
  try {
    var cached = JSON.parse(sessionStorage.getItem(CACHE) || 'null');
    if (cached && Date.now() - cached.at < 10 * 60 * 1000) { apply(cached.list); return; }
  } catch (e) { /* storage not available */ }
  var repos = [B, F];
  Promise.all(repos.map(function (repo) {
    return fetch('https://api.github.com/repos/bdivank-rgb/' + repo + '/commits?per_page=10', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (commits) {
        return commits.map(function (c) {
          var msg = String((c.commit && c.commit.message) || '').split('\n')[0].trim();
          var date = String((c.commit && c.commit.author && c.commit.author.date) || '').slice(0, 10);
          return [repo, String(c.sha || '').slice(0, 7), date, msg];
        });
      });
  })).then(function (lists) {
    var all = lists[0].concat(lists[1])
      .filter(function (u) { return u[2] && u[3] && !/^test/i.test(u[3]); })
      .sort(function (a, b) { return a[2] < b[2] ? 1 : a[2] > b[2] ? -1 : 0; })
      .slice(0, 13);
    try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), list: all })); } catch (e) { /* ignore */ }
    apply(all);
  }).catch(function () { /* keep the built-in list */ });
}

var startLang = (navigator.language || 'de').toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
var app = new Component({ startLang: startLang });
app.mount();
loadUpdates(app);
