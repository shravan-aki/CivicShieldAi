(function(){
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- icons ---------- */
const IC={
 home:"M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10",
 report:"M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a3 3 0 010 6M18 6a7 7 0 010 12",
 track:"M6 19a2 2 0 100-4 2 2 0 000 4zM18 9a2 2 0 100-4 2 2 0 000 4zM6 15V9a3 3 0 013-3h3M18 9v6a3 3 0 01-3 3h-3",
 schemes:"M4 9h16v11H4zM2 5h20v4H2zM12 5v15M12 5c-1.5-3-5-3-5 0M12 5c1.5-3 5-3 5 0",
 dashboard:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
 admin:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
 depts:"M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 10h.01M15 10h.01M12 10h.01",
 village:"M2 21h20M4 21v-8l5-4 5 4v8M8 21v-4h2v4M14 13l3.5-3 3.5 3v8M17 21v-3",
 lock:"M6 11h12v10H6zM8 11V8a4 4 0 018 0v3M12 15v2",
 eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
 bell:"M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 004 0",
 search:"M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
 mic:"M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3",
 camera:"M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 100-8 4 4 0 000 8z",
 pin:"M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
 check:"M5 12l5 5L20 7",
 alert:"M12 3l10 18H2L12 3zM12 10v5M12 18h.01",
 clock:"M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
 users:"M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 21a6 6 0 00-5-6",
 refresh:"M20 12a8 8 0 11-2.3-5.6M20 4v5h-5",
 arrow:"M5 12h14M13 6l6 6-6 6",
 ai:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
 doc:"M7 3h7l5 5v13H7zM14 3v5h5",
 star:"M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z",
 text:"M4 18L9 6l5 12M6 14h6M15 18l3-7 3 7M16 16h4",
 up:"M12 19V5M6 11l6-6 6 6",
 escalate:"M12 20V8M6 14l6-6 6 6M5 4h14",
 print:"M7 8V4h10v4M6 8h12v8h-3v4H9v-4H6zM9 15h6"
};
const ic=(n,s=20,cls="")=>`<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- language (every visible string in the interface) ---------- */
/* Odia and Hindi translations to be reviewed by a native speaker */
const T={
 en:{"grp.citizen":"Citizen","grp.gov":"Government","nav.home":"Home","nav.report":"Report a problem","nav.track":"Track complaints","nav.schemes":"Find schemes","nav.dashboard":"Area overview","nav.admin":"Complaints","nav.depts":"Departments","short.home":"Home","short.report":"Report","short.track":"Track","short.schemes":"Schemes","short.gov":"Officials","home.hello":"Namaskar, Prakash","report.title":"Report a problem","track.title":"Track your complaints","schemes.title":"Schemes you may qualify for","btn.analyse":"Check with AI","btn.speak":"Speak","btn.file":"Submit complaint","tool.big":"Larger text","tool.small":"Normal text","tool.reset":"Reset demo data","short.dashboard":"Overview","short.admin":"Complaints","short.depts":"Departments","login.title":"Sign in","login.sub":"One sign-in for citizens, Gram Panchayats and the BMC.","login.citizen":"Citizen","login.gp":"Gram Panchayat","login.nn":"Municipal Corp.","login.phone":"Mobile number","login.send":"Send OTP","login.verify":"Verify and sign in","login.guest":"Continue as guest","login.signin":"Sign in"},
 hi:{"grp.citizen":"नागरिक","grp.gov":"सरकार","nav.home":"होम","nav.report":"समस्या दर्ज करें","nav.track":"शिकायत की स्थिति","nav.schemes":"योजनाएँ खोजें","nav.dashboard":"क्षेत्र का हाल","nav.admin":"शिकायतें","nav.depts":"विभाग","short.home":"होम","short.report":"दर्ज करें","short.track":"स्थिति","short.schemes":"योजनाएँ","short.gov":"अधिकारी","home.hello":"नमस्ते, रमेश","report.title":"समस्या दर्ज करें","track.title":"अपनी शिकायतों की स्थिति देखें","schemes.title":"आपके लिए संभावित योजनाएँ","btn.analyse":"AI से जाँचें","btn.speak":"बोलें","btn.file":"शिकायत दर्ज करें","tool.big":"बड़े अक्षर","tool.small":"सामान्य अक्षर","tool.reset":"डेमो रीसेट करें","short.dashboard":"अवलोकन","short.admin":"शिकायतें","short.depts":"विभाग","login.title":"साइन इन करें","login.sub":"नागरिकों, ग्राम पंचायतों और नगर निगम के लिए एक ही साइन-इन।","login.citizen":"नागरिक","login.gp":"ग्राम पंचायत","login.nn":"नगर निगम","login.phone":"मोबाइल नंबर","login.send":"OTP भेजें","login.verify":"सत्यापित करें और साइन इन करें","login.guest":"अतिथि के रूप में जारी रखें","login.signin":"साइन इन करें"},
 or:{"grp.citizen":"ନାଗରିକ","grp.gov":"ସରକାର","nav.home":"ମୂଳପୃଷ୍ଠା","nav.report":"ସମସ୍ୟା ଜଣାନ୍ତୁ","nav.track":"ଅଭିଯୋଗର ସ୍ଥିତି","nav.schemes":"ଯୋଜନା ଖୋଜନ୍ତୁ","nav.dashboard":"ସହରର ସ୍ଥିତି","nav.admin":"ଅଭିଯୋଗ","nav.depts":"ବିଭାଗ","short.home":"ମୂଳ","short.report":"ଜଣାନ୍ତୁ","short.track":"ସ୍ଥିତି","short.schemes":"ଯୋଜନା","short.gov":"ଅଧିକାରୀ","home.hello":"ନମସ୍କାର, ରମେଶ","report.title":"ନାଗରିକ ସମସ୍ୟା ଜଣାନ୍ତୁ","track.title":"ଆପଣଙ୍କ ଅଭିଯୋଗର ସ୍ଥିତି","schemes.title":"ଆପଣଙ୍କ ପାଇଁ ସମ୍ଭାବ୍ୟ ଯୋଜନା","btn.analyse":"AI ଦ୍ୱାରା ଯାଞ୍ଚ କରନ୍ତୁ","btn.speak":"କୁହନ୍ତୁ","btn.file":"ଅଭିଯୋଗ ଦାଖଲ କରନ୍ତୁ","tool.big":"ବଡ଼ ଅକ୍ଷର","tool.small":"ସାଧାରଣ ଅକ୍ଷର","tool.reset":"ଡେମୋ ରିସେଟ୍","short.dashboard":"ସାରାଂଶ","short.admin":"ଅଭିଯୋଗ","short.depts":"ବିଭାଗ","login.title":"CivicShield ରେ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ","login.sub":"ଆପଣ କିପରି ବ୍ୟବହାର କରିବେ ବାଛନ୍ତୁ।","login.citizen":"ନାଗରିକ","login.gp":"ଗ୍ରାମ ପଞ୍ଚାୟତ","login.nn":"ପୌର ନିଗମ","login.phone":"ମୋବାଇଲ୍ ନମ୍ବର","login.send":"OTP ପଠାନ୍ତୁ","login.verify":"ଯାଞ୍ଚ କରି ସାଇନ୍ ଇନ୍ କରନ୍ତୁ","login.guest":"ଅତିଥି ଭାବେ ଆଗକୁ ବଢ଼ନ୍ତୁ","login.signin":"ସାଇନ୍ ଇନ୍"}
};

/* ---------- the full dictionary: every user-visible string ----------
   Odia and Hindi translations to be reviewed by a native speaker. */
Object.assign(T.en,{
"app.tagline":"Civic intelligence · welfare access",
"sub.home":"Your civic and welfare summary","sub.report":"Takes under a minute","sub.track":"Live status of your complaints","sub.schemes":"Eligibility check with reasons","sub.dashboard":"Hotspots, forecasts and community needs","sub.admin":"Every complaint in one register","sub.depts":"Speed, service targets and citizen ratings",
/* problem categories */
"cat.waste.label":"Waste management","cat.waste.dept":"BMC · Sanitation","cat.waste.act":"Schedule a sanitation inspection and a garbage-lifting drive; audit the collection route for missed pickups.","cat.waste.gist":"Garbage not being collected","cat.waste.need":"Sanitation",
"cat.roads.label":"Roads","cat.roads.dept":"BMC · Engineering (Roads)","cat.roads.act":"Send a road inspector; barricade and patch hazardous potholes within 48 hours.","cat.roads.gist":"Road damage or pothole","cat.roads.need":"Roads",
"cat.water.label":"Water supply","cat.water.dept":"WATCO (Water Corporation of Odisha)","cat.water.act":"Dispatch a leak-detection crew and check pressure on the feeder line.","cat.water.gist":"Water leakage or supply problem","cat.water.need":"Water supply",
"cat.light.label":"Street lighting","cat.light.dept":"BMC · Street lighting","cat.light.act":"Inspect the lighting circuit and replace failed fixtures, starting with routes used after dark.","cat.light.gist":"Streetlights not working","cat.light.need":"Streetlights",
"cat.drain.label":"Drainage","cat.drain.dept":"BMC · Drainage","cat.drain.act":"Desilt blocked drains and check outfalls before the next rain.","cat.drain.gist":"Drain blocked or overflowing","cat.drain.need":"Drainage",
"gdept.waste":"Gram Panchayat · Sanitation","gdept.roads":"Rural Works / PMGSY · Rural roads","gdept.water":"RWSS · Rural Water Supply & Sanitation","gdept.light":"Gram Panchayat · Street lighting","gdept.drain":"Gram Panchayat · Drainage",
/* lifecycle */
"step.0":"Received","step.1":"Assigned","step.2":"Inspection","step.3":"Work in progress","step.4":"Resolved","step.5":"Confirmed",
"stepNote.0":"Logged","stepNote.1":"Assigned to department","stepNote.2":"Field inspection done","stepNote.3":"Repair crew at site","stepNote.4":"Marked resolved by department","stepNote.5":"Citizen confirmed the fix",
/* history notes written by the server and the demo seed, rendered through this dictionary */
"note.loggedVia":"Logged via {source}","note.assigned":"Assigned to {dept}","note.escMissed":"Auto-escalated to Zonal Officer: service target missed","note.escEmerg":"Auto-escalated to the Zonal Officer: emergency not reached within {h} hours","note.emergConfirmed":"Emergency confirmed by {by}","note.movedUp":"Moved to the emergency queue by {by}","note.movedDown":"Marked as emergency by the resident; moved to the normal queue by {by}","note.checkedNotEmerg":"Checked by {by}: not an emergency","note.photoMatch":"Photo matches the complaint, checked by {by}","note.photoNoMatch":"Photo may not match the complaint, checked by {by}","note.filedTogether":"Filed together with {refs} as problems named in one report","note.linkedWo":"Linked to work order {id} for the same problem in this ward","note.metoo":"Another resident confirmed the same problem","note.woCovers":"{step} · work order {id} covers {n} complaints",
"src.web":"Web portal","src.mobile":"Mobile app","src.whatsapp":"WhatsApp","src.ivr":"IVR phone call","src.csc":"CSC kiosk","src.voice":"Voice (web)",
/* hazards and the office they are routed to */
"haz.wire.label":"Live / fallen electric wire or sparking pole","haz.wire.office":"TPCODL (power company) + BMC Street lighting",
"haz.manhole.label":"Open manhole","haz.manhole.office":"BMC Drainage",
"haz.flood.label":"Flood water entering homes","haz.flood.officeGp":"Gram Panchayat Disaster cell","haz.flood.officeNn":"BMC Disaster cell",
"haz.tree.label":"Fallen tree","haz.tree.officeGp":"Gram Panchayat Disaster cell","haz.tree.officeNn":"BMC Parks · Disaster cell",
/* severity cues */
"cue.0":"foul smell reported","cue.1":"an accident is mentioned","cue.2":"children or a school are affected","cue.3":"mosquito or disease risk mentioned","cue.4":"a safety concern is raised","cue.5":"vulnerable people are affected","cue.6":"flooding reported","cue.7":"storm damage reported",
"lvl.high":"High","lvl.medium":"Medium","lvl.normal":"Normal","trend.rising":"rising","trend.falling":"falling","trend.steady":"steady",
/* priority factors */
"fac.residents":"Residents reporting","fac.growth":"Growth trend","fac.age":"Unresolved age","fac.severity":"Severity signals",
"fac.residents.why":"{n} resident report(s) in 7 days, counting “me too” (3 points each, max 35)",
"fac.growth.this":"{last7} this week vs {prev7} the week before ({sign}{pct}%)","fac.growth.none":"None the week before; {last7} this week",
"fac.age.why":"Oldest open complaint is {n} day(s) old (2 points per day)","fac.age.none":"No open complaints",
"fac.severity.why":"{pct}% of recent complaints mention health, safety or vulnerable people",
/* quick report chips + storm mode */
"quick.0":"Tree fallen","quick.0.text":"A fallen tree is blocking the road.",
"quick.1":"Water entering home","quick.1.text":"Flood water is entering our home.",
"quick.2":"Wire down","quick.2.text":"An electric wire is down and a pole is sparking. Danger of shock.",
"quick.3":"Road blocked","quick.3.text":"The road is blocked and vehicles cannot pass.",
"storm.bannerTitle":"Cyclone / flood mode is on — safety guidance",
"storm.tips":"Stay indoors and away from windows. Never touch a fallen wire, pole or tree — for the power company call 1912, for any danger to life call 112. Move to higher ground if water is rising, and drink only covered or boiled water.",
"storm.switchTitle":"Cyclone / flood mode",
"storm.on":"On · 2-hour crew target · safety banner for every user · quick report buttons · storm layer on the map.",
"storm.off":"Off · normal 4-hour emergency crew target.",
"storm.turnOn":"Turn on","storm.turnOff":"Turn off","storm.damageMark":"Storm damage",
"toast.cycloneFail":"Could not change Cyclone / flood mode","toast.cycloneOn":"Cyclone / flood mode is ON — emergency crew target is now 2 hours","toast.cycloneOff":"Cyclone / flood mode is off — emergency crew target is back to 4 hours","toast.serverUnreachable":"Could not reach the server",
/* AI understanding line on the report form */
"detect.typing":"We'll work out the type of problem and the right office as you type.",
"detect.looksLike":"Looks like {cats}, handled by {dept}.","detect.unknown":"We couldn't tell the type of problem.","detect.separate":"That reads like {n} separate problems.",
"detect.notRight":"Not right?","detect.chooseOne":"Choose one:","detect.auto":"Auto: {label}","detect.choose":"Choose…",
/* home */
"home.guest":"Guest","home.guestTitle":"You're browsing as a guest","home.guestBody":"You can report problems in {area}. Sign in with your mobile number to keep your complaints and get SMS updates.",
"home.mobile":"Mobile","home.verified":"Verified","home.yourArea":"Your area","home.handledBy":"Handled by","home.citizenId":"Citizen ID","home.notAdded":"Not added","home.cityBody":"Bhubaneswar Municipal Corporation",
"home.statFiled":"complaints filed","home.statProgress":"in progress","home.statFixed":"fixed",
"home.areaMap":"Your area on the map","home.openProblems":"{n} open problem(s)","home.problemsNow":"Problems in your area right now","home.openCount":"{n} open","home.noOpen":"No open problems reported in your area.",
"home.workByGp":"Work by the Gram Panchayat in your area","home.workByBmc":"Work by the BMC in your area",
"home.yourComplaints":"Your complaints","home.seeAll":"See all","home.thNumber":"Number","home.thProblem":"Problem","home.thFiled":"Filed","home.thFixTarget":"Fix target","home.thStatus":"Status","home.demoNote":"Demo data for the prototype.",
"works.completed":"Completed","works.inProgress":"In progress","works.planned":"Planned","works.workOrderOpened":"work order opened","works.fixed":"fixed","works.handledTogether":"{n} complaints handled together",
"works.routineTitle":"Routine cleaning drive","works.routineBody":"Main lanes swept and cleared.",
"ago.in":"in {n} day(s)","ago.ago":"{n} day(s) ago","ago.today":"today",
/* report form */
"report.step1":"1 · Describe","report.step2":"2 · Check and submit","report.langQ":"Which language will you write in?","report.whatProblem":"What's the problem?","report.describeAria":"Describe the problem",
"report.quickLabel":"Cyclone / flood quick report:","report.samplesLabel":"Not sure what to write? Tap an example:",
"report.addPhoto":"Add a photo","report.photoHelp":"A clear photo helps the field team find and fix it faster.","report.photoErr":"Please choose a photo (JPG or PNG).","report.photoTooBig":"That photo is over {mb} MB. Please choose a smaller one.","report.photoWorking":"Optimising the photo…","report.attached":"{name} attached","report.remove":"Remove",
"report.landmark":"Nearby landmark","report.optional":"(optional)","report.landmarkPh":"e.g. opposite the primary school gate",
"report.emergTitle":"This is an emergency","report.emergHelp":"Danger to life or property right now, like a live wire, an open manhole, fire or flooding. AI checks every complaint and moves it to the right queue, even if you don't tick this.",
"report.anon":"Hide my phone number from officials","report.whereQ":"Where exactly is it?","report.continue":"Continue to review",
/* privacy consent */
"consent.onboard":"I agree that CivicShield AI may use my mobile number, my location and any photo I add to record and fix my complaints, that officials of the handling department (and no one else) may see them, and that they are kept for 12 months.",
"consent.file":"I agree that CivicShield AI may use my mobile number, my location and any photo I add to record and fix this complaint, that officials of the handling department (and no one else) may see them, and that they are kept for 12 months.",
"consent.read":"Read the full privacy notice","consent.required":"Please tick the consent box to continue.",
"report.intro":"Tell us what's wrong in {area}. Complaints can only be placed inside your own area, so they reach the right office.",
"report.useLocation":"Use my location","report.finding":"Finding you…","report.maphelp":"Tap the map to drop a pin on the exact spot, or use your phone's location. Drag the pin to adjust. The dashed circle is {area}.","report.noPin":"No pin yet",
"report.describeFirst":"Describe the problem in a sentence or two first.","report.placePin":"Place a pin on the map where the problem is.","report.reading":" Reading the complaint…","report.checking":" Checking how urgent it is…","report.chooseType":"Choose the type of problem under the description.",
"report.outside":"That spot is about {d} outside {area}. You can only report problems inside your own area; other areas have their own office.","report.inside":"Inside {area}",
"report.noLocation":"Location isn't available here. Tap the map to place the pin.","report.permissionOff":"Location permission is off for this page.","report.noGeo":"Couldn't get your location.","report.tapInstead":"Tap the map to place the pin instead.",
/* review */
"review.check":"Check your complaint","review.emergency":"Emergency","review.priority":"{label} priority",
"review.movedUp":"Moved to the emergency queue","review.emergencyConfirmed":"Emergency confirmed","review.movedUpBody":"You didn't mark this as an emergency, but it looks like one. ","review.crewWithin":"A crew should reach the spot within {h} hours.","review.routedHazard":"Routed by hazard ({hazard}) to {office}.","review.decidedBy":"Decided by {by}",
"review.movedDown":"Moved to the normal queue","review.movedDownBody":"You marked this as an emergency, but it doesn't look like immediate danger. {reason} It still goes to {dept} with the usual fix target. If someone is in danger right now, call 112.",
"review.youWrote":"You wrote ({lang})","review.sentAs":"Sent to the office as","review.odiaNote":"Odia support is new. A ward staff member checks the translation.",
"review.splitTitle":"This reads like {n} separate problems","review.splitBody":"The report mentions {cats}. Each department works on its own problem, so you can file them as {n} complaints linked to each other.","review.fileLinked":"File as {n} linked complaints",
"review.kvArea":"Area","review.kvType":"Problem type","review.kvGoesTo":"Goes to","review.kvTarget":"Fix target","review.kvLandmark":"Landmark","review.kvNumber":"Your number","review.routedTag":"· routed by hazard","review.within":"within {d}",
"review.hidden":"Hidden from officials","review.shownPartly":"Shown partly to officials","review.noPhoto":"No photo added.","review.goBackAdd":"Go back to add one",
"review.nearTitle":"{n} resident(s) already reported this {m} m away","review.metoo":"Add my voice to {ref} instead","review.whyPriority":"Why this priority?","review.scoredWith":"Scored with other recent {label} reports in {area}.","review.edit":"← Edit","review.location":"Location","review.seePin":"The ward office and field team will see this exact pin.",
"call.112":"112 · Emergency","call.1912":"1912 · Electricity","call.108":"108 · Ambulance",
/* done */
"done.following":"You're now following {ref}","done.submitted":"Complaint submitted","done.metooBody":"{n} residents have reported this, which raises its priority.","done.refBody":"Your complaint number is {ref}. We've sent it by SMS too.",
"done.linkedBody":"Filed as {n} linked complaints — {refs}. Each department now has its own ticket, and they are linked to each other.",
"done.emergBody":"It's in the emergency queue, routed to {office}. A crew should reach the spot within {h} hours. If someone is in danger right now, call 112.",
"done.withinDay":"Within a day","done.assign":"The {area} office assigns it to {dept}.","done.target":"By {d}","done.targetBody":"Target date for the fix.","done.whenFixed":"When it's fixed","done.whenFixedBody":"You'll be asked to confirm and rate the work.","done.track":"Track this complaint","done.another":"Report another problem",
"toast.updateFail":"Could not update {ref}","toast.metooFail":"Could not add your voice","toast.submitFail":"Could not submit the complaint. Please try again.","toast.refreshFail":"Submitted, but the list did not refresh","toast.submitted":"Complaint {ref} submitted","toast.submittedN":"{n} linked complaints submitted","toast.metooAdded":"Added your voice to {ref}","toast.advanceFail":"Could not advance the work order","toast.advance":"{id}: {n} complaints in {area} moved to {step}","toast.loadFail":"Could not load complaints from the server",
/* voice */
"voice.speak":"Speak","voice.stop":"Stop","voice.listening":"Listening… speak now","voice.micOff":"Microphone is off for this page. You can type instead.","voice.stopped":"Voice input stopped. You can type instead.","voice.unavailable":"Voice input isn't available in this browser. Please type instead.","voice.notOffered":"Voice isn't offered for this language here. Please type.","voice.cantStart":"Couldn't start voice input. Please type instead.",
/* shell, notifications, search */
"notif.title":"Updates on your complaints","notif.markRead":"Mark all read","notif.empty":"No updates yet. You'll be notified here, and by SMS, when an official moves one of your complaints.","search.ph":"Search complaint no. or place","search.aria":"Search complaint number or place",
"toast.signedOut":"Signed out","toast.signedIn":"Signed in as {name}","toast.guestContinue":"Continuing as a guest","toast.demoResetOff":"Demo reset is off","toast.demoResetDone":"Demo data reset","toast.resetFail":"Could not reset the demo data",
"ai.checking":"Checking AI…","ai.connected":"Claude AI connected","ai.offline":"AI offline — rule-based backup","ai.connectedTitle":"Emergency triage, duplicate merging and complaint summaries are decided by Claude AI.","ai.offlineTitle":"The server has no Claude key right now, so the built-in safety check decides.",
"map.fail":"The map couldn't load. Check your connection and reload.","map.noTile":"Map detail not available for this zoom","map.loading":"Loading map…","map.satellite":"Satellite","map.street":"Street map","map.openOsm":"Open in OpenStreetMap ↗","map.landmark":"Landmark:","tl.escalated":"Escalated",
/* sign-in */
"login.badge":"BMC · Gram Panchayat · Citizens","login.hero1":"Your City, Our Care","login.hero2":"A Cleaner Bhubaneswar","login.heroSub":"Report a problem in your own language, follow it until it's fixed, and find the welfare schemes you qualify for.",
"login.navSignin":"Sign in","login.citizenSub":"Report & track","login.gpSub":"Village areas","login.nnSub":"BMC wards","login.or":"or","login.gpGuest":"Continue as guest (Gram Panchayat)","login.nnGuest":"Continue as guest (Municipal Corporation)",
"login.help":"First time? Verifying your number creates your account. Guests can report and track by complaint number.","login.changeNumber":"← Change number","login.enterCode":"Enter the 6-digit code sent to ","login.demoCode":"Demo code","login.demoHint":". In the real app it arrives by SMS.","login.fill":"Fill it in",
"login.welcome":"Welcome!","login.onboardIntro":"Tell us your name and area so your complaints reach the right office.","login.name":"Your name","login.namePh":"e.g. Ananya Das","login.area":"Your area","login.chooseArea":"Choose your area…",
"login.gpId":"Panchayat ID","login.empId":"Employee ID","login.password":"Password","login.passwordPh":"Password","login.showPw":"Show password","login.hidePw":"Hide password","login.forgot":"Forgot password?",
"login.forgotMsg":"Ask your block or BMC IT administrator to reset it. For security, officials can't reset passwords from this screen.","login.showDemo":"Show demo accounts","login.demoIntro":"Demo credentials (shown only while DEMO_MODE is on):",
"login.demoCitizen":"Citizen — any 10-digit mobile number; the code appears on screen.","login.demoGp":"Gram Panchayat — ","login.demoBmc":"BMC zonal officer — ","login.demoAdmin":"BMC Commissioner — ","login.demoPw":"Password for every official account — ",
"login.legal":"Prototype for HIMOVATION 2026 · not an official government service. Accounts are demo data only; do not use real personal details.",
"err.phone":"Enter a 10-digit mobile number starting with 6, 7, 8 or 9.","err.sendFail":"Could not send the code. Try again.","err.server":"Could not reach the server. Check your connection.","err.otpAll":"Enter all 6 digits of the code.","err.otpWrong":"That code doesn't match. Check the SMS and try again.","err.name":"Please enter your name.","err.area":"Please choose your area.","err.createFail":"Could not create your account. Try again.","err.officialGp":"Enter your Panchayat ID and password.","err.officialNn":"Enter your employee ID and password.","err.creds":"ID or password is incorrect.",
"toast.demoShown":"Demo code shown on screen","toast.smsSent":"Code sent by SMS","login.resendPrompt":"Didn't get it?","login.resendBtn":"Send a new code","login.resendIn":"You can ask for a new code in {s}s","toast.newCode":"New code sent","toast.newCodeFail":"Could not send a new code","toast.almost":"Almost there — tell us your name and area","toast.guestFail":"Could not continue as guest","login.otpDigit":"Digit {n}",
/* track */
"track.eyebrow":"Citizen panel","track.intro":"See who is handling each complaint, when it is due, and what happens next. Confirm the fix, rate the service, or escalate if it's late.",
"track.byNo":"Track by complaint number","track.refPh":"e.g. BBS/BMC/2026/004817","track.go":"Track","track.yours":"Your complaints (sample)","track.late":"late",
"track.emptyEyebrow":"Nothing to track yet","track.emptyTitle":"No complaints on this device","track.emptyBody":"Enter the complaint number from your SMS above, or report a new problem.","track.notFoundEyebrow":"Not found","track.notFoundBody":"No complaint has the number {ref}. Check the number on your SMS; it looks like BBS/BMC/2026/004817.",
"track.complaint":"Complaint",
"track.next.0":"The ward office assigns it to {dept}, usually within a day.","track.next.1":"An inspector visits the site to check the problem.","track.next.2":"A repair crew is scheduled.","track.next.3":"The crew is working on it. You'll get an SMS when it's done.","track.next.4":"The department says it's fixed. Is it?","track.next.5":"Closed. Thank you for confirming.",
"track.lateTitle":"This is {d} past its service target","track.escalated":"It has been escalated to the Zonal Officer.","track.canEscalate":"You can escalate it to the Zonal Officer.","track.escalate":"Escalate","track.whatNext":"What happens next",
"track.fixedYes":"Yes, it's fixed","track.fixedNo":"No, still a problem","track.yourRating":"Your rating","track.stars":"Rate {n} stars","track.howService":"How was the service?","track.logged":"Logged","track.channel":"Channel","track.department":"Department","track.serviceTarget":"Service target",
"track.neighbours":"{n} neighbour(s) reported the same. ","track.grouped":"Grouped with {n} similar complaint(s) {wo}, so they're fixed together.","track.underWo":"under work order {id}","track.updates":"Updates","track.demoNote":"Demo: move this complaint in Government › Complaints, then come back here or open the bell.",
"toast.confirmed":"Thanks. Please rate the service.","toast.reopened":"Reopened and sent back to the department","toast.escalated":"{ref} escalated to the Zonal Officer","toast.rated":"Thanks for rating {n} out of 5",
/* schemes */
"schemes.eyebrow":"SchemeSense","schemes.intro":"You choose what to share. Nothing is inferred from complaints. Each result shows which conditions look met, which are not, and which an official must verify.","schemes.sampleTitle":"Sample profile loaded","schemes.sampleBody":"Prakash, 34, daily-wage worker in Saheed Nagar. Change any field and results update instantly.",
"schemes.state":"State","schemes.odisha":"Odisha","schemes.otherState":"Another state","schemes.residence":"Residence","schemes.urban":"Urban","schemes.rural":"Rural","schemes.ward":"Ward","schemes.age":"Age","schemes.gender":"Gender","schemes.male":"Male","schemes.female":"Female","schemes.other":"Other","schemes.family":"Family members",
"schemes.occ":"Main occupation","schemes.occDaily":"Daily-wage / construction worker","schemes.occVendor":"Street vendor","schemes.occFarmer":"Farmer / cultivator","schemes.occHomemaker":"Homemaker","schemes.occStudent":"Student","schemes.occSalaried":"Salaried (formal job)","schemes.occOther":"Other informal work",
"schemes.income":"Monthly household income (₹)","schemes.house":"Housing","schemes.houseKutcha":"Kutcha / semi-pucca house","schemes.houseNone":"No house of our own","schemes.housePucca":"Pucca house","schemes.household":"About your household",
"schemes.cBank":"Has a bank account","schemes.cLpg":"Has an LPG connection","schemes.cLand":"Owns farm land","schemes.cKids":"Children in school/college","schemes.cEpfo":"Covered by EPFO / ESIC / NPS","schemes.cTax":"Pays income tax",
"schemes.docsLegend":"Documents you already have","schemes.consent":"Count this search anonymously in my ward's statistics","schemes.filterAria":"Filter by type",
"schemes.allMatches":"All matches","schemes.likely":"{n} likely","schemes.toVerify":"{n} to verify","schemes.notMatch":"{n} not a match now","schemes.checklist":"Your document checklist","schemes.ready":"{have} of {total} ready","schemes.youHave":"· you have this","schemes.getFrom":"Get it from: {where}",
"schemes.likelyMatch":"Likely match","schemes.needsVerify":"Needs verification","schemes.benefit":"Benefit:","schemes.documentsReady":"Documents ready","schemes.allReady":"All ready","schemes.stillNeeded":"Still needed: {list}","schemes.howApply":"How to apply:","schemes.officialSite":"Official site ↗",
"schemes.noMatches":"No matching schemes in this group.","schemes.whyNo":"Why {n} schemes don't match right now","schemes.note":"Results are guidance from simplified rules, not a decision. Ujjwala is applied for by a woman of the household; switch gender to check for a family member.","scheme.sdrf.how":"Report the damage to the Tahasil or Block office within the notified window; a revenue officer inspects the house.",
"scheme.cat.all":"All","scheme.cat.Housing":"Housing","scheme.cat.Livelihood":"Livelihood","scheme.cat.Health":"Health","scheme.cat.Women & family":"Women & family","scheme.cat.Insurance":"Insurance","scheme.cat.Education":"Education",
"docs.aadhaar":"Aadhaar","docs.bank":"Bank passbook","docs.ration":"Ration card","docs.income":"Income certificate","docs.residence":"Residence proof","docs.photo":"Passport photo","docs.land":"Land record (RoR)","docs.vending":"Vending certificate","docs.student":"Student ID / marksheet",
"where.aadhaar":"Aadhaar Seva Kendra or enrolment centre","where.bank":"Any bank branch or India Post Payments Bank","where.ration":"Food & civil supplies office","where.income":"Tehsil office or the state e-District portal","where.residence":"Tehsil office or the state e-District portal","where.photo":"Any photo studio","where.land":"Tehsil office or the state land records portal","where.vending":"Urban local body (Town Vending Committee)","where.student":"Your school or college office",
/* admin */
"admin.title":"Complaint control room","admin.kpiOpen":"Open right now","admin.kpiEmerg":"Open emergencies","admin.kpiPast":"Past service target","admin.kpiMerged":"Duplicate reports merged","admin.emergencyQueue":"Emergency queue","admin.emergencyPill":"{n} open · crew target {h} h","admin.cycloneSuffix":" · cyclone mode",
"admin.emergencyHelp":"AI reads every complaint. Real emergencies come here even if the resident didn't mark them, routed to the right crew; false alarms go back to the normal queue.","admin.noEmerg":"No open emergencies right now.","admin.crewSent":"Crew sent","admin.resolved":"Resolved","admin.details":"Details","admin.aiMoved":"AI moved here","admin.escalatedZonal":"Escalated to zonal officer","admin.routedTo":"Routed to {office}","admin.byOfficer":"moved by an officer","admin.downSummary":"{n} marked as emergency by residents, moved to the normal queue by AI","admin.makeEmergency":"Make it an emergency",
"admin.sourcesTitle":"Where complaints come from","admin.byChannel":"By channel","admin.busiestWards":"Busiest wards","admin.openSuffix":"{n} open","admin.sameTitle":"Same problem, same area","admin.sameSub":"Two or more open complaints about the same issue in one ward. Fix each group as one work order.","admin.register":"Complaint register","admin.pick":"Pick a complaint to see its details.",
"admin.search":"Search","admin.ward":"Ward","admin.category":"Category","admin.status":"Status","admin.channel":"Channel","admin.overdue":"Overdue","admin.merge":"Merge duplicate reports","admin.searchPh":"Number, text or place","admin.selected":"{n} selected","admin.moveTo":"Move to","admin.apply":"Apply",
"admin.thNo":"No.","admin.thLogged":"Logged","admin.thWard":"Ward · location","admin.thCategory":"Category","admin.thChannel":"Channel","admin.thReports":"Reports","admin.thDue":"Due","admin.thStatus":"Status","admin.selectAll":"Select all shown","admin.noMatch":"No complaints match these filters.",
"admin.mergedTag":"+{n} merged","admin.emergencyTag":"Emergency","admin.issues":"{n} issue(s) · {m} duplicate report(s) merged","admin.complaints":"{n} complaint(s)","admin.detailsEyebrow":"Complaint details","admin.inEnglish":"In English:","admin.photoAttached":"Photo attached by citizen","admin.photoMatches":"Photo matches the complaint","admin.photoMismatch":"Photo may not match","admin.checkedBy":"checked by {by}",
"admin.logged":"Logged","admin.channelL":"Channel","admin.wardL":"Ward","admin.locationL":"Location","admin.departmentL":"Department","admin.targetL":"Service target","admin.reporterL":"Reporter","admin.residentsL":"Residents","admin.openSame":"{n} open complaints about {cat} in this ward, likely the same problem.","admin.resolveAll":"Resolve all {n} together","admin.changeStatus":"Change status","admin.update":"Update","admin.pinned":"Pinned location","admin.writtenIn":"Written in {lang}","admin.history":"History",
"admin.groupedBy":"Grouped by place, type and time.","admin.groupChecked":"Group checked by Claude AI.","admin.mergeIdle":"Grouped by place, type and time. Claude AI is reading each group…","admin.mergeDone":"Checked by Claude AI: {groups} group(s) read{extra}.","admin.mergeDoneExtra":", {n} report(s) split out as a different problem","admin.mergeDoneRest":", all confirmed as the same problem","admin.mergeRules":"Checked by the built-in rules: {groups} group(s) read{extra}.","admin.mergeUnavailable":"Claude AI isn't available in this view, so reports are grouped by place, type and time only.","admin.mergeFailed":"Claude AI didn't answer, so reports are grouped by place, type and time only.","admin.recheck":"Check again","admin.firstReport":"first report","admin.splitOut":"Split out","admin.reportsMerged":"{n} reports merged into one issue · {m} residents","admin.changingUpdates":" Changing the status below updates all {n}.","admin.emergencyCard":"Emergency · crew target {h} hours","admin.cycloneTag":" (cyclone mode)","admin.movedDown":"Marked as emergency by the resident; moved to the normal queue. {reason}","admin.noClusters":"No clusters above 45. All wards are routine.","admin.allResolved":"All resolved","admin.moveAll":"Move all {n} → {step}","admin.furthestBehind":"Furthest behind: {step}","admin.workOrderTag":"Work order {id} · ","admin.residents":"{n} residents","admin.openCount":"{n} open · {m} residents","admin.noRepeats":"No repeated open problems right now.","admin.moveAllTo":"Move all to {step}",
/* dashboard */
"dash.eyebrow":"Government · overview","dash.title":"Community needs","dash.titleGp":"Community needs across Gram Panchayats","dash.titleNn":"Community needs across BMC wards","dash.heatmap":"Ward heat map · last 7 days","dash.legendTitle":"Priority score","dash.lt45":"<45","dash.45":"45–59","dash.60":"60–69","dash.70":"70+ hotspot","dash.under":"possibly under-reported",
"dash.queue":"Intervention queue","dash.queueSub":"Ward × category clusters scoring 45 or more. Actions apply to every open complaint in the cluster.","dash.thCluster":"Cluster","dash.thScore":"Score","dash.th14":"14 days + 7-day forecast","dash.thOpen":"Open","dash.thDeptAction":"Department · recommended action","dash.thAction":"Action","dash.live":"Live activity","dash.underTitle":"Possibly under-reported wards","dash.underSub":"Wards with few complaints per 1,000 residents but high deprivation. Quiet doesn't always mean fine; consider a field visit.",
"dash.overviewEyebrow":"Community needs overview","dash.residentsCount":"{n} residents","dash.civicPriority":"Civic priority","dash.welfareAccess":"Welfare access","dash.eligibilityChecks":"{n} eligibility checks","dash.topMatches":"Top matches: {list}","dash.needScore":"{need} · score {score} · {rate} reports per 1,000","dash.high":"High","dash.elevated":"Elevated","dash.routine":"Routine","dash.underReportedTitle":"Possibly under-reported","dash.underReportedBody":"Only {rate} reports per 1,000 residents (city median {med}) despite a high deprivation index ({need}). Consider a field visit or outreach.","dash.issuesByScore":"Civic issues by score · dashed line is the 7-day forecast","dash.thisWeek":"· {last7} this week, {open} open","dash.whyFirst":"Why {cat} ranks first","dash.aiInsight":"AI-generated administrative insight","dash.welfareNote":"Welfare figures count only opt-in searches, by ward, with no personal details. Complaints are never used to infer anyone's income, caste, disability or eligibility.",
"dash.insight":"{ward} shows a {trend} trend in {cat} reports ({last7} this week vs {prev7} the week before), with about {next7} more expected in the next 7 days. {rec} Separately, {searches} residents checked scheme eligibility this month, most often matching {cats} support; a document-help camp could raise uptake.","dash.insightRec":"Recommended: {action}","dash.insightNoRec":"No civic cluster needs escalation right now.","dash.noStandout":"No ward stands out right now.","dash.view":"View","dash.next7":"{last7} vs {prev7} · next 7 days ≈ {n}","dash.emBanner":"{n} open emergencies in your areas · {m} past the {h}-hour target","dash.emOpen":"Open the emergency queue →",
"dash.kpiOpen":"Open complaints","dash.kpiHot":"Active hotspots (70+)","dash.kpiWeek":"Resident reports this week","dash.kpiPast":"Past service target","dash.vsLast":"{sign}{pct}% vs last week","dash.needsAttention":"needs attention","dash.allOnTime":"all on time","dash.filterAll":"All",
/* departments */
"depts.eyebrow":"Government · departments","depts.title":"Department performance","depts.scorecard":"Scorecard · last 14 days","depts.targets":"Service targets: water 24 h · garbage 48 h · lighting 72 h · drainage 72 h · roads 7 days",
"depts.kpiResolved":"Resolved (14 days)","depts.kpiWithin":"Fixed within target","depts.kpiEsc":"Escalations","depts.kpiRating":"Average citizen rating","depts.thDepartment":"Department","depts.thOpen":"Open","depts.thResolved":"Resolved","depts.thAvg":"Avg time to fix","depts.thWithin":"Within target","depts.thOverdue":"Overdue","depts.thRating":"Citizen rating","depts.target":"target {d}","depts.bestOnTime":"Best on time",
"depts.escalated":"Escalated complaints","depts.escalatedSub":"Complaints that missed their target and were sent to a zonal officer, or that citizens escalated.","depts.whatCitizensSay":"What citizens say","depts.noEscalations":"No open escalations.","depts.late":"{d} late","depts.ratingsNote":"Ratings are collected when a citizen confirms a fix. Reopened complaints count against the department's on-time rate.","depts.stars":"{n} star(s)",
/* footer */
"foot.protoL":"Prototype.","foot.proto":"All complaints, wards and statistics are synthetic demo data for an imaginary city, and reset when the page reloads. The priority score is a 0–100 index for ranking work, not a probability of harm.","foot.rules1":"Scheme rules are simplified from public guidelines and can change; final eligibility is decided by the issuing department. Check","foot.rules2":"Grievances to central ministries go through",
/* accessibility labels and small dynamic strings */
"nav.mainMenu":"Main menu","nav.language":"Language","nav.signOut":"Sign out","nav.govViews":"Government views",
"notif.aria":"Notifications","login.langAria":"Language","login.whoAria":"Who are you?","login.otpAria":"One-time code","login.demoAdminWards":"(all 8 wards)",
"report.mapAria":"Map of your area. Tap to place a pin.","dash.filterAria":"Filter map by category","dash.mapAria":"Satellite map of your areas, shaded by priority score",
"admin.selectedLabel":"selected","admin.allOpen":"All open","admin.selectOne":"Select {ref}","admin.mergedTitle":"Reports of the same problem merged into one issue",
"home.mapAria":"Map of {area}","home.gpBody":"Gram Panchayat {area}","home.residentsOpen":"{n} resident(s) · open {d}","review.progress":"Progress",
"role.official":"Official","role.notSignedIn":"Not signed in",
"ai.byClaude":"Claude AI","ai.byRules":"the built-in safety check",
"triage.mentions":"It mentions {why}.","triage.nothing":"Nothing in it points to immediate danger to life or property.",
"list.and":" and ","why.liveWire":"a live electric wire or shock risk","why.manhole":"an open manhole that someone could fall into","why.fire":"a fire","why.gasLeak":"a gas leak","why.collapse":"a collapsing wall or structure","why.fallenTree":"a fallen tree","why.flood":"water flooding into homes","why.contaminated":"contaminated drinking water","why.cyclone":"storm or cyclone damage",
"due.left":"{d} left","due.late":"{d} late","due.fixedIn":"Fixed in {d}","due.fixedLate":"Fixed late","due.pastTarget":"past target",
"report.gistDays":"for {n} day(s)","report.photoAlt":"Attached photo","review.photoAlt":"Your photo","admin.photoAlt":"Photo attached by the citizen",
"dash.sumOpen":"open complaint(s) in {area}.","dash.sumOneEmergency":"{n} is an emergency","dash.sumManyEmergency":"{n} are emergencies","dash.sumDeadline":"{n} past the deadline","dash.sumMostly":" — mostly {need} in {ward}",
"dash.areaYours":"your area","dash.areaWards":"your wards","dash.areaAllBmc":"all BMC wards","dash.areaZone":"the {z} zone","dash.rateMedian":"{rate} reports per 1,000 vs median {med} · deprivation index {need}",
"admin.dupMerged":"{n} duplicate report(s) merged.","admin.photoTag":"photo",
"depts.open":"Open","depts.sumLine":"complaint(s) resolved in the last 14 days, {pct}% within their target.","depts.sumOpenEsc":"{n} escalation(s) open","depts.sumNoEsc":"No open escalations","depts.sumRating":"average citizen rating {r}","depts.sumNoRating":"not rated yet",
"toast.toEmergency":"{ref} moved to the emergency queue","toast.movedTo":"{ref} moved to {step}","toast.bulkMoved":"{n} complaint(s) moved to {step}","toast.mergedMoved":"{n} merged reports moved to {step}","toast.splitOut":"{ref} split out as a separate problem",
"admin.reasonEmergUp":"An officer moved it to the emergency queue.","admin.noteEmergUp":"Moved to the emergency queue by an officer","admin.noteCrewSent":"Emergency crew sent to the spot","admin.noteEmergResolved":"Emergency resolved",
"admin.bulkSuffix":" (bulk update by admin)","admin.updatedSuffix":" (updated by admin{extra})","admin.mergedReportsCount":", {n} merged reports",
"admin.noteReopened":"Reopened by citizen: problem still there","admin.noteEscalatedCitizen":"Escalated by citizen to the Zonal Officer",
/* judge demo: a six-step walkthrough that runs on the live app */
"login.judgeDemo":"Judge demo","login.judgeDemoSub":"Six steps, run live on the app",
"jd.title":"Judge demo · guided walkthrough","jd.sub":"Six steps on the live app. Press “Do it for me” and the highlighted step runs itself.",
"jd.progress":"Step {n} of {m}","jd.do":"Do it for me","jd.busy":"Working…","jd.close":"Close","jd.hint":"Press “Do it for me” on the highlighted step.","jd.err":"Something went wrong. Please try that step again.","jd.doneAll":"Walkthrough complete — every step ran on the live app.",
"jd.liveWire":"a live electric wire or shock risk",
"jd.s1t":"A resident files an Odia complaint","jd.s1b":"A citizen reports a live wire lying on the road near Saheed Nagar, typed in Odia.","jd.s1r":"Filed {ref} · {ward} · written in {lang}.",
"jd.s2t":"AI sends the live wire to the emergency queue","jd.s2b":"The assistant reads the Odia text and decides whether it is an emergency.","jd.s2r":"{by} decided: emergency · {reason}","jd.s2rNo":"{by} checked it: not an emergency.",
"jd.s3t":"The officer sees it live","jd.s3b":"The zonal officer’s register updates by itself, with a 4-hour crew target.","jd.s3r":"{ref} is open on the officer’s screen in {area}.",
"jd.s4t":"Duplicates merge into one issue","jd.s4b":"A second report of the same wire arrives; both join a single issue.","jd.s4r":"{n} report(s) merged · issue led by {ref}.",
"jd.s5t":"The officer resolves all","jd.s5b":"One tap moves every complaint in the work order to Resolved.","jd.s5r":"{n} complaint(s) resolved in {area}.",
"jd.s6t":"The resident confirms the fix","jd.s6b":"On the citizen track page the resident confirms the work and rates it.","jd.s6r":"{ref} confirmed by the resident · rated {rating}/5.",
"relief.title":"You may be eligible for:","relief.check":"Check eligibility","relief.note":"Matches are a guide only; the issuing department decides.",
"proof.title":"Proof of fix","proof.help":"Attach a photo taken at the fixed spot and share your location. It must be within 50 m of the complaint pin.","proof.choose":"Choose after photo","proof.useLocation":"Use my location","proof.submit":"Submit proof and resolve","proof.locating":"Finding your location…","proof.required":"Attach an after photo first.","proof.needLoc":"Share your location (within 50 m of the pin) to submit.","proof.verdictTitle":"Before/after check","proof.fixDone":"Fix looks done","proof.fixNotVisible":"Fix not visible","proof.notChecked":"Not automatically checked","proof.uploaded":"After photo recorded; the complaint is now Resolved.","proof.failed":"Could not submit the proof. Please try again.","proof.awaiting":"Waiting for the resident to confirm, or it closes itself after 72 hours.",
"monsoon.title":"Check before monsoon","monsoon.sub":"The spots with the most drainage and flooding complaints in the last 12 months. Desilt and inspect these first.","monsoon.print":"Print list","monsoon.rank":"#","monsoon.spot":"Spot","monsoon.ward":"Area","monsoon.count":"Drain/flood reports","monsoon.none":"No drainage or flooding reports in the last 12 months.","monsoon.note":"Print this and take it on the pre-monsoon inspection round.","monsoon.marker":"Before monsoon"
});
Object.assign(T.hi,{
"app.tagline":"नागरिक बुद्धिमत्ता · कल्याण तक पहुँच",
"sub.home":"आपका नागरिक और कल्याण सारांश","sub.report":"एक मिनट से कम समय लगता है","sub.track":"आपकी शिकायतों की लाइव स्थिति","sub.schemes":"कारणों सहित पात्रता जाँच","sub.dashboard":"हॉटस्पॉट, पूर्वानुमान और समुदाय की ज़रूरतें","sub.admin":"हर शिकायत एक ही रजिस्टर में","sub.depts":"गति, सेवा लक्ष्य और नागरिक रेटिंग",
"cat.waste.label":"कचरा प्रबंधन","cat.waste.dept":"BMC · स्वच्छता","cat.waste.act":"स्वच्छता निरीक्षण और कचरा उठान अभियान निर्धारित करें; छूटी उठान के लिए संग्रह मार्ग की जाँच करें।","cat.waste.gist":"कचरा नहीं उठाया जा रहा","cat.waste.need":"स्वच्छता",
"cat.roads.label":"सड़कें","cat.roads.dept":"BMC · अभियांत्रिकी (सड़कें)","cat.roads.act":"सड़क निरीक्षक भेजें; 48 घंटे के भीतर खतरनाक गड्ढों को बैरिकेड लगाकर भरें।","cat.roads.gist":"सड़क क्षति या गड्ढा","cat.roads.need":"सड़कें",
"cat.water.label":"जल आपूर्ति","cat.water.dept":"WATCO (ओडिशा जल निगम)","cat.water.act":"रिसाव पहचान दल भेजें और फीडर लाइन पर दबाव जाँचें।","cat.water.gist":"पानी का रिसाव या आपूर्ति समस्या","cat.water.need":"जल आपूर्ति",
"cat.light.label":"स्ट्रीट लाइट","cat.light.dept":"BMC · स्ट्रीट लाइट","cat.light.act":"लाइटिंग सर्किट की जाँच करें और खराब फिटिंग बदलें, रात में उपयोग होने वाले मार्गों से शुरुआत करें।","cat.light.gist":"स्ट्रीट लाइट काम नहीं कर रही","cat.light.need":"स्ट्रीट लाइट",
"cat.drain.label":"जल निकासी","cat.drain.dept":"BMC · जल निकासी","cat.drain.act":"अगली बारिश से पहले बंद नालियों की सफाई करें और निकास की जाँच करें।","cat.drain.gist":"नाली बंद या ओवरफ्लो","cat.drain.need":"जल निकासी",
"gdept.waste":"ग्राम पंचायत · स्वच्छता","gdept.roads":"ग्रामीण कार्य / PMGSY · ग्रामीण सड़कें","gdept.water":"RWSS · ग्रामीण जल आपूर्ति और स्वच्छता","gdept.light":"ग्राम पंचायत · स्ट्रीट लाइट","gdept.drain":"ग्राम पंचायत · जल निकासी",
"step.0":"प्राप्त","step.1":"सौंपा गया","step.2":"निरीक्षण","step.3":"कार्य प्रगति पर","step.4":"हल हुआ","step.5":"पुष्ट",
"stepNote.0":"दर्ज","stepNote.1":"विभाग को सौंपा गया","stepNote.2":"क्षेत्र निरीक्षण पूरा","stepNote.3":"मरम्मत दल स्थल पर","stepNote.4":"विभाग द्वारा हल के रूप में चिह्नित","stepNote.5":"नागरिक ने सुधार की पुष्टि की",
"note.loggedVia":"{source} के ज़रिए दर्ज","note.assigned":"{dept} को सौंपा गया","note.escMissed":"स्वतः ज़ोनल अधिकारी तक भेजा गया: सेवा समय-सीमा चूक गई","note.escEmerg":"स्वतः ज़ोनल अधिकारी तक भेजा गया: {h} घंटे में आपातकाल तक नहीं पहुँचे","note.emergConfirmed":"{by} द्वारा आपातकाल की पुष्टि","note.movedUp":"{by} द्वारा आपातकाल कतार में भेजा गया","note.movedDown":"नागरिक ने आपातकाल बताया; {by} ने सामान्य कतार में भेजा","note.checkedNotEmerg":"{by} द्वारा जाँचा गया: आपातकाल नहीं है","note.photoMatch":"फ़ोटो शिकायत से मेल खाती है, {by} द्वारा जाँची गई","note.photoNoMatch":"फ़ोटो शिकायत से मेल नहीं खा सकती, {by} द्वारा जाँची गई","note.filedTogether":"{refs} के साथ एक ही रिपोर्ट में बताई गई समस्याओं के रूप में दर्ज","note.linkedWo":"इस वार्ड में उसी समस्या के लिए कार्य आदेश {id} से जोड़ा गया","note.metoo":"एक और निवासी ने यही समस्या होने की पुष्टि की","note.woCovers":"{step} · कार्य आदेश {id} में {n} शिकायतें शामिल हैं",
"src.web":"वेब पोर्टल","src.mobile":"मोबाइल ऐप","src.whatsapp":"WhatsApp","src.ivr":"IVR फ़ोन कॉल","src.csc":"CSC कियोस्क","src.voice":"आवाज़ (वेब)",
"haz.wire.label":"करंट वाला / गिरा हुआ बिजली का तार या चिंगारी छोड़ता खंभा","haz.wire.office":"TPCODL (बिजली कंपनी) + BMC स्ट्रीट लाइट",
"haz.manhole.label":"खुला मैनहोल","haz.manhole.office":"BMC जल निकासी",
"haz.flood.label":"घरों में बाढ़ का पानी घुसना","haz.flood.officeGp":"ग्राम पंचायत आपदा प्रकोष्ठ","haz.flood.officeNn":"BMC आपदा प्रकोष्ठ",
"haz.tree.label":"गिरा हुआ पेड़","haz.tree.officeGp":"ग्राम पंचायत आपदा प्रकोष्ठ","haz.tree.officeNn":"BMC उद्यान · आपदा प्रकोष्ठ",
"cue.0":"बदबू की शिकायत","cue.1":"दुर्घटना का ज़िक्र","cue.2":"बच्चे या स्कूल प्रभावित","cue.3":"मच्छर या बीमारी के जोखिम का ज़िक्र","cue.4":"सुरक्षा की चिंता जताई गई","cue.5":"कमज़ोर लोग प्रभावित","cue.6":"बाढ़ की सूचना","cue.7":"तूफ़ान से नुकसान की सूचना",
"lvl.high":"उच्च","lvl.medium":"मध्यम","lvl.normal":"सामान्य","trend.rising":"बढ़ रहा","trend.falling":"घट रहा","trend.steady":"स्थिर",
"fac.residents":"निवासियों की शिकायतें","fac.growth":"वृद्धि रुझान","fac.age":"अनसुलझे रहने की अवधि","fac.severity":"गंभीरता के संकेत",
"fac.residents.why":"7 दिनों में {n} निवासी रिपोर्ट, “मैं भी” सहित (प्रत्येक 3 अंक, अधिकतम 35)",
"fac.growth.this":"इस सप्ताह {last7} बनाम पिछले सप्ताह {prev7} ({sign}{pct}%)","fac.growth.none":"पिछले सप्ताह कोई नहीं; इस सप्ताह {last7}",
"fac.age.why":"सबसे पुरानी खुली शिकायत {n} दिन पुरानी है (प्रति दिन 2 अंक)","fac.age.none":"कोई खुली शिकायत नहीं",
"fac.severity.why":"हाल की {pct}% शिकायतों में स्वास्थ्य, सुरक्षा या कमज़ोर लोगों का ज़िक्र है",
"quick.0":"पेड़ गिरा","quick.0.text":"गिरा हुआ पेड़ सड़क रोक रहा है।",
"quick.1":"घर में पानी घुसना","quick.1.text":"बाढ़ का पानी हमारे घर में घुस रहा है।",
"quick.2":"तार गिरा","quick.2.text":"बिजली का तार गिरा है और खंभे से चिंगारी निकल रही है। करंट लगने का खतरा।",
"quick.3":"सड़क अवरुद्ध","quick.3.text":"सड़क अवरुद्ध है और वाहन नहीं निकल सकते।",
"storm.bannerTitle":"चक्रवात / बाढ़ मोड चालू है — सुरक्षा मार्गदर्शन",
"storm.tips":"घर के अंदर रहें और खिड़कियों से दूर रहें। गिरे हुए तार, खंभे या पेड़ को कभी न छुएँ — बिजली कंपनी के लिए 1912 पर, जान को किसी भी खतरे के लिए 112 पर कॉल करें। पानी बढ़ रहा हो तो ऊँची जगह पर जाएँ, और केवल ढका हुआ या उबला हुआ पानी पिएँ।",
"storm.switchTitle":"चक्रवात / बाढ़ मोड",
"storm.on":"चालू · 2 घंटे का दल लक्ष्य · हर उपयोगकर्ता के लिए सुरक्षा बैनर · त्वरित रिपोर्ट बटन · नक्शे पर तूफ़ान परत।",
"storm.off":"बंद · सामान्य 4 घंटे का आपातकालीन दल लक्ष्य।",
"storm.turnOn":"चालू करें","storm.turnOff":"बंद करें","storm.damageMark":"तूफ़ान से नुकसान",
"toast.cycloneFail":"चक्रवात / बाढ़ मोड बदला नहीं जा सका","toast.cycloneOn":"चक्रवात / बाढ़ मोड चालू है — आपातकालीन दल लक्ष्य अब 2 घंटे है","toast.cycloneOff":"चक्रवात / बाढ़ मोड बंद है — आपातकालीन दल लक्ष्य फिर 4 घंटे पर","toast.serverUnreachable":"सर्वर तक नहीं पहुँच सके",
"detect.typing":"जैसे-जैसे आप लिखेंगे, हम समस्या का प्रकार और सही कार्यालय पहचान लेंगे।",
"detect.looksLike":"ऐसा लगता है {cats}, जिसे {dept} संभालता है।","detect.unknown":"हम समस्या का प्रकार नहीं पहचान सके।","detect.separate":"यह {n} अलग समस्याओं जैसा लगता है।",
"detect.notRight":"सही नहीं?","detect.chooseOne":"एक चुनें:","detect.auto":"स्वतः: {label}","detect.choose":"चुनें…",
"home.guest":"अतिथि","home.guestTitle":"आप अतिथि के रूप में देख रहे हैं","home.guestBody":"आप {area} में समस्याएँ दर्ज कर सकते हैं। अपनी शिकायतें सुरक्षित रखने और SMS अपडेट पाने के लिए अपने मोबाइल नंबर से साइन इन करें।",
"home.mobile":"मोबाइल","home.verified":"सत्यापित","home.yourArea":"आपका क्षेत्र","home.handledBy":"द्वारा संभाला","home.citizenId":"नागरिक ID","home.notAdded":"जोड़ा नहीं गया","home.cityBody":"भुवनेश्वर नगर निगम",
"home.statFiled":"शिकायतें दर्ज","home.statProgress":"प्रगति पर","home.statFixed":"ठीक हुई",
"home.areaMap":"नक्शे पर आपका क्षेत्र","home.openProblems":"{n} खुली समस्या","home.problemsNow":"अभी आपके क्षेत्र की समस्याएँ","home.openCount":"{n} खुली","home.noOpen":"आपके क्षेत्र में कोई खुली समस्या दर्ज नहीं।",
"home.workByGp":"आपके क्षेत्र में ग्राम पंचायत का कार्य","home.workByBmc":"आपके क्षेत्र में BMC का कार्य",
"home.yourComplaints":"आपकी शिकायतें","home.seeAll":"सभी देखें","home.thNumber":"संख्या","home.thProblem":"समस्या","home.thFiled":"दर्ज","home.thFixTarget":"सुधार लक्ष्य","home.thStatus":"स्थिति","home.demoNote":"प्रोटोटाइप के लिए डेमो डेटा।",
"works.completed":"पूर्ण","works.inProgress":"प्रगति पर","works.planned":"नियोजित","works.workOrderOpened":"कार्य आदेश खोला गया","works.fixed":"ठीक हुई","works.handledTogether":"{n} शिकायतें एक साथ संभाली गईं",
"works.routineTitle":"नियमित सफाई अभियान","works.routineBody":"मुख्य गलियाँ झाड़-बुहार कर साफ की गईं।",
"ago.in":"{n} दिन में","ago.ago":"{n} दिन पहले","ago.today":"आज",
"report.step1":"1 · वर्णन करें","report.step2":"2 · जाँचें और भेजें","report.langQ":"आप किस भाषा में लिखेंगे?","report.whatProblem":"समस्या क्या है?","report.describeAria":"समस्या का वर्णन करें",
"report.quickLabel":"चक्रवात / बाढ़ त्वरित रिपोर्ट:","report.samplesLabel":"क्या लिखें, समझ नहीं आ रहा? कोई उदाहरण चुनें:",
"report.addPhoto":"फ़ोटो जोड़ें","report.photoHelp":"साफ़ फ़ोटो से फील्ड टीम को समस्या जल्दी ढूँढ़ने और ठीक करने में मदद मिलती है।","report.photoErr":"कृपया एक फ़ोटो चुनें (JPG या PNG)।","report.photoTooBig":"यह फ़ोटो {mb} MB से बड़ी है। कृपया कोई छोटी फ़ोटो चुनें।","report.photoWorking":"फ़ोटो छोटी की जा रही है…","report.attached":"{name} संलग्न","report.remove":"हटाएँ",
"report.landmark":"आस-पास का लैंडमार्क","report.optional":"(वैकल्पिक)","report.landmarkPh":"जैसे प्राथमिक विद्यालय के गेट के सामने",
"report.emergTitle":"यह एक आपातकाल है","report.emergHelp":"अभी जान या संपत्ति को खतरा, जैसे करंट वाला तार, खुला मैनहोल, आग या बाढ़। AI हर शिकायत की जाँच करता है और इसे सही कतार में भेजता है, चाहे आप इसे न चुनें।",
"report.anon":"अधिकारियों से मेरा फ़ोन नंबर छिपाएँ","report.whereQ":"यह ठीक कहाँ है?","report.continue":"समीक्षा के लिए आगे बढ़ें",
/* privacy consent */
"consent.onboard":"मैं सहमत हूँ कि CivicShield AI मेरी शिकायतें दर्ज करने और ठीक कराने के लिए मेरा मोबाइल नंबर, मेरा स्थान और मेरी जोड़ी गई कोई भी फ़ोटो उपयोग कर सकता है, कि संबंधित विभाग के अधिकारी (और कोई नहीं) इन्हें देख सकते हैं, और कि इन्हें 12 महीनों तक रखा जाता है।",
"consent.file":"मैं सहमत हूँ कि CivicShield AI इस शिकायत को दर्ज करने और ठीक कराने के लिए मेरा मोबाइल नंबर, मेरा स्थान और मेरी जोड़ी गई कोई भी फ़ोटो उपयोग कर सकता है, कि संबंधित विभाग के अधिकारी (और कोई नहीं) इन्हें देख सकते हैं, और कि इन्हें 12 महीनों तक रखा जाता है।",
"consent.read":"पूरी गोपनीयता सूचना पढ़ें","consent.required":"जारी रखने के लिए कृपया सहमति बॉक्स पर टिक करें।",
"report.intro":"बताएँ कि {area} में क्या गड़बड़ है। शिकायतें केवल आपके अपने क्षेत्र के भीतर दर्ज हो सकती हैं, ताकि वे सही कार्यालय तक पहुँचें।",
"report.useLocation":"मेरा स्थान उपयोग करें","report.finding":"आपको ढूँढ़ रहे हैं…","report.maphelp":"ठीक स्थान पर पिन लगाने के लिए नक्शे पर टैप करें, या अपने फ़ोन का स्थान उपयोग करें। समायोजित करने के लिए पिन खींचें। बिंदुयुक्त वृत्त {area} है।","report.noPin":"अभी कोई पिन नहीं",
"report.describeFirst":"पहले एक-दो वाक्यों में समस्या बताएँ।","report.placePin":"नक्शे पर वहाँ पिन लगाएँ जहाँ समस्या है।","report.reading":" शिकायत पढ़ी जा रही है…","report.checking":" यह कितनी ज़रूरी है, जाँची जा रही है…","report.chooseType":"विवरण के नीचे समस्या का प्रकार चुनें।",
"report.outside":"वह स्थान {area} से लगभग {d} बाहर है। आप केवल अपने क्षेत्र के भीतर समस्याएँ दर्ज कर सकते हैं; अन्य क्षेत्रों का अपना कार्यालय है।","report.inside":"{area} के भीतर",
"report.noLocation":"यहाँ स्थान उपलब्ध नहीं है। पिन लगाने के लिए नक्शे पर टैप करें।","report.permissionOff":"इस पृष्ठ के लिए स्थान अनुमति बंद है।","report.noGeo":"आपका स्थान प्राप्त नहीं हो सका।","report.tapInstead":"इसके बजाय पिन लगाने के लिए नक्शे पर टैप करें।",
"review.check":"अपनी शिकायत जाँचें","review.emergency":"आपातकाल","review.priority":"{label} प्राथमिकता",
"review.movedUp":"आपातकालीन कतार में भेजा गया","review.emergencyConfirmed":"आपातकाल पुष्ट","review.movedUpBody":"आपने इसे आपातकाल के रूप में नहीं चिह्नित किया, पर यह वैसा ही लगता है। ","review.crewWithin":"एक दल {h} घंटे के भीतर स्थल पर पहुँचना चाहिए।","review.routedHazard":"खतरे ({hazard}) के आधार पर {office} को भेजा गया।","review.decidedBy":"{by} द्वारा तय",
"review.movedDown":"सामान्य कतार में भेजा गया","review.movedDownBody":"आपने इसे आपातकाल के रूप में चिह्नित किया, पर यह तत्काल खतरा नहीं लगता। {reason} यह फिर भी सामान्य सुधार लक्ष्य के साथ {dept} को जाता है। अगर अभी किसी की जान खतरे में है, तो 112 पर कॉल करें।",
"review.youWrote":"आपने लिखा ({lang})","review.sentAs":"कार्यालय को इस रूप में भेजा गया","review.odiaNote":"ओड़िया समर्थन नया है। वार्ड का एक कर्मचारी अनुवाद की जाँच करता है।",
"review.splitTitle":"यह {n} अलग समस्याओं जैसा लगता है","review.splitBody":"रिपोर्ट में {cats} का ज़िक्र है। हर विभाग अपनी समस्या पर काम करता है, इसलिए आप उन्हें {n} आपस में जुड़ी शिकायतों के रूप में दर्ज कर सकते हैं।","review.fileLinked":"{n} जुड़ी शिकायतों के रूप में दर्ज करें",
"review.kvArea":"क्षेत्र","review.kvType":"समस्या का प्रकार","review.kvGoesTo":"कहाँ जाता है","review.kvTarget":"सुधार लक्ष्य","review.kvLandmark":"लैंडमार्क","review.kvNumber":"आपका नंबर","review.routedTag":"· खतरे के आधार पर भेजा","review.within":"{d} के भीतर",
"review.hidden":"अधिकारियों से छिपा","review.shownPartly":"अधिकारियों को आंशिक रूप से दिखाया","review.noPhoto":"कोई फ़ोटो नहीं जोड़ी गई।","review.goBackAdd":"एक जोड़ने के लिए वापस जाएँ",
"review.nearTitle":"{n} निवासियों ने पहले ही इसे {m} मीटर दूर से दर्ज किया है","review.metoo":"इसके बजाय {ref} में मेरी आवाज़ जोड़ें","review.whyPriority":"यह प्राथमिकता क्यों?","review.scoredWith":"{area} की अन्य हाल की {label} रिपोर्टों के साथ स्कोर किया गया।","review.edit":"← संपादित करें","review.location":"स्थान","review.seePin":"वार्ड कार्यालय और फील्ड टीम यही पिन देखेंगे।",
"call.112":"112 · आपातकाल","call.1912":"1912 · बिजली","call.108":"108 · एम्बुलेंस",
"done.following":"आप अब {ref} को फ़ॉलो कर रहे हैं","done.submitted":"शिकायत दर्ज हुई","done.metooBody":"{n} निवासियों ने इसे दर्ज किया है, जिससे इसकी प्राथमिकता बढ़ती है।","done.refBody":"आपकी शिकायत संख्या {ref} है। हमने इसे SMS से भी भेजा है।",
"done.linkedBody":"{n} जुड़ी शिकायतों के रूप में दर्ज — {refs}। अब हर विभाग के पास अपना टिकट है, और वे एक-दूसरे से जुड़े हैं।",
"done.emergBody":"यह आपातकालीन कतार में है, {office} को भेजा गया। एक दल {h} घंटे के भीतर स्थल पर पहुँचना चाहिए। अगर अभी किसी की जान खतरे में है, तो 112 पर कॉल करें।",
"done.withinDay":"एक दिन के भीतर","done.assign":"{area} कार्यालय इसे {dept} को सौंपता है।","done.target":"{d} तक","done.targetBody":"सुधार की लक्ष्य तिथि।","done.whenFixed":"जब यह ठीक हो जाए","done.whenFixedBody":"आपसे काम की पुष्टि करने और रेटिंग देने को कहा जाएगा।","done.track":"इस शिकायत को ट्रैक करें","done.another":"एक और समस्या दर्ज करें",
"toast.updateFail":"{ref} अपडेट नहीं हो सका","toast.metooFail":"आपकी आवाज़ नहीं जोड़ी जा सकी","toast.submitFail":"शिकायत दर्ज नहीं हो सकी। कृपया पुनः प्रयास करें।","toast.refreshFail":"दर्ज हुई, पर सूची रीफ़्रेश नहीं हुई","toast.submitted":"शिकायत {ref} दर्ज हुई","toast.submittedN":"{n} जुड़ी शिकायतें दर्ज हुईं","toast.metooAdded":"{ref} में आपकी आवाज़ जोड़ी गई","toast.advanceFail":"कार्य आदेश आगे नहीं बढ़ाया जा सका","toast.advance":"{id}: {area} की {n} शिकायतें {step} पर भेजी गईं","toast.loadFail":"सर्वर से शिकायतें लोड नहीं हो सकीं",
"voice.speak":"बोलें","voice.stop":"रोकें","voice.listening":"सुन रहे हैं… अब बोलें","voice.micOff":"इस पृष्ठ के लिए माइक्रोफ़ोन बंद है। आप इसके बजाय टाइप कर सकते हैं।","voice.stopped":"आवाज़ इनपुट रुका। आप इसके बजाय टाइप कर सकते हैं।","voice.unavailable":"इस ब्राउज़र में आवाज़ इनपुट उपलब्ध नहीं है। कृपया इसके बजाय टाइप करें।","voice.notOffered":"यहाँ इस भाषा के लिए आवाज़ उपलब्ध नहीं है। कृपया टाइप करें।","voice.cantStart":"आवाज़ इनपुट शुरू नहीं हो सका। कृपया इसके बजाय टाइप करें।",
"notif.title":"आपकी शिकायतों पर अपडेट","notif.markRead":"सभी पढ़े हुए चिह्नित करें","notif.empty":"अभी कोई अपडेट नहीं। जब कोई अधिकारी आपकी किसी शिकायत को आगे बढ़ाएगा, तो आपको यहाँ और SMS से सूचित किया जाएगा।","search.ph":"शिकायत संख्या या स्थान खोजें","search.aria":"शिकायत संख्या या स्थान खोजें",
"toast.signedOut":"साइन आउट हो गए","toast.signedIn":"{name} के रूप में साइन इन","toast.guestContinue":"अतिथि के रूप में जारी","toast.demoResetOff":"डेमो रीसेट बंद है","toast.demoResetDone":"डेमो डेटा रीसेट हुआ","toast.resetFail":"डेमो डेटा रीसेट नहीं हो सका",
"ai.checking":"AI जाँची जा रही है…","ai.connected":"Claude AI जुड़ी","ai.offline":"AI ऑफ़लाइन — नियम-आधारित बैकअप","ai.connectedTitle":"आपातकालीन वर्गीकरण, डुप्लिकेट विलय और शिकायत सारांश Claude AI द्वारा तय किए जाते हैं।","ai.offlineTitle":"सर्वर के पास अभी Claude कुंजी नहीं है, इसलिए अंतर्निहित सुरक्षा जाँच निर्णय लेती है।",
"map.fail":"नक्शा लोड नहीं हो सका। अपना कनेक्शन जाँचें और पुनः लोड करें।","map.noTile":"इस ज़ूम पर नक्शे का ब्यौरा उपलब्ध नहीं है","map.loading":"नक्शा लोड हो रहा है…","map.satellite":"सैटेलाइट","map.street":"सड़क नक्शा","map.openOsm":"OpenStreetMap में खोलें ↗","map.landmark":"लैंडमार्क:","tl.escalated":"उच्चाधिकारी को भेजा",
"login.badge":"BMC · ग्राम पंचायत · नागरिक","login.hero1":"आपका शहर, हमारी देखभाल","login.hero2":"एक स्वच्छ भुवनेश्वर","login.heroSub":"अपनी भाषा में समस्या दर्ज करें, ठीक होने तक उसका पीछा करें, और अपने पात्र कल्याण योजनाएँ खोजें।",
"login.navSignin":"साइन इन","login.citizenSub":"दर्ज करें और ट्रैक करें","login.gpSub":"गाँव क्षेत्र","login.nnSub":"BMC वार्ड","login.or":"या","login.gpGuest":"अतिथि के रूप में जारी रखें (ग्राम पंचायत)","login.nnGuest":"अतिथि के रूप में जारी रखें (नगर निगम)",
"login.help":"पहली बार? अपना नंबर सत्यापित करने से आपका खाता बन जाएगा। अतिथि शिकायत संख्या से दर्ज और ट्रैक कर सकते हैं।","login.changeNumber":"← नंबर बदलें","login.enterCode":"भेजा गया 6 अंकों का कोड दर्ज करें ","login.demoCode":"डेमो कोड","login.demoHint":"। असली ऐप में यह SMS से आता है।","login.fill":"इसे भरें",
"login.welcome":"स्वागत है!","login.onboardIntro":"अपना नाम और क्षेत्र बताएँ ताकि आपकी शिकायतें सही कार्यालय तक पहुँचें।","login.name":"आपका नाम","login.namePh":"जैसे अनन्या दास","login.area":"आपका क्षेत्र","login.chooseArea":"अपना क्षेत्र चुनें…",
"login.gpId":"पंचायत ID","login.empId":"कर्मचारी ID","login.password":"पासवर्ड","login.passwordPh":"पासवर्ड","login.showPw":"पासवर्ड दिखाएँ","login.hidePw":"पासवर्ड छिपाएँ","login.forgot":"पासवर्ड भूल गए?",
"login.forgotMsg":"इसे रीसेट करने के लिए अपने ब्लॉक या BMC IT प्रशासक से कहें। सुरक्षा के लिए, अधिकारी इस स्क्रीन से पासवर्ड रीसेट नहीं कर सकते।","login.showDemo":"डेमो खाते दिखाएँ","login.demoIntro":"डेमो क्रेडेंशियल (केवल DEMO_MODE चालू रहने पर दिखाए जाते हैं):",
"login.demoCitizen":"नागरिक — कोई भी 10 अंकों का मोबाइल नंबर; कोड स्क्रीन पर दिखाई देगा।","login.demoGp":"ग्राम पंचायत — ","login.demoBmc":"BMC ज़ोनल अधिकारी — ","login.demoAdmin":"BMC आयुक्त — ","login.demoPw":"हर अधिकारी खाते का पासवर्ड — ",
"login.legal":"HIMOVATION 2026 के लिए प्रोटोटाइप · यह आधिकारिक सरकारी सेवा नहीं है। खाते केवल डेमो डेटा हैं; वास्तविक व्यक्तिगत विवरण उपयोग न करें।",
"err.phone":"6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का मोबाइल नंबर दर्ज करें।","err.sendFail":"कोड नहीं भेजा जा सका। पुनः प्रयास करें।","err.server":"सर्वर तक नहीं पहुँच सके। अपना कनेक्शन जाँचें।","err.otpAll":"कोड के सभी 6 अंक दर्ज करें।","err.otpWrong":"वह कोड मेल नहीं खाता। SMS जाँचें और पुनः प्रयास करें।","err.name":"कृपया अपना नाम दर्ज करें।","err.area":"कृपया अपना क्षेत्र चुनें।","err.createFail":"आपका खाता नहीं बन सका। पुनः प्रयास करें।","err.officialGp":"अपनी पंचायत ID और पासवर्ड दर्ज करें।","err.officialNn":"अपना कर्मचारी ID और पासवर्ड दर्ज करें।","err.creds":"ID या पासवर्ड गलत है।",
"toast.demoShown":"डेमो कोड स्क्रीन पर दिखाया गया","toast.smsSent":"कोड SMS से भेजा गया","login.resendPrompt":"नहीं मिला?","login.resendBtn":"नया कोड भेजें","login.resendIn":"आप {s} सेकंड में नया कोड माँग सकते हैं","toast.newCode":"नया कोड भेजा गया","toast.newCodeFail":"नया कोड नहीं भेजा जा सका","toast.almost":"लगभग हो गया — अपना नाम और क्षेत्र बताएँ","toast.guestFail":"अतिथि के रूप में जारी नहीं रख सके","login.otpDigit":"अंक {n}",
"track.eyebrow":"नागरिक पैनल","track.intro":"देखें कि हर शिकायत कौन संभाल रहा है, वह कब देय है, और आगे क्या होगा। सुधार की पुष्टि करें, सेवा को रेटिंग दें, या देर होने पर उच्चाधिकारी तक पहुँचाएँ।",
"track.byNo":"शिकायत संख्या से ट्रैक करें","track.refPh":"जैसे BBS/BMC/2026/004817","track.go":"ट्रैक करें","track.yours":"आपकी शिकायतें (नमूना)","track.late":"देर से",
"track.emptyEyebrow":"अभी ट्रैक करने के लिए कुछ नहीं","track.emptyTitle":"इस डिवाइस पर कोई शिकायत नहीं","track.emptyBody":"ऊपर अपने SMS से शिकायत संख्या दर्ज करें, या नई समस्या दर्ज करें।","track.notFoundEyebrow":"नहीं मिली","track.notFoundBody":"{ref} संख्या वाली कोई शिकायत नहीं। अपने SMS पर संख्या जाँचें; यह BBS/BMC/2026/004817 जैसी दिखती है।",
"track.complaint":"शिकायत",
"track.next.0":"वार्ड कार्यालय इसे आमतौर पर एक दिन के भीतर {dept} को सौंपता है।","track.next.1":"एक निरीक्षक समस्या जाँचने के लिए स्थल का दौरा करता है।","track.next.2":"मरम्मत दल का समय निर्धारित किया गया है।","track.next.3":"दल इस पर काम कर रहा है। पूरा होने पर आपको SMS मिलेगा।","track.next.4":"विभाग कहता है यह ठीक हो गया। क्या वाकई?","track.next.5":"बंद। पुष्टि के लिए धन्यवाद।",
"track.lateTitle":"यह अपने सेवा लक्ष्य से {d} आगे है","track.escalated":"इसे ज़ोनल अधिकारी तक पहुँचा दिया गया है।","track.canEscalate":"आप इसे ज़ोनल अधिकारी तक पहुँचा सकते हैं।","track.escalate":"उच्चाधिकारी को भेजें","track.whatNext":"आगे क्या होगा",
"track.fixedYes":"हाँ, ठीक हो गया","track.fixedNo":"नहीं, अभी भी समस्या है",
"track.yourRating":"आपकी रेटिंग","track.stars":"{n} स्टार रेटिंग दें","track.howService":"सेवा कैसी रही?","track.logged":"दर्ज","track.channel":"माध्यम","track.department":"विभाग","track.serviceTarget":"सेवा लक्ष्य",
"track.neighbours":"{n} पड़ोसी ने यही बात बताई। ","track.grouped":"{n} समान शिकायत के साथ जोड़ा गया {wo}, ताकि इन्हें साथ में ठीक किया जाए।","track.underWo":"कार्य आदेश {id} के अंतर्गत","track.updates":"अपडेट","track.demoNote":"डेमो: इस शिकायत को सरकार › शिकायतें में आगे बढ़ाएँ, फिर यहाँ वापस आएँ या घंटी खोलें।",
"toast.confirmed":"धन्यवाद। कृपया सेवा को रेटिंग दें।","toast.reopened":"दोबारा खोला गया और विभाग को वापस भेजा गया","toast.escalated":"{ref} ज़ोनल अधिकारी तक पहुँचाया गया","toast.rated":"{n}/5 रेटिंग देने के लिए धन्यवाद",
"schemes.eyebrow":"SchemeSense","schemes.intro":"क्या साझा करना है यह आप तय करते हैं। शिकायतों से कुछ भी अनुमान नहीं लगाया जाता। हर परिणाम बताता है कि कौन-सी शर्तें पूरी लगती हैं, कौन-सी नहीं, और किसे अधिकारी को जाँचना है।","schemes.sampleTitle":"नमूना प्रोफ़ाइल लोड हुई","schemes.sampleBody":"प्रकाश, 34, साहिद नगर में दिहाड़ी मज़दूर। कोई भी जानकारी बदलें और परिणाम तुरंत अपडेट होते हैं।",
"schemes.state":"राज्य","schemes.odisha":"ओडिशा","schemes.otherState":"अन्य राज्य","schemes.residence":"निवास","schemes.urban":"शहरी","schemes.rural":"ग्रामीण","schemes.ward":"वार्ड","schemes.age":"उम्र","schemes.gender":"लिंग","schemes.male":"पुरुष","schemes.female":"महिला","schemes.other":"अन्य","schemes.family":"परिवार के सदस्य",
"schemes.occ":"मुख्य व्यवसाय","schemes.occDaily":"दिहाड़ी / निर्माण श्रमिक","schemes.occVendor":"फुटपाथ विक्रेता","schemes.occFarmer":"किसान / खेतिहर","schemes.occHomemaker":"गृहिणी","schemes.occStudent":"छात्र","schemes.occSalaried":"वेतनभोगी (औपचारिक नौकरी)","schemes.occOther":"अन्य अनौपचारिक काम",
"schemes.income":"मासिक घरेलू आय (₹)","schemes.house":"आवास","schemes.houseKutcha":"कच्चा / अर्ध-पक्का घर","schemes.houseNone":"अपना कोई घर नहीं","schemes.housePucca":"पक्का घर","schemes.household":"आपके घर के बारे में",
"schemes.cBank":"बैंक खाता है","schemes.cLpg":"LPG कनेक्शन है","schemes.cLand":"खेत की ज़मीन है","schemes.cKids":"बच्चे स्कूल/कॉलेज में हैं","schemes.cEpfo":"EPFO / ESIC / NPS के दायरे में","schemes.cTax":"आयकर देते हैं",
"schemes.docsLegend":"आपके पास पहले से मौजूद दस्तावेज़","schemes.consent":"इस खोज को मेरे वार्ड के आँकड़ों में अनाम रूप से गिनें","schemes.filterAria":"प्रकार से छाँटें",
"schemes.allMatches":"सभी मिलान","schemes.likely":"{n} संभावित","schemes.toVerify":"{n} जाँचने योग्य","schemes.notMatch":"{n} अभी मेल नहीं","schemes.checklist":"आपकी दस्तावेज़ सूची","schemes.ready":"{total} में से {have} तैयार","schemes.youHave":"· यह आपके पास है","schemes.getFrom":"यहाँ से लें: {where}",
"schemes.likelyMatch":"संभावित मिलान","schemes.needsVerify":"सत्यापन चाहिए","schemes.benefit":"लाभ:","schemes.documentsReady":"दस्तावेज़ तैयार","schemes.allReady":"सब तैयार","schemes.stillNeeded":"अभी चाहिए: {list}","schemes.howApply":"आवेदन कैसे करें:","schemes.officialSite":"आधिकारिक साइट ↗",
"schemes.noMatches":"इस समूह में कोई मिलती योजना नहीं।","schemes.whyNo":"अभी {n} योजनाएँ क्यों मेल नहीं खातीं","schemes.note":"परिणाम सरलीकृत नियमों पर आधारित मार्गदर्शन हैं, कोई निर्णय नहीं। Ujjwala के लिए घर की एक महिला आवेदन करती है; किसी परिवार के सदस्य के लिए जाँचने के लिए लिंग बदलें।","scheme.sdrf.how":"तहसील या ब्लॉक कार्यालय में तय समय के भीतर नुकसान की जानकारी दें; राजस्व अधिकारी घर का निरीक्षण करेंगे।",
"scheme.cat.all":"सभी","scheme.cat.Housing":"आवास","scheme.cat.Livelihood":"आजीविका","scheme.cat.Health":"स्वास्थ्य","scheme.cat.Women & family":"महिला एवं परिवार","scheme.cat.Insurance":"बीमा","scheme.cat.Education":"शिक्षा",
"docs.aadhaar":"Aadhaar","docs.bank":"बैंक पासबुक","docs.ration":"राशन कार्ड","docs.income":"आय प्रमाण पत्र","docs.residence":"निवास प्रमाण","docs.photo":"पासपोर्ट फोटो","docs.land":"भूमि रिकॉर्ड (RoR)","docs.vending":"विक्रय प्रमाणपत्र","docs.student":"छात्र ID / अंकतालिका",
"where.aadhaar":"Aadhaar सेवा केंद्र या नामांकन केंद्र","where.bank":"कोई भी बैंक शाखा या India Post Payments Bank","where.ration":"खाद्य एवं नागरिक आपूर्ति कार्यालय","where.income":"तहसील कार्यालय या राज्य का e-District पोर्टल","where.residence":"तहसील कार्यालय या राज्य का e-District पोर्टल","where.photo":"कोई भी फोटो स्टूडियो","where.land":"तहसील कार्यालय या राज्य का भूमि रिकॉर्ड पोर्टल","where.vending":"शहरी स्थानीय निकाय (Town Vending Committee)","where.student":"आपके स्कूल या कॉलेज का कार्यालय",
"admin.title":"शिकायत नियंत्रण कक्ष","admin.kpiOpen":"अभी खुली","admin.kpiEmerg":"खुली आपात स्थितियाँ","admin.kpiPast":"सेवा लक्ष्य से परे","admin.kpiMerged":"डुप्लिकेट रिपोर्ट मिलाई गईं",
"admin.emergencyQueue":"आपातकाल कतार","admin.emergencyPill":"{n} खुली · दल लक्ष्य {h} घं","admin.cycloneSuffix":" · चक्रवात मोड",
"admin.emergencyHelp":"AI हर शिकायत पढ़ता है। असली आपात स्थितियाँ यहाँ आती हैं, भले ही निवासी ने उन्हें चिह्नित न किया हो, और सही दल को भेजी जाती हैं; झूठे अलार्म सामान्य कतार में वापस जाते हैं।","admin.noEmerg":"अभी कोई खुली आपात स्थिति नहीं।","admin.crewSent":"दल भेजा गया","admin.resolved":"हल हुआ","admin.details":"विवरण","admin.aiMoved":"AI ने यहाँ भेजा","admin.escalatedZonal":"ज़ोनल अधिकारी तक पहुँचाया गया","admin.routedTo":"{office} को भेजा गया","admin.byOfficer":"अधिकारी द्वारा भेजा गया","admin.downSummary":"{n} निवासियों द्वारा आपात घोषित, AI द्वारा सामान्य कतार में भेजे गए","admin.makeEmergency":"इसे आपात बनाएँ",
"admin.sourcesTitle":"शिकायतें कहाँ से आती हैं","admin.byChannel":"माध्यम से","admin.busiestWards":"सबसे व्यस्त वार्ड","admin.openSuffix":"{n} खुली","admin.sameTitle":"एक ही समस्या, एक ही क्षेत्र","admin.sameSub":"एक ही वार्ड में एक ही समस्या की दो या अधिक खुली शिकायतें। हर समूह को एक कार्य आदेश के रूप में ठीक करें।","admin.register":"शिकायत रजिस्टर","admin.pick":"विवरण देखने के लिए एक शिकायत चुनें।",
"admin.search":"खोजें","admin.ward":"वार्ड","admin.category":"श्रेणी","admin.status":"स्थिति","admin.channel":"माध्यम","admin.overdue":"विलंबित","admin.merge":"डुप्लिकेट रिपोर्ट मिलाएँ","admin.searchPh":"संख्या, पाठ या स्थान","admin.selected":"{n} चयनित","admin.moveTo":"यहाँ भेजें","admin.apply":"लागू करें",
"admin.thNo":"क्र.","admin.thLogged":"दर्ज","admin.thWard":"वार्ड · स्थान","admin.thCategory":"श्रेणी","admin.thChannel":"माध्यम","admin.thReports":"रिपोर्ट","admin.thDue":"देय","admin.thStatus":"स्थिति","admin.selectAll":"सभी दिखाई गई चुनें","admin.noMatch":"इन फ़िल्टरों से कोई शिकायत मेल नहीं खाती।",
"admin.mergedTag":"+{n} जोड़े गए","admin.emergencyTag":"आपातकाल","admin.issues":"{n} मुद्दे · {m} डुप्लिकेट रिपोर्ट मिलाई गईं","admin.complaints":"{n} शिकायत","admin.detailsEyebrow":"शिकायत विवरण","admin.inEnglish":"अंग्रेज़ी में:","admin.photoAttached":"नागरिक द्वारा संलग्न फोटो","admin.photoMatches":"फोटो शिकायत से मेल खाती है","admin.photoMismatch":"फोटो मेल नहीं खा सकती","admin.checkedBy":"{by} द्वारा जाँचा गया",
"admin.logged":"दर्ज","admin.channelL":"माध्यम","admin.wardL":"वार्ड","admin.locationL":"स्थान","admin.departmentL":"विभाग","admin.targetL":"सेवा लक्ष्य","admin.reporterL":"शिकायतकर्ता","admin.residentsL":"निवासी","admin.openSame":"इस वार्ड में {cat} के बारे में {n} खुली शिकायतें, संभवतः एक ही समस्या।","admin.resolveAll":"सभी {n} को एक साथ हल करें","admin.changeStatus":"स्थिति बदलें","admin.update":"अपडेट करें","admin.pinned":"चिह्नित स्थान","admin.writtenIn":"{lang} में लिखा गया","admin.history":"इतिहास",
"admin.groupedBy":"स्थान, प्रकार और समय के अनुसार समूहित।","admin.groupChecked":"समूह Claude AI द्वारा जाँचा गया।","admin.mergeIdle":"स्थान, प्रकार और समय के अनुसार समूहित। Claude AI हर समूह को पढ़ रहा है…","admin.mergeDone":"Claude AI द्वारा जाँचा गया: {groups} समूह पढ़े गए{extra}।","admin.mergeDoneExtra":", {n} रिपोर्ट अलग समस्या के रूप में हटाई गईं","admin.mergeDoneRest":", सभी एक ही समस्या के रूप में पुष्ट","admin.mergeRules":"अंतर्निहित नियमों द्वारा जाँचा गया: {groups} समूह पढ़े गए{extra}।","admin.mergeUnavailable":"इस दृश्य में Claude AI उपलब्ध नहीं है, इसलिए रिपोर्टें केवल स्थान, प्रकार और समय के अनुसार समूहित हैं।","admin.mergeFailed":"Claude AI ने जवाब नहीं दिया, इसलिए रिपोर्टें केवल स्थान, प्रकार और समय के अनुसार समूहित हैं।","admin.recheck":"फिर जाँचें","admin.firstReport":"पहली रिपोर्ट","admin.splitOut":"अलग किया गया","admin.reportsMerged":"{n} रिपोर्ट एक मुद्दे में मिलाई गईं · {m} निवासी","admin.changingUpdates":" नीचे स्थिति बदलने से सभी {n} अपडेट हो जाते हैं।","admin.emergencyCard":"आपातकाल · दल लक्ष्य {h} घंटे","admin.cycloneTag":" (चक्रवात मोड)","admin.movedDown":"निवासी द्वारा आपात घोषित; सामान्य कतार में भेजा गया। {reason}","admin.noClusters":"45 से ऊपर कोई समूह नहीं। सभी वार्ड सामान्य हैं।","admin.allResolved":"सभी हल हुए","admin.moveAll":"सभी {n} भेजें → {step}","admin.furthestBehind":"सबसे पीछे: {step}","admin.workOrderTag":"कार्य आदेश {id} · ","admin.residents":"{n} निवासी","admin.openCount":"{n} खुली · {m} निवासी","admin.noRepeats":"अभी कोई दोहराई गई खुली समस्या नहीं।","admin.moveAllTo":"सभी को {step} पर भेजें",
"dash.eyebrow":"सरकार · अवलोकन","dash.title":"समुदाय की ज़रूरतें","dash.titleGp":"ग्राम पंचायतों में समुदाय की ज़रूरतें","dash.titleNn":"BMC वार्डों में समुदाय की ज़रूरतें","dash.heatmap":"वार्ड हीट मैप · पिछले 7 दिन","dash.legendTitle":"प्राथमिकता स्कोर","dash.lt45":"<45","dash.45":"45–59","dash.60":"60–69","dash.70":"70+ हॉटस्पॉट","dash.under":"संभवतः कम रिपोर्ट",
"dash.queue":"हस्तक्षेप कतार","dash.queueSub":"वार्ड × श्रेणी समूह जिनका स्कोर 45 या अधिक है। क्रियाएँ समूह की हर खुली शिकायत पर लागू होती हैं।","dash.thCluster":"समूह","dash.thScore":"स्कोर","dash.th14":"14 दिन + 7-दिन पूर्वानुमान","dash.thOpen":"खुली","dash.thDeptAction":"विभाग · सुझाई गई कार्रवाई","dash.thAction":"कार्रवाई","dash.live":"लाइव गतिविधि","dash.underTitle":"संभवतः कम रिपोर्ट वाले वार्ड","dash.underSub":"प्रति 1,000 निवासियों पर कम शिकायतें लेकिन उच्च अभाव वाले वार्ड। शांति का मतलब हमेशा ठीक नहीं; क्षेत्र भ्रमण पर विचार करें।",
"dash.overviewEyebrow":"समुदाय की ज़रूरतों का अवलोकन","dash.residentsCount":"{n} निवासी","dash.civicPriority":"नागरिक प्राथमिकता","dash.welfareAccess":"कल्याण पहुँच","dash.eligibilityChecks":"{n} पात्रता जाँच","dash.topMatches":"शीर्ष मिलान: {list}","dash.needScore":"{need} · स्कोर {score} · प्रति 1,000 पर {rate} रिपोर्ट","dash.high":"उच्च","dash.elevated":"बढ़ा हुआ","dash.routine":"सामान्य","dash.underReportedTitle":"संभवतः कम रिपोर्ट","dash.underReportedBody":"उच्च अभाव सूचकांक ({need}) के बावजूद प्रति 1,000 निवासियों पर केवल {rate} रिपोर्ट (शहर का मध्य {med})। क्षेत्र भ्रमण या आउटरीच पर विचार करें।","dash.issuesByScore":"स्कोर के अनुसार नागरिक मुद्दे · डैश लाइन 7-दिन का पूर्वानुमान है","dash.thisWeek":"· इस सप्ताह {last7}, {open} खुली","dash.whyFirst":"{cat} पहले क्यों है","dash.aiInsight":"AI द्वारा तैयार प्रशासनिक अंतर्दृष्टि","dash.welfareNote":"कल्याण के आँकड़े केवल ऑप्ट-इन खोजों को वार्ड के अनुसार गिनते हैं, बिना किसी व्यक्तिगत विवरण के। किसी की आय, जाति, दिव्यांगता या पात्रता का अनुमान लगाने के लिए शिकायतों का कभी उपयोग नहीं किया जाता।",
"dash.insight":"{ward} में {cat} रिपोर्टों में {trend} रुझान दिखता है (इस सप्ताह {last7} बनाम पिछले सप्ताह {prev7}), अगले 7 दिनों में लगभग {next7} और अपेक्षित हैं। {rec} अलग से, इस महीने {searches} निवासियों ने योजना पात्रता जाँची, जो अक्सर {cats} सहायता से मेल खाती है; एक दस्तावेज़-सहायता शिविर भागीदारी बढ़ा सकता है।","dash.insightRec":"सुझाव: {action}","dash.insightNoRec":"अभी किसी नागरिक समूह को तत्काल ध्यान देने की ज़रूरत नहीं।","dash.noStandout":"अभी कोई वार्ड अलग नहीं दिखता।","dash.view":"देखें","dash.next7":"{last7} बनाम {prev7} · अगले 7 दिन ≈ {n}","dash.emBanner":"आपके क्षेत्रों में {n} खुली आपात स्थितियाँ · {m} {h}-घंटे के लक्ष्य से आगे","dash.emOpen":"आपातकाल कतार खोलें →",
"dash.kpiOpen":"खुली शिकायतें","dash.kpiHot":"सक्रिय हॉटस्पॉट (70+)","dash.kpiWeek":"इस सप्ताह निवासी रिपोर्ट","dash.kpiPast":"सेवा लक्ष्य से परे","dash.vsLast":"पिछले सप्ताह से {sign}{pct}%","dash.needsAttention":"ध्यान चाहिए","dash.allOnTime":"सब समय पर","dash.filterAll":"सभी",
"depts.eyebrow":"सरकार · विभाग","depts.title":"विभाग का प्रदर्शन","depts.scorecard":"स्कोरकार्ड · पिछले 14 दिन","depts.targets":"सेवा लक्ष्य: पानी 24 घं · कचरा 48 घं · रोशनी 72 घं · जल निकासी 72 घं · सड़कें 7 दिन",
"depts.kpiResolved":"हल हुए (14 दिन)","depts.kpiWithin":"लक्ष्य के भीतर ठीक","depts.kpiEsc":"उच्चाधिकारी तक","depts.kpiRating":"औसत नागरिक रेटिंग","depts.thDepartment":"विभाग","depts.thOpen":"खुली","depts.thResolved":"हल हुए","depts.thAvg":"ठीक होने का औसत समय","depts.thWithin":"लक्ष्य के भीतर","depts.thOverdue":"विलंबित","depts.thRating":"नागरिक रेटिंग","depts.target":"लक्ष्य {d}","depts.bestOnTime":"सबसे समयनिष्ठ",
"depts.escalated":"उच्चाधिकारी तक भेजी शिकायतें","depts.escalatedSub":"वे शिकायतें जो अपने लक्ष्य से चूकीं और ज़ोनल अधिकारी को भेजी गईं, या जिन्हें नागरिकों ने उच्चाधिकारी तक पहुँचाया।","depts.whatCitizensSay":"नागरिक क्या कहते हैं","depts.noEscalations":"कोई खुली उच्चाधिकारी शिकायत नहीं।","depts.late":"{d} देर","depts.ratingsNote":"रेटिंग तब ली जाती है जब कोई नागरिक मरम्मत की पुष्टि करता है। दोबारा खोली गई शिकायतें विभाग की समय-निष्ठता दर के विरुद्ध गिनी जाती हैं।","depts.stars":"{n} स्टार",
"foot.protoL":"प्रोटोटाइप।","foot.proto":"सभी शिकायतें, वार्ड और आँकड़े एक काल्पनिक शहर के लिए कृत्रिम डेमो डेटा हैं, और पेज रीलोड होने पर रीसेट हो जाते हैं। प्राथमिकता स्कोर काम को क्रम देने के लिए 0–100 का सूचकांक है, नुकसान की संभावना नहीं।","foot.rules1":"योजना के नियम सार्वजनिक दिशानिर्देशों से सरलीकृत हैं और बदल सकते हैं; अंतिम पात्रता जारी करने वाला विभाग तय करता है। देखें","foot.rules2":"केंद्रीय मंत्रालयों को शिकायतें यहाँ से जाती हैं",
"nav.mainMenu":"मुख्य मेनू","nav.language":"भाषा","nav.signOut":"साइन आउट","nav.govViews":"सरकारी दृश्य",
"notif.aria":"सूचनाएँ","login.langAria":"भाषा","login.whoAria":"आप कौन हैं?","login.otpAria":"वन-टाइम कोड","login.demoAdminWards":"(सभी 8 वार्ड)",
"report.mapAria":"आपके क्षेत्र का नक्शा। पिन लगाने के लिए टैप करें।","dash.filterAria":"श्रेणी के अनुसार नक्शा छाँटें","dash.mapAria":"आपके क्षेत्रों का सैटेलाइट नक्शा, प्राथमिकता स्कोर के अनुसार छायांकित",
"admin.selectedLabel":"चयनित","admin.allOpen":"सभी खुली","admin.selectOne":"{ref} चुनें","admin.mergedTitle":"एक ही समस्या की रिपोर्टें एक मुद्दे में मिलाई गईं",
"home.mapAria":"{area} का नक्शा","home.gpBody":"ग्राम पंचायत {area}","home.residentsOpen":"{n} निवासी · खुली {d}","review.progress":"प्रगति",
"role.official":"अधिकारी","role.notSignedIn":"साइन इन नहीं",
"ai.byClaude":"Claude AI","ai.byRules":"अंतर्निहित सुरक्षा जाँच",
"triage.mentions":"इसमें {why} का ज़िक्र है।","triage.nothing":"इसमें ऐसा कुछ नहीं जो जीवन या संपत्ति के तत्काल खतरे की ओर इशारा करे।",
"list.and":" और ","why.liveWire":"एक जीवित बिजली का तार या करंट का खतरा","why.manhole":"एक खुला मैनहोल जिसमें कोई गिर सकता है","why.fire":"आग","why.gasLeak":"गैस रिसाव","why.collapse":"गिरती हुई दीवार या ढाँचा","why.fallenTree":"गिरा हुआ पेड़","why.flood":"घरों में घुसता बाढ़ का पानी","why.contaminated":"दूषित पेयजल","why.cyclone":"तूफान या चक्रवात से नुकसान",
"due.left":"{d} शेष","due.late":"{d} देर","due.fixedIn":"{d} में ठीक","due.fixedLate":"देर से ठीक","due.pastTarget":"लक्ष्य से परे",
"report.gistDays":"{n} दिन के लिए","report.photoAlt":"संलग्न फोटो","review.photoAlt":"आपकी फोटो","admin.photoAlt":"नागरिक द्वारा संलग्न फोटो",
"dash.sumOpen":"{area} में खुली शिकायतें।","dash.sumOneEmergency":"{n} एक आपात स्थिति है","dash.sumManyEmergency":"{n} आपात स्थितियाँ हैं","dash.sumDeadline":"{n} समय-सीमा से परे","dash.sumMostly":" — ज़्यादातर {ward} में {need}",
"dash.areaYours":"आपका क्षेत्र","dash.areaWards":"आपके वार्ड","dash.areaAllBmc":"सभी BMC वार्ड","dash.areaZone":"{z} ज़ोन","dash.rateMedian":"प्रति 1,000 पर {rate} रिपोर्ट बनाम मध्य {med} · अभाव सूचकांक {need}",
"admin.dupMerged":"{n} डुप्लिकेट रिपोर्ट मिलाई गईं।","admin.photoTag":"फोटो",
"depts.open":"खुली","depts.sumLine":"पिछले 14 दिनों में हल हुई शिकायतें, {pct}% अपने लक्ष्य के भीतर।","depts.sumOpenEsc":"{n} उच्चाधिकारी शिकायत खुली","depts.sumNoEsc":"कोई खुली उच्चाधिकारी शिकायत नहीं","depts.sumRating":"औसत नागरिक रेटिंग {r}","depts.sumNoRating":"अभी रेटिंग नहीं",
"toast.toEmergency":"{ref} आपातकाल कतार में भेजा गया","toast.movedTo":"{ref} {step} पर भेजा गया","toast.bulkMoved":"{n} शिकायतें {step} पर भेजी गईं","toast.mergedMoved":"{n} मिलाई गई रिपोर्ट {step} पर भेजी गईं","toast.splitOut":"{ref} एक अलग समस्या के रूप में अलग किया गया",
"admin.reasonEmergUp":"एक अधिकारी ने इसे आपातकाल कतार में भेजा।","admin.noteEmergUp":"अधिकारी द्वारा आपातकाल कतार में भेजा गया","admin.noteCrewSent":"आपातकालीन दल स्थल पर भेजा गया","admin.noteEmergResolved":"आपातकाल हल हुआ",
"admin.bulkSuffix":" (एडमिन द्वारा थोक अपडेट)","admin.updatedSuffix":" (एडमिन द्वारा अपडेट{extra})","admin.mergedReportsCount":", {n} मिलाई गई रिपोर्ट",
"admin.noteReopened":"नागरिक द्वारा दोबारा खोला गया: समस्या अब भी है","admin.noteEscalatedCitizen":"नागरिक द्वारा ज़ोनल अधिकारी तक पहुँचाया गया",
/* judge demo */
"login.judgeDemo":"जज डेमो","login.judgeDemoSub":"छह चरण, ऐप पर लाइव",
"jd.title":"जज डेमो · निर्देशित वॉकथ्रू","jd.sub":"लाइव ऐप पर छह चरण। हाइलाइट किए चरण पर “मेरे लिए करें” दबाएँ और वह अपने आप चल जाएगा।",
"jd.progress":"चरण {n} / {m}","jd.do":"मेरे लिए करें","jd.busy":"काम हो रहा है…","jd.close":"बंद करें","jd.hint":"हाइलाइट किए चरण पर “मेरे लिए करें” दबाएँ।","jd.err":"कुछ गड़बड़ हो गई। कृपया वह चरण दोबारा आज़माएँ।","jd.doneAll":"वॉकथ्रू पूरा — हर चरण लाइव ऐप पर चला।",
"jd.liveWire":"एक जीवित बिजली का तार या करंट का खतरा",
"jd.s1t":"एक निवासी ओड़िया में शिकायत दर्ज करता है","jd.s1b":"एक नागरिक साहिद नगर के पास सड़क पर पड़े जीवित तार की शिकायत ओड़िया में लिखकर देता है।","jd.s1r":"दर्ज {ref} · {ward} · {lang} में लिखा।",
"jd.s2t":"एआई जीवित तार को आपातकाल कतार में भेजता है","jd.s2b":"सहायक ओड़िया पाठ पढ़कर तय करता है कि यह आपातकाल है या नहीं।","jd.s2r":"{by} ने तय किया: आपातकाल · {reason}","jd.s2rNo":"{by} ने जाँचा: आपातकाल नहीं।",
"jd.s3t":"अधिकारी इसे लाइव देखता है","jd.s3b":"ज़ोनल अधिकारी का रजिस्टर अपने आप अपडेट होता है, 4 घंटे का दल लक्ष्य।","jd.s3r":"{ref} अधिकारी की स्क्रीन पर {area} में खुला है।",
"jd.s4t":"डुप्लिकेट एक मुद्दे में मिल जाते हैं","jd.s4b":"उसी तार की दूसरी रिपोर्ट आती है; दोनों एक मुद्दे में जुड़ जाती हैं।","jd.s4r":"{n} रिपोर्ट मिलाई गईं · मुद्दा {ref} के नेतृत्व में।",
"jd.s5t":"अधिकारी सभी हल करता है","jd.s5b":"एक टैप कार्य-आदेश की हर शिकायत को हल पर ले जाता है।","jd.s5r":"{area} में {n} शिकायतें हल हुईं।",
"jd.s6t":"निवासी ठीक होने की पुष्टि करता है","jd.s6b":"नागरिक ट्रैक पेज पर निवासी काम की पुष्टि करता है और रेटिंग देता है।","jd.s6r":"{ref} निवासी द्वारा पुष्ट · रेटिंग {rating}/5।",
"relief.title":"आप इनके लिए पात्र हो सकते हैं:","relief.check":"पात्रता जाँचें","relief.note":"ये मिलान केवल मार्गदर्शन हैं; अंतिम निर्णय विभाग करता है।",
"proof.title":"ठीक होने का प्रमाण","proof.help":"ठीक की गई जगह की एक तस्वीर लगाएँ और अपना स्थान साझा करें। यह शिकायत पिन के 50 मीटर के भीतर होना चाहिए।","proof.choose":"बाद की तस्वीर चुनें","proof.useLocation":"मेरा स्थान लें","proof.submit":"प्रमाण भेजें और हल करें","proof.locating":"आपका स्थान ढूँढा जा रहा है…","proof.required":"पहले बाद की तस्वीर लगाएँ।","proof.needLoc":"भेजने के लिए अपना स्थान (पिन के 50 मीटर भीतर) साझा करें।","proof.verdictTitle":"पहले/बाद की जाँच","proof.fixDone":"ठीक हुआ दिखता है","proof.fixNotVisible":"ठीक होना दिख नहीं रहा","proof.notChecked":"स्वतः जाँच नहीं हुई","proof.uploaded":"बाद की तस्वीर दर्ज; शिकायत अब हल है।","proof.failed":"प्रमाण भेजा नहीं जा सका। कृपया फिर कोशिश करें।","proof.awaiting":"निवासी की पुष्टि की प्रतीक्षा, या 72 घंटे बाद स्वतः बंद।",
"monsoon.title":"मानसून से पहले जाँचें","monsoon.sub":"पिछले 12 महीनों में नाली और जलभराव की सबसे अधिक शिकायतें। इनकी सफाई और जाँच पहले करें।","monsoon.print":"सूची प्रिंट करें","monsoon.rank":"#","monsoon.spot":"स्थान","monsoon.ward":"क्षेत्र","monsoon.count":"नाली/जलभराव रिपोर्ट","monsoon.none":"पिछले 12 महीनों में नाली या जलभराव की कोई रिपोर्ट नहीं।","monsoon.note":"इसे प्रिंट करके मानसून-पूर्व निरीक्षण दौरे पर ले जाएँ।","monsoon.marker":"मानसून से पहले"
});
Object.assign(T.or,{
"app.tagline":"ନାଗରିକ ବୁଦ୍ଧିମତ୍ତା · କଲ୍ୟାଣ ପ୍ରବେଶ",
"sub.home":"ଆପଣଙ୍କ ନାଗରିକ ଓ କଲ୍ୟାଣ ସାରାଂଶ","sub.report":"ଏକ ମିନିଟରୁ କମ୍ ସମୟ ଲାଗେ","sub.track":"ଆପଣଙ୍କ ଅଭିଯୋଗର ଲାଇଭ୍ ସ୍ଥିତି","sub.schemes":"କାରଣ ସହିତ ଯୋଗ୍ୟତା ଯାଞ୍ଚ","sub.dashboard":"ହଟସ୍ପଟ୍, ପୂର୍ବାନୁମାନ ଓ ସମ୍ପ୍ରଦାୟର ଆବଶ୍ୟକତା","sub.admin":"ପ୍ରତ୍ୟେକ ଅଭିଯୋଗ ଏକ ରେଜିଷ୍ଟରରେ","sub.depts":"ଗତି, ସେବା ଲକ୍ଷ୍ୟ ଓ ନାଗରିକ ରେଟିଂ",
"cat.waste.label":"ବର୍ଜ୍ୟ ପରିଚାଳନା","cat.waste.dept":"BMC · ପରିମଳ","cat.waste.act":"ପରିମଳ ନିରୀକ୍ଷଣ ଓ ଅଳିଆ ଉଠାଣ ଅଭିଯାନ ଧାର୍ଯ୍ୟ କରନ୍ତୁ; ଛାଡ଼ିଯାଇଥିବା ସଂଗ୍ରହ ପାଇଁ ସଂଗ୍ରହ ମାର୍ଗ ଯାଞ୍ଚ କରନ୍ତୁ।","cat.waste.gist":"ଅଳିଆ ଉଠାଯାଉନାହିଁ","cat.waste.need":"ପରିମଳ",
"cat.roads.label":"ରାସ୍ତା","cat.roads.dept":"BMC · ଇଞ୍ଜିନିୟରିଂ (ରାସ୍ତା)","cat.roads.act":"ରାସ୍ତା ନିରୀକ୍ଷକ ପଠାନ୍ତୁ; 48 ଘଣ୍ଟା ଭିତରେ ବିପଜ୍ଜନକ ଗାଡ଼ିଆକୁ ବ୍ୟାରିକେଡ୍ କରି ଭରନ୍ତୁ।","cat.roads.gist":"ରାସ୍ତା କ୍ଷତି ବା ଗାଡ଼ିଆ","cat.roads.need":"ରାସ୍ତା",
"cat.water.label":"ଜଳ ଯୋଗାଣ","cat.water.dept":"WATCO (ଓଡ଼ିଶା ଜଳ ନିଗମ)","cat.water.act":"ଲିକ୍ ଚିହ୍ନଟ ଦଳ ପଠାନ୍ତୁ ଏବଂ ଫିଡର ଲାଇନରେ ଚାପ ଯାଞ୍ଚ କରନ୍ତୁ।","cat.water.gist":"ପାଣି ଲିକ୍ ବା ଯୋଗାଣ ସମସ୍ୟା","cat.water.need":"ଜଳ ଯୋଗାଣ",
"cat.light.label":"ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍","cat.light.dept":"BMC · ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍","cat.light.act":"ଲାଇଟିଂ ସର୍କିଟ୍ ଯାଞ୍ଚ କରି ଖରାପ ଫିଟିଂ ବଦଳାନ୍ତୁ, ଅନ୍ଧାରରେ ବ୍ୟବହୃତ ମାର୍ଗରୁ ଆରମ୍ଭ କରନ୍ତୁ।","cat.light.gist":"ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍ କାମ କରୁନାହିଁ","cat.light.need":"ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍",
"cat.drain.label":"ଜଳ ନିଷ୍କାସନ","cat.drain.dept":"BMC · ଜଳ ନିଷ୍କାସନ","cat.drain.act":"ପରବର୍ତ୍ତୀ ବର୍ଷା ପୂର୍ବରୁ ବନ୍ଦ ନାଳ ପରିଷ୍କାର କରି ନିଷ୍କାସନ ଯାଞ୍ଚ କରନ୍ତୁ।","cat.drain.gist":"ନାଳ ବନ୍ଦ ବା ଉଛୁଳୁଛି","cat.drain.need":"ଜଳ ନିଷ୍କାସନ",
"gdept.waste":"ଗ୍ରାମ ପଞ୍ଚାୟତ · ପରିମଳ","gdept.roads":"ଗ୍ରାମୀଣ କାର୍ଯ୍ୟ / PMGSY · ଗ୍ରାମୀଣ ରାସ୍ତା","gdept.water":"RWSS · ଗ୍ରାମୀଣ ଜଳ ଯୋଗାଣ ଓ ପରିମଳ","gdept.light":"ଗ୍ରାମ ପଞ୍ଚାୟତ · ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍","gdept.drain":"ଗ୍ରାମ ପଞ୍ଚାୟତ · ଜଳ ନିଷ୍କାସନ",
"step.0":"ପ୍ରାପ୍ତ","step.1":"ନ୍ୟସ୍ତ","step.2":"ନିରୀକ୍ଷଣ","step.3":"କାର୍ଯ୍ୟ ଚାଲୁଛି","step.4":"ସମାଧାନ","step.5":"ନିଶ୍ଚିତ",
"stepNote.0":"ପଞ୍ଜୀକୃତ","stepNote.1":"ବିଭାଗକୁ ନ୍ୟସ୍ତ","stepNote.2":"କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ସରିଲା","stepNote.3":"ମରାମତି ଦଳ ସ୍ଥଳରେ","stepNote.4":"ବିଭାଗ ଦ୍ୱାରା ସମାଧାନ ଭାବେ ଚିହ୍ନିତ","stepNote.5":"ନାଗରିକ ମରାମତି ନିଶ୍ଚିତ କଲେ",
"note.loggedVia":"{source} ମାଧ୍ୟମରେ ପଞ୍ଜୀକୃତ","note.assigned":"{dept} କୁ ନ୍ୟସ୍ତ","note.escMissed":"ସ୍ୱୟଂଚାଳିତ ଭାବେ ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ନିକଟକୁ ପଠାଗଲା: ସେବା ସମୟସୀମା ମିସ୍ ହେଲା","note.escEmerg":"ସ୍ୱୟଂଚାଳିତ ଭାବେ ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ନିକଟକୁ ପଠାଗଲା: {h} ଘଣ୍ଟା ମଧ୍ୟରେ ଆପାତକାଳ ପହଞ୍ଚିଲା ନାହିଁ","note.emergConfirmed":"{by} ଦ୍ୱାରା ଆପାତକାଳ ନିଶ୍ଚିତ","note.movedUp":"{by} ଦ୍ୱାରା ଆପାତକାଳ କତାରକୁ ପଠାଗଲା","note.movedDown":"ନାଗରିକ ଏହାକୁ ଆପାତକାଳ ବୋଲି ଦର୍ଶାଇଲେ; {by} ଏହାକୁ ସାଧାରଣ କତାରକୁ ପଠାଇଲା","note.checkedNotEmerg":"{by} ଦ୍ୱାରା ଯାଞ୍ଚ ହେଲା: ଆପାତକାଳ ନୁହେଁ","note.photoMatch":"ଫଟୋ ଅଭିଯୋଗ ସହ ମେଳ ଖାଉଛି, {by} ଦ୍ୱାରା ଯାଞ୍ଚ ହେଲା","note.photoNoMatch":"ଫଟୋ ଅଭିଯୋଗ ସହ ମେଳ ନଖାଇପାରେ, {by} ଦ୍ୱାରା ଯାଞ୍ଚ ହେଲା","note.filedTogether":"{refs} ସହିତ ଏକ ରିପୋର୍ଟରେ କୁହାଯାଇଥିବା ସମସ୍ୟା ଭାବେ ଦାଖଲ","note.linkedWo":"ଏହି ୱାର୍ଡରେ ସେହି ସମସ୍ୟା ପାଇଁ କାର୍ଯ୍ୟ ଆଦେଶ {id} ସହ ଯୋଡ଼ାଗଲା","note.metoo":"ଆଉ ଜଣେ ନାଗରିକ ସେହି ସମସ୍ୟା ନିଶ୍ଚିତ କଲେ","note.woCovers":"{step} · କାର୍ଯ୍ୟ ଆଦେଶ {id} ରେ {n} ଅଭିଯୋଗ ଅଛି",
"src.web":"ୱେବ୍ ପୋର୍ଟାଲ","src.mobile":"ମୋବାଇଲ୍ ଆପ୍","src.whatsapp":"WhatsApp","src.ivr":"IVR ଫୋନ୍ କଲ୍","src.csc":"CSC କିଓସ୍କ","src.voice":"ସ୍ୱର (ୱେବ୍)",
"haz.wire.label":"ଚାଲୁ / ପଡ଼ିଥିବା ବିଦ୍ୟୁତ ତାର ବା ସ୍ପାର୍କ କରୁଥିବା ଖୁଣ୍ଟ","haz.wire.office":"TPCODL (ବିଦ୍ୟୁତ କମ୍ପାନୀ) + BMC ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍",
"haz.manhole.label":"ଖୋଲା ମ୍ୟାନହୋଲ","haz.manhole.office":"BMC ଜଳ ନିଷ୍କାସନ",
"haz.flood.label":"ଘରେ ବନ୍ୟା ପାଣି ପଶିବା","haz.flood.officeGp":"ଗ୍ରାମ ପଞ୍ଚାୟତ ବିପର୍ଯ୍ୟୟ କୋଷ୍ଠ","haz.flood.officeNn":"BMC ବିପର୍ଯ୍ୟୟ କୋଷ୍ଠ",
"haz.tree.label":"ପଡ଼ିଥିବା ଗଛ","haz.tree.officeGp":"ଗ୍ରାମ ପଞ୍ଚାୟତ ବିପର୍ଯ୍ୟୟ କୋଷ୍ଠ","haz.tree.officeNn":"BMC ଉଦ୍ୟାନ · ବିପର୍ଯ୍ୟୟ କୋଷ୍ଠ",
"cue.0":"ଦୁର୍ଗନ୍ଧ ଅଭିଯୋଗ","cue.1":"ଦୁର୍ଘଟଣା ଉଲ୍ଲେଖ ଅଛି","cue.2":"ପିଲା ବା ବିଦ୍ୟାଳୟ ପ୍ରଭାବିତ","cue.3":"ମଶା ବା ରୋଗ ଆଶଙ୍କା ଉଲ୍ଲେଖ","cue.4":"ସୁରକ୍ଷା ଚିନ୍ତା ଉଠାଯାଇଛି","cue.5":"ଅସହାୟ ଲୋକ ପ୍ରଭାବିତ","cue.6":"ବନ୍ୟା ସୂଚନା","cue.7":"ଝଡ଼ କ୍ଷତି ସୂଚନା",
"lvl.high":"ଉଚ୍ଚ","lvl.medium":"ମଧ୍ୟମ","lvl.normal":"ସାଧାରଣ","trend.rising":"ବଢ଼ୁଛି","trend.falling":"କମୁଛି","trend.steady":"ସ୍ଥିର",
"fac.residents":"ନିବାସୀଙ୍କ ଅଭିଯୋଗ","fac.growth":"ବୃଦ୍ଧି ଧାରା","fac.age":"ଅସମାହିତ ଅବଧି","fac.severity":"ଗମ୍ଭୀରତା ସଙ୍କେତ",
"fac.residents.why":"7 ଦିନରେ {n} ନିବାସୀ ରିପୋର୍ଟ, “ମୁଁ ମଧ୍ୟ” ସହିତ (ପ୍ରତ୍ୟେକ 3 ପଏଣ୍ଟ, ସର୍ବାଧିକ 35)",
"fac.growth.this":"ଏହି ସପ୍ତାହ {last7} ବନାମ ପୂର୍ବ ସପ୍ତାହ {prev7} ({sign}{pct}%)","fac.growth.none":"ପୂର୍ବ ସପ୍ତାହ କିଛି ନାହିଁ; ଏହି ସପ୍ତାହ {last7}",
"fac.age.why":"ସର୍ବ ପୁରାତନ ଖୋଲା ଅଭିଯୋଗ {n} ଦିନ ପୁରୁଣା (ପ୍ରତିଦିନ 2 ପଏଣ୍ଟ)","fac.age.none":"କୌଣସି ଖୋଲା ଅଭିଯୋଗ ନାହିଁ",
"fac.severity.why":"ସାମ୍ପ୍ରତିକ {pct}% ଅଭିଯୋଗରେ ସ୍ୱାସ୍ଥ୍ୟ, ସୁରକ୍ଷା ବା ଅସହାୟ ଲୋକଙ୍କ ଉଲ୍ଲେଖ ଅଛି",
"quick.0":"ଗଛ ପଡ଼ିଛି","quick.0.text":"ଏକ ପଡ଼ିଥିବା ଗଛ ରାସ୍ତା ଅବରୋଧ କରୁଛି।",
"quick.1":"ଘରେ ପାଣି ପଶୁଛି","quick.1.text":"ବନ୍ୟା ପାଣି ଆମ ଘରେ ପଶୁଛି।",
"quick.2":"ତାର ପଡ଼ିଛି","quick.2.text":"ବିଦ୍ୟୁତ ତାର ପଡ଼ିଛି ଏବଂ ଖୁଣ୍ଟରୁ ସ୍ପାର୍କ ବାହାରୁଛି। ଶକ୍ ହେବାର ବିପଦ।",
"quick.3":"ରାସ୍ତା ଅବରୋଧ","quick.3.text":"ରାସ୍ତା ଅବରୋଧ ହୋଇଛି ଏବଂ ଯାନ ଯାଇପାରୁନାହିଁ।",
"storm.bannerTitle":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ମୋଡ୍ ଚାଲୁ — ସୁରକ୍ଷା ମାର୍ଗଦର୍ଶନ",
"storm.tips":"ଘର ଭିତରେ ରୁହନ୍ତୁ ଏବଂ ଝରକାରୁ ଦୂରେ ରୁହନ୍ତୁ। ପଡ଼ିଥିବା ତାର, ଖୁଣ୍ଟ ବା ଗଛକୁ କେବେ ଛୁଅଁନ୍ତୁ ନାହିଁ — ବିଦ୍ୟୁତ କମ୍ପାନୀ ପାଇଁ 1912, ଜୀବନ ପ୍ରତି ଯେକୌଣସି ବିପଦ ପାଇଁ 112 କୁ କଲ୍ କରନ୍ତୁ। ପାଣି ବଢ଼ୁଥିଲେ ଉଚ୍ଚ ସ୍ଥାନକୁ ଯାଆନ୍ତୁ, ଏବଂ କେବଳ ଆଚ୍ଛାଦିତ ବା ଉତ୍ତପ୍ତ ପାଣି ପିଅନ୍ତୁ।",
"storm.switchTitle":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ମୋଡ୍",
"storm.on":"ଚାଲୁ · 2 ଘଣ୍ଟା ଦଳ ଲକ୍ଷ୍ୟ · ପ୍ରତ୍ୟେକ ଉପଭୋକ୍ତା ପାଇଁ ସୁରକ୍ଷା ବ୍ୟାନର · ଶୀଘ୍ର ରିପୋର୍ଟ ବଟନ୍ · ମ୍ୟାପରେ ଝଡ଼ ସ୍ତର।",
"storm.off":"ବନ୍ଦ · ସାଧାରଣ 4 ଘଣ୍ଟା ଆପାତକାଳୀନ ଦଳ ଲକ୍ଷ୍ୟ।",
"storm.turnOn":"ଚାଲୁ କରନ୍ତୁ","storm.turnOff":"ବନ୍ଦ କରନ୍ତୁ","storm.damageMark":"ଝଡ଼ କ୍ଷତି",
"toast.cycloneFail":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ମୋଡ୍ ବଦଳାଯାଇପାରିଲା ନାହିଁ","toast.cycloneOn":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ମୋଡ୍ ଚାଲୁ ଅଛି — ଆପାତକାଳୀନ ଦଳ ଲକ୍ଷ୍ୟ ଏବେ 2 ଘଣ୍ଟା","toast.cycloneOff":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ମୋଡ୍ ବନ୍ଦ ଅଛି — ଆପାତକାଳୀନ ଦଳ ଲକ୍ଷ୍ୟ ପୁଣି 4 ଘଣ୍ଟା","toast.serverUnreachable":"ସର୍ଭର ସହିତ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ",
"detect.typing":"ଆପଣ ଟାଇପ୍ କରୁଥିବା ବେଳେ ଆମେ ସମସ୍ୟାର ପ୍ରକାର ଓ ସଠିକ୍ କାର୍ଯ୍ୟାଳୟ ନିର୍ଣ୍ଣୟ କରିବୁ।",
"detect.looksLike":"ଏହା {cats} ଭଳି ଦେଖାଯାଉଛି, ଯାହା {dept} ଦ୍ୱାରା ପରିଚାଳିତ।","detect.unknown":"ଆମେ ସମସ୍ୟାର ପ୍ରକାର ଚିହ୍ନଟ କରିପାରିଲୁ ନାହିଁ।","detect.separate":"ଏହା {n} ଅଲଗା ସମସ୍ୟା ଭଳି ପଢ଼ାଯାଉଛି।",
"detect.notRight":"ଠିକ୍ ନାହିଁ?","detect.chooseOne":"ଗୋଟିଏ ବାଛନ୍ତୁ:","detect.auto":"ସ୍ୱଚାଳିତ: {label}","detect.choose":"ବାଛନ୍ତୁ…",
"home.guest":"ଅତିଥି","home.guestTitle":"ଆପଣ ଅତିଥି ଭାବେ ଦେଖୁଛନ୍ତି","home.guestBody":"ଆପଣ {area} ରେ ସମସ୍ୟା ଜଣାଇପାରିବେ। ଆପଣଙ୍କ ଅଭିଯୋଗ ସଂରକ୍ଷିତ ରଖିବା ଓ SMS ଅପଡେଟ୍ ପାଇବା ପାଇଁ ଆପଣଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର ସହିତ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।",
"home.mobile":"ମୋବାଇଲ୍","home.verified":"ଯାଞ୍ଚିତ","home.yourArea":"ଆପଣଙ୍କ ଅଞ୍ଚଳ","home.handledBy":"ଦ୍ୱାରା ପରିଚାଳିତ","home.citizenId":"ନାଗରିକ ID","home.notAdded":"ଯୋଡ଼ାଯାଇ ନାହିଁ","home.cityBody":"ଭୁବନେଶ୍ୱର ପୌର ନିଗମ",
"home.statFiled":"ଅଭିଯୋଗ ଦାଖଲ","home.statProgress":"ଚାଲୁଛି","home.statFixed":"ଠିକ୍ ହେଲା",
"home.areaMap":"ମ୍ୟାପରେ ଆପଣଙ୍କ ଅଞ୍ଚଳ","home.openProblems":"{n} ଖୋଲା ସମସ୍ୟା","home.problemsNow":"ଏବେ ଆପଣଙ୍କ ଅଞ୍ଚଳର ସମସ୍ୟା","home.openCount":"{n} ଖୋଲା","home.noOpen":"ଆପଣଙ୍କ ଅଞ୍ଚଳରେ କୌଣସି ଖୋଲା ସମସ୍ୟା ଜଣାଯାଇ ନାହିଁ।",
"home.workByGp":"ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ଗ୍ରାମ ପଞ୍ଚାୟତର କାର୍ଯ୍ୟ","home.workByBmc":"ଆପଣଙ୍କ ଅଞ୍ଚଳରେ BMC ର କାର୍ଯ୍ୟ",
"home.yourComplaints":"ଆପଣଙ୍କ ଅଭିଯୋଗ","home.seeAll":"ସମସ୍ତ ଦେଖନ୍ତୁ","home.thNumber":"ସଂଖ୍ୟା","home.thProblem":"ସମସ୍ୟା","home.thFiled":"ଦାଖଲ","home.thFixTarget":"ସମାଧାନ ଲକ୍ଷ୍ୟ","home.thStatus":"ସ୍ଥିତି","home.demoNote":"ପ୍ରୋଟୋଟାଇପ୍ ପାଇଁ ଡେମୋ ଡାଟା।",
"works.completed":"ସମ୍ପୂର୍ଣ୍ଣ","works.inProgress":"ଚାଲୁଛି","works.planned":"ଯୋଜିତ","works.workOrderOpened":"କାର୍ଯ୍ୟ ଆଦେଶ ଖୋଲାଗଲା","works.fixed":"ଠିକ୍ ହେଲା","works.handledTogether":"{n} ଅଭିଯୋଗ ଏକତ୍ର ପରିଚାଳିତ",
"works.routineTitle":"ନିୟମିତ ସଫାଇ ଅଭିଯାନ","works.routineBody":"ମୁଖ୍ୟ ଗାଲି ଝାଡ଼ୁ ଦେଇ ସଫା କରାଗଲା।",
"ago.in":"{n} ଦିନରେ","ago.ago":"{n} ଦିନ ପୂର୍ବେ","ago.today":"ଆଜି",
"report.step1":"1 · ବର୍ଣ୍ଣନା କରନ୍ତୁ","report.step2":"2 · ଯାଞ୍ଚ କରି ଦାଖଲ କରନ୍ତୁ","report.langQ":"ଆପଣ କେଉଁ ଭାଷାରେ ଲେଖିବେ?","report.whatProblem":"ସମସ୍ୟା କଣ?","report.describeAria":"ସମସ୍ୟାର ବର୍ଣ୍ଣନା କରନ୍ତୁ",
"report.quickLabel":"ଘୂର୍ଣ୍ଣିବଳୟ / ବନ୍ୟା ଶୀଘ୍ର ରିପୋର୍ଟ:","report.samplesLabel":"କଣ ଲେଖିବେ ଜାଣି ନାହିଁ? ଏକ ଉଦାହରଣ ଛୁଅଁନ୍ତୁ:",
"report.addPhoto":"ଏକ ଫଟୋ ଯୋଡ଼ନ୍ତୁ","report.photoHelp":"ଏକ ସ୍ପଷ୍ଟ ଫଟୋ କ୍ଷେତ୍ର ଦଳକୁ ଶୀଘ୍ର ଖୋଜି ସମାଧାନ କରିବାରେ ସାହାଯ୍ୟ କରେ।","report.photoErr":"ଦୟାକରି ଏକ ଫଟୋ ବାଛନ୍ତୁ (JPG ବା PNG)।","report.photoTooBig":"ଏହି ଫଟୋ {mb} MB ରୁ ବଡ଼। ଦୟାକରି ଏକ ଛୋଟ ଫଟୋ ବାଛନ୍ତୁ।","report.photoWorking":"ଫଟୋ ଛୋଟ କରାଯାଉଛି…","report.attached":"{name} ସଂଲଗ୍ନ","report.remove":"ହଟାନ୍ତୁ",
"report.landmark":"ନିକଟସ୍ଥ ଲ୍ୟାଣ୍ଡମାର୍କ","report.optional":"(ବୈକଳ୍ପିକ)","report.landmarkPh":"ଯେପରି ପ୍ରାଥମିକ ବିଦ୍ୟାଳୟ ଫାଟକ ଆଗରେ",
"report.emergTitle":"ଏହା ଏକ ଆପାତକାଳ","report.emergHelp":"ବର୍ତ୍ତମାନ ଜୀବନ ବା ସମ୍ପତ୍ତି ପ୍ରତି ବିପଦ, ଯେପରି ଚାଲୁ ତାର, ଖୋଲା ମ୍ୟାନହୋଲ, ଅଗ୍ନି ବା ବନ୍ୟା। AI ପ୍ରତ୍ୟେକ ଅଭିଯୋଗ ଯାଞ୍ଚ କରି ସଠିକ୍ ଧାଡ଼ିକୁ ପଠାଏ, ଆପଣ ଏହାକୁ ନ ବାଛିଲେ ମଧ୍ୟ।",
"report.anon":"ଅଧିକାରୀଙ୍କଠାରୁ ମୋ ଫୋନ୍ ନମ୍ବର ଲୁଚାନ୍ତୁ","report.whereQ":"ଏହା ଠିକ୍ କେଉଁଠି?","report.continue":"ସମୀକ୍ଷା ପାଇଁ ଆଗକୁ ବଢ଼ନ୍ତୁ",
/* privacy consent */
"consent.onboard":"ମୁଁ ସହମତ ଯେ CivicShield AI ମୋ ଅଭିଯୋଗ ରେକର୍ଡ କରି ସମାଧାନ କରିବା ପାଇଁ ମୋ ମୋବାଇଲ୍ ନମ୍ବର, ମୋ ସ୍ଥାନ ଓ ମୁଁ ଯୋଡ଼ିଥିବା କୌଣସି ଫଟୋ ବ୍ୟବହାର କରିପାରିବ, ଯେ ସମ୍ପୃକ୍ତ ବିଭାଗର ଅଧିକାରୀ (ଅନ୍ୟ କେହି ନୁହେଁ) ଏଗୁଡ଼ିକ ଦେଖିପାରିବେ, ଏବଂ ଯେ ଏଗୁଡ଼ିକ 12 ମାସ ପର୍ଯ୍ୟନ୍ତ ରଖାଯାଏ।",
"consent.file":"ମୁଁ ସହମତ ଯେ CivicShield AI ଏହି ଅଭିଯୋଗ ରେକର୍ଡ କରି ସମାଧାନ କରିବା ପାଇଁ ମୋ ମୋବାଇଲ୍ ନମ୍ବର, ମୋ ସ୍ଥାନ ଓ ମୁଁ ଯୋଡ଼ିଥିବା କୌଣସି ଫଟୋ ବ୍ୟବହାର କରିପାରିବ, ଯେ ସମ୍ପୃକ୍ତ ବିଭାଗର ଅଧିକାରୀ (ଅନ୍ୟ କେହି ନୁହେଁ) ଏଗୁଡ଼ିକ ଦେଖିପାରିବେ, ଏବଂ ଯେ ଏଗୁଡ଼ିକ 12 ମାସ ପର୍ଯ୍ୟନ୍ତ ରଖାଯାଏ।",
"consent.read":"ସମ୍ପୂର୍ଣ୍ଣ ଗୋପନୀୟତା ସୂଚନା ପଢ଼ନ୍ତୁ","consent.required":"ଆଗକୁ ବଢ଼ିବା ପାଇଁ ଦୟାକରି ସହମତି ବକ୍ସରେ ଟିକ୍ କରନ୍ତୁ।",
"report.intro":"ଆମକୁ କୁହନ୍ତୁ {area} ରେ କଣ ଭୁଲ୍ ଅଛି। ଅଭିଯୋଗ କେବଳ ଆପଣଙ୍କ ନିଜ ଅଞ୍ଚଳ ଭିତରେ ଦାଖଲ ହୋଇପାରିବ, ଯାହା ଫଳରେ ସେମାନେ ସଠିକ୍ କାର୍ଯ୍ୟାଳୟରେ ପହଞ୍ଚିବେ।",
"report.useLocation":"ମୋ ସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ","report.finding":"ଆପଣଙ୍କୁ ଖୋଜୁଛୁ…","report.maphelp":"ଠିକ୍ ସ୍ଥାନରେ ପିନ୍ ରଖିବା ପାଇଁ ମ୍ୟାପରେ ଛୁଅଁନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କ ଫୋନର ସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ। ସଜାଡ଼ିବା ପାଇଁ ପିନ୍ ଟାଣନ୍ତୁ। ଡ୍ୟାସ୍ ବୃତ୍ତଟି {area}।","report.noPin":"ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପିନ୍ ନାହିଁ",
"report.describeFirst":"ପ୍ରଥମେ ଏକ ବା ଦୁଇ ବାକ୍ୟରେ ସମସ୍ୟା ବର୍ଣ୍ଣନା କରନ୍ତୁ।","report.placePin":"ସମସ୍ୟା ଥିବା ସ୍ଥାନରେ ମ୍ୟାପରେ ଏକ ପିନ୍ ରଖନ୍ତୁ।","report.reading":" ଅଭିଯୋଗ ପଢ଼ାଯାଉଛି…","report.checking":" ଏହା କେତେ ଜରୁରୀ, ଯାଞ୍ଚ କରାଯାଉଛି…","report.chooseType":"ବର୍ଣ୍ଣନା ତଳେ ସମସ୍ୟାର ପ୍ରକାର ବାଛନ୍ତୁ।",
"report.outside":"ସେହି ସ୍ଥାନ {area} ରୁ ପ୍ରାୟ {d} ବାହାରେ। ଆପଣ କେବଳ ନିଜ ଅଞ୍ଚଳ ଭିତରେ ସମସ୍ୟା ଜଣାଇପାରିବେ; ଅନ୍ୟ ଅଞ୍ଚଳର ନିଜ କାର୍ଯ୍ୟାଳୟ ଅଛି।","report.inside":"{area} ଭିତରେ",
"report.noLocation":"ଏଠାରେ ସ୍ଥାନ ଉପଲବ୍ଧ ନାହିଁ। ପିନ୍ ରଖିବା ପାଇଁ ମ୍ୟାପରେ ଛୁଅଁନ୍ତୁ।","report.permissionOff":"ଏହି ପୃଷ୍ଠା ପାଇଁ ସ୍ଥାନ ଅନୁମତି ବନ୍ଦ ଅଛି।","report.noGeo":"ଆପଣଙ୍କ ସ୍ଥାନ ମିଳିପାରିଲା ନାହିଁ।","report.tapInstead":"ଏହା ବଦଳେ ପିନ୍ ରଖିବା ପାଇଁ ମ୍ୟାପରେ ଛୁଅଁନ୍ତୁ।",
"review.check":"ଆପଣଙ୍କ ଅଭିଯୋଗ ଯାଞ୍ଚ କରନ୍ତୁ","review.emergency":"ଆପାତକାଳ","review.priority":"{label} ପ୍ରାଥମିକତା",
"review.movedUp":"ଆପାତକାଳ ଧାଡ଼ିକୁ ଘୁଞ୍ଚାଗଲା","review.emergencyConfirmed":"ଆପାତକାଳ ନିଶ୍ଚିତ","review.movedUpBody":"ଆପଣ ଏହାକୁ ଆପାତକାଳ ଭାବେ ଚିହ୍ନିତ କରି ନାହାନ୍ତି, କିନ୍ତୁ ଏହା ସେପରି ଦେଖାଯାଉଛି। ","review.crewWithin":"ଏକ ଦଳ {h} ଘଣ୍ଟା ଭିତରେ ସ୍ଥଳରେ ପହଞ୍ଚିବା ଉଚିତ।","review.routedHazard":"ବିପଦ ({hazard}) ଅନୁସାରେ {office} କୁ ପଠାଗଲା।","review.decidedBy":"{by} ଦ୍ୱାରା ନିର୍ଣ୍ଣିତ",
"review.movedDown":"ସାଧାରଣ ଧାଡ଼ିକୁ ଘୁଞ୍ଚାଗଲା","review.movedDownBody":"ଆପଣ ଏହାକୁ ଆପାତକାଳ ଭାବେ ଚିହ୍ନିତ କରିଥିଲେ, କିନ୍ତୁ ଏହା ତତ୍କାଳ ବିପଦ ଭଳି ଦେଖାଯାଉନାହିଁ। {reason} ଏହା ତଥାପି ସାଧାରଣ ସମାଧାନ ଲକ୍ଷ୍ୟ ସହିତ {dept} କୁ ଯାଏ। ଯଦି ବର୍ତ୍ତମାନ କାହାର ଜୀବନ ବିପଦରେ ଅଛି, ତେବେ 112 କୁ କଲ୍ କରନ୍ତୁ।",
"review.youWrote":"ଆପଣ ଲେଖିଲେ ({lang})","review.sentAs":"କାର୍ଯ୍ୟାଳୟକୁ ଏହି ଭାବେ ପଠାଗଲା","review.odiaNote":"ଓଡ଼ିଆ ସମର୍ଥନ ନୂଆ। ଜଣେ ୱାର୍ଡ କର୍ମଚାରୀ ଅନୁବାଦ ଯାଞ୍ଚ କରନ୍ତି।",
"review.splitTitle":"ଏହା {n} ଅଲଗା ସମସ୍ୟା ଭଳି ପଢ଼ାଯାଉଛି","review.splitBody":"ରିପୋର୍ଟରେ {cats} ଉଲ୍ଲେଖ ଅଛି। ପ୍ରତ୍ୟେକ ବିଭାଗ ନିଜ ସମସ୍ୟା ଉପରେ କାମ କରେ, ତେଣୁ ଆପଣ ସେମାନଙ୍କୁ {n} ପରସ୍ପର ସହ ଲିଙ୍କ୍ ଅଭିଯୋଗ ଭାବେ ଦାଖଲ କରିପାରିବେ।","review.fileLinked":"{n} ଲିଙ୍କ୍ ଅଭିଯୋଗ ଭାବେ ଦାଖଲ କରନ୍ତୁ",
"review.kvArea":"ଅଞ୍ଚଳ","review.kvType":"ସମସ୍ୟା ପ୍ରକାର","review.kvGoesTo":"ଯାଏ","review.kvTarget":"ସମାଧାନ ଲକ୍ଷ୍ୟ","review.kvLandmark":"ଲ୍ୟାଣ୍ଡମାର୍କ","review.kvNumber":"ଆପଣଙ୍କ ନମ୍ବର","review.routedTag":"· ବିପଦ ଅନୁସାରେ ପଠାଗଲା","review.within":"{d} ଭିତରେ",
"review.hidden":"ଅଧିକାରୀଙ୍କଠାରୁ ଲୁଚିତ","review.shownPartly":"ଅଧିକାରୀଙ୍କୁ ଆଂଶିକ ଦେଖାଯାଏ","review.noPhoto":"କୌଣସି ଫଟୋ ଯୋଡ଼ାଯାଇ ନାହିଁ।","review.goBackAdd":"ଏକ ଯୋଡ଼ିବା ପାଇଁ ଫେରିଯାଆନ୍ତୁ",
"review.nearTitle":"{n} ନିବାସୀ ଏହାକୁ ପୂର୍ବରୁ {m} ମି ଦୂରରୁ ଜଣାଇଛନ୍ତି","review.metoo":"ଏହା ବଦଳେ {ref} ରେ ମୋ ସ୍ୱର ଯୋଡ଼ନ୍ତୁ","review.whyPriority":"ଏହି ପ୍ରାଥମିକତା କାହିଁକି?","review.scoredWith":"{area} ର ଅନ୍ୟ ସାମ୍ପ୍ରତିକ {label} ରିପୋର୍ଟ ସହିତ ସ୍କୋର କରାଯାଇଛି।","review.edit":"← ସମ୍ପାଦନ କରନ୍ତୁ","review.location":"ସ୍ଥାନ","review.seePin":"ୱାର୍ଡ କାର୍ଯ୍ୟାଳୟ ଓ କ୍ଷେତ୍ର ଦଳ ଏହି ପିନ୍ ଦେଖିବେ।",
"call.112":"112 · ଆପାତକାଳ","call.1912":"1912 · ବିଦ୍ୟୁତ","call.108":"108 · ଆମ୍ବୁଲାନ୍ସ",
"done.following":"ଆପଣ ଏବେ {ref} ଅନୁସରଣ କରୁଛନ୍ତି","done.submitted":"ଅଭିଯୋଗ ଦାଖଲ ହେଲା","done.metooBody":"{n} ନିବାସୀ ଏହା ଜଣାଇଛନ୍ତି, ଯାହା ଏହାର ପ୍ରାଥମିକତା ବଢ଼ାଏ।","done.refBody":"ଆପଣଙ୍କ ଅଭିଯୋଗ ସଂଖ୍ୟା {ref}। ଆମେ ଏହାକୁ SMS ମାଧ୍ୟମରେ ମଧ୍ୟ ପଠାଇଛୁ।",
"done.linkedBody":"{n} ଲିଙ୍କ୍ ଅଭିଯୋଗ ଭାବେ ଦାଖଲ — {refs}। ଏବେ ପ୍ରତ୍ୟେକ ବିଭାଗର ନିଜ ଟିକେଟ୍ ଅଛି, ଏବଂ ସେମାନେ ପରସ୍ପର ସହ ଲିଙ୍କ୍ ଅଛନ୍ତି।",
"done.emergBody":"ଏହା ଆପାତକାଳ ଧାଡ଼ିରେ ଅଛି, {office} କୁ ପଠାଯାଇଛି। ଏକ ଦଳ {h} ଘଣ୍ଟା ଭିତରେ ସ୍ଥଳରେ ପହଞ୍ଚିବା ଉଚିତ। ଯଦି ବର୍ତ୍ତମାନ କାହାର ଜୀବନ ବିପଦରେ ଅଛି, ତେବେ 112 କୁ କଲ୍ କରନ୍ତୁ।",
"done.withinDay":"ଏକ ଦିନ ଭିତରେ","done.assign":"{area} କାର୍ଯ୍ୟାଳୟ ଏହାକୁ {dept} କୁ ନ୍ୟସ୍ତ କରେ।","done.target":"{d} ସୁଦ୍ଧା","done.targetBody":"ସମାଧାନର ଲକ୍ଷ୍ୟ ତାରିଖ।","done.whenFixed":"ଯେତେବେଳେ ଠିକ୍ ହେବ","done.whenFixedBody":"ଆପଣଙ୍କୁ କାର୍ଯ୍ୟ ନିଶ୍ଚିତ କରି ରେଟିଂ ଦେବାକୁ କୁହାଯିବ।","done.track":"ଏହି ଅଭିଯୋଗ ଟ୍ରାକ୍ କରନ୍ତୁ","done.another":"ଅନ୍ୟ ଏକ ସମସ୍ୟା ଜଣାନ୍ତୁ",
"toast.updateFail":"{ref} ଅପଡେଟ୍ ହୋଇପାରିଲା ନାହିଁ","toast.metooFail":"ଆପଣଙ୍କ ସ୍ୱର ଯୋଡ଼ାଯାଇପାରିଲା ନାହିଁ","toast.submitFail":"ଅଭିଯୋଗ ଦାଖଲ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","toast.refreshFail":"ଦାଖଲ ହେଲା, କିନ୍ତୁ ସୂଚୀ ରିଫ୍ରେସ୍ ହୋଇନାହିଁ","toast.submitted":"ଅଭିଯୋଗ {ref} ଦାଖଲ ହେଲା","toast.submittedN":"{n} ଲିଙ୍କ୍ ଅଭିଯୋଗ ଦାଖଲ ହେଲା","toast.metooAdded":"{ref} ରେ ଆପଣଙ୍କ ସ୍ୱର ଯୋଡ଼ାଗଲା","toast.advanceFail":"କାର୍ଯ୍ୟ ଆଦେଶ ଆଗକୁ ବଢ଼ାଯାଇପାରିଲା ନାହିଁ","toast.advance":"{id}: {area} ର {n} ଅଭିଯୋଗ {step} କୁ ଘୁଞ୍ଚାଗଲା","toast.loadFail":"ସର୍ଭରରୁ ଅଭିଯୋଗ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ",
"voice.speak":"କୁହନ୍ତୁ","voice.stop":"ଅଟକାନ୍ତୁ","voice.listening":"ଶୁଣୁଛୁ… ଏବେ କୁହନ୍ତୁ","voice.micOff":"ଏହି ପୃଷ୍ଠା ପାଇଁ ମାଇକ୍ରୋଫୋନ୍ ବନ୍ଦ ଅଛି। ଆପଣ ଏହା ବଦଳେ ଟାଇପ୍ କରିପାରିବେ।","voice.stopped":"ସ୍ୱର ଇନପୁଟ୍ ଅଟକିଗଲା। ଆପଣ ଏହା ବଦଳେ ଟାଇପ୍ କରିପାରିବେ।","voice.unavailable":"ଏହି ବ୍ରାଉଜରରେ ସ୍ୱର ଇନପୁଟ୍ ଉପଲବ୍ଧ ନାହିଁ। ଦୟାକରି ଏହା ବଦଳେ ଟାଇପ୍ କରନ୍ତୁ।","voice.notOffered":"ଏଠାରେ ଏହି ଭାଷା ପାଇଁ ସ୍ୱର ଉପଲବ୍ଧ ନାହିଁ। ଦୟାକରି ଟାଇପ୍ କରନ୍ତୁ।","voice.cantStart":"ସ୍ୱର ଇନପୁଟ୍ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ଏହା ବଦଳେ ଟାଇପ୍ କରନ୍ତୁ।",
"notif.title":"ଆପଣଙ୍କ ଅଭିଯୋଗ ଉପରେ ଅପଡେଟ୍","notif.markRead":"ସମସ୍ତ ପଢ଼ା ଚିହ୍ନିତ କରନ୍ତୁ","notif.empty":"ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଅପଡେଟ୍ ନାହିଁ। ଜଣେ ଅଧିକାରୀ ଆପଣଙ୍କ ଅଭିଯୋଗ ଘୁଞ୍ଚାଇଲେ ଆପଣଙ୍କୁ ଏଠାରେ ଓ SMS ମାଧ୍ୟମରେ ସୂଚିତ କରାଯିବ।","search.ph":"ଅଭିଯୋଗ ସଂଖ୍ୟା ବା ସ୍ଥାନ ଖୋଜନ୍ତୁ","search.aria":"ଅଭିଯୋଗ ସଂଖ୍ୟା ବା ସ୍ଥାନ ଖୋଜନ୍ତୁ",
"toast.signedOut":"ସାଇନ୍ ଆଉଟ୍ ହେଲା","toast.signedIn":"{name} ଭାବେ ସାଇନ୍ ଇନ୍","toast.guestContinue":"ଅତିଥି ଭାବେ ଜାରି","toast.demoResetOff":"ଡେମୋ ରିସେଟ୍ ବନ୍ଦ ଅଛି","toast.demoResetDone":"ଡେମୋ ଡାଟା ରିସେଟ୍ ହେଲା","toast.resetFail":"ଡେମୋ ଡାଟା ରିସେଟ୍ ହୋଇପାରିଲା ନାହିଁ",
"ai.checking":"AI ଯାଞ୍ଚ କରାଯାଉଛି…","ai.connected":"Claude AI ସଂଯୁକ୍ତ","ai.offline":"AI ଅଫଲାଇନ୍ — ନିୟମ-ଆଧାରିତ ବ୍ୟାକଅପ୍","ai.connectedTitle":"ଆପାତକାଳୀନ ଶ୍ରେଣୀକରଣ, ଡୁପ୍ଲିକେଟ୍ ମିଶ୍ରଣ ଓ ଅଭିଯୋଗ ସାରାଂଶ Claude AI ଦ୍ୱାରା ନିର୍ଣ୍ଣିତ ହୁଏ।","ai.offlineTitle":"ସର୍ଭର ପାଖରେ ବର୍ତ୍ତମାନ Claude ଚାବି ନାହିଁ, ତେଣୁ ଅନ୍ତର୍ନିହିତ ସୁରକ୍ଷା ଯାଞ୍ଚ ନିର୍ଣ୍ଣୟ କରେ।",
"map.fail":"ମ୍ୟାପ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ। ଆପଣଙ୍କ ସଂଯୋଗ ଯାଞ୍ଚ କରି ପୁଣି ଲୋଡ୍ କରନ୍ତୁ।","map.noTile":"ଏହି ଜୁମ୍‌ରେ ମାନଚିତ୍ରର ବିବରଣୀ ଉପଲବ୍ଧ ନାହିଁ","map.loading":"ମ୍ୟାପ ଲୋଡ୍ ହେଉଛି…","map.satellite":"ସାଟେଲାଇଟ୍","map.street":"ରାସ୍ତା ମ୍ୟାପ","map.openOsm":"OpenStreetMap ରେ ଖୋଲନ୍ତୁ ↗","map.landmark":"ଲ୍ୟାଣ୍ଡମାର୍କ:","tl.escalated":"ଉଚ୍ଚ ଅଧିକାରୀଙ୍କୁ ପଠାଗଲା",
"login.badge":"BMC · ଗ୍ରାମ ପଞ୍ଚାୟତ · ନାଗରିକ","login.hero1":"ଆପଣଙ୍କ ସହର, ଆମର ଯତ୍ନ","login.hero2":"ଏକ ପରିଷ୍କାର ଭୁବନେଶ୍ୱର","login.heroSub":"ଆପଣଙ୍କ ଭାଷାରେ ସମସ୍ୟା ଜଣାନ୍ତୁ, ସମାଧାନ ପର୍ଯ୍ୟନ୍ତ ଅନୁସରଣ କରନ୍ତୁ, ଏବଂ ଆପଣ ଯୋଗ୍ୟ ଥିବା କଲ୍ୟାଣ ଯୋଜନା ଖୋଜନ୍ତୁ।",
"login.navSignin":"ସାଇନ୍ ଇନ୍","login.citizenSub":"ଜଣାନ୍ତୁ ଓ ଅନୁସରଣ କରନ୍ତୁ","login.gpSub":"ଗ୍ରାମାଞ୍ଚଳ","login.nnSub":"BMC ୱାର୍ଡ","login.or":"କିମ୍ବା","login.gpGuest":"ଅତିଥି ଭାବେ ଆଗକୁ ବଢ଼ନ୍ତୁ (ଗ୍ରାମ ପଞ୍ଚାୟତ)","login.nnGuest":"ଅତିଥି ଭାବେ ଆଗକୁ ବଢ଼ନ୍ତୁ (ପୌର ନିଗମ)",
"login.help":"ପ୍ରଥମ ଥର? ଆପଣଙ୍କ ନମ୍ବର ଯାଞ୍ଚ କରିବା ଦ୍ୱାରା ଖାତା ଖୋଲାଯାଏ। ଅତିଥିମାନେ ଅଭିଯୋଗ ସଂଖ୍ୟା ଦ୍ୱାରା ଜଣାଇ ଅନୁସରଣ କରିପାରିବେ।","login.changeNumber":"← ନମ୍ବର ବଦଳାନ୍ତୁ","login.enterCode":"କୁ ପଠାଯାଇଥିବା 6-ଅଙ୍କ କୋଡ୍ ଦର୍ଜ କରନ୍ତୁ ","login.demoCode":"ଡେମୋ କୋଡ୍","login.demoHint":"। ପ୍ରକୃତ ଆପରେ ଏହା SMS ଦ୍ୱାରା ଆସେ।","login.fill":"ଏହାକୁ ପୂରଣ କରନ୍ତୁ",
"login.welcome":"ସ୍ୱାଗତ!","login.onboardIntro":"ଆପଣଙ୍କ ନାମ ଓ ଅଞ୍ଚଳ କୁହନ୍ତୁ ଯାହାଫଳରେ ଆପଣଙ୍କ ଅଭିଯୋଗ ସଠିକ୍ କାର୍ଯ୍ୟାଳୟରେ ପହଞ୍ଚିବ।","login.name":"ଆପଣଙ୍କ ନାମ","login.namePh":"ଯେପରି ଅନନ୍ୟା ଦାସ","login.area":"ଆପଣଙ୍କ ଅଞ୍ଚଳ","login.chooseArea":"ଆପଣଙ୍କ ଅଞ୍ଚଳ ବାଛନ୍ତୁ…",
"login.gpId":"ପଞ୍ଚାୟତ ID","login.empId":"କର୍ମଚାରୀ ID","login.password":"ପାସୱାର୍ଡ","login.passwordPh":"ପାସୱାର୍ଡ","login.showPw":"ପାସୱାର୍ଡ ଦେଖାନ୍ତୁ","login.hidePw":"ପାସୱାର୍ଡ ଲୁଚାନ୍ତୁ","login.forgot":"ପାସୱାର୍ଡ ଭୁଲିଗଲେ?",
"login.forgotMsg":"ଏହାକୁ ରିସେଟ୍ କରିବାକୁ ଆପଣଙ୍କ ବ୍ଲକ୍ କିମ୍ବା BMC IT ପ୍ରଶାସକଙ୍କୁ କୁହନ୍ତୁ। ସୁରକ୍ଷା ପାଇଁ, ଅଧିକାରୀମାନେ ଏହି ସ୍କ୍ରିନରୁ ପାସୱାର୍ଡ ରିସେଟ୍ କରିପାରିବେ ନାହିଁ।","login.showDemo":"ଡେମୋ ଖାତା ଦେଖାନ୍ତୁ","login.demoIntro":"ଡେମୋ ପ୍ରମାଣପତ୍ର (କେବଳ DEMO_MODE ଚାଲୁ ଥିବା ସମୟରେ ଦେଖାଯାଏ):",
"login.demoCitizen":"ନାଗରିକ — ଯେକୌଣସି 10-ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର; କୋଡ୍ ସ୍କ୍ରିନରେ ଦେଖାଯାଏ।","login.demoGp":"ଗ୍ରାମ ପଞ୍ଚାୟତ — ","login.demoBmc":"BMC ଜୋନାଲ୍ ଅଧିକାରୀ — ","login.demoAdmin":"BMC କମିଶନର — ","login.demoPw":"ପ୍ରତ୍ୟେକ ଅଧିକାରୀ ଖାତା ପାଇଁ ପାସୱାର୍ଡ — ",
"login.legal":"HIMOVATION 2026 ପାଇଁ ପ୍ରୋଟୋଟାଇପ୍ · ଏହା ସରକାରୀ ସେବା ନୁହେଁ। ଖାତାଗୁଡ଼ିକ କେବଳ ଡେମୋ ଡାଟା; ପ୍ରକୃତ ବ୍ୟକ୍ତିଗତ ବିବରଣୀ ବ୍ୟବହାର କରନ୍ତୁ ନାହିଁ।",
"err.phone":"6, 7, 8 କିମ୍ବା 9 ରେ ଆରମ୍ଭ ହେଉଥିବା 10-ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର ଦର୍ଜ କରନ୍ତୁ।","err.sendFail":"କୋଡ୍ ପଠାଯାଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","err.server":"ସର୍ଭର ସହିତ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ। ଆପଣଙ୍କ ସଂଯୋଗ ଯାଞ୍ଚ କରନ୍ତୁ।","err.otpAll":"କୋଡର ସମସ୍ତ 6 ଅଙ୍କ ଦର୍ଜ କରନ୍ତୁ।","err.otpWrong":"ସେହି କୋଡ୍ ମେଳ ଖାଉନାହିଁ। SMS ଯାଞ୍ଚ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","err.name":"ଦୟାକରି ଆପଣଙ୍କ ନାମ ଦର୍ଜ କରନ୍ତୁ।","err.area":"ଦୟାକରି ଆପଣଙ୍କ ଅଞ୍ଚଳ ବାଛନ୍ତୁ।","err.createFail":"ଆପଣଙ୍କ ଖାତା ସୃଷ୍ଟି ହୋଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","err.officialGp":"ଆପଣଙ୍କ ପଞ୍ଚାୟତ ID ଓ ପାସୱାର୍ଡ ଦର୍ଜ କରନ୍ତୁ।","err.officialNn":"ଆପଣଙ୍କ କର୍ମଚାରୀ ID ଓ ପାସୱାର୍ଡ ଦର୍ଜ କରନ୍ତୁ।","err.creds":"ID କିମ୍ବା ପାସୱାର୍ଡ ଭୁଲ୍।",
"toast.demoShown":"ଡେମୋ କୋଡ୍ ସ୍କ୍ରିନରେ ଦେଖାଗଲା","toast.smsSent":"କୋଡ୍ SMS ଦ୍ୱାରା ପଠାଗଲା","login.resendPrompt":"ପାଇନାହାନ୍ତି?","login.resendBtn":"ନୂଆ କୋଡ୍ ପଠାନ୍ତୁ","login.resendIn":"ଆପଣ {s} ସେକେଣ୍ଡରେ ନୂଆ କୋଡ୍ ମାଗିପାରିବେ","toast.newCode":"ନୂଆ କୋଡ୍ ପଠାଗଲା","toast.newCodeFail":"ନୂଆ କୋଡ୍ ପଠାଯାଇପାରିଲା ନାହିଁ","toast.almost":"ପ୍ରାୟ ହୋଇଗଲା — ଆପଣଙ୍କ ନାମ ଓ ଅଞ୍ଚଳ କୁହନ୍ତୁ","toast.guestFail":"ଅତିଥି ଭାବେ ଆଗକୁ ବଢ଼ାଯାଇପାରିଲା ନାହିଁ","login.otpDigit":"ଅଙ୍କ {n}",
"track.eyebrow":"ନାଗରିକ ପ୍ୟାନେଲ୍","track.intro":"ପ୍ରତ୍ୟେକ ଅଭିଯୋଗ କିଏ ସମ୍ଭାଳୁଛି, କେବେ ଦେୟ, ଏବଂ ପରେ କଣ ହେବ ଦେଖନ୍ତୁ। ସମାଧାନ ନିଶ୍ଚିତ କରନ୍ତୁ, ସେବାକୁ ରେଟିଂ ଦିଅନ୍ତୁ, କିମ୍ବା ଡେରି ହେଲେ ଉଚ୍ଚ ଅଧିକାରୀଙ୍କ ପାଖରେ ପହଞ୍ଚାନ୍ତୁ।",
"track.byNo":"ଅଭିଯୋଗ ସଂଖ୍ୟା ଦ୍ୱାରା ଅନୁସରଣ କରନ୍ତୁ","track.refPh":"ଯେପରି BBS/BMC/2026/004817","track.go":"ଅନୁସରଣ କରନ୍ତୁ","track.yours":"ଆପଣଙ୍କ ଅଭିଯୋଗ (ନମୁନା)","track.late":"ଡେରି",
"track.emptyEyebrow":"ଏପର୍ଯ୍ୟନ୍ତ ଅନୁସରଣ କରିବାକୁ କିଛି ନାହିଁ","track.emptyTitle":"ଏହି ଡିଭାଇସରେ କୌଣସି ଅଭିଯୋଗ ନାହିଁ","track.emptyBody":"ଉପରେ ଆପଣଙ୍କ SMSରୁ ଅଭିଯୋଗ ସଂଖ୍ୟା ଦର୍ଜ କରନ୍ତୁ, କିମ୍ବା ନୂଆ ସମସ୍ୟା ଜଣାନ୍ତୁ।","track.notFoundEyebrow":"ମିଳିଲା ନାହିଁ","track.notFoundBody":"{ref} ସଂଖ୍ୟା ସହିତ କୌଣସି ଅଭିଯୋଗ ନାହିଁ। ଆପଣଙ୍କ SMSରେ ସଂଖ୍ୟା ଯାଞ୍ଚ କରନ୍ତୁ; ଏହା BBS/BMC/2026/004817 ଭଳି ଦେଖାଯାଏ।",
"track.complaint":"ଅଭିଯୋଗ",
"track.next.0":"ୱାର୍ଡ କାର୍ଯ୍ୟାଳୟ ଏହାକୁ ସାଧାରଣତଃ ଏକ ଦିନ ଭିତରେ {dept} କୁ ଦିଏ।","track.next.1":"ଜଣେ ନିରୀକ୍ଷକ ସମସ୍ୟା ଯାଞ୍ଚ କରିବାକୁ ସ୍ଥଳ ପରିଦର୍ଶନ କରନ୍ତି।","track.next.2":"ଏକ ମରାମତି ଦଳ ଧାର୍ଯ୍ୟ କରାଯାଇଛି।","track.next.3":"ଦଳ ଏହା ଉପରେ କାମ କରୁଛି। ସରିଲେ ଆପଣଙ୍କୁ SMS ଆସିବ।","track.next.4":"ବିଭାଗ କହେ ଏହା ଠିକ୍ ହୋଇଗଲା। ସତ୍ୟ କି?","track.next.5":"ବନ୍ଦ। ନିଶ୍ଚିତ କରିବା ପାଇଁ ଧନ୍ୟବାଦ।",
"track.lateTitle":"ଏହା ନିଜ ସେବା ଲକ୍ଷ୍ୟଠାରୁ {d} ଆଗେ","track.escalated":"ଏହା ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ପାଖକୁ ପଠାଯାଇଛି।","track.canEscalate":"ଆପଣ ଏହାକୁ ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ପାଖକୁ ପଠାଇପାରିବେ।","track.escalate":"ଉଚ୍ଚ ଅଧିକାରୀଙ୍କୁ ପଠାନ୍ତୁ","track.whatNext":"ପରେ କଣ ହେବ",
"track.fixedYes":"ହଁ, ଠିକ୍ ହୋଇଗଲା","track.fixedNo":"ନା, ଏବେ ମଧ୍ୟ ସମସ୍ୟା","track.yourRating":"ଆପଣଙ୍କ ରେଟିଂ","track.stars":"{n} ଷ୍ଟାର ରେଟିଂ ଦିଅନ୍ତୁ","track.howService":"ସେବା କେମିତି ଥିଲା?","track.logged":"ପଞ୍ଜୀକୃତ","track.channel":"ମାଧ୍ୟମ","track.department":"ବିଭାଗ","track.serviceTarget":"ସେବା ଲକ୍ଷ୍ୟ",
"track.neighbours":"{n} ପଡ଼ୋଶୀ ଏହା ଜଣାଇଛନ୍ତି। ","track.grouped":"{n} ସମାନ ଅଭିଯୋଗ ସହିତ ଏକତ୍ର କରାଯାଇଛି {wo}, ଯାହାଫଳରେ ସେମାନେ ଏକତ୍ର ସମାଧାନ ହେବେ।","track.underWo":"କାର୍ଯ୍ୟ ଆଦେଶ {id} ଅଧୀନରେ","track.updates":"ଅପଡେଟ୍","track.demoNote":"ଡେମୋ: ଏହି ଅଭିଯୋଗକୁ ସରକାର › ଅଭିଯୋଗରେ ଆଗକୁ ବଢ଼ାନ୍ତୁ, ତାପରେ ଏଠାକୁ ଫେରନ୍ତୁ କିମ୍ବା ଘଣ୍ଟି ଖୋଲନ୍ତୁ।",
"toast.confirmed":"ଧନ୍ୟବାଦ। ଦୟାକରି ସେବାକୁ ରେଟିଂ ଦିଅନ୍ତୁ।","toast.reopened":"ପୁଣି ଖୋଲା ଯାଇ ବିଭାଗକୁ ଫେରାଗଲା","toast.escalated":"{ref} ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ପାଖକୁ ପଠାଗଲା","toast.rated":"{n}/5 ରେଟିଂ ପାଇଁ ଧନ୍ୟବାଦ",
"schemes.eyebrow":"SchemeSense","schemes.intro":"କଣ ସେୟାର କରିବେ ତାହା ଆପଣ ବାଛନ୍ତି। ଅଭିଯୋଗରୁ କିଛି ଅନୁମାନ କରାଯାଏ ନାହିଁ। ପ୍ରତ୍ୟେକ ଫଳାଫଳ ଦର୍ଶାଏ ଯେ କେଉଁ ସର୍ତ୍ତ ପୂରଣ ହେଉଛି, କେଉଁଟି ନୁହେଁ, ଏବଂ କେଉଁଟି ଅଧିକାରୀ ଯାଞ୍ଚ କରିବେ।","schemes.sampleTitle":"ନମୁନା ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ ହେଲା","schemes.sampleBody":"ପ୍ରକାଶ, 34, ସାହିଦ ନଗରରେ ଦୈନିକ ମଜୁରୀ ଶ୍ରମିକ। ଯେକୌଣସି କ୍ଷେତ୍ର ବଦଳାନ୍ତୁ ଏବଂ ଫଳାଫଳ ତୁରନ୍ତ ଅପଡେଟ୍ ହୁଏ।",
"schemes.state":"ରାଜ୍ୟ","schemes.odisha":"ଓଡ଼ିଶା","schemes.otherState":"ଅନ୍ୟ ରାଜ୍ୟ","schemes.residence":"ବାସସ୍ଥାନ","schemes.urban":"ସହରୀ","schemes.rural":"ଗ୍ରାମୀଣ","schemes.ward":"ୱାର୍ଡ","schemes.age":"ବୟସ","schemes.gender":"ଲିଙ୍ଗ","schemes.male":"ପୁରୁଷ","schemes.female":"ମହିଳା","schemes.other":"ଅନ୍ୟ","schemes.family":"ପରିବାର ସଦସ୍ୟ",
"schemes.occ":"ମୁଖ୍ୟ ବୃତ୍ତି","schemes.occDaily":"ଦୈନିକ ମଜୁରୀ / ନିର୍ମାଣ ଶ୍ରମିକ","schemes.occVendor":"ଫୁଟପାଥ ବିକ୍ରେତା","schemes.occFarmer":"କୃଷକ / ଚାଷୀ","schemes.occHomemaker":"ଗୃହିଣୀ","schemes.occStudent":"ଛାତ୍ର","schemes.occSalaried":"ବେତନଭୋଗୀ (ନିୟମିତ ଚାକିରି)","schemes.occOther":"ଅନ୍ୟ ଅନୌପଚାରିକ କାମ",
"schemes.income":"ମାସିକ ଘରୋଇ ଆୟ (₹)","schemes.house":"ଘର","schemes.houseKutcha":"କଚ୍ଚା / ଅଧା-ପକ୍କା ଘର","schemes.houseNone":"ନିଜର କୌଣସି ଘର ନାହିଁ","schemes.housePucca":"ପକ୍କା ଘର","schemes.household":"ଆପଣଙ୍କ ପରିବାର ବିଷୟରେ",
"schemes.cBank":"ବ୍ୟାଙ୍କ ଖାତା ଅଛି","schemes.cLpg":"LPG ସଂଯୋଗ ଅଛି","schemes.cLand":"ଚାଷ ଜମି ଅଛି","schemes.cKids":"ପିଲାମାନେ ସ୍କୁଲ/କଲେଜରେ ଅଛନ୍ତି","schemes.cEpfo":"EPFO / ESIC / NPS ଅଧୀନରେ","schemes.cTax":"ଆୟକର ଦିଅନ୍ତି",
"schemes.docsLegend":"ଆପଣଙ୍କ ପାଖରେ ଥିବା ଦଲିଲ","schemes.consent":"ଏହି ସନ୍ଧାନକୁ ମୋ ୱାର୍ଡର ପରିସଂଖ୍ୟାନରେ ନାମହୀନ ଭାବେ ଗଣନ୍ତୁ","schemes.filterAria":"ପ୍ରକାର ଅନୁସାରେ ଫିଲ୍ଟର କରନ୍ତୁ",
"schemes.allMatches":"ସମସ୍ତ ମେଳ","schemes.likely":"{n} ସମ୍ଭାବ୍ୟ","schemes.toVerify":"{n} ଯାଞ୍ଚ କରିବାକୁ","schemes.notMatch":"{n} ଏବେ ମେଳ ନାହିଁ","schemes.checklist":"ଆପଣଙ୍କ ଦଲିଲ ତାଲିକା","schemes.ready":"{total} ରୁ {have} ପ୍ରସ୍ତୁତ","schemes.youHave":"· ଏହା ଆପଣଙ୍କ ପାଖରେ ଅଛି","schemes.getFrom":"ଏଠାରୁ ନିଅନ୍ତୁ: {where}",
"schemes.likelyMatch":"ସମ୍ଭାବ୍ୟ ମେଳ","schemes.needsVerify":"ଯାଞ୍ଚ ଆବଶ୍ୟକ","schemes.benefit":"ଲାଭ:","schemes.documentsReady":"ଦଲିଲ ପ୍ରସ୍ତୁତ","schemes.allReady":"ସବୁ ପ୍ରସ୍ତୁତ","schemes.stillNeeded":"ଏବେ ଆବଶ୍ୟକ: {list}","schemes.howApply":"ଆବେଦନ କେମିତି କରିବେ:","schemes.officialSite":"ସରକାରୀ ସାଇଟ୍ ↗",
"schemes.noMatches":"ଏହି ଗ୍ରୁପରେ କୌଣସି ମେଳ ଯୋଜନା ନାହିଁ।","schemes.whyNo":"ଏବେ {n} ଯୋଜନା କାହିଁକି ମେଳ ଖାଉନାହିଁ","schemes.note":"ଫଳାଫଳ ସରଳୀକୃତ ନିୟମ ଉପରେ ଆଧାରିତ ମାର୍ଗଦର୍ଶନ, ନିର୍ଣ୍ଣୟ ନୁହେଁ। Ujjwala ପାଇଁ ଘରର ଜଣେ ମହିଳା ଆବେଦନ କରନ୍ତି; ପରିବାରର ଜଣେ ସଦସ୍ୟ ପାଇଁ ଯାଞ୍ଚ କରିବାକୁ ଲିଙ୍ଗ ବଦଳାନ୍ତୁ।","scheme.sdrf.how":"ନିର୍ଦ୍ଧାରିତ ସମୟ ମଧ୍ୟରେ ତହସିଲ୍ କିମ୍ବା ବ୍ଲକ୍ କାର୍ଯ୍ୟାଳୟକୁ କ୍ଷୟକ୍ଷତି ବିଷୟରେ ଜଣାନ୍ତୁ; ରାଜସ୍ୱ ଅଧିକାରୀ ଘର ଯାଞ୍ଚ କରିବେ।",
"scheme.cat.all":"ସମସ୍ତ","scheme.cat.Housing":"ଘର","scheme.cat.Livelihood":"ଜୀବିକା","scheme.cat.Health":"ସ୍ୱାସ୍ଥ୍ୟ","scheme.cat.Women & family":"ମହିଳା ଓ ପରିବାର","scheme.cat.Insurance":"ବୀମା","scheme.cat.Education":"ଶିକ୍ଷା",
"docs.aadhaar":"Aadhaar","docs.bank":"ବ୍ୟାଙ୍କ ପାସବୁକ୍","docs.ration":"ରାସନ କାର୍ଡ","docs.income":"ଆୟ ପ୍ରମାଣପତ୍ର","docs.residence":"ବାସସ୍ଥାନ ପ୍ରମାଣ","docs.photo":"ପାସପୋର୍ଟ ଫଟୋ","docs.land":"ଜମି ରେକର୍ଡ (RoR)","docs.vending":"ବିକ୍ରୟ ପ୍ରମାଣପତ୍ର","docs.student":"ଛାତ୍ର ID / ମାର୍କସିଟ୍",
"where.aadhaar":"Aadhaar ସେବା କେନ୍ଦ୍ର କିମ୍ବା ପଞ୍ଜୀକରଣ କେନ୍ଦ୍ର","where.bank":"ଯେକୌଣସି ବ୍ୟାଙ୍କ ଶାଖା କିମ୍ବା India Post Payments Bank","where.ration":"ଖାଦ୍ୟ ଓ ନାଗରିକ ଯୋଗାଣ କାର୍ଯ୍ୟାଳୟ","where.income":"ତହସିଲ କାର୍ଯ୍ୟାଳୟ କିମ୍ବା ରାଜ୍ୟର e-District ପୋର୍ଟାଲ","where.residence":"ତହସିଲ କାର୍ଯ୍ୟାଳୟ କିମ୍ବା ରାଜ୍ୟର e-District ପୋର୍ଟାଲ","where.photo":"ଯେକୌଣସି ଫଟୋ ଷ୍ଟୁଡିଓ","where.land":"ତହସିଲ କାର୍ଯ୍ୟାଳୟ କିମ୍ବା ରାଜ୍ୟର ଜମି ରେକର୍ଡ ପୋର୍ଟାଲ","where.vending":"ସହରୀ ସ୍ଥାନୀୟ ସଂସ୍ଥା (Town Vending Committee)","where.student":"ଆପଣଙ୍କ ସ୍କୁଲ କିମ୍ବା କଲେଜ କାର୍ଯ୍ୟାଳୟ",
"admin.title":"ଅଭିଯୋଗ ନିୟନ୍ତ୍ରଣ କକ୍ଷ","admin.kpiOpen":"ଏବେ ଖୋଲା","admin.kpiEmerg":"ଖୋଲା ଆପାତକାଳ","admin.kpiPast":"ସେବା ଲକ୍ଷ୍ୟ ଅତିକ୍ରମ","admin.kpiMerged":"ମିଶ୍ରିତ ଡୁପ୍ଲିକେଟ୍ ରିପୋର୍ଟ",
"admin.emergencyQueue":"ଆପାତକାଳ ଧାଡ଼ି","admin.emergencyPill":"{n} ଖୋଲା · ଦଳ ଲକ୍ଷ୍ୟ {h} ଘଣ୍ଟା","admin.cycloneSuffix":" · ଘୂର୍ଣ୍ଣିବଳୟ ମୋଡ୍",
"admin.emergencyHelp":"AI ପ୍ରତ୍ୟେକ ଅଭିଯୋଗ ପଢ଼େ। ପ୍ରକୃତ ଆପାତକାଳ ଏଠାକୁ ଆସେ, ବାସିନ୍ଦା ଚିହ୍ନଟ ନ କରିଥିଲେ ମଧ୍ୟ, ଏବଂ ସଠିକ୍ ଦଳକୁ ପଠାଯାଏ; ମିଥ୍ୟା ଆଲାର୍ମ ସାଧାରଣ ଧାଡ଼ିକୁ ଫେରିଯାଏ।","admin.noEmerg":"ଏବେ କୌଣସି ଖୋଲା ଆପାତକାଳ ନାହିଁ।","admin.crewSent":"ଦଳ ପଠାଗଲା","admin.resolved":"ସମାଧାନ ହେଲା","admin.details":"ବିବରଣୀ","admin.aiMoved":"AI ଏଠାକୁ ପଠାଇଲା","admin.escalatedZonal":"ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କୁ ପଠାଗଲା","admin.routedTo":"{office} କୁ ପଠାଗଲା","admin.byOfficer":"ଅଧିକାରୀ ଦ୍ୱାରା ପଠାଗଲା","admin.downSummary":"{n} ବାସିନ୍ଦାଙ୍କ ଦ୍ୱାରା ଆପାତକାଳ ଭାବେ ଚିହ୍ନିତ, AI ଦ୍ୱାରା ସାଧାରଣ ଧାଡ଼ିକୁ ପଠାଗଲା","admin.makeEmergency":"ଏହାକୁ ଆପାତକାଳ କରନ୍ତୁ",
"admin.sourcesTitle":"ଅଭିଯୋଗ କେଉଁଠାରୁ ଆସେ","admin.byChannel":"ମାଧ୍ୟମ ଅନୁସାରେ","admin.busiestWards":"ସର୍ବାଧିକ ବ୍ୟସ୍ତ ୱାର୍ଡ","admin.openSuffix":"{n} ଖୋଲା","admin.sameTitle":"ସମାନ ସମସ୍ୟା, ସମାନ ଅଞ୍ଚଳ","admin.sameSub":"ଏକ ୱାର୍ଡରେ ସମାନ ସମସ୍ୟା ବିଷୟରେ ଦୁଇ କିମ୍ବା ଅଧିକ ଖୋଲା ଅଭିଯୋଗ। ପ୍ରତ୍ୟେକ ଗ୍ରୁପକୁ ଏକ କାର୍ଯ୍ୟ ଆଦେଶ ଭାବେ ସମାଧାନ କରନ୍ତୁ।","admin.register":"ଅଭିଯୋଗ ରେଜିଷ୍ଟର","admin.pick":"ବିବରଣୀ ଦେଖିବାକୁ ଏକ ଅଭିଯୋଗ ବାଛନ୍ତୁ।",
"admin.search":"ଖୋଜନ୍ତୁ","admin.ward":"ୱାର୍ଡ","admin.category":"ଶ୍ରେଣୀ","admin.status":"ସ୍ଥିତି","admin.channel":"ମାଧ୍ୟମ","admin.overdue":"ବିଳମ୍ବିତ","admin.merge":"ଡୁପ୍ଲିକେଟ୍ ରିପୋର୍ଟ ମିଶ୍ରଣ କରନ୍ତୁ","admin.searchPh":"ସଂଖ୍ୟା, ପାଠ କିମ୍ବା ସ୍ଥାନ","admin.selected":"{n} ଚୟନିତ","admin.moveTo":"ଏଠାକୁ ପଠାନ୍ତୁ","admin.apply":"ଲାଗୁ କରନ୍ତୁ",
"admin.thNo":"କ୍ର.","admin.thLogged":"ପଞ୍ଜୀକୃତ","admin.thWard":"ୱାର୍ଡ · ସ୍ଥାନ","admin.thCategory":"ଶ୍ରେଣୀ","admin.thChannel":"ମାଧ୍ୟମ","admin.thReports":"ରିପୋର୍ଟ","admin.thDue":"ଦେୟ","admin.thStatus":"ସ୍ଥିତି","admin.selectAll":"ସମସ୍ତ ଦେଖାଯାଉଥିବା ଚୟନ କରନ୍ତୁ","admin.noMatch":"ଏହି ଫିଲ୍ଟର ସହିତ କୌଣସି ଅଭିଯୋଗ ମେଳ ଖାଉନାହିଁ।",
"admin.mergedTag":"+{n} ମିଶ୍ରିତ","admin.emergencyTag":"ଆପାତକାଳ","admin.issues":"{n} ସମସ୍ୟା · {m} ଡୁପ୍ଲିକେଟ୍ ରିପୋର୍ଟ ମିଶ୍ରିତ","admin.complaints":"{n} ଅଭିଯୋଗ","admin.detailsEyebrow":"ଅଭିଯୋଗ ବିବରଣୀ","admin.inEnglish":"ଇଂରାଜୀରେ:","admin.photoAttached":"ନାଗରିକ ଦ୍ୱାରା ସଂଲଗ୍ନ ଫଟୋ","admin.photoMatches":"ଫଟୋ ଅଭିଯୋଗ ସହିତ ମେଳ ଖାଏ","admin.photoMismatch":"ଫଟୋ ମେଳ ଖାଇନପାରେ","admin.checkedBy":"{by} ଦ୍ୱାରା ଯାଞ୍ଚିତ",
"admin.logged":"ପଞ୍ଜୀକୃତ","admin.channelL":"ମାଧ୍ୟମ","admin.wardL":"ୱାର୍ଡ","admin.locationL":"ସ୍ଥାନ","admin.departmentL":"ବିଭାଗ","admin.targetL":"ସେବା ଲକ୍ଷ୍ୟ","admin.reporterL":"ଅଭିଯୋଗକାରୀ","admin.residentsL":"ବାସିନ୍ଦା","admin.openSame":"ଏହି ୱାର୍ଡରେ {cat} ବିଷୟରେ {n} ଖୋଲା ଅଭିଯୋଗ, ସମ୍ଭବତଃ ସମାନ ସମସ୍ୟା।","admin.resolveAll":"ସମସ୍ତ {n} କୁ ଏକତ୍ର ସମାଧାନ କରନ୍ତୁ","admin.changeStatus":"ସ୍ଥିତି ବଦଳାନ୍ତୁ","admin.update":"ଅପଡେଟ୍ କରନ୍ତୁ","admin.pinned":"ଚିହ୍ନିତ ସ୍ଥାନ","admin.writtenIn":"{lang} ରେ ଲେଖା","admin.history":"ଇତିହାସ",
"admin.groupedBy":"ସ୍ଥାନ, ପ୍ରକାର ଓ ସମୟ ଅନୁସାରେ ଗ୍ରୁପ୍ କରାଯାଇଛି।","admin.groupChecked":"ଗ୍ରୁପ Claude AI ଦ୍ୱାରା ଯାଞ୍ଚିତ।","admin.mergeIdle":"ସ୍ଥାନ, ପ୍ରକାର ଓ ସମୟ ଅନୁସାରେ ଗ୍ରୁପ୍ କରାଯାଇଛି। Claude AI ପ୍ରତ୍ୟେକ ଗ୍ରୁପ୍ ପଢ଼ୁଛି…","admin.mergeDone":"Claude AI ଦ୍ୱାରା ଯାଞ୍ଚିତ: {groups} ଗ୍ରୁପ୍ ପଢ଼ାଗଲା{extra}।","admin.mergeDoneExtra":", {n} ରିପୋର୍ଟ ଅଲଗା ସମସ୍ୟା ଭାବେ ଅଲଗା କରାଗଲା","admin.mergeDoneRest":", ସମସ୍ତେ ସମାନ ସମସ୍ୟା ଭାବେ ନିଶ୍ଚିତ","admin.mergeRules":"ଅନ୍ତର୍ନିହିତ ନିୟମ ଦ୍ୱାରା ଯାଞ୍ଚିତ: {groups} ଗ୍ରୁପ୍ ପଢ଼ାଗଲା{extra}।","admin.mergeUnavailable":"ଏହି ଦୃଶ୍ୟରେ Claude AI ଉପଲବ୍ଧ ନାହିଁ, ତେଣୁ ରିପୋର୍ଟଗୁଡ଼ିକ କେବଳ ସ୍ଥାନ, ପ୍ରକାର ଓ ସମୟ ଅନୁସାରେ ଗ୍ରୁପ୍ ହୋଇଛି।","admin.mergeFailed":"Claude AI ଉତ୍ତର ଦେଲା ନାହିଁ, ତେଣୁ ରିପୋର୍ଟଗୁଡ଼ିକ କେବଳ ସ୍ଥାନ, ପ୍ରକାର ଓ ସମୟ ଅନୁସାରେ ଗ୍ରୁପ୍ ହୋଇଛି।","admin.recheck":"ପୁଣି ଯାଞ୍ଚ କରନ୍ତୁ","admin.firstReport":"ପ୍ରଥମ ରିପୋର୍ଟ","admin.splitOut":"ଅଲଗା କରାଗଲା","admin.reportsMerged":"{n} ରିପୋର୍ଟ ଏକ ସମସ୍ୟାରେ ମିଶ୍ରିତ · {m} ବାସିନ୍ଦା","admin.changingUpdates":" ତଳେ ସ୍ଥିତି ବଦଳାଇଲେ ସମସ୍ତ {n} ଅପଡେଟ୍ ହୁଏ।","admin.emergencyCard":"ଆପାତକାଳ · ଦଳ ଲକ୍ଷ୍ୟ {h} ଘଣ୍ଟା","admin.cycloneTag":" (ଘୂର୍ଣ୍ଣିବଳୟ ମୋଡ୍)","admin.movedDown":"ବାସିନ୍ଦା ଦ୍ୱାରା ଆପାତକାଳ ଭାବେ ଚିହ୍ନିତ; ସାଧାରଣ ଧାଡ଼ିକୁ ପଠାଗଲା। {reason}","admin.noClusters":"45 ଉପରେ କୌଣସି କ୍ଲଷ୍ଟର ନାହିଁ। ସମସ୍ତ ୱାର୍ଡ ସାଧାରଣ।","admin.allResolved":"ସମସ୍ତ ସମାଧାନ ହେଲା","admin.moveAll":"ସମସ୍ତ {n} ପଠାନ୍ତୁ → {step}","admin.furthestBehind":"ସର୍ବାଧିକ ପଛରେ: {step}","admin.workOrderTag":"କାର୍ଯ୍ୟ ଆଦେଶ {id} · ","admin.residents":"{n} ବାସିନ୍ଦା","admin.openCount":"{n} ଖୋଲା · {m} ବାସିନ୍ଦା","admin.noRepeats":"ଏବେ କୌଣସି ପୁନରାବୃତ୍ତ ଖୋଲା ସମସ୍ୟା ନାହିଁ।","admin.moveAllTo":"ସମସ୍ତଙ୍କୁ {step} କୁ ପଠାନ୍ତୁ",
"dash.eyebrow":"ସରକାର · ସମୀକ୍ଷା","dash.title":"ସମୁଦାୟର ଆବଶ୍ୟକତା","dash.titleGp":"ଗ୍ରାମ ପଞ୍ଚାୟତ ମାନଙ୍କରେ ସମୁଦାୟର ଆବଶ୍ୟକତା","dash.titleNn":"BMC ୱାର୍ଡ ମାନଙ୍କରେ ସମୁଦାୟର ଆବଶ୍ୟକତା","dash.heatmap":"ୱାର୍ଡ ହିଟ୍ ମ୍ୟାପ୍ · ଗତ ୭ ଦିନ","dash.legendTitle":"ପ୍ରାଥମିକତା ସ୍କୋର୍","dash.lt45":"<45","dash.45":"45–59","dash.60":"60–69","dash.70":"70+ ହଟସ୍ପଟ","dash.under":"ସମ୍ଭବତଃ କମ୍ ରିପୋର୍ଟିତ",
"dash.queue":"ହସ୍ତକ୍ଷେପ ଧାଡ଼ି","dash.queueSub":"ୱାର୍ଡ × ଶ୍ରେଣୀ କ୍ଲଷ୍ଟର ଯାହା ୪୫ କିମ୍ବା ଅଧିକ ସ୍କୋର କରେ। କାର୍ଯ୍ୟ କ୍ଲଷ୍ଟରର ପ୍ରତ୍ୟେକ ଖୋଲା ଅଭିଯୋଗ ଉପରେ ଲାଗୁ ହୁଏ।","dash.thCluster":"କ୍ଲଷ୍ଟର","dash.thScore":"ସ୍କୋର","dash.th14":"୧୪ ଦିନ + ୭ ଦିନିଆ ପୂର୍ବାନୁମାନ","dash.thOpen":"ଖୋଲା","dash.thDeptAction":"ବିଭାଗ · ସୁପାରିଶ କାର୍ଯ୍ୟ","dash.thAction":"କାର୍ଯ୍ୟ","dash.live":"ଲାଇଭ୍ କାର୍ଯ୍ୟକଳାପ","dash.underTitle":"ସମ୍ଭବତଃ କମ୍ ରିପୋର୍ଟିତ ୱାର୍ଡ","dash.underSub":"ପ୍ରତି ୧,୦୦୦ ବାସିନ୍ଦାଙ୍କୁ ଅଳ୍ପ ଅଭିଯୋଗ କିନ୍ତୁ ଅଧିକ ବଞ୍ଚିତତା ଥିବା ୱାର୍ଡ। ଶାନ୍ତ ଥିବା ସର୍ବଦା ଠିକ୍ ବୋଲି ଅର୍ଥ ନୁହେଁ; ଏକ କ୍ଷେତ୍ର ପରିଦର୍ଶନ ବିଚାର କରନ୍ତୁ।",
"dash.overviewEyebrow":"ସମୁଦାୟର ଆବଶ୍ୟକତା ସମୀକ୍ଷା","dash.residentsCount":"{n} ବାସିନ୍ଦା","dash.civicPriority":"ନାଗରିକ ପ୍ରାଥମିକତା","dash.welfareAccess":"କଲ୍ୟାଣ ପ୍ରବେଶ","dash.eligibilityChecks":"{n} ପାତ୍ରତା ଯାଞ୍ଚ","dash.topMatches":"ଶ୍ରେଷ୍ଠ ମେଳ: {list}","dash.needScore":"{need} · ସ୍କୋର {score} · ପ୍ରତି ୧,୦୦୦ କୁ {rate} ରିପୋର୍ଟ","dash.high":"ଉଚ୍ଚ","dash.elevated":"ବଢ଼ିଥିବା","dash.routine":"ସାଧାରଣ","dash.underReportedTitle":"ସମ୍ଭବତଃ କମ୍ ରିପୋର୍ଟିତ",
"dash.underReportedBody":"ପ୍ରତି ୧,୦୦୦ ବାସିନ୍ଦାଙ୍କୁ କେବଳ {rate} ରିପୋର୍ଟ (ସହର ମଧ୍ୟମାଙ୍କ {med}) ଅଧିକ ବଞ୍ଚିତତା ସୂଚକାଙ୍କ ({need}) ସତ୍ତ୍ୱେ। ଏକ କ୍ଷେତ୍ର ପରିଦର୍ଶନ କିମ୍ବା ପହଞ୍ଚ ବିଚାର କରନ୍ତୁ।","dash.issuesByScore":"ସ୍କୋର ଅନୁସାରେ ନାଗରିକ ସମସ୍ୟା · ଡ୍ୟାସ୍ ଲାଇନ୍ ହେଉଛି ୭ ଦିନିଆ ପୂର୍ବାନୁମାନ","dash.thisWeek":"· ଏହି ସପ୍ତାହ {last7}, {open} ଖୋଲା","dash.whyFirst":"{cat} କାହିଁକି ପ୍ରଥମ ସ୍ଥାନରେ","dash.aiInsight":"AI-ଦ୍ୱାରା ପ୍ରସ୍ତୁତ ପ୍ରଶାସନିକ ଅନ୍ତର୍ଦୃଷ୍ଟି","dash.welfareNote":"କଲ୍ୟାଣ ସଂଖ୍ୟା କେବଳ ଅପ୍ଟ୍-ଇନ୍ ଖୋଜକୁ ୱାର୍ଡ ଅନୁସାରେ ଗଣେ, କୌଣସି ବ୍ୟକ୍ତିଗତ ବିବରଣୀ ବିନା। କାହାର ଆୟ, ଜାତି, ଅକ୍ଷମତା କିମ୍ବା ପାତ୍ରତା ଅନୁମାନ କରିବାକୁ ଅଭିଯୋଗ କେବେ ବ୍ୟବହାର କରାଯାଏ ନାହିଁ।",
"dash.insight":"{ward} ରେ {cat} ରିପୋର୍ଟରେ {trend} ଧାରା ଦେଖାଯାଏ (ଏହି ସପ୍ତାହ {last7} ବନାମ ପୂର୍ବ ସପ୍ତାହ {prev7}), ଏବଂ ଆଗାମୀ ୭ ଦିନରେ ପ୍ରାୟ {next7} ଅଧିକ ଆଶା କରାଯାଏ। {rec} ଅଲଗାରେ, ଏହି ମାସରେ {searches} ବାସିନ୍ଦା ଯୋଜନା ପାତ୍ରତା ଯାଞ୍ଚ କରିଛନ୍ତି, ବେଶୀ ଥର {cats} ସହାୟତା ସହିତ ମେଳ ଖାଇଛି; ଏକ ଡକ୍ୟୁମେଣ୍ଟ-ସହାୟତା ଶିବିର ଗ୍ରହଣ ବଢ଼ାଇପାରେ।","dash.insightRec":"ସୁପାରିଶ: {action}","dash.insightNoRec":"ଏବେ କୌଣସି ନାଗରିକ କ୍ଲଷ୍ଟରକୁ ବୃଦ୍ଧି ଆବଶ୍ୟକ ନାହିଁ।","dash.noStandout":"ଏବେ କୌଣସି ୱାର୍ଡ ଅଲଗା ଭାବେ ଦେଖାଯାଉନାହିଁ।","dash.view":"ଦେଖନ୍ତୁ","dash.next7":"{last7} ବନାମ {prev7} · ଆଗାମୀ ୭ ଦିନ ≈ {n}","dash.emBanner":"ଆପଣଙ୍କ ଅଞ୍ଚଳରେ {n} ଖୋଲା ଆପାତକାଳ · {m} {h} ଘଣ୍ଟା ଲକ୍ଷ୍ୟ ଅତିକ୍ରମ କରିଛି","dash.emOpen":"ଆପାତକାଳ ଧାଡ଼ି ଖୋଲନ୍ତୁ →",
"dash.kpiOpen":"ଖୋଲା ଅଭିଯୋଗ","dash.kpiHot":"ସକ୍ରିୟ ହଟସ୍ପଟ (70+)","dash.kpiWeek":"ଏହି ସପ୍ତାହର ବାସିନ୍ଦା ରିପୋର୍ଟ","dash.kpiPast":"ସେବା ଲକ୍ଷ୍ୟ ଅତିକ୍ରମ","dash.vsLast":"ଗତ ସପ୍ତାହ ତୁଳନାରେ {sign}{pct}%","dash.needsAttention":"ଧ୍ୟାନ ଆବଶ୍ୟକ","dash.allOnTime":"ସମସ୍ତେ ସମୟରେ","dash.filterAll":"ସମସ୍ତ",
"depts.eyebrow":"ସରକାର · ବିଭାଗ","depts.title":"ବିଭାଗର ପ୍ରଦର୍ଶନ","depts.scorecard":"ସ୍କୋରକାର୍ଡ · ଗତ ୧୪ ଦିନ","depts.targets":"ସେବା ଲକ୍ଷ୍ୟ: ପାଣି ୨୪ ଘଣ୍ଟା · କଚରା ୪୮ ଘଣ୍ଟା · ଆଲୋକ ୭୨ ଘଣ୍ଟା · ଡ୍ରେନ୍ ୭୨ ଘଣ୍ଟା · ରାସ୍ତା ୭ ଦିନ",
"depts.kpiResolved":"ସମାଧାନ (୧୪ ଦିନ)","depts.kpiWithin":"ଲକ୍ଷ୍ୟ ଭିତରେ ସମାଧାନ","depts.kpiEsc":"ବୃଦ୍ଧି","depts.kpiRating":"ହାରାହାରି ନାଗରିକ ରେଟିଂ","depts.thDepartment":"ବିଭାଗ","depts.thOpen":"ଖୋଲା","depts.thResolved":"ସମାଧାନ","depts.thAvg":"ସମାଧାନର ହାରାହାରି ସମୟ","depts.thWithin":"ଲକ୍ଷ୍ୟ ଭିତରେ","depts.thOverdue":"ବିଳମ୍ବିତ","depts.thRating":"ନାଗରିକ ରେଟିଂ","depts.target":"ଲକ୍ଷ୍ୟ {d}","depts.bestOnTime":"ସର୍ବୋତ୍ତମ ସମୟାନୁସାରେ",
"depts.escalated":"ବୃଦ୍ଧିତ ଅଭିଯୋଗ","depts.escalatedSub":"ଯେଉଁ ଅଭିଯୋଗ ସେମାନଙ୍କ ଲକ୍ଷ୍ୟ ପୂରଣ କରିପାରିନାହିଁ ଏବଂ ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କୁ ପଠାଯାଇଛି, କିମ୍ବା ନାଗରିକ ବୃଦ୍ଧି କରିଛନ୍ତି।","depts.whatCitizensSay":"ନାଗରିକ କଣ କୁହନ୍ତି","depts.noEscalations":"କୌଣସି ଖୋଲା ବୃଦ୍ଧି ନାହିଁ।","depts.late":"{d} ବିଳମ୍ବ","depts.ratingsNote":"ଜଣେ ନାଗରିକ ଏକ ସମାଧାନ ନିଶ୍ଚିତ କଲାବେଳେ ରେଟିଂ ସଂଗ୍ରହ କରାଯାଏ। ପୁନଃଖୋଲା ଅଭିଯୋଗ ବିଭାଗର ସମୟାନୁସାରେ ହାର ବିରୁଦ୍ଧରେ ଗଣାଯାଏ।","depts.stars":"{n} ତାରା",
"foot.protoL":"ପ୍ରୋଟୋଟାଇପ୍।","foot.proto":"ସମସ୍ତ ଅଭିଯୋଗ, ୱାର୍ଡ ଓ ପରିସଂଖ୍ୟାନ ଏକ କାଳ୍ପନିକ ସହର ପାଇଁ କୃତ୍ରିମ ଡେମୋ ଡାଟା, ଏବଂ ପୃଷ୍ଠା ରିଲୋଡ୍ ହେଲେ ରିସେଟ୍ ହୁଏ। ପ୍ରାଥମିକତା ସ୍କୋର ହେଉଛି କାର୍ଯ୍ୟ କ୍ରମାଙ୍କନ ପାଇଁ ଏକ 0–100 ସୂଚକାଙ୍କ, କ୍ଷତିର ସମ୍ଭାବନା ନୁହେଁ।","foot.rules1":"ଯୋଜନା ନିୟମ ସର୍ବସାଧାରଣ ନିର୍ଦ୍ଦେଶିକାରୁ ସରଳୀକୃତ ଏବଂ ବଦଳିପାରେ; ଚୂଡ଼ାନ୍ତ ପାତ୍ରତା ଜାରି କରୁଥିବା ବିଭାଗ ଦ୍ୱାରା ନିର୍ଣ୍ଣୟ କରାଯାଏ। ଯାଞ୍ଚ କରନ୍ତୁ","foot.rules2":"କେନ୍ଦ୍ରୀୟ ମନ୍ତ୍ରାଳୟକୁ ଅଭିଯୋଗ ଦେଇ ଯାଏ","nav.mainMenu":"ମୁଖ୍ୟ ମେନୁ","nav.language":"ଭାଷା","nav.signOut":"ସାଇନ୍ ଆଉଟ୍","nav.govViews":"ସରକାରୀ ଦୃଶ୍ୟ",
"notif.aria":"ବିଜ୍ଞପ୍ତି","login.langAria":"ଭାଷା","login.whoAria":"ଆପଣ କିଏ?","login.otpAria":"ଏକକାଳୀନ କୋଡ୍","login.demoAdminWards":"(ସମସ୍ତ ୮ ୱାର୍ଡ)","report.mapAria":"ଆପଣଙ୍କ ଅଞ୍ଚଳର ମ୍ୟାପ୍। ପିନ୍ ରଖିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ।","dash.filterAria":"ଶ୍ରେଣୀ ଅନୁସାରେ ମ୍ୟାପ୍ ଫିଲ୍ଟର କରନ୍ତୁ","dash.mapAria":"ଆପଣଙ୍କ ଅଞ୍ଚଳର ସାଟେଲାଇଟ୍ ମ୍ୟାପ୍, ପ୍ରାଥମିକତା ସ୍କୋର ଅନୁସାରେ ଛାୟାଯୁକ୍ତ",
"admin.selectedLabel":"ଚୟନିତ","admin.allOpen":"ସମସ୍ତ ଖୋଲା","admin.selectOne":"{ref} ଚୟନ କରନ୍ତୁ","admin.mergedTitle":"ସମାନ ସମସ୍ୟାର ରିପୋର୍ଟ ଏକ ସମସ୍ୟାରେ ମିଶ୍ରିତ","home.mapAria":"{area} ର ମ୍ୟାପ୍","home.gpBody":"ଗ୍ରାମ ପଞ୍ଚାୟତ {area}","home.residentsOpen":"{n} ବାସିନ୍ଦା · ଖୋଲା {d}","review.progress":"ଅଗ୍ରଗତି",
"role.official":"ଅଧିକାରୀ","role.notSignedIn":"ସାଇନ୍ ଇନ୍ କରାଯାଇ ନାହିଁ","ai.byClaude":"Claude AI","ai.byRules":"ଅନ୍ତର୍ନିହିତ ସୁରକ୍ଷା ଯାଞ୍ଚ","triage.mentions":"ଏଥିରେ {why} ଉଲ୍ଲେଖ ଅଛି।","triage.nothing":"ଏଥିରେ ଜୀବନ କିମ୍ବା ସମ୍ପତ୍ତି ପାଇଁ ତୁରନ୍ତ ବିପଦକୁ ସୂଚାଉଥିବା କିଛି ନାହିଁ।",
"list.and":" ଏବଂ ","why.liveWire":"ଏକ ଜୀବନ୍ତ ବିଦ୍ୟୁତ ତାର ବା କରେଣ୍ଟ ବିପଦ","why.manhole":"ଏକ ଖୋଲା ମ୍ୟାନହୋଲ ଯେଉଁଥିରେ କେହି ପଡ଼ିପାରେ","why.fire":"ଅଗ୍ନି","why.gasLeak":"ଗ୍ୟାସ ଲିକ","why.collapse":"ଭାଙ୍ଗିପଡ଼ୁଥିବା କାନ୍ଥ ବା ସଂରଚନା","why.fallenTree":"ପଡ଼ିଥିବା ଗଛ","why.flood":"ଘରେ ପଶୁଥିବା ବନ୍ୟା ପାଣି","why.contaminated":"ଦୂଷିତ ପିଇବା ପାଣି","why.cyclone":"ବାତ୍ୟା ବା ଝଡ଼ କ୍ଷତି",
"due.left":"{d} ବାକି","due.late":"{d} ବିଳମ୍ବ","due.fixedIn":"{d} ରେ ସମାଧାନ","due.fixedLate":"ବିଳମ୍ବରେ ସମାଧାନ","due.pastTarget":"ଲକ୍ଷ୍ୟ ଅତିକ୍ରମ","report.gistDays":"{n} ଦିନ ପାଇଁ","report.photoAlt":"ସଂଲଗ୍ନ ଫଟୋ","review.photoAlt":"ଆପଣଙ୍କ ଫଟୋ","admin.photoAlt":"ନାଗରିକ ଦ୍ୱାରା ସଂଲଗ୍ନ ଫଟୋ",
"dash.sumOpen":"{area} ରେ ଖୋଲା ଅଭିଯୋଗ।","dash.sumOneEmergency":"{n} ଏକ ଆପାତକାଳ","dash.sumManyEmergency":"{n} ଆପାତକାଳ","dash.sumDeadline":"{n} ସମୟସୀମା ଅତିକ୍ରମ","dash.sumMostly":" — ଅଧିକାଂଶ {ward} ରେ {need}","dash.areaYours":"ଆପଣଙ୍କ ଅଞ୍ଚଳ","dash.areaWards":"ଆପଣଙ୍କ ୱାର୍ଡ","dash.areaAllBmc":"ସମସ୍ତ BMC ୱାର୍ଡ","dash.areaZone":"{z} ଜୋନ୍","dash.rateMedian":"ପ୍ରତି ୧,୦୦୦ କୁ {rate} ରିପୋର୍ଟ ବନାମ ମଧ୍ୟମାଙ୍କ {med} · ବଞ୍ଚିତତା ସୂଚକାଙ୍କ {need}",
"admin.dupMerged":"{n} ଡୁପ୍ଲିକେଟ୍ ରିପୋର୍ଟ ମିଶ୍ରିତ।","admin.photoTag":"ଫଟୋ","depts.open":"ଖୋଲା","depts.sumLine":"ଗତ ୧୪ ଦିନରେ ଅଭିଯୋଗ ସମାଧାନ, {pct}% ସେମାନଙ୍କ ଲକ୍ଷ୍ୟ ଭିତରେ।","depts.sumOpenEsc":"{n} ବୃଦ୍ଧି ଖୋଲା","depts.sumNoEsc":"କୌଣସି ଖୋଲା ବୃଦ୍ଧି ନାହିଁ","depts.sumRating":"ହାରାହାରି ନାଗରିକ ରେଟିଂ {r}","depts.sumNoRating":"ଏପର୍ଯ୍ୟନ୍ତ ରେଟିଂ ନାହିଁ",
"toast.toEmergency":"{ref} ଆପାତକାଳ ଧାଡ଼ିକୁ ପଠାଗଲା","toast.movedTo":"{ref} {step} କୁ ପଠାଗଲା","toast.bulkMoved":"{n} ଅଭିଯୋଗ {step} କୁ ପଠାଗଲା","toast.mergedMoved":"{n} ମିଶ୍ରିତ ରିପୋର୍ଟ {step} କୁ ପଠାଗଲା","toast.splitOut":"{ref} ଅଲଗା ସମସ୍ୟା ଭାବେ ଅଲଗା କରାଗଲା",
"admin.reasonEmergUp":"ଜଣେ ଅଧିକାରୀ ଏହାକୁ ଆପାତକାଳ ଧାଡ଼ିକୁ ପଠାଇଲେ।","admin.noteEmergUp":"ଜଣେ ଅଧିକାରୀ ଦ୍ୱାରା ଆପାତକାଳ ଧାଡ଼ିକୁ ପଠାଗଲା","admin.noteCrewSent":"ସ୍ଥାନକୁ ଆପାତକାଳ ଦଳ ପଠାଗଲା","admin.noteEmergResolved":"ଆପାତକାଳ ସମାଧାନ ହେଲା","admin.bulkSuffix":" (ଆଡମିନ୍ ଦ୍ୱାରା ବହୁ ଅପଡେଟ୍)","admin.updatedSuffix":" (ଆଡମିନ୍ ଦ୍ୱାରା ଅପଡେଟ୍{extra})","admin.mergedReportsCount":", {n} ମିଶ୍ରିତ ରିପୋର୍ଟ","admin.noteReopened":"ନାଗରିକ ଦ୍ୱାରା ପୁନଃଖୋଲା: ସମସ୍ୟା ଏବେ ମଧ୍ୟ ଅଛି","admin.noteEscalatedCitizen":"ନାଗରିକ ଦ୍ୱାରା ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କୁ ବୃଦ୍ଧିତ",
/* judge demo */
"login.judgeDemo":"ଜଜ ଡେମୋ","login.judgeDemoSub":"ଛଅ ପାଦ, ଆପ୍ ଉପରେ ଲାଇଭ୍",
"jd.title":"ଜଜ ଡେମୋ · ନିର୍ଦ୍ଦେଶିତ ୱାକଥ୍ରୁ","jd.sub":"ଲାଇଭ୍ ଆପ୍ ଉପରେ ଛଅ ପାଦ। ଉଜ୍ଜ୍ୱଳ ପାଦରେ “ମୋ ପାଇଁ କରନ୍ତୁ” ଦବାନ୍ତୁ ଓ ସେହି ପାଦ ନିଜେ ଚାଲିବ।",
"jd.progress":"ପାଦ {n} / {m}","jd.do":"ମୋ ପାଇଁ କରନ୍ତୁ","jd.busy":"କାମ ଚାଲିଛି…","jd.close":"ବନ୍ଦ କରନ୍ତୁ","jd.hint":"ଉଜ୍ଜ୍ୱଳ ପାଦରେ “ମୋ ପାଇଁ କରନ୍ତୁ” ଦବାନ୍ତୁ।","jd.err":"କିଛି ଭୁଲ୍ ହେଲା। ଦୟାକରି ସେହି ପାଦ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","jd.doneAll":"ୱାକଥ୍ରୁ ସମ୍ପୂର୍ଣ୍ଣ — ପ୍ରତ୍ୟେକ ପାଦ ଲାଇଭ୍ ଆପ୍ ଉପରେ ଚାଲିଲା।",
"jd.liveWire":"ଏକ ଜୀବନ୍ତ ବିଦ୍ୟୁତ ତାର ବା କରେଣ୍ଟ ବିପଦ",
"jd.s1t":"ଜଣେ ବାସିନ୍ଦା ଓଡ଼ିଆରେ ଅଭିଯୋଗ ଦାଖଲ କରନ୍ତି","jd.s1b":"ଜଣେ ନାଗରିକ ସାହିଦ ନଗର ନିକଟରେ ରାସ୍ତାରେ ପଡ଼ିଥିବା ଜୀବନ୍ତ ତାର ବିଷୟରେ ଓଡ଼ିଆରେ ଲେଖନ୍ତି।","jd.s1r":"ଦାଖଲ {ref} · {ward} · {lang} ରେ ଲେଖା।",
"jd.s2t":"AI ଜୀବନ୍ତ ତାରକୁ ଆପାତକାଳ ଧାଡ଼ିକୁ ପଠାଏ","jd.s2b":"ସହାୟକ ଓଡ଼ିଆ ପାଠ ପଢ଼ି ଏହା ଆପାତକାଳ କି ନୁହେଁ ନିର୍ଣ୍ଣୟ କରେ।","jd.s2r":"{by} ନିର୍ଣ୍ଣୟ କଲେ: ଆପାତକାଳ · {reason}","jd.s2rNo":"{by} ଯାଞ୍ଚ କଲେ: ଆପାତକାଳ ନୁହେଁ।",
"jd.s3t":"ଅଧିକାରୀ ଏହାକୁ ଲାଇଭ୍ ଦେଖନ୍ତି","jd.s3b":"ଜୋନାଲ୍ ଅଧିକାରୀଙ୍କ ରେଜିଷ୍ଟର ନିଜେ ଅପଡେଟ୍ ହୁଏ, ୪ ଘଣ୍ଟା ଦଳ ଲକ୍ଷ୍ୟ ସହ।","jd.s3r":"{ref} ଅଧିକାରୀଙ୍କ ସ୍କ୍ରିନରେ {area} ରେ ଖୋଲା ଅଛି।",
"jd.s4t":"ଡୁପ୍ଲିକେଟ୍ ଏକ ପ୍ରସଙ୍ଗରେ ମିଶନ୍ତି","jd.s4b":"ସେହି ତାରର ଦ୍ୱିତୀୟ ରିପୋର୍ଟ ଆସେ; ଦୁଇଟି ଏକ ପ୍ରସଙ୍ଗରେ ଯୋଡ଼ାଯାଏ।","jd.s4r":"{n} ରିପୋର୍ଟ ମିଶ୍ରିତ · ପ୍ରସଙ୍ଗ {ref} ର ନେତୃତ୍ୱରେ।",
"jd.s5t":"ଅଧିକାରୀ ସମସ୍ତ ସମାଧାନ କରନ୍ତି","jd.s5b":"ଗୋଟିଏ ଟ୍ୟାପ୍ କାର୍ଯ୍ୟ-ଆଦେଶର ପ୍ରତ୍ୟେକ ଅଭିଯୋଗକୁ ସମାଧାନ କରେ।","jd.s5r":"{area} ରେ {n} ଅଭିଯୋଗ ସମାଧାନ ହେଲା।",
"jd.s6t":"ବାସିନ୍ଦା ସମାଧାନ ନିଶ୍ଚିତ କରନ୍ତି","jd.s6b":"ନାଗରିକ ଟ୍ରାକ୍ ପୃଷ୍ଠାରେ ବାସିନ୍ଦା କାମ ନିଶ୍ଚିତ କରି ରେଟିଂ ଦିଅନ୍ତି।","jd.s6r":"{ref} ବାସିନ୍ଦା ଦ୍ୱାରା ନିଶ୍ଚିତ · ରେଟିଂ {rating}/5।",
"relief.title":"ଆପଣ ଏଥିପାଇଁ ଯୋଗ୍ୟ ହୋଇପାରନ୍ତି:","relief.check":"ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ","relief.note":"ଏହି ମେଳ କେବଳ ମାର୍ଗଦର୍ଶନ; ଅନ୍ତିମ ନିଷ୍ପତ୍ତି ବିଭାଗର।",
"proof.title":"ମରାମତିର ପ୍ରମାଣ","proof.help":"ମରାମତି ହୋଇଥିବା ସ୍ଥାନର ଏକ ଫଟୋ ଲଗାନ୍ତୁ ଓ ଆପଣଙ୍କ ସ୍ଥାନ ସେୟାର କରନ୍ତୁ। ଏହା ଅଭିଯୋଗ ପିନର 50 ମିଟର ଭିତରେ ହେବା ଆବଶ୍ୟକ।","proof.choose":"ପରେର ଫଟୋ ବାଛନ୍ତୁ","proof.useLocation":"ମୋର ସ୍ଥାନ ନିଅନ୍ତୁ","proof.submit":"ପ୍ରମାଣ ପଠାନ୍ତୁ ଓ ସମାଧାନ କରନ୍ତୁ","proof.locating":"ଆପଣଙ୍କ ସ୍ଥାନ ଖୋଜୁଛି…","proof.required":"ପ୍ରଥମେ ପରେର ଫଟୋ ଲଗାନ୍ତୁ।","proof.needLoc":"ପଠାଇବାକୁ ଆପଣଙ୍କ ସ୍ଥାନ (ପିନର 50 ମିଟର ଭିତରେ) ସେୟାର କରନ୍ତୁ।","proof.verdictTitle":"ପୂର୍ବ/ପରେ ଯାଞ୍ଚ","proof.fixDone":"ମରାମତି ହୋଇଛି ଭଳି ଦେଖାଯାଉଛି","proof.fixNotVisible":"ମରାମତି ଦେଖାଯାଉନାହିଁ","proof.notChecked":"ସ୍ୱତଃ ଯାଞ୍ଚ ହୋଇନାହିଁ","proof.uploaded":"ପରେର ଫଟୋ ରେକର୍ଡ ହେଲା; ଅଭିଯୋଗ ଏବେ ସମାଧାନ।","proof.failed":"ପ୍ରମାଣ ପଠାଯାଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","proof.awaiting":"ବାସିନ୍ଦାଙ୍କ ନିଶ୍ଚିତତା ଅପେକ୍ଷାରେ, କିମ୍ବା 72 ଘଣ୍ଟା ପରେ ଆପେ ବନ୍ଦ ହେବ।",
"monsoon.title":"ମୌସୁମୀ ପୂର୍ବରୁ ଯାଞ୍ଚ କରନ୍ତୁ","monsoon.sub":"ଗତ 12 ମାସରେ ସର୍ବାଧିକ ନାଳ ଓ ବନ୍ୟା ଅଭିଯୋଗ ଥିବା ସ୍ଥାନ। ଏଗୁଡ଼ିକ ପ୍ରଥମେ ସଫା ଓ ଯାଞ୍ଚ କରନ୍ତୁ।","monsoon.print":"ତାଲିକା ପ୍ରିଣ୍ଟ କରନ୍ତୁ","monsoon.rank":"#","monsoon.spot":"ସ୍ଥାନ","monsoon.ward":"ଅଞ୍ଚଳ","monsoon.count":"ନାଳ/ବନ୍ୟା ରିପୋର୍ଟ","monsoon.none":"ଗତ 12 ମାସରେ କୌଣସି ନାଳ କିମ୍ବା ବନ୍ୟା ରିପୋର୍ଟ ନାହିଁ।","monsoon.note":"ଏହାକୁ ପ୍ରିଣ୍ଟ କରି ମୌସୁମୀ-ପୂର୍ବ ନିରୀକ୍ଷଣ ଭ୍ରମଣରେ ନିଅନ୍ତୁ।","monsoon.marker":"ମୌସୁମୀ ପୂର୍ବରୁ"
});
Object.assign(T.en,{
  "pwa.install":"Install app",
  "pwa.iosTip":"Tap Share → Add to Home Screen",
  "pwa.offlineSaved":"Saved offline — will send when you're back online",
  "pwa.pendingTitle":"Complaint saved offline",
  "pwa.pendingRef":"Temporary reference {ref}. This is not an official complaint number yet.",
  "pwa.pendingBadge":"Saved offline · waiting to send",
  "pwa.synced":"Complaint {ref} sent to the ward office."
});
Object.assign(T.hi,{
  "pwa.install":"ऐप इंस्टॉल करें",
  "pwa.iosTip":"Share पर टैप करें → Add to Home Screen",
  "pwa.offlineSaved":"ऑफ़लाइन सहेजा गया — ऑनलाइन लौटने पर भेजा जाएगा",
  "pwa.pendingTitle":"शिकायत ऑफ़लाइन सहेजी गई",
  "pwa.pendingRef":"अस्थायी संदर्भ {ref}। यह अभी आधिकारिक शिकायत संख्या नहीं है।",
  "pwa.pendingBadge":"ऑफ़लाइन सहेजा · भेजने की प्रतीक्षा में",
  "pwa.synced":"शिकायत {ref} वार्ड कार्यालय को भेजी गई।"
});
Object.assign(T.or,{
  "pwa.install":"ଆପ୍ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ",
  "pwa.iosTip":"Share ଟ୍ୟାପ୍ କରନ୍ତୁ → Add to Home Screen",
  "pwa.offlineSaved":"ଅଫଲାଇନ୍‌ରେ ସଞ୍ଚୟ ହେଲା — ଆପଣ ଅନଲାଇନ୍ ହେଲେ ପଠାଯିବ",
  "pwa.pendingTitle":"ଅଭିଯୋଗ ଅଫଲାଇନ୍‌ରେ ସଞ୍ଚୟ ହେଲା",
  "pwa.pendingRef":"ଅସ୍ଥାୟୀ ସନ୍ଦର୍ଭ {ref}। ଏହା ଏପର୍ଯ୍ୟନ୍ତ ସରକାରୀ ଅଭିଯୋଗ ସଂଖ୍ୟା ନୁହେଁ।",
  "pwa.pendingBadge":"ଅଫଲାଇନ୍‌ରେ ସଞ୍ଚୟ · ପଠାଇବାକୁ ଅପେକ୍ଷାରେ",
  "pwa.synced":"ଅଭିଯୋଗ {ref} ୱାର୍ଡ କାର୍ଯ୍ୟାଳୟକୁ ପଠାଗଲା।"
});
let lang=(()=>{try{const s=localStorage.getItem("cs_lang");return s&&T[s]?s:"en"}catch(_){return "en"}})();
let user=null;
const isMine=c=>c.mine&&(!user||!user.guest||c.guestOwned);
const roleGroup=()=>user&&user.role==="official"?"gov":"citizen";
/* t(key, params): returns the string for the current language, with {placeholders} filled in from params. */
const t=(k,p)=>{const s=(T[lang]&&T[lang][k])||T.en[k];if(s===undefined)return typeof k==="string"?k:k;
  const txt=typeof s==="function"?s(p||{}):String(s);
  return p?txt.replace(/\{(\w+)\}/g,(m,n)=>p[n]!==undefined&&p[n]!==null?p[n]:m):txt};
const ts=k=>{const s=(T[lang]&&T[lang][k])||T.en[k];return typeof s==="string"?s:String(s)};
const LOCALE=()=>lang==="or"?"or-IN":lang==="hi"?"hi-IN":"en-IN";

/* ---------- reference data ---------- */
/* Areas in and around Bhubaneswar. 1–4 are Gram Panchayats on the edge of the city (Khordha district), 5–12 are Bhubaneswar Municipal Corporation (BMC) localities. Numbers are illustrative. */
const WARDS=["Chandaka","Mendhasal","Gangapada","Balianta","Patia","Chandrasekharpur","Old Town","Nayapalli","Rasulgarh","Baramunda","Khandagiri","Saheed Nagar"];
/* Area centres from OpenStreetMap (Nominatim). Boundaries are approximate circles for the demo, not official ward maps. */
const AREA={1:[20.3218,85.7193,1500],2:[20.2712,85.6982,1500],3:[20.2074,85.6735,1500],4:[20.2716,85.9089,1500],5:[20.3605,85.8248,650],6:[20.3422,85.8201,650],7:[20.2383,85.8317,650],8:[20.2832,85.8187,600],9:[20.2954,85.8581,550],10:[20.2731,85.7953,600],11:[20.2661,85.7832,580],12:[20.2887,85.8488,560]};
const isGP=w=>w<=4;
const wardName=w=>isGP(w)?`GP ${WARDS[w-1]}`:`${WARDS[w-1]} · BMC`;
const scopeW=()=>user&&user.role==="official"&&Array.isArray(user.wards)&&user.wards.length?user.wards.slice():[1,2,3,4,5,6,7,8,9,10,11,12];
const inScope=c=>scopeW().includes(c.ward);
const vis=()=>complaints.filter(inScope);
const CATS={
  waste:{label:"Waste management",dept:"BMC · Sanitation",sla:48,act:"Schedule a sanitation inspection and a garbage-lifting drive; audit the collection route for missed pickups.",gist:"Garbage not being collected",need:"Sanitation"},
  roads:{label:"Roads",dept:"BMC · Engineering (Roads)",sla:168,act:"Send a road inspector; barricade and patch hazardous potholes within 48 hours.",gist:"Road damage or pothole",need:"Roads"},
  water:{label:"Water supply",dept:"WATCO (Water Corporation of Odisha)",sla:24,act:"Dispatch a leak-detection crew and check pressure on the feeder line.",gist:"Water leakage or supply problem",need:"Water supply"},
  light:{label:"Street lighting",dept:"BMC · Street lighting",sla:72,act:"Inspect the lighting circuit and replace failed fixtures, starting with routes used after dark.",gist:"Streetlights not working",need:"Streetlights"},
  drain:{label:"Drainage",dept:"BMC · Drainage",sla:72,act:"Desilt blocked drains and check outfalls before the next rain.",gist:"Drain blocked or overflowing",need:"Drainage"}
};
const GDEPT={waste:"Gram Panchayat · Sanitation",roads:"Rural Works / PMGSY · Rural roads",water:"RWSS · Rural Water Supply & Sanitation",light:"Gram Panchayat · Street lighting",drain:"Gram Panchayat · Drainage"};
const deptOf=(cat,w)=>isGP(w)?t("gdept."+cat):t("cat."+cat+".dept");
const LEX={
  waste:["dead dog","dead animal","carcass","mara hua","मरा हुआ","मरा हुआ जानवर","ମଲା","ମଲା କୁକୁର","garbage","kachra","kachara","कचरा","kuda","kooda","कूड़ा","कूडा","trash","waste","dustbin","safai","सफाई","ଅଳିଆ","ଆବର୍ଜନା","ମଇଳା","uthuni","utha jauni"],
  roads:["pothole","gaddha","गड्ढा","गड्ढे","road","sadak","सड़क","सडक","ରାସ୍ତା","ଗାତ","rasta","बाटु","landslide","malba","मलबा","भूस्खलन","pahadi","gata"],
  water:["water","paani","pani","पानी","leak","leakage","lik","pipeline","pipe","nal","नल","ପାଣି","ଲିକ","ପାଇପ","tap","supply","पाइप","लीक","पाणि","बगणु","नल"],
  light:["wire","taar","bijli","current","तार","बिजली","करंट","ତାର","ବିଦ୍ୟୁତ","କରେଣ୍ଟ","streetlight","streetlights","street light","light","lights","batti","बत्ती","lamp","andhera","अंधेरा","ଆଲୁଅ","ବତୀ","ଅନ୍ଧାର","dark","उज्यालु","स्ट्रीट लाइट"],
  drain:["manhole","मैनहोल","ମ୍ୟାନହୋଲ","drain","drainage","nali","naali","नाली","nala","naala","नाला","sewer","gutter","overflow","ଡ୍ରେନ","ନାଳ","waterlogging","jal jamav","जलभराव","barish","baarish","barsaat","बारिश","गदेरा"]
};
const SEV=[
  {k:["badbu","बदबू","बास","smell","stink","ଦୁର୍ଗନ୍ଧ","ଗନ୍ଧ"],en:"foul smell reported"},
  {k:["accident","दुर्घटना","ଦୁର୍ଘଟଣା","injured","gir gaya","गिर"],en:"an accident is mentioned"},
  {k:["bacche","बच्चे","children","school","स्कूल","ପିଲା","ସ୍କୁଲ"],en:"children or a school are affected"},
  {k:["machhar","मच्छर","mosquito","dengue","डेंगू","ମଶା"],en:"mosquito or disease risk mentioned"},
  {k:["unsafe","khatarnak","खतरनाक","dangerous","women","महिला","ମହିଳା","ବିପଦ"],en:"a safety concern is raised"},
  {k:["hospital","अस्पताल","elderly","बुजुर्ग","ଡାକ୍ତରଖାନା"],en:"vulnerable people are affected"}
];
SEV.push({k:["flood","flooding","baadh","बाढ़","ବନ୍ୟା","waterlogging","ପାଣି ଜମି"],en:"flooding reported"},{k:["cyclone","toofan","तूफान","ବାତ୍ୟା"],en:"storm damage reported"});
const HI_WORDS=["hai","nahi","mein","hamare","bahut","ke","ka","se","raha","rahi","ho","din","kal"];
/* Odia written in English letters, e.g. "ama gali re 4 dina hela kachra uthuni". */
const ODIA_WORDS=["ama","amara","mora","gali","dina","hela","uthuni","utha","nuha","nahin","hain","kara","kari","dei","sahi","padila","asila","hoini","karuni","kahinki","kemiti","bhala","kichi","mane","jama","gadi","chhata","gata","taar","pudi"];
const SAMPLES=[
  {tag:"Hindi (Roman)",lang:"hi-IN",text:"Hamare area mein 4 din se garbage collect nahi hua hai. Road ke side kachra jama ho raha hai aur bahut badbu aa rahi hai.",ward:12},
  {tag:"Hindi",lang:"hi-IN",text:"नयापल्ली में 3 दिन से पाइप लाइन लीक हो रही है, गली में पानी भर गया है।",ward:8},
  {tag:"Hindi",lang:"hi-IN",text:"पटिया में मुख्य सड़क पर बड़ा गड्ढा है। कल रात एक स्कूटर का accident हुआ, बच्चे इसी रास्ते से स्कूल जाते हैं।",ward:5},
  {tag:"English",lang:"en-IN",text:"Streetlights near Khandagiri chhak have been off for a week. It is unsafe for women walking home after dark.",ward:11},
  {tag:"Village · Odia",lang:"or-IN",text:"ବାଲିଅନ୍ତା ଗାଁ ରାସ୍ତା ବର୍ଷା ପରେ ଭାଙ୍ଗିଯାଇଛି, ୨ ଦିନ ହେଲା ଯିବା ଆସିବା ବନ୍ଦ।",ward:4},
  {tag:"Village · Hindi (Roman)",lang:"hi-IN",text:"Gangapada mein barsaat ke baad gaon ki nali band ho gayi hai, paani gharon mein ghus raha hai.",ward:3}
];

/* ---------- synthetic data (seeded, deterministic) ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const R=rng(20261114);
const POP={},NEED={};for(let w=1;w<=12;w++){POP[w]=18000+Math.floor(R()*24000);NEED[w]=+(.25+R()*.4).toFixed(2)}
NEED[12]=.71;NEED[9]=.76;POP[9]=36400;for(let w=1;w<=4;w++)POP[w]=2400+Math.floor(R()*4200);NEED[2]=.78;
const STEPS=["Received","Assigned","Inspection","Work in progress","Resolved","Confirmed"];
const STEP_NOTE=["Logged","Assigned to department","Field inspection done","Repair crew at site","Marked resolved by department","Citizen confirmed the fix"];
const SOURCES=[["Web portal",.28],["Mobile app",.25],["WhatsApp",.2],["IVR phone call",.1],["CSC kiosk",.09],["Voice (web)",.08]];
const DAY=864e5,HR=36e5;
/* The complaint register lives in the server now (data/civicshield.db, seeded by `npm run seed`).
   Everything below reads it through the API and keeps the same in-memory shape the views render. */
let complaints=[];const notes=[];
function due(c){return c.t+slaH(c)*HR}
function overdue(c){return !c.pendingOffline&&!c.resolved&&Date.now()>due(c)}
function resolvedAt(c){const h=c.history.find(h=>h.s>=4);return h?h.t:null}
const byRef=r=>complaints.find(c=>c.ref===r);
/* Everything that used to mutate the in-memory array now writes to the server and swaps in the row it returns. */
async function patchStatus(ref,body){
  try{const res=await fetch(`/api/complaints/${encodeURIComponent(ref)}/status`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    if(!res.ok)throw 0;const c=await res.json();const i=complaints.findIndex(x=>x.ref===ref);if(i>=0)complaints[i]=c;else complaints.push(c);return c}
  catch(_){toast(t("toast.updateFail",{ref}));return null}}
async function meToo(ref){
  try{const res=await fetch(`/api/complaints/${encodeURIComponent(ref)}/metoo`,{method:"POST"});
    if(!res.ok)throw 0;const c=await res.json();const i=complaints.findIndex(x=>x.ref===ref);if(i>=0)complaints[i]=c;else complaints.push(c);return c}
  catch(_){toast(t("toast.metooFail"));return null}}
/* Dates read like "Tue, 18 Nov · 9:40 am". */
const fmtTime=x=>{const d=new Date(x),wd=d.toLocaleDateString(LOCALE(),{weekday:"short"}),dm=d.toLocaleDateString(LOCALE(),{day:"numeric",month:"short"});let h=d.getHours();const ap=h<12?"am":"pm";h=h%12||12;return `${wd}, ${dm} · ${h}:${String(d.getMinutes()).padStart(2,"0")} ${ap}`};
const fmtDur=ms=>{const h=Math.abs(ms)/HR;return h<1?"<1 h":h<48?`${Math.round(h)} h`:`${Math.round(h/24)} days`};
const stepPill=s=>s>=4?"p-low":s>=2?"p-info":"p-med";
const reporters=c=>1+c.metoo;
/* The before/after verdict shown to officers and citizens mirrored from the server's after_check. */
const verdictLabel=ac=>!ac||typeof ac.looksFixed!=="boolean"?t("proof.notChecked"):ac.looksFixed?t("proof.fixDone"):t("proof.fixNotVisible");
const verdictPill=ac=>!ac||typeof ac.looksFixed!=="boolean"?"p-neutral":ac.looksFixed?"p-low":"p-med";
const verdictCls=ac=>ac&&typeof ac.looksFixed==="boolean"?(ac.looksFixed?"ok":"warn"):"";

/* ---------- AI: emergency triage, duplicate merging and complaint understanding ----------
   Claude runs on the server now (server/ai.js, through the official @anthropic-ai/sdk), so the API key
   never reaches this page. Every AI call goes to /api/ai/*. If the server has no key, times out or fails,
   it answers with the same built-in safety-check rules and marks the result "rules", and the page always
   says which one decided. English, Hinglish, Hindi and Odia are all understood. */
const EMERG_H=4; // an emergency crew should reach the spot within 4 hours
let cycloneMode=false; // turned on by the BMC Commissioner: 2-hour crew target, banner, quick report buttons
const emergH=()=>cycloneMode?2:EMERG_H;
const countdownTxt=ms=>{const left=ms-Date.now();return left<0?t("due.late",{d:fmtDur(left)}):t("due.left",{d:fmtDur(left)})};
function slaH(c){return c.emergency?emergH():CATS[c.cat].sla}
const DANGER=[
  {k:["live wire","bare wire","naked wire","wire hanging","hanging wire","wire fell","wire fallen","wire broken","taar toot","taar gir","taar latak","bijli ka taar","bijli ka khamba gir","khamba gir","current","shock","electrocut","sparks","sparking","sparking pole","करंट","करंट लग","बिजली का तार","बिजली का खंभा गिर","खंभा गिर","तार टूट","तार गिर","तार लटक","ବିଦ୍ୟୁତ ତାର","ବିଦ୍ୟୁତ ଖୁଣ୍ଟ","ତାର ଛିଣ୍ଡି","କରେଣ୍ଟ","ଖୁଣ୍ଟ ପଡ଼ି","ଖୁଣ୍ଟ","khunta padi","taar chhindi","current lagila"],why:"a live electric wire or shock risk"},
  {k:["open manhole","manhole open","manhole khula","khula manhole","manhole cover","cover missing","मैनहोल","ढक्कन नहीं","ମ୍ୟାନହୋଲ","ଖୋଲା ଗାତ","manhole khula"],why:"an open manhole that someone could fall into"},
  {k:["fire","aag","आग","ନିଆଁ","burning","jal raha"],why:"a fire"},
  {k:["gas leak","gas leakage","gas ki smell","गैस","ଗ୍ୟାସ"],why:"a gas leak"},
  {k:["collapse","collapsed","collapsing","wall fell","deewar gir","दीवार गिर","ढह","ଭାଙ୍ଗି ପଡ଼ି","କାନ୍ଥ ଭାଙ୍ଗି"],why:"a collapsing wall or structure"},
  {k:["tree fell","tree fallen","fallen tree","ped gir","पेड़ गिर","पेड गिर","ଗଛ ପଡ଼ି","ଗଛ ଭାଙ୍ଗି","gachha pudi","gachha bhangi"],why:"a fallen tree"},
  {k:["flood","flooding","flooded","water entering","entering houses","ghar mein paani","paani ghus","घर में पानी","पानी घुस","बाढ़","ବନ୍ୟା","ଘରେ ପାଣି","ଘର ଭିତରେ ପାଣି","ପାଣି ପଶୁଛି","ghare pani","pani pasuchi"],why:"water flooding into homes"},
  {k:["contaminated","sewage in drinking","dirty drinking water","ganda paani","गंदा पानी","diarrhoea","diarrhea","cholera","दस्त","ଝାଡ଼ା","ଦୂଷିତ ପାଣି"],why:"contaminated drinking water"},
  {k:["cyclone","toofan","तूफान","ବାତ୍ୟା"],why:"storm or cyclone damage"}
];
function rulesTriage(text){const low=(text||"").toLowerCase();
  const why=DANGER.filter(d=>d.k.some(k=>/^[a-z ]+$/.test(k)?new RegExp(`\\b${k}\\b`,"i").test(low):text.includes(k))).map(d=>d.why);
  return{emergency:why.length>0,why}}
/* Which office an emergency is routed to, by hazard. The right crew gets it: the power company for wires,
   drainage for manholes, the disaster cell for flooding and fallen trees. Falls back to the usual department. */
const HAZARDS=[
  {id:"wire",k:["live wire","bare wire","naked wire","wire hanging","hanging wire","wire down","wire is down","wire fell","wire fallen","wire broken","taar toot","taar gir","taar latak","bijli ka taar","bijli ka khamba gir","khamba gir","current","shock","electrocut","sparks","sparking","sparking pole","pole is sparking","करंट","करंट लग","बिजली का तार","बिजली का खंभा गिर","खंभा गिर","तार टूट","तार गिर","तार लटक","ବିଦ୍ୟୁତ ତାର","ବିଦ୍ୟୁତ ଖୁଣ୍ଟ","ତାର ଛିଣ୍ଡି","କରେଣ୍ଟ","ଖୁଣ୍ଟ ପଡ଼ି","ଖୁଣ୍ଟ","khunta padi","taar chhindi","current lagila"],label:"Live / fallen electric wire or sparking pole",office:()=>"TPCODL (power company) + BMC Street lighting"},
  {id:"manhole",k:["open manhole","manhole open","manhole khula","khula manhole","manhole cover","cover missing","मैनहोल","ढक्कन नहीं","ମ୍ୟାନହୋଲ","ଖୋଲା ଗାତ","manhole khula"],label:"Open manhole",office:()=>"BMC Drainage"},
  {id:"flood",k:["flood","flooding","flooded","water entering","entering houses","ghar mein paani","paani ghus","घर में पानी","पानी घुस","बाढ़","ବନ୍ୟା","ଘରେ ପାଣି","ଘର ଭିତରେ ପାଣି","ପାଣି ପଶୁଛି","ghare pani","pani pasuchi"],label:"Flood water entering homes",office:w=>isGP(w)?"Gram Panchayat Disaster cell":"BMC Disaster cell"},
  {id:"tree",k:["tree fell","tree fallen","fallen tree","ped gir","पेड़ गिर","पेड गिर","ଗଛ ପଡ଼ି","ଗଛ ଭାଙ୍ଗି","gachha pudi","gachha bhangi"],label:"Fallen tree",office:w=>isGP(w)?"Gram Panchayat Disaster cell":"BMC Parks · Disaster cell"}
];
function hazardOf(text){const t=String(text||""),low=t.toLowerCase();
  return HAZARDS.find(h=>h.k.some(k=>/^[a-z ]+$/.test(k)?new RegExp(`\\b${k}\\b`,"i").test(low):t.includes(k)))||null}
/* The routed office for a complaint: the hazard's office, or the usual department when there is no hazard. */
function hazardRoute(cat,text,w){const h=hazardOf(text);if(!h)return deptOf(cat,w);
  const gp=isGP(w);
  return h.id==="wire"?t("haz.wire.office"):h.id==="manhole"?t("haz.manhole.office"):h.id==="flood"?(gp?t("haz.flood.officeGp"):t("haz.flood.officeNn")):h.id==="tree"?(gp?t("haz.tree.officeGp"):t("haz.tree.officeNn")):deptOf(cat,w)}
/* The prompt and the model now live on the server (server/ai.js), so the key and the model stay out of the
   browser. This mirrors the old browser call: hit /api/ai/triage, and fall back to the local rules if the
   request itself fails. */
async function triage(text,cat,userFlag){const r=rulesTriage(text);
  const fallback={emergency:r.emergency,reason:r.emergency?`It mentions ${r.why.join(" and ")}.`:"Nothing in it points to immediate danger to life or property.",by:"rules"};
  try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),10000);
    const res=await fetch("/api/ai/triage",{method:"POST",headers:{"content-type":"application/json"},signal:ac.signal,
      body:JSON.stringify({text:String(text).slice(0,600),category:cat||null,userFlag:!!userFlag})});
    clearTimeout(tm);
    if(!res.ok)return fallback;
    const j=await res.json();
    if(typeof j.emergency!=="boolean")return fallback;
    return{emergency:j.emergency,reason:String(j.reason||"").slice(0,220),by:j.by==="Claude"?"Claude":"rules"};
  }catch(_){return fallback}}
const triageBy=b=>b==="Claude"?t("ai.byClaude"):t("ai.byRules");
/* AI status: whether the server has a working Claude key. Drives the officer header pill. */
const aiStatus={engine:null};
async function refreshAiStatus(){try{const r=await fetch("/api/ai/status",{cache:"no-store"});
    if(r.ok){const j=await r.json();aiStatus.engine=j.engine==="claude"?"claude":"rules"}}catch(_){aiStatus.engine="rules"}
  renderAiPill()}
function renderAiPill(){const el=$("#ai-pill");if(!el)return;
  if(!user||roleGroup()!=="gov"){el.hidden=true;return}
  const on=aiStatus.engine==="claude";
  el.hidden=false;el.className="pill nodot "+(on?"p-low":"p-neutral");
  el.textContent=aiStatus.engine===null?t("ai.checking"):on?t("ai.connected"):t("ai.offline");
  el.title=on?t("ai.connectedTitle"):t("ai.offlineTitle")}
/* The seeded complaints, the explicit emergencies and the market-gate duplicate reports are written straight
   into the database by server/seed.js, so the register arrives ready-made from the API. */

/* Duplicate merging: open reports of the same problem by different residents (same area and type, within 200 m
   and 7 days) become one issue for the office. Claude then reads each group and splits out any report that is a
   different problem; officers can split one out by hand too. */
const MERGE_M=200,MERGE_DAYS=7;
const aiMerge={state:"idle",split:new Set(),groups:0};const manualSplit=new Set();
// Each report joins the group whose FIRST report is within 200 m and 7 days (no chaining, so a group never
// stretches across a whole ward). Reports split out by Claude or by an officer stand alone.
function issuesOf(list){const open=list.filter(c=>!c.resolved).sort((a,b)=>a.t-b.t),groups=[];
  const solo=c=>aiMerge.split.has(c.ref)||manualSplit.has(c.ref);
  for(const c of open){
    const g=solo(c)?null:groups.find(g=>!g.solo&&g.lead.ward===c.ward&&g.lead.cat===c.cat&&c.t-g.lead.t<=MERGE_DAYS*DAY&&distM(g.lead.lat,g.lead.lng,c.lat,c.lng)<=MERGE_M);
    if(g)g.members.push(c);else groups.push({lead:c,members:[c],solo:solo(c)})}
  return groups.map(g=>({lead:g.lead,members:g.members,reports:g.members.reduce((s,c)=>s+reporters(c),0)}))}
function issueOf(c){return issuesOf(vis()).find(i=>i.members.includes(c))}
async function verifyMerges(){if(aiMerge.state==="checking")return;
  const groups=issuesOf(vis()).filter(i=>i.members.length>1).sort((a,b)=>b.members.length-a.members.length).slice(0,12);
  if(!groups.length){aiMerge.state="done";aiMerge.groups=0;if(view==="admin")renderAdmin();return}
  aiMerge.state="checking";if(view==="admin")renderAdmin();
  const payload=groups.map((g,i)=>({group:"G"+(i+1),problem_type:CATS[g.lead.cat].label,reports:g.members.slice(0,8).map(c=>({id:c.ref,text:c.text,landmark:c.spot,metres_from_first:Math.round(distM(g.lead.lat,g.lead.lng,c.lat,c.lng))}))}));
  let res=null;
  try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),27000);
    const r=await fetch("/api/ai/merge",{method:"POST",headers:{"content-type":"application/json"},signal:ac.signal,body:JSON.stringify({groups:payload})});
    clearTimeout(tm);if(r.ok)res=await r.json()}catch(_){}
  if(res&&Array.isArray(res.groups)&&(res.by==="Claude"||res.by==="rules")){res.groups.forEach(g=>(Array.isArray(g.different)?g.different:[]).forEach(id=>{if(typeof id==="string"&&byRef(id))aiMerge.split.add(id)}));aiMerge.state=res.by==="Claude"?"done":"rules";aiMerge.groups=payload.length}
  else aiMerge.state="failed";
  if(view==="admin")renderAdmin()}

/* welfare-access: anonymous, consented eligibility checks per ward (synthetic baseline) */
const welfare={};for(let w=1;w<=12;w++){welfare[w]={searches:8+Math.floor(R()*30),cats:{Housing:Math.floor(R()*12),Livelihood:Math.floor(R()*14),Health:Math.floor(R()*12),Insurance:Math.floor(R()*9),Education:Math.floor(R()*8),"Women & family":Math.floor(R()*7)}}}
welfare[12].searches=41;Object.assign(welfare[12].cats,{Housing:17,Livelihood:19,Health:12});

/* work orders: created and advanced on the server, keyed "ward:cat" like before */
const workOrders={};
function setWorkOrders(list){for(const k in workOrders)delete workOrders[k];
  for(const w of list){const k=w.ward+":"+w.cat,cur=workOrders[k];if(cur&&!cur.closed&&w.closed)continue;workOrders[k]=w}}
async function bulkAdvance(ward,cat,target){
  let j;try{const res=await fetch(`/api/workorders/${ward}/${encodeURIComponent(cat)}/advance`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({target})});
    if(!res.ok)throw 0;j=await res.json()}catch(_){toast(t("toast.advanceFail"));return 0}
  if(!j.advanced)return 0;
  await load();
  toast(t("toast.advance",{id:j.workOrder.id,n:j.advanced,area:wardName(ward),step:t("step."+j.status)}));updateCounts();return j.advanced;
}

/* ---------- priority score: defined, explainable, 0–100 ---------- */
function clusterScore(ward,cat,extra){
  let list=complaints.filter(c=>c.ward===ward&&c.cat===cat);if(extra)list=list.concat([extra]);
  const recent=list.filter(c=>c.day<7);
  const last7=recent.reduce((a,c)=>a+reporters(c),0),prev7=list.filter(c=>c.day>=7&&c.day<14).reduce((a,c)=>a+reporters(c),0);
  const open=list.filter(c=>!c.resolved);const oldest=open.length?Math.max(...open.map(c=>c.day)):0;
  const sevShare=recent.length?recent.filter(c=>c.sev).length/recent.length:0;
  const vol=Math.min(35,last7*3);
  const tr=prev7===0?(last7>=3?20:last7*5):Math.max(0,Math.min(25,(last7-prev7)/prev7*12.5));
  const age=Math.min(20,oldest*2),sev=Math.round(sevShare*20);
  const series=Array.from({length:14},(_,i)=>list.filter(c=>c.day===13-i).reduce((a,c)=>a+reporters(c),0));
  const factors=[
    {name:t("fac.residents"),val:Math.round(vol),max:35,why:t("fac.residents.why",{n:last7})},
    {name:t("fac.growth"),val:Math.round(tr),max:25,why:prev7?t("fac.growth.this",{last7,prev7,sign:last7>=prev7?"+":"",pct:Math.round((last7-prev7)/prev7*100)}):t("fac.growth.none",{last7})},
    {name:t("fac.age"),val:Math.round(age),max:20,why:open.length?t("fac.age.why",{n:oldest}):t("fac.age.none")},
    {name:t("fac.severity"),val:sev,max:20,why:t("fac.severity.why",{pct:Math.round(sevShare*100)})}
  ];
  return{ward,cat,total:factors.reduce((a,f)=>a+f.val,0),factors,last7,prev7,open:open.length,series,trend:last7>prev7?t("trend.rising"):last7<prev7?t("trend.falling"):t("trend.steady")};
}
const level=s=>s>=70?[t("lvl.high"),"p-high"]:s>=45?[t("lvl.medium"),"p-med"]:[t("lvl.normal"),"p-low"];
const heat=s=>s>=70?3:s>=60?2:s>=45?1:0;
function allClusters(){const out=[];for(const w of scopeW())for(const c in CATS){const s=clusterScore(w,c);if(s.last7+s.open>0)out.push(s)}return out.sort((a,b)=>b.total-a.total)}
function wardTop(w,cat){if(cat&&cat!=="all")return clusterScore(w,cat);let best=null;for(const c in CATS){const s=clusterScore(w,c);if(!best||s.total>best.total)best=s}return best}
/* 7-day forecast: least-squares line through the last 14 days */
function forecast(series){const n=series.length;const mx=(n-1)/2,my=series.reduce((a,b)=>a+b,0)/n;let num=0,den=0;series.forEach((y,x)=>{num+=(x-mx)*(y-my);den+=(x-mx)**2});
  const b=den?num/den:0,a=my-b*mx;const pts=Array.from({length:7},(_,i)=>Math.max(0,a+b*(n+i)));return{pts,next7:Math.round(pts.reduce((s,v)=>s+v,0)),slope:b}}
/* fairness: complaints per 1,000 residents against a deprivation index */
function wardRate(w){return complaints.filter(c=>c.ward===w).reduce((a,c)=>a+reporters(c),0)/POP[w]*1000}
function underReported(){const rates=Array.from({length:12},(_,i)=>wardRate(i+1)).sort((a,b)=>a-b);const med=(rates[5]+rates[6])/2;
  return scopeW().filter(w=>wardRate(w)<med*.6&&NEED[w]>=.6).map(w=>({w,rate:wardRate(w),med,need:NEED[w]}))}

/* ---------- complaint understanding ---------- */
const DIG={"०":0,"१":1,"२":2,"३":3,"४":4,"५":5,"६":6,"७":7,"८":8,"९":9,"୦":0,"୧":1,"୨":2,"୩":3,"୪":4,"୫":5,"୬":6,"୭":7,"୮":8,"୯":9};
const NUMW={"एक":1,"दो":2,"द्वी":2,"तीन":3,"चार":4,"पाँच":5,"पांच":5,"छह":6,"सात":7,"ek":1,"do":2,"teen":3,"char":4,"chaar":4,"paanch":5,"saat":7,"one":1,"two":2,"three":3,"four":4,"five":5};
const normDigits=s=>s.replace(/[०-९୦-୯]/g,d=>DIG[d]).replace(/(^|[\s,])(एक|दो|द्वी|तीन|चार|पाँच|पांच|छह|सात|ek|do|teen|chaa?r|paanch|saat|one|two|three|four|five)(?=\s+(din|days?|दिन|hafte|weeks?))/gi,(m,p,w)=>p+NUMW[w.toLowerCase()]);
function analyse(raw){
  const text=normDigits(raw),low=text.toLowerCase();
  let lng="English";
  if(/[଀-୿]/.test(text))lng="Odia";else if(/[ऀ-ॿ]/.test(text))lng="Hindi";
  else if(low.split(/[^a-z]+/).filter(w=>ODIA_WORDS.includes(w)).length>=2)lng="Odia (Roman script)";
  else if(low.split(/[^a-z]+/).filter(w=>HI_WORDS.includes(w)).length>=2)lng="Hindi (Roman script)";
  const hits={};
  for(const c in LEX){hits[c]=LEX[c].filter(k=>/^[a-z ]+$/.test(k)?new RegExp(`\\b${k}\\b`,"i").test(low):text.includes(k))}
  const ranked=Object.keys(hits).sort((a,b)=>hits[b].length-hits[a].length);
  const cat=hits[ranked[0]].length?ranked[0]:null;
  const conf=cat?Math.min(.97,.55+.15*hits[cat].length-.08*hits[ranked[1]].length):0;
  let days=null;const m=text.match(/(\d+)\s*(din|days?|दिन|ଦିନ|hafte|weeks?)/i);
  if(m)days=+m[1]*(/hafte|week/i.test(m[2])?7:1);else if(/\ba week\b|ek hafte|एक हफ्ते|ସପ୍ତାହ/i.test(text))days=7;
  const cues=SEV.filter(s=>s.k.some(k=>/^[a-z ]+$/.test(k)?new RegExp(`\\b${k}`,"i").test(low):text.includes(k)));
  const wm=text.match(/(?:ward|वार्ड|ୱାର୍ଡ)\s*(\d{1,2})/i);const ward=wm&&+wm[1]>=1&&+wm[1]<=12?+wm[1]:null;
  return{lang:lng,cat,conf,hits,days,cues,ward};
}
/* Claude reads the whole complaint on the server: it finds EVERY problem named (not just the first), names the
   language, and writes one plain-English line for the office. analyse() above stays as the offline fallback. */
let aiUnderstand=null,undT=null;
async function understandCall(raw){
  try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),9500);
    const res=await fetch("/api/ai/understand",{method:"POST",headers:{"content-type":"application/json"},signal:ac.signal,
      body:JSON.stringify({text:String(raw).slice(0,600)})});
    clearTimeout(tm);
    if(!res.ok)return null;
    const j=await res.json();
    const cats=Array.isArray(j.categories)?j.categories.filter(k=>CATS[k]):[];
    return{categories:cats,language:j.language||null,summary:j.english_summary||null,
      days:typeof j.days==="number"&&isFinite(j.days)?j.days:null,
      cues:Array.isArray(j.severity_cues)?j.severity_cues.filter(c=>typeof c==="string").slice(0,6):[],
      by:j.by==="Claude"?"Claude":"rules"};
  }catch(_){return null}
}
async function understand(raw){
  if(aiUnderstand&&aiUnderstand.text===raw)return aiUnderstand.data;
  const r=await understandCall(raw);
  if(r)aiUnderstand={text:raw,data:r};
  return r;
}

/* ---------- shared UI pieces ---------- */
const COLS=4,ROWS=3,X0=20,Y0=20,W=560,H=390;
const PTS=[];(function(){const J=rng(7);for(let r=0;r<=ROWS;r++){PTS[r]=[];for(let c=0;c<=COLS;c++){PTS[r][c]=[X0+c*W/COLS+(c===0||c===COLS?0:(J()-.5)*46),Y0+r*H/ROWS+(r===0||r===ROWS?0:(J()-.5)*40)]}}})();
function quad(w){const i=w-1,r=Math.floor(i/COLS),c=i%COLS;return[PTS[r][c],PTS[r][c+1],PTS[r+1][c+1],PTS[r+1][c]]}
const centre=q=>[q.reduce((a,p)=>a+p[0],0)/4,q.reduce((a,p)=>a+p[1],0)/4];
function lerpQ(q,u,v){const a=[q[0][0]+(q[1][0]-q[0][0])*u,q[0][1]+(q[1][1]-q[0][1])*u],b=[q[3][0]+(q[2][0]-q[3][0])*u,q[3][1]+(q[2][1]-q[3][1])*u];return[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]}
const poly=q=>q.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
function gauge(score){const cls=level(score)[1];const C=2*Math.PI*40;const col=cls==="p-high"?"var(--crit)":cls==="p-med"?"var(--warn)":"var(--ok)";
  return `<div class="gauge"><svg viewBox="0 0 92 92"><circle cx="46" cy="46" r="40" fill="none" stroke="var(--sunk)" stroke-width="9"/><circle cx="46" cy="46" r="40" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*score/100} ${C}"/></svg><b>${score}<small>/ 100</small></b></div>`}
const factorsHTML=fs=>`<div class="factors">${fs.map(f=>`<div class="factor"><span>${f.name}</span><span class="mono">${f.val} / ${f.max}</span><div class="bar2"><i style="width:${f.val/f.max*100}%"></i></div><span class="why">${esc(f.why)}</span></div>`).join("")}</div>`;
function spark(series,w=120,h=30,withFc){const fc=withFc?forecast(series).pts:[];const all=series.concat(fc);const max=Math.max(2,...all);const n=all.length;
  const xs=i=>i*(w-4)/(n-1)+2,ys=v=>h-3-v/max*(h-6);
  const line=series.map((v,i)=>`${i?"L":"M"}${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join("");
  const last=series.length-1;
  const fcl=fc.length?`<path class="fc" d="M${xs(last).toFixed(1)},${ys(series[last]).toFixed(1)}${fc.map((v,i)=>`L${xs(last+1+i).toFixed(1)},${ys(v).toFixed(1)}`).join("")}"/>`:"";
  return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><line x1="2" x2="${w-2}" y1="${h-3}" y2="${h-3}" stroke="var(--line)"/><path class="area" d="${line}L${xs(last)},${h-3}L2,${h-3}Z"/><path class="line" d="${line}"/>${fcl}<circle cx="${xs(last)}" cy="${ys(series[last])}" r="2.5"/></svg>`}
/* ---------- history notes ----------
   The server and the demo seed write their history notes in English; a person's own notes are saved
   in whatever language their screen was in. Render the built-in English ones through the dictionary
   so the officer feed and the complaint timeline read in the chosen language, and show anything else
   (a typed note) exactly as it was written. */
const NOTE_STEP={};STEP_NOTE.forEach((s,i)=>NOTE_STEP[s]="stepNote."+i);
const NOTE_SRC={};["web","mobile","whatsapp","ivr","csc","voice"].forEach(k=>{const v=T.en["src."+k];if(v)NOTE_SRC[v]="src."+k});
const NOTE_DEPT={};Object.keys(CATS).forEach(c=>{const nn=T.en["cat."+c+".dept"],g=T.en["gdept."+c];if(nn)NOTE_DEPT[nn]="cat."+c+".dept";if(g)NOTE_DEPT[g]="gdept."+c});
const NOTE_BY={"Claude AI":"ai.byClaude","the built-in safety check":"ai.byRules"};
const byKey=v=>NOTE_BY[v]?t(NOTE_BY[v]):v;
const NOTE_RULES=[
  [/^Logged via (.+)$/,m=>["note.loggedVia",{source:NOTE_SRC[m[1]]?t(NOTE_SRC[m[1]]):m[1]}]],
  [/^Assigned to (.+)$/,m=>["note.assigned",{dept:NOTE_DEPT[m[1]]?t(NOTE_DEPT[m[1]]):m[1]}]],
  [/^Auto-escalated to Zonal Officer: service target missed$/,()=>["note.escMissed",null]],
  [/^Auto-escalated to the Zonal Officer: emergency not reached within (\d+) hours?$/,m=>["note.escEmerg",{h:m[1]}]],
  [/^Emergency confirmed by (.+)$/,m=>["note.emergConfirmed",{by:byKey(m[1])}]],
  [/^Moved to the emergency queue by (.+)$/,m=>["note.movedUp",{by:byKey(m[1])}]],
  [/^Marked as emergency by the resident; moved to the normal queue by (.+)$/,m=>["note.movedDown",{by:byKey(m[1])}]],
  [/^Checked by (.+): not an emergency$/,m=>["note.checkedNotEmerg",{by:byKey(m[1])}]],
  [/^Photo matches the complaint, checked by (.+)$/,m=>["note.photoMatch",{by:byKey(m[1])}]],
  [/^Photo may not match the complaint, checked by (.+)$/,m=>["note.photoNoMatch",{by:byKey(m[1])}]],
  [/^Filed together with (.+) as problems named in one report$/,m=>["note.filedTogether",{refs:m[1]}]],
  [/^Linked to work order (.+) for the same problem in this ward$/,m=>["note.linkedWo",{id:m[1]}]],
  [/^Another resident confirmed the same problem$/,()=>["note.metoo",null]],
  [/^(.+) · work order (.+) covers (\d+) complaints?$/,m=>["note.woCovers",{step:NOTE_STEP[m[1]]?t(NOTE_STEP[m[1]]):m[1],id:m[2],n:m[3]}]]
];
/* A triage reason is stored in English so officers keep a stable record. The fixed safety-check
   wording is translated for display; a free-form Claude sentence is shown exactly as written. */
const WHY_KEYS={
  "a live electric wire or shock risk":"why.liveWire","an open manhole that someone could fall into":"why.manhole",
  "a fire":"why.fire","a gas leak":"why.gasLeak","a collapsing wall or structure":"why.collapse",
  "a fallen tree":"why.fallenTree","water flooding into homes":"why.flood",
  "contaminated drinking water":"why.contaminated","storm or cyclone damage":"why.cyclone"};
const whyText=w=>WHY_KEYS[w]?t(WHY_KEYS[w]):w;
function reasonText(r){const s=String(r==null?"":r).trim();if(!s)return"";
  const m=/^It mentions (.+?)\.$/.exec(s);
  if(m)return t("triage.mentions",{why:m[1].split(/ and /).map(whyText).join(t("list.and"))});
  if(s==="Nothing in it points to immediate danger to life or property.")return t("triage.nothing");
  return s}
function noteText(n){const s=String(n==null?"":n);if(!s)return "";
  if(NOTE_STEP[s])return esc(t(NOTE_STEP[s]));
  for(const [re,fn] of NOTE_RULES){const m=s.match(re);if(m){const r=fn(m);return esc(t(r[0],r[1]))}}
  return esc(s)}
const timeline=c=>`<ol class="tl">${[...c.history].sort((a,b)=>b.t-a.t).map(h=>`<li class="${h.esc?"esc":""}"><b>${h.esc?t("tl.escalated"):t("step."+h.s)}</b><span class="small muted mono">${fmtTime(h.t)}</span><span class="small">${noteText(h.note)}</span></li>`).join("")}</ol>`;
const stepsHTML=c=>`<div class="steps" role="list" aria-label="${esc(t("review.progress"))}">${STEPS.map((s,i)=>`<div role="listitem" class="${i<c.status||c.status===5?"done":i===c.status?"now":""}">${t("step."+i)}</div>`).join("")}</div>`;
function dueHTML(c){if(c.resolved){const r=resolvedAt(c);return r&&r<=due(c)?`<span class="pill p-low nodot">${t("due.fixedIn",{d:fmtDur(r-c.t)})}</span>`:`<span class="pill p-neutral nodot">${t("due.fixedLate")}</span>`}
  const left=due(c)-Date.now();return left<0?`<span class="pill p-high nodot cd" data-cd="${due(c)}">${countdownTxt(due(c))}</span>`:`<span class="pill ${left<12*HR?"p-med":"p-info"} nodot cd" data-cd="${due(c)}">${countdownTxt(due(c))}</span>`}
/* A single ticker keeps every visible countdown (emergency queue and register) live. */
setInterval(()=>{$$("[data-cd]").forEach(el=>{const t=+el.dataset.cd;if(!isFinite(t))return;el.textContent=countdownTxt(t)})},1000);
const barRow=(label,n,max,extra)=>`<div class="barrow"><span>${esc(label)}</span><span class="track"><i style="width:${max?n/max*100:0}%"></i></span><span class="mono small">${n}${extra?` <span class="muted">· ${extra}</span>`:""}</span></div>`;
let tt,offlineBannerTimer;
function toast(m){const el=$("#toast");el.innerHTML=ic("check",18)+esc(m);el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,2800)}
function showOfflineBanner(message,hideAfter){
  const el=$("#offline-banner");if(!el)return;
  el.textContent=message;el.hidden=false;clearTimeout(offlineBannerTimer);
  if(hideAfter)offlineBannerTimer=setTimeout(()=>{el.hidden=true},hideAfter);
}

/* ---------- shell: nav, top bar, notifications, search ---------- */
const VIEWS={home:["home","citizen"],report:["report","citizen"],track:["track","citizen"],schemes:["schemes","citizen"],dashboard:["dashboard","gov"],admin:["admin","gov"],depts:["depts","gov"]};
let view="home";
function renderShell(){
  const grp=g=>`<div class="navgrp"><span class="navlabel">${t("grp."+g)}</span>${Object.entries(VIEWS).filter(([,v])=>v[1]===g).map(([k,v])=>`<a href="#${k}" data-view="${k}">${ic(v[0])}<span>${t("nav."+k)}</span><em class="count${k==="admin"?" warn":""}" id="cnt-${k}"></em></a>`).join("")}</div>`;
  $("#side-nav").innerHTML=grp(roleGroup());
  $("#bottom-nav").innerHTML=Object.entries(VIEWS).filter(([,v])=>v[1]===roleGroup()).map(([k,v])=>`<a href="#${k}" data-view="${k}">${ic(v[0],22)}<span>${t("short."+k)}</span></a>`).join("");
  $("#signout").innerHTML=ic("arrow",20);
  $$(".govtabs").forEach(n=>n.innerHTML=["dashboard","admin","depts"].map(k=>`<a href="#${k}" data-view="${k}">${t("nav."+k)}</a>`).join(""));
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.dataset.i18nPh));
  $$("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  $$("[data-i18n-title]").forEach(el=>el.title=t(el.dataset.i18nTitle));
  $("#bigtext").innerHTML=ic("text",18)+(document.documentElement.classList.contains("big")?t("tool.small"):t("tool.big"));
  $("#reset").innerHTML=ic("refresh",18)+t("tool.reset");
  $("#c-mic").innerHTML=ic("mic",16)+t("btn.speak");
  $("#search-ic").innerHTML=ic("search",18);$("#bell-ic").innerHTML=ic("bell",20);
  markNav();updateCounts();
}
function markNav(){
  $$("[data-view]").forEach(a=>{a.dataset.view===view?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
  $("#page-title").textContent=t("nav."+view);$("#page-sub").textContent=t("sub."+view);
  if(user)$("#avatar").innerHTML=`<i>${user.initials}</i><span><b>${esc(user.name)}</b><span class="muted">${esc(user.sub)}</span></span>`;
  $("#bell").hidden=roleGroup()==="gov";
  renderAiPill();
}
function updateCounts(){const a=complaints.filter(c=>c.mine&&!c.resolved).length,o=vis().filter(overdue).length;
  const ct=$("#cnt-track"),ca=$("#cnt-admin");if(ct)ct.textContent=a||"";if(ca)ca.textContent=o||""}
function updateBell(){const n=notes.filter(x=>!x.read).length;$("#bell-n").hidden=!n;$("#bell-n").textContent=n;if(!$("#notif").hidden)renderNotif()}
function renderNotif(){$("#notif").innerHTML=`<header><b>${t("notif.title")}</b>${notes.length?`<button type="button" id="n-read">${t("notif.markRead")}</button>`:""}</header>`+(notes.length?notes.map((x,i)=>`<a href="#track" data-ref="${x.ref}" data-n="${i}" class="${x.read?"":"unread"}"><b>${esc(x.text)}</b><span class="small muted">${esc(x.sub)}</span><span class="small muted mono">${fmtTime(x.t)}</span></a>`).join(""):`<p class="empty">${t("notif.empty")}</p>`)}
$("#bell").addEventListener("click",e=>{e.stopPropagation();const p=$("#notif");p.hidden=!p.hidden;$("#bell").setAttribute("aria-expanded",String(!p.hidden));if(!p.hidden)renderNotif()});
$("#notif").addEventListener("click",e=>{if(e.target.id==="n-read"){notes.forEach(x=>x.read=true);updateBell();return}const a=e.target.closest("[data-n]");if(a){notes[+a.dataset.n].read=true;updateBell();$("#notif").hidden=true}});
document.addEventListener("click",e=>{if(!$("#notif").hidden&&!e.target.closest("#notif")&&!e.target.closest("#bell"))$("#notif").hidden=true});
$("#gsearch").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const q=e.target.value.trim();if(!q)return;const c=byRef(q.toUpperCase());
  if(roleGroup()==="citizen"){trackRef=q.toUpperCase();go("track")}
  else if(c){detailRef=c.ref;$("#a-q").value="";go("admin")}else{$("#a-q").value=q;go("admin")}e.target.value=""});
function setLang(v){lang=v;document.documentElement.lang=v;try{localStorage.setItem("cs_lang",v)}catch(_){}$("#lang").value=v;$("#lg-lang").value=v;const m=$("#lang-m");if(m)m.value=v;renderShell();if(user)render();else refreshSignin()}
$("#lang").addEventListener("change",e=>setLang(e.target.value));
$("#lg-lang").addEventListener("change",e=>setLang(e.target.value));
$("#lang-m").addEventListener("change",e=>setLang(e.target.value));
/* Apply the language the reader chose last time (or English) before the first paint. */
document.documentElement.lang=lang;$("#lang").value=lang;$("#lg-lang").value=lang;(($m)=>{if($m)$m.value=lang})($("#lang-m"));

/* ---------- sign-in (demo-safe accounts; every rule is checked on the server) ---------- */
let resendT=null,lgRole="citizen",pendingPhone="";
/* Sign-in backdrop: a green Bhubaneswar neighbourhood with Kalinga-style temple spires on the horizon, two houses,
   trees, and a BMC sanitation worker pushing a waste cart. Drawn here as SVG (no outside images). */
function drawScene(){
  const S=[],f=n=>+n.toFixed(1);
  S.push(`<defs>
    <linearGradient id="sk-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2E5C1"/><stop offset="1" stop-color="#BAD8A0"/></linearGradient>
    <linearGradient id="sk-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8D282"/><stop offset="1" stop-color="#83BC5D"/></linearGradient>
    <linearGradient id="sk-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCB67"/><stop offset=".55" stop-color="#6FAF4B"/><stop offset="1" stop-color="#5B9B3D"/></linearGradient>
    <radialGradient id="sk-leaf" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#ABDC7E"/><stop offset=".55" stop-color="#6FAE48"/><stop offset="1" stop-color="#3D7A2B"/></radialGradient>
    <radialGradient id="sk-leaf2" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#95CC6C"/><stop offset=".6" stop-color="#5C9A3D"/><stop offset="1" stop-color="#336925"/></radialGradient>
    <radialGradient id="sk-sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1E3A14" stop-opacity=".34"/><stop offset="1" stop-color="#1E3A14" stop-opacity="0"/></radialGradient>
    <linearGradient id="sk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF8F0"/><stop offset="1" stop-color="#E7DFCE"/></linearGradient>
    <linearGradient id="sk-wall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4DCCB"/><stop offset="1" stop-color="#CEC3AC"/></linearGradient>
    <linearGradient id="sk-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7D8691"/><stop offset="1" stop-color="#555D68"/></linearGradient>
    <linearGradient id="sk-roof2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E6671"/><stop offset="1" stop-color="#434A53"/></linearGradient>
    <linearGradient id="sk-bin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3C9C57"/><stop offset="1" stop-color="#246A39"/></linearGradient>
    <radialGradient id="sk-rock" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#CDD0CA"/><stop offset="1" stop-color="#8A8F88"/></radialGradient>
  </defs>`);
  // the Temple City on the horizon: Kalinga-style rekha deula spires and a low skyline, faint
  const deula=(x,b,h,w)=>{const c="#D5DCD9";return `<path d="M${x-w/2} ${b} V${f(b-h*.2)} C${x-w/2} ${f(b-h*.62)} ${f(x-w*.27)} ${f(b-h*.92)} ${f(x-w*.16)} ${f(b-h)} H${f(x+w*.16)} C${f(x+w*.27)} ${f(b-h*.92)} ${x+w/2} ${f(b-h*.62)} ${x+w/2} ${f(b-h*.2)} V${b}Z" fill="${c}"/>`+
    `<ellipse cx="${x}" cy="${f(b-h-3)}" rx="${f(w*.27)}" ry="${f(w*.07)}" fill="${c}"/><path d="M${f(x-w*.07)} ${f(b-h-6)} Q${x} ${f(b-h-w*.3)} ${f(x+w*.07)} ${f(b-h-6)}Z" fill="${c}"/>`+
    `<path d="M${f(x+w*.5)} ${b} L${f(x+w*.5)} ${f(b-h*.32)} L${f(x+w*1.05)} ${f(b-h*.46)} L${f(x+w*1.6)} ${f(b-h*.32)} L${f(x+w*1.6)} ${b}Z" fill="${c}"/>`};
  S.push(`<path d="M0 392 H90 V376 H150 V384 H230 V368 H300 V386 H420 V372 H520 V388 H640 V378 H980 V370 H1080 V386 H1200 V374 H1300 V388 H1420 V372 H1520 V384 H1600 V440 H0Z" fill="#DCE2E0" opacity=".8"/>`);
  {const m=window.innerWidth>=900?470:820;S.push(deula(m,388,150,74),deula(m+112,384,86,46))}
  // hills and the lawn
  S.push(`<path d="M0 420 C300 372 560 392 860 362 S1360 340 1600 368 V640 H0Z" fill="url(#sk-far)"/>`);
  S.push(`<path d="M520 470 C760 420 980 382 1200 362 S1520 342 1600 352 V640 H520Z" fill="url(#sk-mid)"/>`);
  S.push(`<path d="M0 500 C260 470 560 520 860 505 S1340 470 1600 490 V640 H0Z" fill="url(#sk-lawn)"/>`);
  for(let i=0;i<6;i++)S.push(`<path d="M-20 ${536+i*20} C380 ${518+i*20} 820 ${552+i*20} 1620 ${526+i*20}" stroke="#FFFFFF" stroke-opacity=".07" stroke-width="9" fill="none"/>`);

  const tree=(x,y,s,g="sk-leaf")=>`<g><ellipse cx="${x}" cy="${y}" rx="${f(66*s)}" ry="${f(11*s)}" fill="url(#sk-sh)"/><rect x="${f(x-6*s)}" y="${f(y-64*s)}" width="${f(12*s)}" height="${f(66*s)}" rx="${f(4*s)}" fill="#6B4A32"/>`+
    [[0,-112,54],[-40,-82,42],[42,-84,44],[-12,-152,40],[24,-142,36]].map(([dx,dy,r])=>`<circle cx="${f(x+dx*s)}" cy="${f(y+dy*s)}" r="${f(r*s)}" fill="url(#${g})"/>`).join("")+
    `<circle cx="${f(x-16*s)}" cy="${f(y-130*s)}" r="${f(16*s)}" fill="#C7EA9E" opacity=".28"/></g>`;
  const bush=(x,y,s,flowers)=>{let b=`<ellipse cx="${x}" cy="${y}" rx="${f(48*s)}" ry="${f(8*s)}" fill="url(#sk-sh)"/>`+
    [[-24,-16,22],[0,-26,26],[24,-15,21]].map(([dx,dy,r])=>`<circle cx="${f(x+dx*s)}" cy="${f(y+dy*s)}" r="${f(r*s)}" fill="url(#sk-leaf2)"/>`).join("");
    if(flowers)[[-26,-24],[-12,-36],[6,-40],[20,-30],[30,-18],[-4,-22],[12,-20]].forEach(([dx,dy])=>b+=`<circle cx="${f(x+dx*s)}" cy="${f(y+dy*s)}" r="${f(5*s)}" fill="#F7F5EC"/>`);
    return b};
  const house=(x,y,s)=>{const w=200*s,h=100*s,t=y-h;let o=`<ellipse cx="${f(x+w*.6)}" cy="${f(y+3*s)}" rx="${f(w*.72)}" ry="${f(14*s)}" fill="url(#sk-sh)"/>`;
    o+=`<path d="M${f(x+w)} ${y} L${f(x+w+52*s)} ${f(y-22*s)} L${f(x+w+52*s)} ${f(t-22*s)} L${f(x+w)} ${f(t)}Z" fill="url(#sk-wall2)"/>`;
    o+=`<rect x="${x}" y="${f(t)}" width="${f(w)}" height="${f(h)}" fill="url(#sk-wall)"/>`;
    o+=`<rect x="${f(x+w-46*s)}" y="${f(t-86*s)}" width="${f(17*s)}" height="${f(44*s)}" fill="#A65B3F"/><rect x="${f(x+w-49*s)}" y="${f(t-90*s)}" width="${f(23*s)}" height="${f(6*s)}" fill="#8A4A33"/>`;
    o+=`<path d="M${f(x-14*s)} ${f(t+6*s)} L${f(x+w+14*s)} ${f(t+6*s)} L${f(x+w-12*s)} ${f(t-60*s)} L${f(x+12*s)} ${f(t-60*s)}Z" fill="url(#sk-roof)"/>`;
    o+=`<path d="M${f(x+w+14*s)} ${f(t+6*s)} L${f(x+w+62*s)} ${f(t-18*s)} L${f(x+w+38*s)} ${f(t-80*s)} L${f(x+w-12*s)} ${f(t-60*s)}Z" fill="url(#sk-roof2)"/>`;
    o+=`<path d="M${f(x+46*s)} ${f(t)} L${f(x+92*s)} ${f(t-56*s)} L${f(x+138*s)} ${f(t)}Z" fill="url(#sk-wall)"/><path d="M${f(x+36*s)} ${f(t+5*s)} L${f(x+92*s)} ${f(t-63*s)} L${f(x+148*s)} ${f(t+5*s)}" fill="none" stroke="#4D5560" stroke-width="${f(10*s)}" stroke-linejoin="round"/>`;
    o+=`<circle cx="${f(x+92*s)}" cy="${f(t-20*s)}" r="${f(9*s)}" fill="#3C4B57" stroke="#FFFFFF" stroke-width="${f(2.5*s)}"/>`;
    const win=(wx,wy,ww,wh)=>`<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="#3C4B57" stroke="#FFFFFF" stroke-width="${f(3*s)}"/><path d="M${f(wx+ww/2)} ${f(wy)}V${f(wy+wh)}M${f(wx)} ${f(wy+wh/2)}H${f(wx+ww)}" stroke="#FFFFFF" stroke-width="${f(1.6*s)}"/>`;
    o+=win(x+16*s,t+16*s,30*s,26*s)+win(x+154*s,t+16*s,30*s,26*s)+win(x+16*s,t+56*s,30*s,30*s)+win(x+154*s,t+56*s,30*s,30*s)+win(x+62*s,t+56*s,26*s,30*s);
    o+=`<rect x="${f(x+100*s)}" y="${f(y-44*s)}" width="${f(26*s)}" height="${f(44*s)}" rx="${f(2*s)}" fill="#7A5236"/><circle cx="${f(x+121*s)}" cy="${f(y-22*s)}" r="${f(2*s)}" fill="#E8D29A"/>`;
    o+=`<path d="M${f(x+w+12*s)} ${f(y-30*s)} L${f(x+w+38*s)} ${f(y-41*s)} L${f(x+w+38*s)} ${f(y-63*s)} L${f(x+w+12*s)} ${f(y-52*s)}Z" fill="#3C4B57" stroke="#FFFFFF" stroke-width="${f(2*s)}"/>`;
    return o};
  const rock=(x,y,s)=>`<ellipse cx="${x}" cy="${f(y+4*s)}" rx="${f(40*s)}" ry="${f(7*s)}" fill="url(#sk-sh)"/><path d="M${f(x-30*s)} ${y} C${f(x-30*s)} ${f(y-26*s)} ${f(x+18*s)} ${f(y-34*s)} ${f(x+30*s)} ${f(y-6*s)} C${f(x+32*s)} ${f(y+2*s)} ${f(x-28*s)} ${f(y+4*s)} ${f(x-30*s)} ${y}Z" fill="url(#sk-rock)"/>`;
  // a BMC sanitation worker pushing a waste cart, facing right
  const worker=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="52" cy="2" rx="104" ry="10" fill="url(#sk-sh)"/>
    <path d="M-4 -70 L-20 -6" stroke="#245C33" stroke-width="15" stroke-linecap="round"/><ellipse cx="-23" cy="-3" rx="12" ry="6" fill="#2A2420"/>
    <path d="M-15 -134 h30 a7 7 0 0 1 7 7 v61 h-44 v-61 a7 7 0 0 1 7 -7z" fill="#3E8E4E"/>
    <rect x="-22" y="-106" width="44" height="7" fill="#E5EE7A"/><rect x="-22" y="-86" width="44" height="5" fill="#E5EE7A" opacity=".8"/>
    <path d="M4 -70 L22 -8" stroke="#2E7040" stroke-width="15" stroke-linecap="round"/><ellipse cx="26" cy="-4" rx="13" ry="6" fill="#2A2420"/>
    <rect x="-4" y="-146" width="10" height="14" fill="#AE7750"/>
    <circle cx="2" cy="-156" r="13.5" fill="#C08A62"/><circle cx="-7" cy="-155" r="3" fill="#A9714C"/>
    <circle cx="9" cy="-158" r="1.7" fill="#1B1B1B"/><path d="M6 -150 q6 3 12 -1" stroke="#2A1C14" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-12 -160 a14 13 0 0 1 28 0z" fill="#2F7D46"/><path d="M12 -162 h15 a3 3 0 0 1 0 5.5 h-15z" fill="#246A39"/>
    <path d="M70 -92 L140 -92 L134 -22 L76 -22Z" fill="url(#sk-bin)"/>
    <rect x="65" y="-101" width="80" height="11" rx="4" fill="#2A7A45"/>
    <rect x="80" y="-66" width="50" height="6" rx="2" fill="#E5EE7A" opacity=".9"/>
    <text x="105" y="-72" font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle" font-family="'Noto Sans Oriya',sans-serif">ସ୍ୱଚ୍ଛ ଭୁବନେଶ୍ୱର</text>
    <circle cx="90" cy="-12" r="13" fill="#1E2420"/><circle cx="90" cy="-12" r="5" fill="#9AA39C"/>
    <circle cx="124" cy="-12" r="13" fill="#1E2420"/><circle cx="124" cy="-12" r="5" fill="#9AA39C"/>
    <path d="M52 -100 L70 -88" stroke="#1F4F2C" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 -126 L30 -104 L52 -100" stroke="#3E8E4E" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="-100" r="6" fill="#C08A62"/>
  </g>`;

  // On wide screens the sign-in card sits over the middle of the scene, so the worker and the near house move
  // out to the sides; on phones the scene is cropped to its middle, so they stay central.
  const wide=sceneWide=window.innerWidth>=900,A=wide?1060:860,B=wide?1330:1210,W=wide?380:560;
  S.push(tree(1500,372,.85,"sk-leaf2"),tree(B-80,384,.75,"sk-leaf2"),tree(A-80,452,.8,"sk-leaf2"));
  S.push(house(B,368,.78));
  S.push(bush(B-10,372,.8),bush(B+210,372,.8,true));
  S.push(house(A,458,1));
  S.push(bush(A-14,462,.9),bush(A+240,470,.95,true),bush(A+300,462,.8));
  if(!wide)S.push(tree(330,478,.95,"sk-leaf2"));
  S.push(tree(90,520,1.55),tree(230,510,1.2));
  S.push(tree(1480,530,1.45),tree(1585,516,1.2,"sk-leaf2"));
  S.push(rock(wide?250:300,612,1),rock(1520,618,.9));
  S.push(bush(1260,612,1.2,true),bush(1350,600,1.05),bush(1420,620,1.25,true),bush(40,620,1.2));
  S.push(worker(W,600,1.05));
  $("#scene").innerHTML=S.join("");
}
let sceneWide=null;
drawScene();
window.addEventListener("resize",()=>{if((window.innerWidth>=900)!==sceneWide)drawScene()});
$("#lg-jump").addEventListener("click",()=>{$("#lg-card").scrollIntoView({behavior:"smooth",block:"center"});const i=$("#lg-card form:not([hidden]) input");if(i)i.focus({preventScroll:true})});
$$("#login [data-ic]").forEach(el=>el.innerHTML=ic(el.dataset.ic,el.classList.contains("ri")?20:18));
$$("#login .eye").forEach(b=>b.innerHTML=ic("eye",18));
function fillSignin(){const ob=$("#ob-ward");
  $("#otp").innerHTML=Array.from({length:6},(_,i)=>`<input id="otp-${i}" type="text" inputmode="numeric" maxlength="1" aria-label="${esc(t("login.otpDigit",{n:i+1}))}" autocomplete="${i?"off":"one-time-code"}">`).join("");
  ob.innerHTML=`<option value="">${esc(t("login.chooseArea"))}</option>`+Array.from({length:12},(_,i)=>`<option value="${i+1}">${esc(wardName(i+1))}</option>`).join("");
  const rl=$("#lg-resend");if(rl&&rl.querySelector("#lg-resendbtn"))rl.innerHTML=`${esc(t("login.resendPrompt"))} <button type="button" class="linkbtn" id="lg-resendbtn">${esc(t("login.resendBtn"))}</button>`}
function refreshSignin(){if(user)return;fillSignin()}
fillSignin();
function setRole(r){lgRole=r;["citizen","gp","nn"].forEach(k=>$("#tab-"+k).setAttribute("aria-selected",String(k===r)));
  $("#f-phone").hidden=r!=="citizen";$("#f-otp").hidden=true;$("#f-onboard").hidden=true;$("#f-gp").hidden=r!=="gp";$("#f-nn").hidden=r!=="nn";$("#lg-forgotmsg").hidden=true;
  ["#e-phone","#e-otp","#e-onboard","#e-gp","#e-nn"].forEach(id=>lgErr(id,""));clearInterval(resendT)}
$$(".lg-roles button").forEach(b=>b.addEventListener("click",()=>setRole(b.dataset.role)));
$(".lg-roles").addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const ks=["citizen","gp","nn"];const n=ks[(ks.indexOf(lgRole)+(e.key==="ArrowRight"?1:2))%3];setRole(n);$("#tab-"+n).focus()});
function lgErr(id,msg){const el=$(id);el.innerHTML=msg?ic("alert",16)+esc(msg):"";el.hidden=!msg;if(msg){const card=$("#lg-card");card.classList.remove("shake");void card.offsetWidth;card.classList.add("shake")}}
$("#lg-phone").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,10)});
$("#f-phone").addEventListener("submit",async e=>{e.preventDefault();const n=$("#lg-phone").value;
  if(!/^[6-9]\d{9}$/.test(n)){lgErr("#e-phone",t("err.phone"));$("#lg-phone").focus();return}
  lgErr("#e-phone","");pendingPhone=n;let j;
  try{const r=await fetch("/api/auth/otp",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone:n})});j=await r.json().catch(()=>({}));
    if(!r.ok){lgErr("#e-phone",j.error||t("err.sendFail"));return}}
  catch(_){lgErr("#e-phone",t("err.server"));return}
  $("#lg-masked").textContent=`+91 ${n.slice(0,2)}••••••${n.slice(8)}`;
  $("#lg-demobox").hidden=!j.demo;$("#lg-democode").textContent=j.code||"";
  $("#f-phone").hidden=true;$("#f-onboard").hidden=true;$("#f-otp").hidden=false;
  $$("#otp input").forEach(i=>i.value="");$("#otp-0").focus();toast(j.demo?t("toast.demoShown"):t("toast.smsSent"));startResend()});
function startResend(){let s=30;clearInterval(resendT);const tick=()=>{if(s<=0){$("#lg-resend").innerHTML=`${esc(t("login.resendPrompt"))} <button type="button" class="linkbtn" id="lg-resendbtn">${esc(t("login.resendBtn"))}</button>`;clearInterval(resendT)}else{$("#lg-resend").textContent=t("login.resendIn",{s});s--}};tick();resendT=setInterval(tick,1000)}
$("#lg-resend").addEventListener("click",async e=>{if(e.target.id!=="lg-resendbtn")return;
  try{const r=await fetch("/api/auth/otp",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone:pendingPhone})});
    const j=await r.json().catch(()=>({}));
    if(j.demo){$("#lg-demobox").hidden=false;$("#lg-democode").textContent=j.code||""}
    $$("#otp input").forEach(i=>i.value="");$("#otp-0").focus();startResend();toast(t("toast.newCode"))}
  catch(_){toast(t("toast.newCodeFail"))}});
$("#lg-back").addEventListener("click",()=>{$("#f-otp").hidden=true;$("#f-phone").hidden=false;clearInterval(resendT);$("#lg-phone").focus()});
const otpVal=()=>$$("#otp input").map(i=>i.value).join("");
const submitOtp=()=>$("#f-otp").dispatchEvent(new Event("submit",{cancelable:true}));
$("#otp").addEventListener("input",e=>{const i=e.target;i.value=i.value.replace(/\D/g,"").slice(-1);const k=+i.id.split("-")[1];if(i.value&&k<5)$("#otp-"+(k+1)).focus();if(otpVal().length===6)submitOtp()});
$("#otp").addEventListener("keydown",e=>{const k=+e.target.id.split("-")[1];if(e.key==="Backspace"&&!e.target.value&&k>0){$("#otp-"+(k-1)).focus()}});
$("#otp").addEventListener("paste",e=>{const d=(e.clipboardData||window.clipboardData).getData("text").replace(/\D/g,"").slice(0,6);if(!d)return;e.preventDefault();$$("#otp input").forEach((i,n)=>i.value=d[n]||"");if(d.length===6)submitOtp()});
$("#lg-fill").addEventListener("click",()=>{const code=($("#lg-democode").textContent||"").trim();if(!code)return;$$("#otp input").forEach((i,n)=>i.value=code[n]||"");submitOtp()});
$("#f-otp").addEventListener("submit",async e=>{e.preventDefault();const v=otpVal();
  if(v.length<6){lgErr("#e-otp",t("err.otpAll"));return}
  lgErr("#e-otp","");const phone=pendingPhone||$("#lg-phone").value;let j;
  try{const r=await fetch("/api/auth/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone,code:v})});j=await r.json().catch(()=>({}));
    if(!r.ok){lgErr("#e-otp",j.error||t("err.otpWrong"));$$("#otp input").forEach(i=>i.value="");$("#otp-0").focus();return}}
  catch(_){lgErr("#e-otp",t("err.server"));return}
  if(j.needsOnboarding){pendingPhone=phone;$("#f-otp").hidden=true;$("#f-onboard").hidden=false;$("#ob-name").value="";$("#ob-ward").value="";lgErr("#e-onboard","");$("#ob-name").focus();toast(t("toast.almost"))}
  else await enterApp(j.profile)});
$("#f-onboard").addEventListener("submit",async e=>{e.preventDefault();const name=$("#ob-name").value.trim(),ward=$("#ob-ward").value;
  if(name.length<2){lgErr("#e-onboard",t("err.name"));$("#ob-name").focus();return}
  if(!ward){lgErr("#e-onboard",t("err.area"));$("#ob-ward").focus();return}
  if(!$("#ob-consent").checked){lgErr("#e-onboard",t("consent.required"));$("#ob-consent").focus();return}
  lgErr("#e-onboard","");let j;
  try{const r=await fetch("/api/auth/register",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({phone:pendingPhone,name,ward:+ward,consent:true})});j=await r.json().catch(()=>({}));
    if(!r.ok){lgErr("#e-onboard",j.error||t("err.createFail"));return}}
  catch(_){lgErr("#e-onboard",t("err.server"));return}
  await enterApp(j.profile)});
$("#lg-guest").addEventListener("click",async()=>{try{const r=await fetch("/api/auth/guest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({ward:12})});const j=await r.json();await enterApp(j.profile)}catch(_){toast(t("toast.guestFail"))}});
$$("#login [data-guest-body]").forEach(b=>b.addEventListener("click",async()=>{try{const r=await fetch("/api/auth/official-guest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({body:b.dataset.guestBody})});const j=await r.json();await enterApp(j.profile)}catch(_){toast(t("toast.guestFail"))}}));
$$("#login .eye").forEach(b=>b.addEventListener("click",()=>{const p=$(b.dataset.eye),show=p.type==="password";p.type=show?"text":"password";p.classList.toggle("pwshown",show);b.setAttribute("aria-label",show?t("login.hidePw"):t("login.showPw"))}));
$$(".lg-forgot").forEach(b=>b.addEventListener("click",()=>{$("#lg-forgotmsg").hidden=!$("#lg-forgotmsg").hidden}));
async function officialSubmit(k,e){e.preventDefault();const id=$(`#${k}-id`).value.trim().toUpperCase(),pw=$(`#${k}-pass`).value;
  if(!id||!pw){lgErr("#e-"+k,k==="gp"?t("err.officialGp"):t("err.officialNn"));return}
  lgErr("#e-"+k,"");let j;
  try{const r=await fetch("/api/auth/official",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({loginId:id,password:pw})});j=await r.json().catch(()=>({}));
    if(!r.ok){lgErr("#e-"+k,j.error||t("err.creds"));$(`#${k}-pass`).value="";$(`#${k}-pass`).focus();return}}
  catch(_){lgErr("#e-"+k,t("err.server"));return}
  await enterApp(j.profile)}
$("#f-gp").addEventListener("submit",e=>officialSubmit("gp",e));
$("#f-nn").addEventListener("submit",e=>officialSubmit("nn",e));
$("#lg-showdemo").addEventListener("click",()=>{const p=$("#lg-demoaccts"),show=p.hidden;p.hidden=!show;$("#lg-showdemo").setAttribute("aria-expanded",String(show))});

/* ---------- Judge demo: a six-step walkthrough that runs on the live app ----------
   Opened from the sign-in page. Every step has its own “Do it for me” button and performs the real
   API calls: a guest files an Odia complaint, the assistant triages it, the zonal officer’s register
   refreshes on its own, a second report merges into the same issue, the officer resolves the work
   order in one tap, and the resident confirms the fix on the track page. */
const JD={ward:12,spot:"Saheed Nagar chhak",open:false,busy:false,step:0,run:0,ref:null,res:[]};
const JD_HEAD=[["jd.s1t","jd.s1b"],["jd.s2t","jd.s2b"],["jd.s3t","jd.s3b"],["jd.s4t","jd.s4b"],["jd.s5t","jd.s5b"],["jd.s6t","jd.s6b"]];
/* Rotating Odia wording, so the walkthrough can be run more than once without tripping the
   “same text again within 10 minutes” rule the server keeps per reporter. */
const JD_ODIA_A=[
  "ସାହିଦ ନଗର ଛକ ପାଖରେ ବିଦ୍ୟୁତ ତାର ଛିଣ୍ଡି ରାସ୍ତା ଉପରେ ପଡ଼ିଛି, କରେଣ୍ଟ ଲାଗିବାର ଭୟ ଅଛି।",
  "ସାହିଦ ନଗର ମୁଖ୍ୟ ରାସ୍ତାରେ ଏକ ବିଦ୍ୟୁତ ତାର ଛିଣ୍ଡି ପଡ଼ିଛି, କରେଣ୍ଟ ସମ୍ଭାବନା ଅଛି।",
  "ସାହିଦ ନଗର ବଜାର ପାଖରେ ତାର ଛିଣ୍ଡି ରାସ୍ତାରେ ପଡ଼ିଛି, ବିଦ୍ୟୁତ ବିପଦ ଅଛି।"];
const JD_ODIA_B=[
  "ସେହି ବିଦ୍ୟୁତ ତାର ଏବେ ବି ରାସ୍ତାରେ ପଡ଼ିଛି, ପିଲାମାନେ ସେଠାରେ ଖେଳୁଛନ୍ତି।",
  "ଏହି ତାରରେ କରେଣ୍ଟ ଅଛି ବୋଲି ଲୋକେ କହୁଛନ୍ତି, ଶୀଘ୍ର ହଟାନ୍ତୁ।",
  "ରାସ୍ତାରେ ପଡ଼ିଥିବା ତାର ଯୋଗୁଁ ଚାଲିବାରେ ଅସୁବିଧା ହେଉଛି, ବିପଦ ଅଛି।"];
/* The note matches the wording the server itself writes, so the timeline renders it translated. */
const jdNote=by=>`Moved to the emergency queue by ${by==="Claude"?"Claude AI":"the built-in safety check"}`;
async function jdPost(url,body){const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
  if(!r.ok)throw new Error(url);return r.json().catch(()=>({}))}
const jdCitizen=async()=>{const j=await jdPost("/api/auth/guest",{ward:JD.ward});await enterApp(j.profile)};
const jdOfficer=async()=>{const j=await jdPost("/api/auth/official-guest",{body:"nn"});await enterApp(j.profile);go("admin")};
async function jdFile(text,at){const j=await jdPost("/api/complaints",{ward:JD.ward,cat:"light",text,lang:"ଓଡ଼ିଆ",
  lat:at[0],lng:at[1],landmark:JD.spot,spot:JD.spot,source:"Web portal",consent:true,sev:true,demo:true});return j.ref}
/* A point inside Saheed Nagar that is clear of every open light complaint, so the two demo reports
   form their own issue instead of joining a seeded streetlight row further down the lane. */
function jdSpot(){const near=complaints.filter(c=>c.ward===JD.ward&&c.cat==="light"&&!c.resolved);
  const [la,lo,rad]=AREA[JD.ward];
  for(let i=0;i<24;i++){const a=i*Math.PI/12,d=170+i*13;
    const lat=+(la+d*Math.cos(a)/111320).toFixed(6),lng=+(lo+d*Math.sin(a)/(111320*Math.cos(la*Math.PI/180))).toFixed(6);
    if(distM(la,lo,lat,lng)>rad)continue;
    if(!near.some(c=>distM(c.lat,c.lng,lat,lng)<=220))return [lat,lng]}
  return [la,lo]}
const JD_STEPS=[
  async()=>{const text=JD_ODIA_A[JD.run%JD_ODIA_A.length];JD.run++;
    await jdCitizen();
    go("report");$("#c-text").value=text;detect();
    JD.ref=await jdFile(text,jdSpot());await load();
    return {t:"jd.s1r",p:{ref:JD.ref,ward:wardName(JD.ward),lang:LANGS.od.label}}},
  async()=>{const c=byRef(JD.ref),text=c?c.text:"";
    let tr=await triage(text,"light",false);
    const local=rulesTriage(text);
    if(!tr.emergency&&local.emergency)tr={emergency:true,reason:`It mentions ${local.why.join(" and ")}.`,by:"rules"};
    if(!tr.emergency)return {t:"jd.s2rNo",p:{by:triageBy(tr.by)}};
    const ok=await patchStatus(JD.ref,{emergency:true,triage:{emergency:true,reason:tr.reason,by:tr.by,moved:"up"},note:jdNote(tr.by)});
    if(!ok)throw new Error("triage");
    return {t:"jd.s2r",p:{by:triageBy(tr.by),reason:reasonText(tr.reason)}}},
  async()=>{await jdOfficer();
    return {t:"jd.s3r",p:{ref:JD.ref,area:wardName(JD.ward)}}},
  async()=>{await jdCitizen();const at=jdSpot();await load();
    await jdFile(JD_ODIA_B[JD.run%JD_ODIA_B.length],at);
    await jdOfficer();
    const iss=issuesOf(vis()).find(i=>i.members.some(m=>m.ref===JD.ref));
    return {t:"jd.s4r",p:{n:iss?iss.members.length:1,ref:iss?iss.lead.ref:JD.ref}}},
  async()=>{const n=await bulkAdvance(JD.ward,"light",4);go("admin");
    return {t:"jd.s5r",p:{n:n||0,area:wardName(JD.ward)}}},
  async()=>{await jdCitizen();trackRef=JD.ref;go("track");
    await patchStatus(JD.ref,{status:5,note:t("stepNote.5")});
    await patchStatus(JD.ref,{rating:5});
    renderTrack();
    return {t:"jd.s6r",p:{ref:JD.ref,rating:5}}}
];
function jdRender(){const n=JD.step;
  $("#jd-progress").textContent=t("jd.progress",{n:Math.min(n+1,JD_HEAD.length),m:JD_HEAD.length});
  $("#jd-steps").innerHTML=JD_HEAD.map((s,i)=>{const done=i<n,cur=i===n,r=JD.res[i]||"";
    return `<li class="jd-item ${done?"done":cur?"on":""}">
      <span class="jd-num">${done?ic("check",16):i+1}</span>
      <span class="jd-body"><b>${esc(t(s[0]))}</b><span class="small muted">${esc(t(s[1]))}</span>
        <span class="jd-res small" ${r?"":"hidden"}>${r?ic("check",14)+" "+r:""}</span>
        <button class="btn sm ${cur?"primary":""}" type="button" data-jd="${i}" ${cur?"":"disabled"}>${esc(cur&&JD.busy?t("jd.busy"):t("jd.do"))}</button></span></li>`}).join("");
  $("#jd-hint").hidden=n>=JD_HEAD.length;
  $("#jd-doneAll").hidden=n<JD_HEAD.length}
async function jdRun(i){if(JD.busy||i!==JD.step)return;JD.busy=true;jdRender();
  try{const out=await JD_STEPS[i]();JD.res[i]=esc(t(out.t,out.p));JD.step=i+1}
  catch(_){JD.res[i]=esc(t("jd.err"))}
  JD.busy=false;jdRender()}
function jdOpen(){JD.open=true;$("#jd").hidden=false;jdRender()}
function jdClose(){JD.open=false;$("#jd").hidden=true}
$("#lg-judge").addEventListener("click",()=>{if(JD.step>=JD_HEAD.length){JD.step=0;JD.res=[];JD.ref=null}jdOpen()});
$("#jd-close").addEventListener("click",jdClose);
$("#jd-back").addEventListener("click",jdClose);
$("#jd-steps").addEventListener("click",e=>{const b=e.target.closest("[data-jd]");if(b&&!b.disabled)jdRun(+b.dataset.jd)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&JD.open)jdClose()});
/* ---------- the register: read from the API and kept fresh with SSE (polling fallback) ---------- */
async function fetchData(){
  const [cr,wr]=await Promise.all([fetch("/api/complaints",{cache:"no-store"}),fetch("/api/workorders",{cache:"no-store"})]);
  if(!cr.ok)throw new Error("complaints");
  complaints=await cr.json();
  setWorkOrders(wr.ok?await wr.json():[]);
}
async function load(){try{await fetchData()}catch(_){if(navigator.onLine)toast(t("toast.loadFail"))}}
function refreshView(){if(!$("#app").hidden){updateCounts();updateBell();if(["home","track","dashboard","admin","depts"].includes(view))render()}}
async function sync(){if(!user)return;try{await fetchData()}catch(_){return}refreshView();refreshCyclone()}
/* ---------- cyclone / flood mode: a top banner for everyone, a switch for the BMC Commissioner ---------- */
function renderCyclone(){const bar=$("#cyclone-bar");
  if(bar){bar.hidden=!cycloneMode;if(cycloneMode)bar.innerHTML=`<span>${ic("alert",18)}</span><span><b>${t("storm.bannerTitle")}</b>${t("storm.tips")}</span>`}
  renderQuickChips();renderStormSwitch()}
async function refreshCyclone(){if(!user)return;let on=cycloneMode;
  try{const r=await fetch("/api/cyclone",{cache:"no-store"});if(r.ok)on=!!(await r.json()).on}catch(_){return}
  if(on!==cycloneMode){cycloneMode=on;renderCyclone();if(!$("#app").hidden)render()}}
let liveES=null,livePoll=null;
function startPoll(){if(!livePoll)livePoll=setInterval(sync,5000)}
function stopLive(){if(liveES){liveES.close();liveES=null}if(livePoll){clearInterval(livePoll);livePoll=null}}
function startLive(){stopLive();if(!navigator.onLine)return;
  if(!window.EventSource)return startPoll();
  liveES=new EventSource("/api/stream");
  liveES.onmessage=()=>sync();
  liveES.onerror=()=>{stopLive();startPoll()}}
function initialsOf(name){const p=String(name||"").trim().split(/\s+/).filter(Boolean);return (((p[0]||"")[0]||"G")+((p[1]||"")[0]||"")).toUpperCase()}
function decorate(u){if(!u||u.initials)return u;const d={...u};
  d.initials=initialsOf(d.name);
  d.sub=d.role==="official"?(d.area||d.designation||t("role.official")):d.guest?t("role.notSignedIn"):wardName(d.ward);
  return d}
async function restorePendingComplaints(){
  if(!window.CivicPWA||!user||user.role!=="citizen")return;
  try{
    const entries=await window.CivicPWA.pendingFor(user);
    entries.forEach(entry=>{
      const c=entry.localComplaint;
      if(!c||complaints.some(item=>item.ref===c.ref))return;
      complaints.push({...c,mine:true,guestOwned:!!user.guest,pendingOffline:true,
        history:Array.isArray(c.history)?c.history:[{s:0,t:entry.createdAt,note:t("pwa.offlineSaved"),esc:false}]});
    });
    if(entries.length)showOfflineBanner(t("pwa.offlineSaved"));
  }catch(_){}
}
async function enterApp(u,options){user=decorate(u);clearInterval(resendT);$("#login").hidden=true;$("#app").hidden=false;$("#bottom-nav").hidden=false;trackRef=null;detailRef=null;aSel.clear();
  if(!options?.offlineRestore&&window.CivicPWA)try{await window.CivicPWA.saveProfile(user)}catch(_){}
  fillSelect("#a-ward",scopeW().map(w=>[w,wardName(w)]));selectedWard=user.role==="official"?(user.home||scopeW()[0]||12):12;mapCat="all";
  $("#d-title").textContent=user.body==="gp"?t("dash.titleGp"):user.body==="nn"?t("dash.titleNn"):t("dash.title");
  await load();
  await restorePendingComplaints();
  refreshAiStatus();refreshCyclone();renderCyclone();
  renderShell();updateBell();go(user.role==="official"?"dashboard":"home");toast(user.guest?t("toast.guestContinue"):t("toast.signedIn",{name:user.name}));startLive();
  if(navigator.onLine&&window.CivicPWA)window.CivicPWA.flush().catch(()=>{})}
async function signOut(){stopLive();try{await fetch("/api/session",{method:"DELETE"})}catch(_){}
  if(window.CivicPWA)try{await window.CivicPWA.clearProfile()}catch(_){}
  user=null;complaints=[];setWorkOrders([]);$("#app").hidden=true;$("#bottom-nav").hidden=true;$("#notif").hidden=true;$("#login").hidden=false;
  ["#lg-phone","#gp-id","#gp-pass","#nn-id","#nn-pass","#ob-name"].forEach(id=>$(id).value="");pendingPhone="";setRole("citizen");window.scrollTo({top:0});toast(t("toast.signedOut"))}
window.addEventListener("civicshield-outbox-state",e=>{
  if(e.detail&&e.detail.pending>0)showOfflineBanner(t("pwa.offlineSaved"));
  else if(!navigator.onLine)$("#offline-banner").hidden=true;
});
window.addEventListener("civicshield-complaint-synced",async e=>{
  const detail=e.detail||{},pendingRef=detail.pendingRef,created=detail.complaints||[],primary=created[0];
  if(!primary)return;
  const synced=created.map(c=>({...c,mine:true,guestOwned:!!(user&&user.guest),fresh:true}));
  complaints=complaints.filter(c=>c.ref!==pendingRef);
  synced.forEach(c=>{if(!complaints.some(item=>item.ref===c.ref))complaints.push(c)});
  if(trackRef===pendingRef)trackRef=primary.ref;
  if(lastFiled&&lastFiled.c&&lastFiled.c.ref===pendingRef)lastFiled={...lastFiled,c:synced[0],refs:synced.map(c=>c.ref)};
  await load();
  synced.forEach(c=>{
    const item=byRef(c.ref);
    if(item){item.mine=true;item.guestOwned=!!(user&&user.guest);item.fresh=true}
  });
  if(lastFiled&&lastFiled.c&&lastFiled.c.ref===primary.ref)lastFiled={...lastFiled,c:byRef(primary.ref)||synced[0]};
  if(view==="report"&&rStep===3)done();else refreshView();
  showOfflineBanner(t("pwa.synced",{ref:primary.ref}),7000);
  toast(t("pwa.synced",{ref:primary.ref}));
});
window.addEventListener("online",()=>{
  if(user){startLive();sync()}
});
$("#signout").addEventListener("click",signOut);
$("#bigtext").addEventListener("click",()=>{document.documentElement.classList.toggle("big");renderShell()});
$("#reset").addEventListener("click",async()=>{
  try{const r=await fetch("/api/demo/reset",{method:"POST"});
    if(!r.ok){toast(t("toast.demoResetOff"));return}
    toast(t("toast.demoResetDone"));location.reload()}
  catch(_){toast(t("toast.resetFail"))}});

/* ---------- real map: OpenStreetMap tiles packed with the page (map-tiles.json), drawn with Leaflet ---------- */
/* Two packed tile sets: satellite imagery (the default) and the OpenStreetMap street map, fetched on first use */
const TILESETS={
  sat:{file:"sat-bbsr.json",data:null,p:null,attr:'Imagery © <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics'},
  street:{file:"map-bbsr.json",data:null,p:null,attr:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}};
function tileSet(k){const T=TILESETS[k];if(!T.p)T.p=fetch(T.file).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>(T.data=j));return T.p}
// The packed street/satellite JSON (several MB each) is fetched only when a map is first opened.
// While it is on its way, a short "Loading map…" note sits over the map so the space never looks blank.
function mapLoadNote(el,k){if(!el)return;el.querySelectorAll(".map-loading").forEach(n=>n.remove());
  const n=document.createElement("div");n.className="map-loading";n.setAttribute("role","status");n.textContent=t("map.loading");el.appendChild(n);
  tileSet(k).then(()=>n.remove())}
let mapStyle="sat";
function tileLayer(k,native){const T=TILESETS[k];
  // A packed tile that isn't in the file (outside the city, or a zoom the demo doesn't pack)
  // shows a short note instead of an empty square, so a blank patch never looks like a bug.
  const Grid=L.GridLayer.extend({createTile(co,done){const img=document.createElement("img");img.alt="";
    const put=()=>{const src=T.data&&T.data[`${co.z}/${co.x}/${co.y}`];
      if(src){img.src=src}else{img.classList.add("tilemsg");img.src=noTileTile()}
      setTimeout(()=>done(null,img),0)};T.data?put():tileSet(k).then(put);return img}});
  return new Grid({maxNativeZoom:native,attribution:T.attr})}
// The "no map detail" tile, drawn as a small SVG so the note stays crisp and translatable.
const noTileTile=()=>{const words=t("map.noTile").split(" "),lines=[];let ln="";
  for(const w of words){if(ln&&(ln+" "+w).length>18){lines.push(ln);ln=w}else ln=ln?ln+" "+w:w}
  if(ln)lines.push(ln);
  const y0=128-(lines.length-1)*9;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#EDEFE9"/><g fill="#5A615B" font-family="sans-serif" font-size="14" text-anchor="middle">${lines.map((l,i)=>`<text x="128" y="${y0+i*18}">${esc(l)}</text>`).join("")}</g></svg>`;
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)};
const CATCOL={waste:"#3F7A2E",roads:"#5A615B",water:"#2F6FA5",light:"#C08A16",drain:"#121613"};
const myWard=()=>user&&user.ward||12;
function distM(a,b,c,d){const R0=6371000,t=Math.PI/180,x=(d-b)*t*Math.cos((a+c)/2*t),y=(c-a)*t;return Math.sqrt(x*x+y*y)*R0}
const inArea=(w,lat,lng)=>distM(AREA[w][0],AREA[w][1],lat,lng)<=AREA[w][2];
const MAPS={};
function baseMap(id,opts={}){
  if(!window.L){$("#"+id).innerHTML=`<p class="mapfail">${t("map.fail")}</p>`;return null}
  if(MAPS[id]){MAPS[id].remove();delete MAPS[id]}
  const el=$("#"+id);if(!el)return null;
  const m=L.map(el,{zoomControl:true,scrollWheelZoom:false,attributionControl:true,minZoom:opts.minZoom||12,maxZoom:opts.maxZoom||17});
  const sat=tileLayer("sat",opts.native||16),street=tileLayer("street",opts.native||16);
  (mapStyle==="sat"?sat:street).addTo(m);
  mapLoadNote(el,mapStyle);
  L.control.layers({[t("map.satellite")]:sat,[t("map.street")]:street},null,{position:"topright",collapsed:false}).addTo(m);
  m.on("baselayerchange",e=>{const k=e.layer===sat?"sat":"street";mapStyle=k;mapLoadNote(el,k)});
  MAPS[id]=m;setTimeout(()=>{if(MAPS[id]===m)m.invalidateSize()},60);return m;
}
function areaRing(m,w,strong){const [la,lo,r]=AREA[w];return L.circle([la,lo],{radius:r,color:"#3FA34D",weight:strong?3:1.5,dashArray:"8 6",fillColor:"#3FA34D",fillOpacity:strong?.1:.04,interactive:false}).addTo(m)}
const HEATCOL=["#EDEFE9","#CFE9D3","#8FCF9B","#3FA34D"];
function areaBounds(ws){const b=L.latLngBounds([]);ws.forEach(w=>{const [la,lo,r]=AREA[w],dl=r/111320,dg=r/(111320*Math.cos(la*Math.PI/180));b.extend([la-dl,lo-dg]);b.extend([la+dl,lo+dg])});return b}
const pinIcon=()=>L.divIcon({className:"pin",html:"<span></span>",iconSize:[28,36],iconAnchor:[14,34]});
function dot(m,c){return L.circleMarker([c.lat,c.lng],{radius:7,color:"#fff",weight:2,fillColor:CATCOL[c.cat],fillOpacity:1}).addTo(m)
  .bindPopup(`<b>${t("cat."+c.cat+".label")}</b><br>${esc(c.text)}<br><span class="mono">${c.ref}</span> · ${t("step."+c.status)}${reporters(c)>1?` · ${reporters(c)} residents`:""}`)}
function pinMap(id,c){const m=baseMap(id,{minZoom:13,maxZoom:16,native:myWard()===c.ward?16:15});if(!m)return;m.setView([c.lat,c.lng],15);areaRing(m,c.ward,true);
  L.marker([c.lat,c.lng],{icon:pinIcon(),keyboard:false}).addTo(m)}
const coordsHTML=c=>`<div class="coords"><span>${ic("pin",16)} ${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}</span><a href="https://www.openstreetmap.org/?mlat=${c.lat}&mlon=${c.lng}#map=18/${c.lat}/${c.lng}" target="_blank" rel="noopener">${t("map.openOsm")}</a></div>${c.landmark?`<p class="small"><b>${t("map.landmark")}</b> ${esc(c.landmark)}</p>`:""}`;
const legendDots=()=>`<div class="legend-dots">${Object.entries(CATS).map(([k,C])=>`<span><i style="background:${CATCOL[k]}"></i>${t("cat."+k+".need")}</span>`).join("")}</div>`;

/* ---------- HOME: citizen profile ---------- */
const WORKS={
  12:[{d:-1,st:"prog",title:"Extra garbage pickup round in Saheed Nagar market lanes",body:"A second daily collection round on lanes with repeated complaints.",dept:"BMC · Sanitation"},
      {d:-3,st:"done",title:"Roadside drain desilted on the main road",body:"About 1.2 km of drain cleaned ahead of the monsoon.",dept:"BMC · Drainage"},
      {d:-6,st:"done",title:"18 LED streetlights replaced",body:"School road and Market lane now fully lit.",dept:"BMC · Street lighting"},
      {d:4,st:"plan",title:"Pipeline repair near the water tank",body:"Supply may be off from 10 am to 2 pm on the day of work.",dept:"WATCO (Water Corporation of Odisha)"}]
};
function worksFor(w){
  const wos=Object.values(workOrders).filter(o=>o.ward===w).map(o=>({d:(o.created-Date.now())/DAY,st:o.closed?"done":"prog",title:`${t("cat."+o.cat+".label")}: ${o.closed?t("works.fixed"):t("works.workOrderOpened")} (${o.id})`,body:t("works.handledTogether",{n:complaints.filter(c=>c.wo===o.id).length}),dept:deptOf(o.cat,w)}));
  return wos.concat(WORKS[w]||[{d:-4,st:"done",title:t("works.routineTitle"),body:t("works.routineBody"),dept:deptOf("waste",w)}]);
}
const ago=d=>{const n=Math.round(Math.abs(d));return d>0.5?t("ago.in",{n}):n===0?t("ago.today"):t("ago.ago",{n})};
let homeWard=null;
function renderHome(){
  const w=myWard();homeWard=w;const g=user&&user.guest;
  const mine=complaints.filter(c=>isMine(c)).sort((a,b)=>b.t-a.t),open=mine.filter(c=>!c.resolved),fixed=mine.filter(c=>c.resolved);
  const area=complaints.filter(c=>c.ward===w),areaOpen=area.filter(c=>!c.resolved).sort((a,b)=>reporters(b)-reporters(a)||a.t-b.t);
  const byCat=Object.keys(CATS).map(k=>[k,areaOpen.filter(c=>c.cat===k).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  const maxC=byCat.length?byCat[0][1]:1;
  const body=isGP(w)?t("home.gpBody",{area:WARDS[w-1]}):t("home.cityBody");
  const phone=user&&user.phone?`+91 ${user.phone.slice(0,2)}••••••${user.phone.slice(8)}`:t("home.notAdded");
  $("#v-home").innerHTML=`
  <div class="profile">
    <div class="card pcard">
      <div class="who"><i class="pav">${esc(user?user.initials:"G")}</i><div><h2>${esc(g?t("home.guest"):user.name)}</h2><p class="muted">${esc(wardName(w))}, Bhubaneswar</p></div></div>
      ${g?`<div class="callout"><b>${t("home.guestTitle")}</b><span class="small">${t("home.guestBody",{area:wardName(w)})}</span></div>`:""}
      <dl class="facts">
        <div><dt>${t("home.mobile")}</dt><dd>${phone}${g?"":`<span class="tag-ok">${t("home.verified")}</span>`}</dd></div>
        <div><dt>${t("home.yourArea")}</dt><dd>${esc(wardName(w))}</dd></div>
        <div><dt>${t("home.handledBy")}</dt><dd>${esc(body)}</dd></div>
        <div><dt>${t("home.citizenId")}</dt><dd class="mono">${g?"–":"BBS-C-204718"}</dd></div>
      </dl>
      <div class="mystats"><div><b>${mine.length}</b><span>${t("home.statFiled")}</span></div><div><b>${open.length}</b><span>${t("home.statProgress")}</span></div><div><b>${fixed.length}</b><span>${t("home.statFixed")}</span></div></div>
      <div class="row"><a class="btn primary" href="#report">${ic("report",18)}${t("nav.report")}</a><a class="btn" href="#track">${t("nav.track")}</a><a class="btn" href="#schemes">${t("nav.schemes")}</a></div>
    </div>
    <div class="card">
      <div class="row between"><h3>${t("home.areaMap")}</h3><span class="small muted">${t("home.openProblems",{n:areaOpen.length})}</span></div>
      <div class="areamap" id="home-map" role="region" aria-label="${esc(t("home.mapAria",{area:wardName(w)}))}"></div>
      ${legendDots()}
    </div>
  </div>
  <div class="cols2 even">
    <div class="card">
      <div class="row between"><h3>${t("home.problemsNow")}</h3><span class="cnt">${t("home.openCount",{n:areaOpen.length})}</span></div>
      ${byCat.length?`<div class="bars">${byCat.map(([k,n])=>`<div class="barrow"><span><i class="cdot" style="background:${CATCOL[k]}"></i>${t("cat."+k+".label")}</span><span class="track"><i style="width:${n/maxC*100}%;background:${CATCOL[k]}"></i></span><span class="mono small">${n}</span></div>`).join("")}</div>`:`<p class="muted">${t("home.noOpen")}</p>`}
      <div class="list issues">${areaOpen.slice(0,5).map(c=>`<button type="button" data-focus="${c.ref}"><i class="cdot" style="background:${CATCOL[c.cat]}"></i><span><b>${t("cat."+c.cat+".label")}</b> · ${esc(c.spot)}<br><span class="small muted">${t("home.residentsOpen",{n:reporters(c),d:fmtDur(Date.now()-c.t)})}${overdue(c)?" · "+t("due.pastTarget"):""}</span></span><span class="pill ${stepPill(c.status)}">${t("step."+c.status)}</span></button>`).join("")}</div>
    </div>
    <div class="card">
      <div class="row between"><h3>${isGP(w)?t("home.workByGp"):t("home.workByBmc")}</h3></div>
      <ul class="works">${worksFor(w).sort((a,b)=>b.d-a.d).map(x=>`<li><span class="st ${x.st}">${x.st==="done"?t("works.completed"):x.st==="prog"?t("works.inProgress"):t("works.planned")}</span><div><b>${esc(x.title)}</b><p class="small muted">${esc(x.body)}</p><p class="small muted">${esc(x.dept)} · ${ago(x.d)}</p></div></li>`).join("")}</ul>
      <p class="mapnote">${t("home.demoNote")}</p>
    </div>
  </div>
  ${mine.length?`<div class="card"><div class="row between"><h3>${t("home.yourComplaints")}</h3><a class="btn sm" href="#track">${t("home.seeAll")}</a></div>
    <div class="tablewrap"><table><thead><tr><th>${t("home.thNumber")}</th><th>${t("home.thProblem")}</th><th>${t("home.thFiled")}</th><th>${t("home.thFixTarget")}</th><th>${t("home.thStatus")}</th></tr></thead><tbody>${mine.slice(0,4).map(c=>`<tr><td class="num"><a href="#track" data-ref="${c.ref}">${c.ref}</a></td><td>${t("cat."+c.cat+".label")}<br><span class="small muted">${esc(c.text.slice(0,60))}</span></td><td class="small">${fmtTime(c.t)}</td><td>${dueHTML(c)}</td><td><span class="pill ${stepPill(c.status)}">${t("step."+c.status)}</span></td></tr>`).join("")}</tbody></table></div></div>`:""}`;
  const m=baseMap("home-map",{minZoom:13,maxZoom:17,native:16});if(!m)return;
  m.setView([AREA[w][0],AREA[w][1]],isGP(w)?14:15);
  areaRing(m,w,true);const marks={};areaOpen.forEach(c=>marks[c.ref]=dot(m,c));
  $("#v-home .issues").addEventListener("click",e=>{const b=e.target.closest("[data-focus]");if(!b)return;const mk=marks[b.dataset.focus];m.setView(mk.getLatLng(),16);mk.openPopup();$("#home-map").scrollIntoView({behavior:"smooth",block:"center"})});
}

/* ---------- REPORT: step 1 describe + pin, step 2 review, then done ---------- */
let current=null,usedVoice=false,photo=null,trackRef=null,detailRef=null,selectedWard=12,mapCat="all",schemeCat="all";
let rLang="hinglish",pin=null,pinMarker=null,rStep=1,lastFiled=null;
const LANGS={en:{label:"English",sub:"English",ph:"e.g. Garbage hasn't been picked up on our lane for 4 days.",dict:"en"},
  hinglish:{label:"Hinglish",sub:"Hindi in English letters",ph:"e.g. Hamari gali mein 4 din se kachra nahi utha hai.",dict:"hi"},
  hi:{label:"हिन्दी",sub:"Hindi",ph:"जैसे: हमारी गली में 4 दिन से कूड़ा नहीं उठा है।",dict:"hi"},
  od:{label:"ଓଡ଼ିଆ",sub:"Odia · the language of Odisha",ph:"ଯେପରି: ଆମ ଗଳିରେ ୪ ଦିନ ହେଲା ଅଳିଆ ଉଠାଯାଇନି।",dict:"or"}};
const EXAMPLES={
  en:["Garbage hasn't been collected on our lane for 4 days and it smells terrible.","The streetlight near the chhak has been off for a week. It's unsafe at night."],
  hinglish:["Hamare area mein 4 din se garbage collect nahi hua hai, bahut badbu aa rahi hai.","Gali mein pipeline leak ho rahi hai, 3 din se paani beh raha hai."],
  hi:["हमारी गली में 4 दिन से कूड़ा नहीं उठा है, बहुत बदबू आ रही है।","मुख्य सड़क पर बड़ा गड्ढा है, कल रात एक स्कूटर गिर गया।"],
  od:["ଆମ ଗଳିରେ ୪ ଦିନ ହେଲା ଅଳିଆ ଉଠାଯାଇନି, ବହୁତ ଦୁର୍ଗନ୍ଧ ହେଉଛି।","ଛକ ପାଖରେ ପାଣି ପାଇପ ଲିକ ହେଉଛି, ତିନି ଦିନ ହେଲା ପାଣି ବହୁଛି।"]};
$("#c-thumb").innerHTML=ic("camera",22);
const wardOpts=sel=>{for(let w=1;w<=12;w++){const o=document.createElement("option");o.value=w;o.textContent=wardName(w);sel.appendChild(o)}};
wardOpts($("#s-ward"));$("#s-ward").value=12;
function steps2(n){rStep=n;$$("#r-steps li").forEach(li=>{const k=+li.dataset.s;li.className=k<n?"done":k===n?"on":""});$("#r-step1").hidden=n!==1;$("#r-step2").hidden=n!==2;$("#r-done").hidden=n!==3;$("#r-steps").hidden=n===3}
function renderLangs(){$("#r-langs").innerHTML=Object.entries(LANGS).map(([k,L0])=>`<label class="${k===rLang?"on":""}"><input type="radio" name="r-lang" value="${k}" ${k===rLang?"checked":""}><b>${L0.label}</b><small>${L0.sub}</small></label>`).join("");
  $("#c-text").placeholder=LANGS[rLang].ph;
  $("#c-samples").innerHTML=EXAMPLES[rLang].map((x,i)=>`<button class="chip" type="button" data-i="${i}">${esc(x)}</button>`).join("");renderQuickChips()}
/* Cyclone / flood quick buttons the BMC Commissioner turns on with storm mode. */
const QUICK=[["Tree fallen","A fallen tree is blocking the road."],["Water entering home","Flood water is entering our home."],["Wire down","An electric wire is down and a pole is sparking. Danger of shock."],["Road blocked","The road is blocked and vehicles cannot pass."]];
function renderQuickChips(){const wrap=$("#c-quickwrap"),box=$("#c-quick");if(!wrap||!box)return;
  wrap.hidden=!cycloneMode;
  box.innerHTML=cycloneMode?QUICK.map((q,i)=>`<button class="chip" type="button" data-q="${i}">${esc(t("quick."+i))}</button>`).join(""):""}
$("#r-langs").addEventListener("change",e=>{if(e.target.name==="r-lang"){rLang=e.target.value;renderLangs();detect()}});
$("#c-samples").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;usedVoice=false;$("#c-text").value=EXAMPLES[rLang][+b.dataset.i];detect()});
$("#c-quick").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;usedVoice=false;$("#c-text").value=t("quick."+b.dataset.q+".text");detect()});
let manualCat="";
function detect(){const raw=$("#c-text").value.trim();const el=$("#c-detect");
  clearTimeout(undT);
  if(raw.length<6){el.innerHTML=`<span class="muted small">${ic("ai",16)} ${esc(t("detect.typing"))}</span>`;return}
  const a=analyse(raw);
  const ai=aiUnderstand&&aiUnderstand.text===raw?aiUnderstand.data:null;
  const cats=manualCat?[manualCat]:(ai&&ai.categories.length?ai.categories:(a.cat?[a.cat]:[]));
  const cat=manualCat||cats[0]||null;
  el.innerHTML=`<span>${ic("ai",16)} ${cat?esc(t("detect.looksLike",{cats:cats.map(k=>t("cat."+k+".label")).join(" and "),dept:deptOf(cat,myWard())})):esc(t("detect.unknown"))}${cats.length>1?` <span class="small muted">${esc(t("detect.separate",{n:cats.length}))}</span>`:""}</span>
    <label class="small" for="c-cat">${cat?esc(t("detect.notRight")):esc(t("detect.chooseOne"))} <select id="c-cat"><option value="">${a.cat?esc(t("detect.auto",{label:t("cat."+a.cat+".label")})):esc(t("detect.choose"))}</option>${Object.entries(CATS).map(([k,C])=>`<option value="${k}" ${k===manualCat?"selected":""}>${esc(t("cat."+k+".label"))}</option>`).join("")}</select></label>`;
  if(!manualCat&&raw.length>=10&&!(aiUnderstand&&aiUnderstand.text===raw))undT=setTimeout(async()=>{const r=await understand(raw);if(r&&$("#c-text").value.trim()===raw)detect()},650);
}
$("#c-text").addEventListener("input",detect);
$("#c-detect").addEventListener("change",e=>{if(e.target.id==="c-cat"){manualCat=e.target.value;detect()}});
// Photos are shrunk in the browser before they leave the phone: longest side 1280 px and
// under ~500 KB, so uploads stay quick on a village connection. Anything over 10 MB is refused.
const PHOTO_MAX_MB=10,PHOTO_MAX_PX=1280,PHOTO_MAX_KB=500;
function shrinkPhoto(file){
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{URL.revokeObjectURL(url);
      const k=Math.min(1,PHOTO_MAX_PX/Math.max(img.width,img.height));
      const w=Math.max(1,Math.round(img.width*k)),h=Math.max(1,Math.round(img.height*k));
      const cv=document.createElement("canvas");cv.width=w;cv.height=h;
      cv.getContext("2d").drawImage(img,0,0,w,h);
      let q=.82,out=cv.toDataURL("image/jpeg",q);
      while(out.length*3/4>PHOTO_MAX_KB*1024&&q>.4){q-=.12;out=cv.toDataURL("image/jpeg",q)}
      resolve({data:out,kb:Math.max(1,Math.round(out.length*3/4/1024))})};
    img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("decode"))};
    img.src=url})}
$("#c-photo").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;
  if(!f.type.startsWith("image/")){$("#c-photomsg").textContent=t("report.photoErr");return}
  if(f.size>PHOTO_MAX_MB*1024*1024){$("#c-photomsg").textContent=t("report.photoTooBig",{mb:PHOTO_MAX_MB});$("#c-photo").value="";return}
  const attach=(data,kb)=>{photo=data;$("#c-thumb").innerHTML=`<img src="${photo}" alt="${esc(t("report.photoAlt"))}">`;$("#c-photomsg").innerHTML=`${esc(t("report.attached",{name:f.name}))} · ${kb} KB · <button type="button" class="linkbtn" id="c-photox">${esc(t("report.remove"))}</button>`};
  $("#c-photomsg").textContent=t("report.photoWorking");
  shrinkPhoto(f).then(r=>attach(r.data,r.kb)).catch(()=>{const r=new FileReader();r.onload=()=>attach(r.result,Math.round(f.size/1024));r.readAsDataURL(f)})});
$("#c-photomsg").addEventListener("click",e=>{if(e.target.id==="c-photox"){e.preventDefault();photo=null;$("#c-photo").value="";$("#c-thumb").innerHTML=ic("camera",22);$("#c-photomsg").textContent=t("report.photoHelp")}});
function setPin(lat,lng,how){const w=myWard();$("#c-err").hidden=true;
  if(!inArea(w,lat,lng)){const d=Math.round(distM(AREA[w][0],AREA[w][1],lat,lng)-AREA[w][2]);
    $("#c-err").innerHTML=`${ic("alert",16)} ${esc(t("report.outside",{d:d>950?(d/1000).toFixed(1)+" km":d+" m",area:wardName(w)}))}`;$("#c-err").hidden=false;
    if(how==="drag"&&pin)pinMarker.setLatLng([pin.lat,pin.lng]);return}
  pin={lat:+lat.toFixed(6),lng:+lng.toFixed(6),how};
  if(pinMarker)pinMarker.setLatLng([lat,lng]);else if(MAPS["c-map"]){pinMarker=L.marker([lat,lng],{icon:pinIcon(),draggable:true,autoPan:true}).addTo(MAPS["c-map"]);pinMarker.on("dragend",ev=>{const p=ev.target.getLatLng();setPin(p.lat,p.lng,"drag")})}
  $("#c-coords").innerHTML=`<span>${ic("pin",16)} ${pin.lat.toFixed(5)}, ${pin.lng.toFixed(5)}</span><span class="tag-ok">${esc(t("report.inside",{area:wardName(w)}))}</span>`}
function renderReportMap(){const w=myWard();const m=baseMap("c-map",{minZoom:13,maxZoom:17,native:16});if(!m)return;pinMarker=null;
  m.setView(pin?[pin.lat,pin.lng]:[AREA[w][0],AREA[w][1]],isGP(w)?14:16);
  areaRing(m,w,true);complaints.filter(c=>c.ward===w&&!c.resolved).forEach(c=>dot(m,c));
  m.on("click",e=>setPin(e.latlng.lat,e.latlng.lng,"tap"));if(pin)setPin(pin.lat,pin.lng,pin.how)}
$("#c-locate").addEventListener("click",()=>{const b=$("#c-locate");
  if(!navigator.geolocation){$("#c-err").innerHTML=`${ic("alert",16)} ${esc(t("report.noLocation"))}`;$("#c-err").hidden=false;return}
  b.disabled=true;b.innerHTML=ic("pin",16)+esc(t("report.finding"));
  navigator.geolocation.getCurrentPosition(p=>{b.disabled=false;b.innerHTML=ic("pin",16)+esc(t("report.useLocation"));setPin(p.coords.latitude,p.coords.longitude,"gps");if(pin&&MAPS["c-map"])MAPS["c-map"].setView([pin.lat,pin.lng],17)},
    err=>{b.disabled=false;b.innerHTML=ic("pin",16)+esc(t("report.useLocation"));$("#c-err").innerHTML=`${ic("alert",16)} ${esc(err.code===1?t("report.permissionOff"):t("report.noGeo"))} ${esc(t("report.tapInstead"))}`;$("#c-err").hidden=false},{enableHighAccuracy:true,timeout:10000})});
function renderReport(){const w=myWard();
  $("#r-intro").textContent=t("report.intro",{area:wardName(w)});
  $("#c-locate").innerHTML=ic("pin",16)+esc(t("report.useLocation"));
  $("#c-maphelp").textContent=t("report.maphelp",{area:wardName(w)});
  if(!$("#c-coords").innerHTML)$("#c-coords").innerHTML=`<span class="muted">${ic("pin",16)} ${esc(t("report.noPin"))}</span>`;
  renderLangs();detect();if(rStep===1)renderReportMap();steps2(rStep)}

async function buildDraft(){const raw=$("#c-text").value.trim();const a=analyse(raw);
  const ai=await understand(raw);
  const cats=manualCat?[manualCat]:(ai&&ai.categories.length?ai.categories:(a.cat?[a.cat]:[]));
  const cat=manualCat||cats[0]||null;const w=myWard();
  const days=ai&&ai.days!=null?ai.days:a.days;
  const cues=ai&&ai.cues.length?ai.cues:a.cues.map(c=>c.en);
  const gist=ai&&ai.summary?ai.summary:(cat?`${t("cat."+cat+".gist")}${days?` ${t("report.gistDays",{n:days})}`:""}${cues.length?"; "+cues.join("; "):""}.`:"");
  return{raw,a,ai,cat,cats,w,sev:cues.length>0,gist}}
let triaging=false;
$("#c-next").addEventListener("click",async()=>{if(triaging)return;const err=$("#c-err");const btn=$("#c-next");
  const fail=m=>{err.innerHTML=ic("alert",16)+" "+m;err.hidden=false};
  if($("#c-text").value.trim().length<10)return fail(t("report.describeFirst"));
  if(!pin)return fail(t("report.placePin"));
  if(!$("#c-consent").checked)return fail(t("consent.required"));
  err.hidden=true;btn.disabled=true;btn.innerHTML=ic("ai",18)+t("report.reading");
  const d=await buildDraft();
  if(!d.cat){btn.disabled=false;btn.textContent=t("report.continue");return fail(t("report.chooseType"))}
  triaging=true;btn.innerHTML=ic("ai",18)+t("report.checking");
  const userFlag=$("#c-emerg").checked;let tr;
  try{tr=await triage(d.raw,d.cat,userFlag)}finally{triaging=false;btn.disabled=false;btn.textContent=t("report.continue")}
  d.triage=tr;d.userFlag=userFlag;current=d;steps2(2);renderReview();window.scrollTo({top:0})});
function renderReview(){const d=current,C=CATS[d.cat];const s=clusterScore(d.w,d.cat,{ward:d.w,cat:d.cat,day:0,sev:d.sev,resolved:false,metoo:0});const [lab,cls]=level(s.total);
  const tr=d.triage||{emergency:false,by:"rules",reason:""},moved=tr.emergency&&!d.userFlag?"up":!tr.emergency&&d.userFlag?"down":null;
  // Record the queue move on the draft so it is filed with the complaint: the server notes it in the
  // history and the officer screen lists it under "moved to the normal queue".
  if(d.triage)d.triage.moved=moved;
  const haz=hazardOf(d.raw),route=hazardRoute(d.cat,d.raw,d.w);
  const callRow=`<div class="row callrow"><a class="btn sm" href="tel:112">${ic("alert",16)} ${esc(t("call.112"))}</a><a class="btn sm" href="tel:1912">${esc(t("call.1912"))}</a><a class="btn sm" href="tel:108">${esc(t("call.108"))}</a></div>`;
  const triBox=tr.emergency?`<div class="callout crit triage"><b>${ic("alert",18)} ${esc(moved==="up"?t("review.movedUp"):t("review.emergencyConfirmed"))}</b><span class="small">${moved==="up"?esc(t("review.movedUpBody")):""}${esc(reasonText(tr.reason))} ${esc(t("review.crewWithin",{h:emergH()}))}</span>${haz?`<span class="small">${ic("escalate",14)} ${esc(t("review.routedHazard",{hazard:t("haz."+haz.id+".label"),office:route}))}</span>`:""}${callRow}<span class="small muted">${ic("ai",14)} ${esc(t("review.decidedBy",{by:triageBy(tr.by)}))}</span></div>`
    :moved==="down"?`<div class="callout warn triage"><b>${ic("alert",18)} ${esc(t("review.movedDown"))}</b><span class="small">${esc(t("review.movedDownBody",{reason:reasonText(tr.reason),dept:deptOf(d.cat,d.w)}))}</span><span class="small muted">${ic("ai",14)} ${esc(t("review.decidedBy",{by:triageBy(tr.by)}))}</span></div>`:"";
  const near=complaints.filter(c=>c.ward===d.w&&c.cat===d.cat&&!c.resolved&&distM(c.lat,c.lng,pin.lat,pin.lng)<250).sort((x,y)=>distM(x.lat,x.lng,pin.lat,pin.lng)-distM(y.lat,y.lng,pin.lat,pin.lng))[0];
  d.dup=near&&near.ref;
  const splitBox=d.cats&&d.cats.length>1?`<div class="dup"><b>${ic("ai",18)} ${esc(t("review.splitTitle",{n:d.cats.length}))}</b><p class="small">${esc(t("review.splitBody",{cats:d.cats.map(k=>t("cat."+k+".label")).join(" and "),n:d.cats.length}))}</p><div class="row"><button class="btn sm primary" id="r-split" type="button">${ic("check",16)} ${esc(t("review.fileLinked",{n:d.cats.length}))}</button></div></div>`:"";
  $("#r-step2").innerHTML=`
  <div class="card">
    <div class="row between"><h3>${esc(t("review.check"))}</h3>${tr.emergency?`<span class="pill p-high">${esc(t("review.emergency"))}</span>`:`<span class="pill ${cls}">${esc(t("review.priority",{label:lab}))}</span>`}</div>
    ${triBox}
    <div class="quote"><span class="small muted">${esc(t("review.youWrote",{lang:LANGS[rLang].sub}))}</span><p>${esc(d.raw)}</p><span class="small muted">${esc(t("review.sentAs"))}</span><p><b>${esc(d.gist)}</b></p>${rLang==="od"?`<span class="small muted">${esc(t("review.odiaNote"))}</span>`:""}</div>
    ${splitBox}
    <dl class="kv">
      <div><dt>${esc(t("review.kvArea"))}</dt><dd>${esc(wardName(d.w))}</dd></div><div><dt>${esc(t("review.kvType"))}</dt><dd>${esc(t("cat."+d.cat+".label"))}</dd></div>
      <div><dt>${esc(t("review.kvGoesTo"))}</dt><dd>${esc(route)}${haz?` <span class="small muted">${esc(t("review.routedTag"))}</span>`:""}</dd></div><div><dt>${esc(t("review.kvTarget"))}</dt><dd>${esc(t("review.within",{d:fmtDur((tr.emergency?emergH():C.sla)*HR)}))}</dd></div>
      <div><dt>${esc(t("review.kvLandmark"))}</dt><dd>${esc($("#c-landmark").value.trim()||"–")}</dd></div><div><dt>${esc(t("review.kvNumber"))}</dt><dd>${esc($("#c-anon").checked?t("review.hidden"):t("review.shownPartly"))}</dd></div>
    </dl>
    ${photo?`<img class="reviewphoto" src="${photo}" alt="${esc(t("review.photoAlt"))}">`:`<p class="small muted">${ic("camera",16)} ${esc(t("review.noPhoto"))} <button type="button" class="linkbtn" id="r-back2">${esc(t("review.goBackAdd"))}</button></p>`}
    ${near?`<div class="dup"><b>${ic("users",18)} ${esc(t("review.nearTitle",{n:reporters(near),m:Math.round(distM(near.lat,near.lng,pin.lat,pin.lng))}))}</b><p class="small"><span class="mono">${near.ref}</span> · “${esc(near.text)}” · ${esc(t("step."+near.status))}</p><div class="row"><button class="btn sm" id="r-metoo" type="button">${esc(t("review.metoo",{ref:near.ref}))}</button></div></div>`:""}
    <details class="why"><summary>${esc(t("review.whyPriority"))}</summary><div class="score">${gauge(s.total)}<p class="small muted">${esc(t("review.scoredWith",{label:t("cat."+d.cat+".label"),area:wardName(d.w)}))}</p></div>${factorsHTML(s.factors)}</details>
    <div class="row between"><button class="btn" id="r-edit" type="button">${esc(t("review.edit"))}</button><button class="btn primary" id="r-submit" type="button">${ic("check",18)}${t("btn.file")}</button></div>
  </div>
  <div class="card"><h3>${esc(t("review.location"))}</h3><div class="areamap" id="r-map"></div><div class="coords"><span>${ic("pin",16)} ${pin.lat.toFixed(5)}, ${pin.lng.toFixed(5)}</span><span class="tag-ok">${esc(t("report.inside",{area:wardName(d.w)}))}</span></div><p class="small muted">${esc(t("review.seePin"))}</p></div>`;
  pinMap("r-map",{lat:pin.lat,lng:pin.lng,ward:d.w});
}
$("#r-step2").addEventListener("click",async e=>{
  if(e.target.closest("#r-edit")||e.target.closest("#r-back2")){steps2(1);renderReportMap();return}
  if(e.target.closest("#r-metoo")){const ref=current.dup;const c=await meToo(ref);if(!c)return;
    c.mine=true;c.guestOwned=true;lastFiled={c,metoo:true};done();toast(t("toast.metooAdded",{ref}));updateCounts();return}
  if(e.target.closest("#r-submit"))fileComplaint(false);
  if(e.target.closest("#r-split"))fileComplaint(true)});
/* Claude vision check on an attached photo; returns null when there is nothing to report (no key, no photo). */
async function checkPhoto(imageBase64,category){
  try{const res=await fetch("/api/ai/photo",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({imageBase64,category})});
    if(!res.ok)return null;
    const j=await res.json();
    if(typeof j.matches!=="boolean")return null;
    return{matches:j.matches,note:String(j.note||"").slice(0,160),by:j.by==="Claude"?"Claude":"rules"};
  }catch(_){return null}
}
/* File the complaint. `split` is true when the citizen chose to file the 2+ problems in one report as separate
   complaints that link to each other, so each department gets its own ticket. */
async function fileComplaint(split){const d=current;if(!d)return;
  const cats=split&&d.cats&&d.cats.length>1?d.cats.slice(0,4):[d.cat];
  const photoCheck=photo?await checkPhoto(photo,cats[0]):null;
  const base={ward:d.w,text:d.raw.length>120?d.raw.slice(0,118)+"…":d.raw,lang:LANGS[rLang].label,
    lat:pin.lat,lng:pin.lng,landmark:$("#c-landmark").value.trim(),spot:$("#c-landmark").value.trim()||"Pinned on map",
    source:usedVoice?t("src.voice"):t("src.web"),triage:d.triage||null,userFlag:d.userFlag,photo:photo||false,sev:d.sev,photoCheck,summary:d.gist,
    anon:!!$("#c-anon").checked,consent:true};
  const payloads=cats.map(cat=>({...base,cat,clientId:window.crypto&&crypto.randomUUID?crypto.randomUUID():`cs-${Date.now()}-${Math.random().toString(16).slice(2)}`}));
  const refs=[];
  let offline=false;
  for(const payload of payloads){
    let res;
    try{res=await fetch("/api/complaints",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...payload,linked:refs.slice()})})}
    catch(_){offline=true;break}
    if(res.headers.get("x-civicshield-offline")==="true"){offline=true;break}
    if(!res.ok){toast(t("toast.submitFail"));return}
    refs.push((await res.json()).ref);
  }
  if(offline){
    if(!window.CivicPWA){toast(t("toast.submitFail"));return}
    const now=Date.now(),p=payloads[0];
    const local={...p,ref:"",status:0,resolved:false,emergency:!!(p.triage&&p.triage.emergency),flagged:!!p.userFlag,
      afterPhoto:false,afterCheck:null,resolvedAt:null,metoo:0,escalated:false,rating:null,wo:null,linked:[],
      t:now,day:0,fresh:true,mine:true,guestOwned:!!(user&&user.guest),reporter:"You",pendingOffline:true,
      history:[{s:0,t:now,note:t("pwa.offlineSaved"),esc:false}]};
    try{
      const queued=await window.CivicPWA.enqueue(payloads,local),c={...queued.complaint,mine:true,guestOwned:!!(user&&user.guest)};
      complaints.push(c);trackRef=c.ref;lastFiled={c,refs:[c.ref],offline:true};done();
      showOfflineBanner(t("pwa.offlineSaved"));toast(t("pwa.offlineSaved"));updateCounts();
    }catch(_){toast(t("toast.submitFail"))}
    return;
  }
  if(refs.length>1){const rest=refs.slice(1);await patchStatus(refs[0],{linked:rest,note:`Filed together with ${rest.join(", ")} as problems named in one report`})}
  await load();
  const c=byRef(refs[0]);if(!c){toast(t("toast.refreshFail"));return}
  c.fresh=true;if(user&&user.guest){c.mine=true;c.guestOwned=true}
  trackRef=c.ref;lastFiled={c,refs};done();toast(refs.length>1?t("toast.submittedN",{n:refs.length}):t("toast.submitted",{ref:c.ref}));updateCounts()}
function done(){const {c,metoo,refs}=lastFiled;steps2(3);
  $("#r-done").innerHTML=`<div class="card done-card"><span class="bigcheck">${ic("check",32)}</span>
    <h2>${esc(c.pendingOffline?t("pwa.pendingTitle"):metoo?t("done.following",{ref:c.ref}):t("done.submitted"))}</h2>
    <p class="muted">${esc(c.pendingOffline?t("pwa.pendingRef",{ref:c.ref}):metoo?t("done.metooBody",{n:reporters(c)}):t("done.refBody",{ref:c.ref}))}</p>
    ${c.pendingOffline?`<p class="callout warn small" role="status">${esc(t("pwa.pendingBadge"))}</p>`:""}
    ${refs&&refs.length>1?`<p class="callout warn small" style="text-align:left">${ic("ai",16)} ${t("done.linkedBody",{n:refs.length,refs:refs.map(r=>`<b class="mono">${esc(r)}</b>`).join(", ")})}</p>`:""}
    ${!metoo&&c.emergency?`<p class="callout crit small" style="text-align:left">${ic("alert",16)} ${esc(t("done.emergBody",{office:hazardRoute(c.cat,c.text,c.ward),h:emergH()}))}</p>
    <div class="row callrow" style="justify-content:center"><a class="btn sm" href="tel:112">${ic("alert",16)} ${esc(t("call.112"))}</a><a class="btn sm" href="tel:1912">${esc(t("call.1912"))}</a><a class="btn sm" href="tel:108">${esc(t("call.108"))}</a></div>`:""}
    ${c.pendingOffline?"":`<ol class="nextsteps"><li><b>${esc(t("done.withinDay"))}</b><span>${esc(t("done.assign",{area:wardName(c.ward),dept:deptOf(c.cat,c.ward)}))}</span></li><li><b>${esc(t("done.target",{d:fmtTime(due(c))}))}</b><span>${esc(t("done.targetBody"))}</span></li><li><b>${esc(t("done.whenFixed"))}</b><span>${esc(t("done.whenFixedBody"))}</span></li></ol>`}
    ${reliefBlock(c)}
    <div class="row" style="justify-content:center"><a class="btn primary" href="#track" data-ref="${c.ref}">${esc(t("done.track"))}</a><button class="btn" id="r-again" type="button">${esc(t("done.another"))}</button></div></div>`}
$("#r-done").addEventListener("click",e=>{if(e.target.closest("#r-again")){current=null;pin=null;pinMarker=null;photo=null;manualCat="";["#c-text","#c-landmark","#c-photo"].forEach(id=>$(id).value="");$("#c-emerg").checked=false;$("#c-consent").checked=false;$("#c-thumb").innerHTML=ic("camera",22);$("#c-photomsg").textContent=t("report.photoHelp");$("#c-coords").innerHTML="";rStep=1;renderReport()}});
/* voice: the platform's dictation capability (Chrome and the Claude desktop app); hidden where it isn't offered */
let dict=null;
if(window.claude&&claude.use)claude.use("dictation").then(d=>{dict=d;if(!d)return;
  d.onFinal(({text})=>{const ta=$("#c-text");ta.value=(ta.value?ta.value:"")+(ta.value?text:text.trimStart());usedVoice=true;detect()});
  d.onState(({state,reason})=>{const b=$("#c-mic");b.classList.toggle("live",state!=="idle");b.innerHTML=ic("mic",16)+(state==="idle"?t("btn.speak"):t("voice.stop"));
    if(state==="idle"&&reason&&!["stopped","viewer_stopped"].includes(reason))$("#c-micmsg").textContent=reason==="not_granted"?t("voice.micOff"):t("voice.stopped");else if(state==="listening")$("#c-micmsg").textContent=t("voice.listening")})}).catch(()=>{});
$("#c-mic").addEventListener("click",()=>{const msg=$("#c-micmsg");
  if(!dict){msg.textContent=t("voice.unavailable");return}
  if(dict.active()){dict.stop();return}
  dict.start({language:LANGS[rLang].dict}).catch(e=>{msg.textContent=e&&e.code==="not_granted"?t("voice.micOff"):e&&e.code==="unavailable"?t("voice.notOffered"):t("voice.cantStart")})});

/* ---------- TRACK ---------- */
function renderTrack(){
  const mine=complaints.filter(c=>isMine(c)).sort((a,b)=>b.t-a.t);
  if(!trackRef&&mine.length)trackRef=mine[0].ref;
  $("#t-list").innerHTML=mine.map(c=>`<button class="titem ${c.ref===trackRef?"on":""}" type="button" data-ref="${c.ref}"><span class="mono small">${c.ref}${overdue(c)?` · <span style="color:var(--crit)">${esc(t("track.late"))}</span>`:""}</span><b>${esc(t("cat."+c.cat+".label"))}</b><span class="small muted">${esc(wardName(c.ward))} · ${fmtTime(c.t)}</span><span class="pill ${c.pendingOffline?"p-med":stepPill(c.status)}">${esc(c.pendingOffline?t("pwa.pendingBadge"):t("step."+c.status))}</span></button>`).join("");
  const c=byRef(trackRef);const out=$("#t-detail");
  if(!c&&!trackRef){out.innerHTML=`<span class="eyebrow">${esc(t("track.emptyEyebrow"))}</span><h3>${esc(t("track.emptyTitle"))}</h3><p class="muted">${esc(t("track.emptyBody"))}</p><div><a class="btn primary" href="#report">${ic("report",18)}${t("nav.report")}</a></div>`;return}
  if(!c){out.innerHTML=`<span class="eyebrow">${t("track.notFoundEyebrow")}</span><p class="muted">${esc(t("track.notFoundBody",{ref:trackRef||""}))}</p>`;return}
  const dept=deptOf(c.cat,c.ward);
  const NEXT=[t("track.next.0",{dept}),t("track.next.1"),t("track.next.2"),t("track.next.3"),t("track.next.4"),t("track.next.5")];
  const peers=complaints.filter(x=>x!==c&&x.ward===c.ward&&x.cat===c.cat&&(c.wo?x.wo===c.wo:!x.resolved)).length;
  const late=overdue(c);
  out.innerHTML=`<div class="row between"><span class="eyebrow">${esc(t("track.complaint"))} <span class="mono">${c.ref}</span></span><span class="pill ${c.pendingOffline?"p-med":stepPill(c.status)}">${esc(c.pendingOffline?t("pwa.pendingBadge"):t("step."+c.status))}</span></div>
    <h3>${esc(t("cat."+c.cat+".label"))} · ${esc(wardName(c.ward))}</h3><p class="muted">“${esc(c.text)}”</p>
    ${c.pendingOffline?`<p class="callout warn small">${esc(t("pwa.pendingRef",{ref:c.ref}))}</p>`:stepsHTML(c)}
    ${late?`<div class="callout crit"><b>${ic("alert",18)} ${esc(t("track.lateTitle",{d:fmtDur(due(c)-Date.now())}))}</b><span class="small">${c.escalated?esc(t("track.escalated")):esc(t("track.canEscalate"))}</span>${c.escalated?"":`<div><button class="btn sm primary" id="t-esc" type="button">${ic("escalate",16)} ${esc(t("track.escalate"))}</button></div>`}</div>`:""}
    ${c.pendingOffline?"":`<div class="callout"><span class="eyebrow">${esc(t("track.whatNext"))}</span><span>${NEXT[c.status]}</span></div>`}
    ${c.afterPhoto?`<div class="callout ${verdictCls(c.afterCheck)}"><b>${ic("ai",16)} ${esc(t("proof.verdictTitle"))}</b><span class="pill ${verdictPill(c.afterCheck)} nodot">${esc(verdictLabel(c.afterCheck))}</span>${typeof c.afterPhoto==="string"?`<img src="${c.afterPhoto}" alt="${esc(t("admin.photoAlt"))}" style="border-radius:10px;max-height:200px;object-fit:cover">`:""}${c.afterCheck&&c.afterCheck.note?`<span class="small muted">${esc(c.afterCheck.note)} · ${esc(t("admin.checkedBy",{by:triageBy(c.afterCheck.by)}))}</span>`:""}${c.status===4?`<span class="small muted">${esc(t("proof.awaiting"))}</span>`:""}</div>`:""}
    ${reliefBlock(c)}
    ${c.status===4?`<div class="row"><button class="btn primary" id="t-yes" type="button">${ic("check",18)} ${esc(t("track.fixedYes"))}</button><button class="btn" id="t-no" type="button">${esc(t("track.fixedNo"))}</button></div>`:""}
    ${c.status===5?`<div class="row between"><span class="small"><b>${c.rating?esc(t("track.yourRating")):esc(t("track.howService"))}</b></span><div class="stars" id="t-stars">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}" class="${c.rating>=n?"on":""}" aria-label="${esc(t("track.stars",{n}))}">${ic("star",24,c.rating>=n?"fill":"")}</button>`).join("")}</div></div>`:""}
    <dl class="kv"><div><dt>${esc(t("track.logged"))}</dt><dd>${fmtTime(c.t)}</dd></div><div><dt>${esc(t("track.channel"))}</dt><dd>${esc(c.source)}</dd></div><div><dt>${esc(t("track.department"))}</dt><dd>${dept}</dd></div><div><dt>${esc(t("track.serviceTarget"))}</dt><dd>${c.pendingOffline?esc(t("pwa.pendingBadge")):dueHTML(c)}</dd></div></dl>
    ${peers||c.metoo?`<p class="small">${ic("users",16)} ${c.metoo?esc(t("track.neighbours",{n:c.metoo})):""}${peers?esc(t("track.grouped",{n:peers,wo:c.wo?t("track.underWo",{id:c.wo}):""})):""}</p>`:""}
    <div class="pinwrap"><div class="pinmap" id="t-map"></div>${coordsHTML(c)}</div>
    <span class="eyebrow">${esc(t("track.updates"))}</span>${timeline(c)}
    <p class="note">${esc(t("track.demoNote"))}</p>`;
  pinMap("t-map",c);
}
$("#t-list").addEventListener("click",e=>{const b=e.target.closest("[data-ref]");if(b){trackRef=b.dataset.ref;renderTrack()}});
$("#t-go").addEventListener("click",()=>{trackRef=$("#t-ref").value.trim().toUpperCase();renderTrack()});
$("#t-ref").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("#t-go").click()}});
$("#t-detail").addEventListener("click",async e=>{const c=byRef(trackRef);if(!c)return;const st=e.target.closest("[data-star]");
  if(e.target.closest("#t-yes")){await patchStatus(c.ref,{status:5,note:t("stepNote.5")});toast(t("toast.confirmed"))}
  else if(e.target.closest("#t-no")){await patchStatus(c.ref,{status:1,sev:true,note:t("admin.noteReopened")});toast(t("toast.reopened"))}
  else if(e.target.closest("#t-esc")){await patchStatus(c.ref,{escalated:true,esc:true,note:t("admin.noteEscalatedCitizen")});toast(t("toast.escalated",{ref:c.ref}))}
  else if(st){await patchStatus(c.ref,{rating:+st.dataset.star});toast(t("toast.rated",{n:st.dataset.star}))}
  else return;updateCounts();renderTrack()});

/* ---------- SCHEMES ---------- */
const DOCS={aadhaar:"Aadhaar",bank:"Bank passbook",ration:"Ration card",income:"Income certificate",residence:"Residence proof",photo:"Passport photo",land:"Land record (RoR)",vending:"Vending certificate",student:"Student ID / marksheet"};
const DOC_WHERE={aadhaar:"Aadhaar Seva Kendra or enrolment centre",bank:"Any bank branch or India Post Payments Bank",ration:"Food & civil supplies office",income:"Tehsil office or the state e-District portal",residence:"Tehsil office or the state e-District portal",photo:"Any photo studio",land:"Tehsil office or the state land records portal",vending:"Urban local body (Town Vending Committee)",student:"Your school or college office"};
const HAVE_DEFAULT=["aadhaar","bank","ration","photo"];
$("#s-docs").innerHTML=Object.entries(DOCS).map(([k,v])=>`<label><input type="checkbox" id="d-${k}" data-doc="${k}" ${HAVE_DEFAULT.includes(k)?"checked":""}> ${esc(t("docs."+k))}</label>`).join("");
const UNORG=["daily","vendor","farmer","homemaker","other"];
const fmt=n=>n.toLocaleString("en-IN");
const SCHEMES=[
 {id:"pmayu",name:"PMAY-Urban 2.0",dept:"Ministry of Housing & Urban Affairs · Urban local body",cat:"Housing",benefit:"Central assistance to build, buy or rent a pucca house",docs:["aadhaar","bank","income","residence"],url:"https://pmay-urban.gov.in",how:"Apply online on the PMAY-U portal or at the municipal office.",
  rule(p,r){p.area==="urban"?r.y("Lives in an urban area"):r.n("Only for urban residents (see PMAY-Gramin)");
   p.house!=="pucca"?r.y("Family does not own a pucca house"):r.n("Family already owns a pucca house");
   const yr=p.income*12;yr<=300000?r.y(`Annual income ₹${fmt(yr)} is within the EWS limit (₹3 lakh)`):yr<=900000?r.q(`Annual income ₹${fmt(yr)} falls in the LIG/MIG band, which gets different support`):r.n("Annual income above ₹9 lakh");
   r.q("No pucca house in any family member's name anywhere in India")}},
 {id:"pmayg",name:"PMAY-Gramin",dept:"Ministry of Rural Development · Block office",cat:"Housing",benefit:"Financial assistance to build a pucca house with basic amenities",docs:["aadhaar","bank","residence"],url:"https://pmayg.nic.in",how:"Selection is through the Awaas+ survey; ask the Gram Panchayat.",
  rule(p,r){p.area==="rural"?r.y("Lives in a rural area"):r.n("Only for rural households (see PMAY-Urban)");p.house!=="pucca"?r.y("Lives in a kutcha house or has no house"):r.n("Already has a pucca house");r.q("Household must appear on the Awaas+ / SECC beneficiary list")}},
 {id:"mgnrega",name:"MGNREGA job card",dept:"Ministry of Rural Development · Gram Panchayat",cat:"Livelihood",benefit:"Up to 100 days of paid unskilled work per household each year",docs:["aadhaar","photo","bank","residence"],url:"https://nrega.nic.in",how:"Apply for a job card at the Gram Panchayat office.",
  rule(p,r){p.area==="rural"?r.y("Rural household"):r.n("Only for rural households");p.age>=18?r.y("Adult member applying"):r.n("Applicant must be 18 or older");r.q("Willing to do unskilled manual work")}},
 {id:"eshram",name:"e-Shram registration",dept:"Ministry of Labour & Employment",cat:"Livelihood",benefit:"UAN card that links unorganised workers to welfare and social-security schemes",docs:["aadhaar","bank"],url:"https://eshram.gov.in",how:"Self-register online with an Aadhaar-linked mobile, or at a Common Service Centre.",
  rule(p,r){UNORG.includes(p.occ)?r.y("Works in the unorganised sector"):r.n("Salaried formal-sector workers are not covered");p.age>=16&&p.age<=59?r.y("Age between 16 and 59"):r.n("Age must be between 16 and 59");p.epfo?r.n("Already covered by EPFO / ESIC"):r.y("Not an EPFO / ESIC member")}},
 {id:"pmsym",name:"PM Shram Yogi Maan-dhan",dept:"Ministry of Labour & Employment",cat:"Livelihood",benefit:"₹3,000 monthly pension after 60; worker pays ₹55–200 a month, matched by the government",docs:["aadhaar","bank"],url:"https://maandhan.in",how:"Enrol at a Common Service Centre with Aadhaar and a savings account.",
  rule(p,r){UNORG.includes(p.occ)?r.y("Unorganised worker"):r.n("Only for unorganised workers");p.age>=18&&p.age<=40?r.y("Age between 18 and 40"):r.n("Entry age must be 18 to 40");
   p.income<=15000?r.y("Income within ₹15,000 a month"):r.q("Worker's own income must be ₹15,000 a month or less");p.epfo?r.n("Covered by EPFO / ESIC / NPS"):r.y("Not in EPFO / ESIC / NPS");p.tax?r.n("Income-tax payers are excluded"):r.y("Not an income-tax payer");p.bank?r.y("Has a savings bank account"):r.n("Needs a savings bank account")}},
 {id:"svanidhi",name:"PM SVANidhi",dept:"Ministry of Housing & Urban Affairs · Urban local body",cat:"Livelihood",benefit:"Collateral-free working-capital loans for street vendors, rising with timely repayment",docs:["aadhaar","bank","vending"],url:"https://pmsvanidhi.mohua.gov.in",how:"Apply online or through a Common Service Centre with your vending certificate.",
  rule(p,r){p.occ==="vendor"?r.y("Works as a street vendor"):r.n("Only for street vendors");p.area==="urban"?r.y("Vends in an urban area"):r.q("Peri-urban/rural vendors need a recommendation letter from the ULB");r.q("Certificate of Vending or Letter of Recommendation from the urban local body")}},
 {id:"pmkisan",name:"PM-KISAN",dept:"Ministry of Agriculture & Farmers Welfare",cat:"Livelihood",benefit:"₹6,000 a year paid in three instalments to the bank account",docs:["aadhaar","bank","land"],url:"https://pmkisan.gov.in",how:"Register on the PM-KISAN portal or through the agriculture office; e-KYC is required.",
  rule(p,r){p.land?r.y("Family owns cultivable land"):r.n("Only for landholding farmer families");p.tax?r.n("Income-tax payers are excluded"):r.y("Not an income-tax payer");r.q("Land must be recorded in the family's name in state land records")}},
 {id:"pmjay",name:"Ayushman Bharat PM-JAY / Gopabandhu Jan Arogya Yojana",dept:"National Health Authority · State health agency",cat:"Health",benefit:"Cashless hospital care up to ₹5 lakh per family per year",docs:["aadhaar","ration"],url:"https://beneficiary.nha.gov.in",how:"Check your name on the beneficiary portal, then get an Ayushman card at an empanelled hospital or CSC.",
  rule(p,r){if(p.age>=70)r.y("Age 70+: covered under PM-JAY regardless of income");else if(p.state==="od"){r.y("Odisha resident: eligible families are covered under Gopabandhu Jan Arogya Yojana, which runs together with PM-JAY");r.q("Get the Ayushman card with Aadhaar and ration card at a CSC or empanelled hospital")}else{r.q("Family must be on the SECC / state beneficiary list");p.income*12<=300000?r.y("Low household income"):r.q("Higher income households are usually not on the list")}}},
 {id:"ujjwala",name:"PM Ujjwala Yojana",dept:"Ministry of Petroleum & Natural Gas",cat:"Women & family",benefit:"Deposit-free LPG connection with first refill and stove",docs:["aadhaar","ration","bank"],url:"https://pmuy.gov.in",how:"An adult woman of the household applies at the nearest LPG distributor or online.",
  rule(p,r){p.gender==="female"&&p.age>=18?r.y("Applicant is an adult woman"):r.n("Must be applied for by an adult woman in the household");p.lpg?r.n("Household already has an LPG connection"):r.y("No LPG connection in the household");r.q("Household must qualify as a poor household (ration card or deprivation declaration)")}},
 {id:"pmsby",name:"PM Suraksha Bima Yojana",dept:"Department of Financial Services · your bank",cat:"Insurance",benefit:"₹2 lakh accident-death and disability cover for ₹20 a year",docs:["aadhaar","bank"],url:"https://jansuraksha.gov.in",how:"Opt in at your bank branch, net banking or a bank mitra with auto-debit consent.",
  rule(p,r){p.age>=18&&p.age<=70?r.y("Age between 18 and 70"):r.n("Age must be 18 to 70");p.bank?r.y("Has a savings bank account"):r.n("Needs a savings bank account")}},
 {id:"pmjjby",name:"PM Jeevan Jyoti Bima Yojana",dept:"Department of Financial Services · your bank",cat:"Insurance",benefit:"₹2 lakh life cover for ₹436 a year",docs:["aadhaar","bank"],url:"https://jansuraksha.gov.in",how:"Opt in at your bank branch, net banking or a bank mitra with auto-debit consent.",
  rule(p,r){p.age>=18&&p.age<=50?r.y("Age between 18 and 50"):r.n("Enrolment age is 18 to 50");p.bank?r.y("Has a savings bank account"):r.n("Needs a savings bank account")}},
 {id:"nsp",name:"National Scholarship Portal schemes",dept:"Ministry of Education and other ministries",cat:"Education",benefit:"Pre- and post-matric scholarships for students from eligible families",docs:["aadhaar","bank","income","student"],url:"https://scholarships.gov.in",how:"The student applies on the National Scholarship Portal during the open window.",
  rule(p,r){p.occ==="student"||p.kids?r.y(p.occ==="student"?"Applicant is a student":"Has children in school or college"):r.n("No student in the household");r.q("Income limit and category rules differ by scholarship (commonly ₹1–2.5 lakh a year)")}},
 {id:"sdrf",name:"State Disaster Response Fund · house damage relief",dept:"Revenue & Disaster Management Department · Tahasil / Block office",cat:"Housing",benefit:"Ex-gratia assistance when a house is damaged by flood, cyclone or heavy rain",docs:["aadhaar","bank","residence","land"],url:"https://odisha.gov.in",how:"Report the damage to the Tahasil or Block office within the notified window; a revenue officer inspects the house.",
  rule(p,r){p.state==="od"?r.y("Lives in Odisha"):r.n("Relief comes from the Odisha state disaster fund");r.q("House was damaged by flood, cyclone or heavy rain, as verified by a revenue officer");r.q("The damage must be reported within the notified window")}}
];
/* Complaint-to-relief bridge: a report about flooding, storm damage or a damaged house points the resident
   at the disaster-relief schemes they can ask about, and links them to SchemeSense to check eligibility. */
function reliefKind(c){
  const low=String(c.text||"").toLowerCase(),haz=hazardOf(c.text);
  if(haz&&haz.id==="flood")return "flood";
  if(/cyclone|toofan|तूफान|ବାତ୍ୟା|storm|आंधी|ଝଡ|heavy rain/.test(low))return "storm";
  if(/(house|home|ghar|ghara|घर|ଘର|roof|chhat|छत|ଛାତ|wall|deewar|दीवार|କାନ୍ଥ).{0,24}(damage|damag|crack|collaps|broke|broken|fell|gir|गिर|ଭାଙ୍ଗ|ପଡ଼)|collapse|deewar gir|wall fell/.test(low))return "house";
  return null;
}
function reliefFor(c){const k=reliefKind(c);if(!k)return null;return{kind:k,ids:["sdrf",isGP(c.ward)?"pmayg":"pmayu"]}}
function reliefBlock(c){const r=reliefFor(c);if(!r)return "";
  const names=r.ids.map(id=>SCHEMES.find(s=>s.id===id)).filter(Boolean);if(!names.length)return "";
  return `<div class="callout ok relief"><b>${ic("schemes",18)} ${esc(t("relief.title"))}</b>
    <ul class="relieflist">${names.map(s=>`<li><a href="#schemes">${esc(s.name)}</a> <span class="small muted">${esc(t("scheme.cat."+s.cat))}</span></li>`).join("")}</ul>
    <a class="btn sm primary" href="#schemes">${ic("check",16)} ${esc(t("relief.check"))}</a>
    <span class="small muted">${esc(t("relief.note"))}</span></div>`}
const SCAT=["all","Housing","Livelihood","Health","Women & family","Insurance","Education"];
function profile(){return{state:$("#s-state").value,area:$("#s-area").value,ward:+$("#s-ward").value,age:+$("#s-age").value||0,gender:$("#s-gender").value,occ:$("#s-occ").value,income:+$("#s-income").value||0,house:$("#s-house").value,bank:$("#s-bank").checked,lpg:$("#s-lpg").checked,land:$("#s-land").checked,kids:$("#s-kids").checked,epfo:$("#s-epfo").checked,tax:$("#s-tax").checked,docs:new Set($$("[data-doc]:checked").map(i=>i.dataset.doc))}}
function evaluate(p){return SCHEMES.map(s=>{const res={y:[],n:[],q:[]};s.rule(p,{y:x=>res.y.push(x),n:x=>res.n.push(x),q:x=>res.q.push(x)});
  return{...s,res,status:res.n.length?"no":res.q.length?"check":"likely",have:s.docs.filter(d=>p.docs.has(d)),missing:s.docs.filter(d=>!p.docs.has(d))}})}
let lastConsentKey=null;
function renderSchemes(){
  const p=profile();const ev=evaluate(p);
  const likely=ev.filter(e=>e.status==="likely"),check=ev.filter(e=>e.status==="check"),no=ev.filter(e=>e.status==="no");
  const order=[...likely,...check];const shown=order.filter(e=>schemeCat==="all"||e.cat===schemeCat);
  $("#s-cats").innerHTML=SCAT.map(c=>{const n=c==="all"?order.length:order.filter(e=>e.cat===c).length;return `<button type="button" data-c="${c}" aria-pressed="${c===schemeCat}">${c==="all"?esc(t("schemes.allMatches")):esc(t("scheme.cat."+c))} · ${n}</button>`}).join("");
  const need=new Set();order.forEach(e=>e.docs.forEach(d=>need.add(d)));
  const card=e=>`<article class="scheme">
    <header><div><h3>${e.name}</h3><span class="small muted">${e.dept}</span></div><span class="pill ${e.status==="likely"?"p-low":"p-med"}">${e.status==="likely"?esc(t("schemes.likelyMatch")):esc(t("schemes.needsVerify"))}</span></header>
    <p><b>${esc(t("schemes.benefit"))}</b> ${e.benefit}</p>
    <ul class="crit">${e.res.y.map(x=>`<li class="y">${esc(x)}</li>`).join("")}${e.res.q.map(x=>`<li class="q">${esc(x)}</li>`).join("")}</ul>
    <div class="ready"><div class="row between"><span><b>${esc(t("schemes.documentsReady"))}</b> · ${e.have.length} of ${e.docs.length}</span><span class="small muted">${e.missing.length?esc(t("schemes.stillNeeded",{list:e.missing.map(d=>t("docs."+d)).join(", ")})):esc(t("schemes.allReady"))}</span></div><div class="bar2"><i style="width:${e.have.length/e.docs.length*100}%"></i></div></div>
    <p class="small"><b>${esc(t("schemes.howApply"))}</b> ${esc(e.id==="sdrf"?t("scheme.sdrf.how"):e.how)} <a href="${e.url}" target="_blank" rel="noopener">${esc(t("schemes.officialSite"))}</a></p>
  </article>`;
  $("#s-results").innerHTML=`
    <div class="row"><span class="pill p-low">${esc(t("schemes.likely",{n:likely.length}))}</span><span class="pill p-med">${esc(t("schemes.toVerify",{n:check.length}))}</span><span class="pill p-neutral">${esc(t("schemes.notMatch",{n:no.length}))}</span></div>
    ${need.size?`<div class="card tight"><div class="row between"><h4>${esc(t("schemes.checklist"))}</h4><span class="small muted">${esc(t("schemes.ready",{have:[...need].filter(d=>p.docs.has(d)).length,total:need.size}))}</span></div>
      <div class="doclist">${[...need].map(d=>`<div><span class="${p.docs.has(d)?"ok":"miss"}">${ic(p.docs.has(d)?"check":"alert",18)}</span><span><b>${esc(t("docs."+d))}</b>${p.docs.has(d)?` <span class="small muted">${esc(t("schemes.youHave"))}</span>`:`<br><span class="small muted">${esc(t("schemes.getFrom",{where:t("where."+d)}))}</span>`}</span></div>`).join("")}</div></div>`:""}
    ${shown.map(card).join("")||`<p class="muted">${esc(t("schemes.noMatches"))}</p>`}
    ${no.length?`<details class="nomatch"><summary>${esc(t("schemes.whyNo",{n:no.length}))}</summary><ul>${no.map(e=>`<li><b>${e.name}:</b> ${esc(e.res.n.join("; "))}</li>`).join("")}</ul></details>`:""}
    <p class="note">${esc(t("schemes.note"))}</p>`;
  if($("#s-consent").checked){const key=JSON.stringify([p.state,p.area,p.ward,p.age,p.gender,p.occ,p.income,p.house]);if(key!==lastConsentKey){lastConsentKey=key;welfare[p.ward].searches++;new Set(order.map(e=>e.cat)).forEach(c=>welfare[p.ward].cats[c]=(welfare[p.ward].cats[c]||0)+1)}}
}
$("#s-form").addEventListener("input",renderSchemes);
$("#s-form").addEventListener("submit",e=>e.preventDefault());
$("#s-cats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){schemeCat=b.dataset.c;renderSchemes()}});

/* ---------- DASHBOARD ---------- */
/* officials' overview: satellite map with each area shaded by its top priority score */
let dCircles={};
function styleCircles(){Object.entries(dCircles).forEach(([w,c])=>{w=+w;const ins=scopeW().includes(w),top=wardTop(w,mapCat);
  c.setStyle({fillColor:HEATCOL[heat(top.total)],fillOpacity:ins?.42:.1,color:w===selectedWard?"#FFFFFF":ins&&top.total>=70?"#B23A2E":"#3FA34D",weight:w===selectedWard?4:ins&&top.total>=70?3:2,opacity:ins?1:.45,dashArray:isGP(w)?"8 6":null})})}
function renderMap(){
  const m=baseMap("dmap",{minZoom:11,maxZoom:17,native:15});if(!m)return;
  const sc=scopeW(),flagged=new Set(underReported().map(x=>x.w));
  m.fitBounds(areaBounds(sc),{padding:[24,24]});dCircles={};
  // Several city localities sit close together, so only the four highest-scoring areas (and the selected one)
  // keep a label on the map; the others show theirs on hover or tap.
  const labelled=new Set(sc.map(w=>[w,wardTop(w,mapCat).total]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]).concat(selectedWard));
  for(let w=1;w<=12;w++){const ins=sc.includes(w),top=wardTop(w,mapCat),[la,lo,r]=AREA[w];
    const c=L.circle([la,lo],{radius:r,interactive:ins}).addTo(m);dCircles[w]=c;
    if(ins){c.bindTooltip(`<b>${esc(isGP(w)?"GP "+WARDS[w-1]:WARDS[w-1])}</b><br>${esc(t("cat."+top.cat+".need"))} ${top.total}`,{permanent:labelled.has(w),direction:"center",className:"arealabel"});
      c.on("click",()=>{selectedWard=w;styleCircles();renderWard();renderQueue()})}
    if(flagged.has(w))L.marker([la+r/111320,lo],{icon:L.divIcon({className:"flagmark",html:`<span>${esc(t("dash.underReportedTitle"))}</span>`,iconSize:null}),interactive:false}).addTo(m)}
  styleCircles();
  // Storm-damage layer: while Cyclone / flood mode is on, ring every area that has an open hazard complaint.
  if(cycloneMode){const storm=new Set(vis().filter(c=>!c.resolved&&c.emergency&&hazardOf(c.text)).map(c=>c.ward));
    storm.forEach(w=>{const [la,lo,r]=AREA[w];
      L.circle([la,lo],{radius:r*1.22,color:"#7F1D1D",weight:2,fillColor:"#DC2626",fillOpacity:.12,dashArray:"5 6",interactive:false}).addTo(m);
      L.marker([la-r/111320,lo],{icon:L.divIcon({className:"flagmark",html:`<span>${esc(t("storm.damageMark"))}</span>`,iconSize:null}),interactive:false}).addTo(m)})}
  vis().filter(c=>c.day<7&&(mapCat==="all"||c.cat===mapCat)).forEach(c=>{const d=dot(m,c);if(c.fresh)d.setStyle({radius:9,color:"#3FA34D",weight:3})});
  // Pre-monsoon hotspots: mark the worst drain/flood spots so they can be found on the ground.
  monsoonHotspots().forEach((h,i)=>L.circleMarker([h.lat,h.lng],{radius:9,color:"#fff",weight:2,fillColor:"#1D4ED8",fillOpacity:1}).addTo(m)
    .bindPopup(`<b>${esc(t("monsoon.marker"))} #${i+1}</b><br>${esc(h.spot)}<br>${esc(wardName(h.ward))} · ${esc(t("monsoon.count"))}: ${h.n}`));
}
$("#d-cats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){mapCat=b.dataset.c;renderDashboard()}});
function renderWard(){
  const w=selectedWard;const cl=Object.keys(CATS).map(c=>clusterScore(w,c)).sort((a,b)=>b.total-a.total);
  const top=cl[0];const wf=welfare[w];const f=forecast(top.series);
  const topCats=Object.entries(wf.cats).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const civicWord=top.total>=70?t("dash.high"):top.total>=45?t("dash.elevated"):t("dash.routine");const flag=underReported().find(x=>x.w===w);
  const insight=t("dash.insight",{ward:wardName(w),trend:top.trend,cat:t("cat."+top.cat+".label"),last7:top.last7,prev7:top.prev7,next7:f.next7,rec:top.total>=45?t("dash.insightRec",{action:t("cat."+top.cat+".act")}):t("dash.insightNoRec"),searches:wf.searches,cats:topCats.map(x=>x[0]).join(", ")});
  $("#d-ward").innerHTML=`
    <div class="row between"><div style="display:grid;gap:4px"><span class="eyebrow">${esc(t("dash.overviewEyebrow"))}</span><h3>${esc(wardName(w))}</h3></div><span class="small muted mono">${esc(t("dash.residentsCount",{n:fmt(POP[w])}))}</span></div>
    <div class="grid2">
      <div class="callout ${top.total>=70?"crit":top.total>=45?"warn":""}"><span class="eyebrow">${esc(t("dash.civicPriority"))}</span><b style="font-size:1.15rem">${esc(civicWord)}</b><span class="small">${esc(t("dash.needScore",{need:t("cat."+top.cat+".need"),score:top.total,rate:wardRate(w).toFixed(1)}))}</span></div>
      <div class="callout"><span class="eyebrow">${esc(t("dash.welfareAccess"))}</span><b style="font-size:1.15rem">${esc(t("dash.eligibilityChecks",{n:wf.searches}))}</b><span class="small">${esc(t("dash.topMatches",{list:topCats.map(x=>x[0]).join(", ")}))}</span></div>
    </div>
    ${flag?`<div class="callout"><b>${ic("alert",16)} ${esc(t("dash.underReportedTitle"))}</b><span class="small">${esc(t("dash.underReportedBody",{rate:flag.rate.toFixed(1),med:flag.med.toFixed(1),need:flag.need}))}</span></div>`:""}
    <div style="display:grid;gap:8px"><span class="eyebrow">${esc(t("dash.issuesByScore"))}</span>
      <div class="list">${cl.map(s=>`<div><span class="pill ${level(s.total)[1]} nodot" style="min-width:44px;justify-content:center">${s.total}</span><span>${esc(t("cat."+s.cat+".label"))} <span class="muted small">${esc(t("dash.thisWeek",{last7:s.last7,open:s.open}))}</span></span>${spark(s.series,110,26,true)}</div>`).join("")}</div>
    </div>
    <div style="display:grid;gap:8px"><span class="eyebrow">${esc(t("dash.whyFirst",{cat:t("cat."+top.cat+".label")}))}</span>${factorsHTML(top.factors)}</div>
    <div class="callout"><span class="small muted">${esc(t("dash.aiInsight"))}</span><p>${esc(insight)}</p></div>
    <p class="note">${esc(t("dash.welfareNote"))}</p>`;
}
function renderQueue(){
  const q=allClusters().filter(s=>s.total>=45);
  $("#d-queue").innerHTML=q.map(s=>{const open=vis().filter(c=>c.ward===s.ward&&c.cat===s.cat&&!c.resolved);const cls=level(s.total)[1];
    const minS=open.length?Math.min(...open.map(c=>c.status)):4;const wo=workOrders[s.ward+":"+s.cat];const f=forecast(s.series);
    return `<tr class="${s.ward===selectedWard?"selrow":""}"><td><b>${esc(wardName(s.ward))}</b><br><span class="small muted">${esc(t("cat."+s.cat+".label"))}</span></td>
    <td><span class="pill ${cls}">${s.total}</span></td><td>${spark(s.series,130,30,true)}<div class="small muted">${esc(t("dash.next7",{last7:s.last7,prev7:s.prev7,n:f.next7}))}</div></td>
    <td class="num">${s.open}</td><td><span class="small"><b>${esc(deptOf(s.cat,s.ward))}</b><br>${esc(t("cat."+s.cat+".act"))}</span></td>
    <td>${open.length?`<span class="small muted">${esc(t("step."+minS))}${wo&&!wo.closed?" · "+wo.id:""}</span><br><button class="btn sm primary" data-k="${s.ward}:${s.cat}" type="button">${esc(t("admin.moveAll",{n:open.length,step:t("step."+Math.min(4,minS+1))}))}</button>`:`<span class="pill p-low">${esc(t("admin.allResolved"))}</span>`}</td></tr>`}).join("")||`<tr><td colspan="6" class="muted">${esc(t("admin.noClusters"))}</td></tr>`;
}
$("#d-queue").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b)return;const [w,c]=b.dataset.k.split(":");bulkAdvance(+w,c);renderDashboard()});
function renderFeed(){
  const ev=[];vis().forEach(c=>c.history.forEach(h=>ev.push({c,h})));ev.sort((a,b)=>b.h.t-a.h.t);
  $("#d-feed").innerHTML=ev.slice(0,8).map(({c,h})=>`<div><span class="pill ${h.esc?"p-high":stepPill(h.s)} nodot">${esc(h.esc?t("tl.escalated"):t("step."+h.s))}</span><span><span class="mono small">${c.ref}</span> · ${esc(t("cat."+c.cat+".label"))}, ${esc(WARDS[c.ward-1])}<br><span class="small muted">${noteText(h.note)}</span></span><span class="small muted">${fmtTime(h.t)}</span></div>`).join("");
  const u=underReported();
  $("#d-fair").innerHTML=u.length?`<div class="list">${u.map(x=>`<div>${ic("pin",18)}<span><b>${esc(wardName(x.w))}</b><br><span class="small muted">${esc(t("dash.rateMedian",{rate:x.rate.toFixed(1),med:x.med.toFixed(1),need:x.need}))}</span></span><button class="btn sm" data-fw="${x.w}" type="button">${esc(t("dash.view"))}</button></div>`).join("")}</div>`:`<p class="muted">${esc(t("dash.noStandout"))}</p>`;
}
$("#d-fair").addEventListener("click",e=>{const b=e.target.closest("[data-fw]");if(b){selectedWard=+b.dataset.fw;renderDashboard();$("#dmap").scrollIntoView({behavior:"smooth",block:"center"})}});
const isCommissioner=()=>!!(user&&user.role==="official"&&user.body==="nn"&&user.zone==="admin");
function renderStormSwitch(){const el=$("#d-storm");if(!el)return;
  if(!isCommissioner()){el.innerHTML="";return}
  el.innerHTML=`<div class="callout ${cycloneMode?"crit":""}" style="margin-bottom:8px"><div class="row between"><span><b>${esc(t("storm.switchTitle"))}</b><span class="small">${esc(cycloneMode?t("storm.on"):t("storm.off"))}</span></span><button class="btn sm ${cycloneMode?"":"primary"}" id="d-cyclone-toggle" type="button">${esc(cycloneMode?t("storm.turnOff"):t("storm.turnOn"))}</button></div></div>`}
$("#d-storm").addEventListener("click",async e=>{const b=e.target.closest("#d-cyclone-toggle");if(!b)return;
  b.disabled=true;
  try{const r=await fetch("/api/cyclone",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({on:!cycloneMode})});const j=await r.json().catch(()=>({}));
    if(!r.ok){toast(j.error||t("toast.cycloneFail"));return}
    cycloneMode=!!j.on;renderCyclone();renderDashboard();toast(cycloneMode?t("toast.cycloneOn"):t("toast.cycloneOff"))}
  catch(_){toast(t("toast.serverUnreachable"))}
  finally{b.disabled=false}});
/* One plain sentence with the two numbers that matter, instead of a row of four equal tiles. */
const summary=html=>`<p class="summary">${html}</p>`;
const areaWords=()=>{const u=user||{};if(u.role!=="official")return t("dash.areaYours");if(u.body==="gp")return `GP ${WARDS[((u.wards&&u.wards[0])||1)-1]}`;if(u.zone==="admin")return t("dash.areaAllBmc");const z={north:"North",southeast:"South-East",southwest:"South-West"}[u.zone];return z?t("dash.areaZone",{z}):t("dash.areaWards")};
function situationLine(rows){
  const open=rows.filter(c=>!c.resolved),em=open.filter(c=>c.emergency),od=open.filter(overdue);
  const byCat={};open.forEach(c=>byCat[c.cat]=(byCat[c.cat]||0)+1);
  const topK=Object.keys(byCat).sort((a,b)=>byCat[b]-byCat[a])[0];
  let topW=null,topN=0;if(topK)scopeW().forEach(w=>{const n=open.filter(c=>c.cat===topK&&c.ward===w).length;if(n>topN){topN=n;topW=w}});
  const mostly=topK&&topW?t("dash.sumMostly",{need:t("cat."+topK+".need").toLowerCase(),ward:esc(WARDS[topW-1])}):"";
  return `<b>${open.length}</b> ${t("dash.sumOpen",{area:areaWords()})} <span class="em">${em.length===1?t("dash.sumOneEmergency",{n:em.length}):t("dash.sumManyEmergency",{n:em.length})}</span>${od.length?`, <span class="due">${t("dash.sumDeadline",{n:od.length})}</span>`:""}${mostly}.`;
}
/* ---------- pre-monsoon hotspots ----------
   The spots that drew the most drainage or flooding complaints in the last 12 months. They are the ones
   to desilt and inspect before the rains, so the officer dashboard lists the top ten and pins them. */
const isDrainFlood=c=>c.cat==="drain"||(hazardOf(c.text)||{}).id==="flood";
function monsoonHotspots(){
  const byKey=new Map();
  vis().filter(c=>c.day<365&&isDrainFlood(c)).forEach(c=>{
    const spot=(c.spot||"").trim(),key=c.ward+"|"+spot.toLowerCase();
    let g=byKey.get(key);if(!g){g={ward:c.ward,spot:spot||wardName(c.ward),n:0,lat:c.lat,lng:c.lng,last:c.day};byKey.set(key,g)}
    g.n++;if(c.day<g.last){g.last=c.day;g.lat=c.lat;g.lng=c.lng}});
  return [...byKey.values()].sort((a,b)=>b.n-a.n||a.last-b.last).slice(0,10);
}
function renderMonsoon(){
  const el=$("#d-monsoon");if(!el)return;
  const hs=monsoonHotspots();el.hidden=!hs.length;if(!hs.length){el.innerHTML="";return}
  el.innerHTML=`<div class="monsoon-head"><div style="display:grid;gap:4px"><h3>${ic("alert",18)} ${esc(t("monsoon.title"))}</h3><p class="small muted">${esc(t("monsoon.sub"))}</p></div>
    <button class="btn sm" id="d-monsoon-print" type="button">${ic("print",16)} ${esc(t("monsoon.print"))}</button></div>
    <div class="tablewrap"><table id="t-monsoon"><thead><tr><th>${esc(t("monsoon.rank"))}</th><th>${esc(t("monsoon.spot"))}</th><th>${esc(t("monsoon.ward"))}</th><th>${esc(t("monsoon.count"))}</th></tr></thead>
    <tbody>${hs.map((h,i)=>`<tr data-hs="${h.ward}:${i}"><td>${i+1}</td><td><b>${esc(h.spot)}</b></td><td>${esc(wardName(h.ward))}</td><td class="num">${h.n}</td></tr>`).join("")}</tbody></table></div>
    <p class="small muted">${esc(t("monsoon.note"))}</p>`;
}
/* "Print list" fills the print area and prints only that, so the round sheet fits one page. */
function printMonsoon(){
  const hs=monsoonHotspots();if(!hs.length)return;
  const head=`<tr><th>${esc(t("monsoon.rank"))}</th><th>${esc(t("monsoon.spot"))}</th><th>${esc(t("monsoon.ward"))}</th><th>${esc(t("monsoon.count"))}</th></tr>`;
  $("#print-area").innerHTML=`<h1>${esc(t("monsoon.title"))}</h1><p class="sub">${esc(t("monsoon.sub"))}</p>
    <table><thead>${head}</thead><tbody>${hs.map((h,i)=>`<tr><td>${i+1}</td><td>${esc(h.spot)}</td><td>${esc(wardName(h.ward))}</td><td class="num">${h.n}</td></tr>`).join("")}</tbody></table>
    <p class="meta">${esc(t("monsoon.note"))} · CivicShield AI · ${esc(fmtTime(Date.now()))}</p>`;
  document.body.classList.add("print-monsoon");
  const done=()=>{document.body.classList.remove("print-monsoon");window.removeEventListener("afterprint",done)};
  window.addEventListener("afterprint",done);window.print();setTimeout(done,1500);
}
$("#d-monsoon").addEventListener("click",e=>{if(e.target.closest("#d-monsoon-print"))printMonsoon()});
function renderDashboard(){
  $("#d-kpis").innerHTML=summary(situationLine(vis()));
  $("#d-cats").innerHTML=[["all",t("dash.filterAll")],...Object.entries(CATS).map(([k])=>[k,t("cat."+k+".need")])].map(([k,l])=>`<button type="button" data-c="${k}" aria-pressed="${k===mapCat}">${esc(l)}</button>`).join("");
  const em=vis().filter(c=>c.emergency&&!c.resolved);
  $("#d-emerg").innerHTML=em.length?`<a class="ebanner" href="#admin">${ic("alert",20)}<span>${esc(t("dash.emBanner",{n:em.length,m:em.filter(overdue).length,h:emergH()}))}</span><span class="small">${esc(t("dash.emOpen"))}</span></a>`:"";
  renderStormSwitch();
  renderMap();renderWard();renderMonsoon();renderQueue();renderFeed();
}

/* ---------- ADMIN ---------- */
const aSel=new Set();
function fillSelect(id,opts){$(id).innerHTML=`<option value="">${esc(t("dash.filterAll"))}</option>`+opts.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join("")}
fillSelect("#a-ward",Array.from({length:12},(_,i)=>[i+1,wardName(i+1)]));
fillSelect("#a-cat",Object.entries(CATS).map(([k])=>[k,t("cat."+k+".label")]));
fillSelect("#a-status",[["open",t("admin.allOpen")],...STEPS.map((s,i)=>[i,t("step."+i)])]);
fillSelect("#a-source",SOURCES.map(([s])=>[s,s]));
$("#a-bulkstatus").innerHTML=STEPS.map((s,i)=>`<option value="${i}">${esc(t("step."+i))}</option>`).join("");
function filtered(){const q=$("#a-q").value.trim().toLowerCase(),w=$("#a-ward").value,c=$("#a-cat").value,s=$("#a-status").value,src=$("#a-source").value,od=$("#a-overdue").checked;
  return vis().filter(x=>(!w||x.ward===+w)&&(!c||x.cat===c)&&(!src||x.source===src)&&(!od||overdue(x))&&(s===""||(s==="open"?!x.resolved:x.status===+s))&&(!q||(x.ref+" "+x.text+" "+x.spot+" "+WARDS[x.ward-1]).toLowerCase().includes(q))).sort((a,b)=>(b.emergency&&!b.resolved)-(a.emergency&&!a.resolved)||b.t-a.t)}
function renderEmergency(){const em=vis().filter(c=>c.emergency&&!c.resolved).sort((a,b)=>a.t-b.t),down=vis().filter(c=>c.triage&&c.triage.moved==="down"&&!c.emergency&&!c.resolved);
  const why=c=>`<span class="small muted">${ic("ai",14)} ${esc(reasonText(c.triage&&c.triage.reason))} · ${c.triage&&c.triage.by==="officer"?esc(t("admin.byOfficer")):triageBy(c.triage?c.triage.by:"rules")}</span>`;
  $("#a-emerg").innerHTML=`<div class="row between"><h3>${esc(t("admin.emergencyQueue"))}</h3><span class="pill p-high nodot">${esc(t("admin.emergencyPill",{n:em.length,h:emergH()}))}${cycloneMode?esc(t("admin.cycloneSuffix")):""}</span></div>
  <p class="small muted">${esc(t("admin.emergencyHelp"))}</p>
  ${em.length?`<div class="elist">${em.map(c=>`<div class="eitem"><div><span class="mono small">${c.ref}</span> · <b>${esc(wardName(c.ward))}</b> · ${esc(t("cat."+c.cat+".label"))} ${c.triage&&c.triage.moved==="up"?`<span class="pill p-info nodot">${esc(t("admin.aiMoved"))}</span>`:""}${c.escalated?`<span class="pill p-high nodot">${esc(t("admin.escalatedZonal"))}</span>`:""}<p>“${esc(c.text)}”</p><span class="small">${ic("escalate",14)} ${esc(t("admin.routedTo",{office:hazardRoute(c.cat,c.text,c.ward)}))}</span>${why(c)}</div>
    <div class="eact">${dueHTML(c)}<span class="pill ${stepPill(c.status)}">${esc(t("step."+c.status))}</span>${c.status<3?`<button class="btn sm primary" data-em="${c.ref}" data-to="3" type="button">${esc(t("admin.crewSent"))}</button>`:""}<button class="btn sm" data-em="${c.ref}" data-to="4" type="button">${esc(t("admin.resolved"))}</button><button class="btn sm" data-em="${c.ref}" data-to="view" type="button">${esc(t("admin.details"))}</button></div></div>`).join("")}</div>`:`<p class="muted">${esc(t("admin.noEmerg"))}</p>`}
  ${down.length?`<details class="why"><summary>${esc(t("admin.downSummary",{n:down.length}))}</summary><div class="elist">${down.map(c=>`<div class="eitem"><div><span class="mono small">${c.ref}</span> · ${esc(wardName(c.ward))} · ${esc(t("cat."+c.cat+".label"))}<p>“${esc(c.text)}”</p>${why(c)}</div><div class="eact"><button class="btn sm" data-em="${c.ref}" data-to="up" type="button">${esc(t("admin.makeEmergency"))}</button></div></div>`).join("")}</div></details>`:""}`}
$("#a-emerg").addEventListener("click",async e=>{const b=e.target.closest("[data-em]");if(!b)return;const c=byRef(b.dataset.em);if(!c)return;const to=b.dataset.to;
  if(to==="view"){detailRef=c.ref;renderAdmin();$("#a-detail").scrollIntoView({behavior:"smooth",block:"start"});return}
  if(to==="up"){await patchStatus(c.ref,{emergency:true,triage:{by:"officer",reason:t("admin.reasonEmergUp"),moved:null},note:t("admin.noteEmergUp")});toast(t("toast.toEmergency",{ref:c.ref}))}
  else{const s=+to;
    // Proof-based closure: resolving needs an after photo, so open the detail panel at the proof control.
    if(s>=4&&!c.afterPhoto){detailRef=c.ref;renderAdmin();toast(t("proof.required"));const p=$("#a-proof-choose");if(p)p.scrollIntoView({behavior:"smooth",block:"center"});return}
    await patchStatus(c.ref,{status:s,note:s===3?t("admin.noteCrewSent"):t("admin.noteEmergResolved")});toast(t("toast.movedTo",{ref:c.ref,step:t("step."+s)}))}
  updateCounts();renderAdmin()});
function mergeStateHTML(){const st=aiMerge.state,n=aiMerge.split.size;
  const t0=st==="checking"||st==="idle"?`${ic("ai",14)} ${esc(t("admin.mergeIdle"))}`
    :st==="done"?`${ic("ai",14)} ${esc(t("admin.mergeDone",{groups:aiMerge.groups,extra:n?t("admin.mergeDoneExtra",{n}):t("admin.mergeDoneRest")}))}`
    :st==="rules"?`${ic("ai",14)} ${esc(t("admin.mergeRules",{groups:aiMerge.groups,extra:n?t("admin.mergeDoneExtra",{n}):t("admin.mergeDoneRest")}))}`
    :st==="unavailable"?`${ic("ai",14)} ${esc(t("admin.mergeUnavailable"))}`
    :`${ic("ai",14)} ${esc(t("admin.mergeFailed"))}`;
  return t0+(st==="done"||st==="rules"||st==="failed"?` <button class="linkbtn" id="a-recheck" type="button">${esc(t("admin.recheck"))}</button>`:"")}
/* Proof of fix: an officer attaches an "after" photo taken at the spot (within 50 m of the pin) and shares
   their device location; the server sends both photos to Claude for a before/after check and only then lets
   the complaint be marked Resolved. It closes once the citizen confirms, or 72 hours pass with no reply. */
const proofDraft={ref:null,photo:null,loc:null};
function syncProof(){
  if(proofDraft.ref!==detailRef)return;
  const thumb=$("#a-proof-thumb"),btn=$("#a-proof-submit"),msg=$("#a-proof-msg");
  if(thumb)thumb.innerHTML=proofDraft.photo?`<img src="${proofDraft.photo}" alt="${esc(t("admin.photoAlt"))}" style="border-radius:10px;max-height:160px;object-fit:cover;margin-top:8px">`:"";
  if(msg)msg.textContent=proofDraft.loc?`${proofDraft.loc.lat.toFixed(5)}, ${proofDraft.loc.lng.toFixed(5)}`:"";
  if(btn)btn.disabled=!(proofDraft.photo&&proofDraft.loc);
}
function renderAdmin(){
  const open=vis().filter(c=>!c.resolved);const sc={};const pri=c=>{const k=c.ward+":"+c.cat;if(!(k in sc))sc[k]=clusterScore(c.ward,c.cat).total;return sc[k]};
  if(aiMerge.state==="idle"&&user&&user.role==="official")setTimeout(verifyMerges,0);
  const iss=issuesOf(vis()),mergedN=iss.reduce((a,i)=>a+i.members.length-1,0);
  $("#a-kpis").innerHTML=summary(situationLine(vis())+(mergedN?` <span class="small">${esc(t("admin.dupMerged",{n:mergedN}))}</span>`:""));
  renderEmergency();
  const bySrc=SOURCES.map(([s])=>[s,vis().filter(c=>c.source===s).length]);const maxS=Math.max(...bySrc.map(x=>x[1]));
  const byWard=Array.from({length:12},(_,i)=>[wardName(i+1),vis().filter(c=>c.ward===i+1).length,vis().filter(c=>c.ward===i+1&&!c.resolved).length]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  $("#a-sources").innerHTML=`<span class="eyebrow">${esc(t("admin.byChannel"))}</span><div class="bars">${bySrc.map(([s,n])=>barRow(s,n,maxS)).join("")}</div><span class="eyebrow">${esc(t("admin.busiestWards"))}</span><div class="bars">${byWard.map(([w,n,o])=>barRow(w,n,byWard[0][1],t("admin.openSuffix",{n:o}))).join("")}</div>`;
  const groups=[];for(const w of scopeW())for(const c in CATS){const o=open.filter(x=>x.ward===w&&x.cat===c);if(o.length>=2)groups.push({w,c,o,score:pri(o[0])})}
  groups.sort((a,b)=>b.o.length-a.o.length||b.score-a.score);
  $("#a-groups").innerHTML=groups.length?groups.slice(0,5).map(g=>{const wo=workOrders[g.w+":"+g.c];const spots=[...new Set(g.o.map(x=>x.spot))];const rep=g.o.reduce((a,x)=>a+reporters(x),0);const minS=Math.min(...g.o.map(x=>x.status));
    return `<div class="group"><div class="row between"><b>${esc(wardName(g.w))} · ${esc(t("cat."+g.c+".label"))}</b><span class="pill ${level(g.score)[1]}">${esc(t("admin.openCount",{n:g.o.length,m:rep}))}</span></div>
    <span class="small muted">${esc(spots.slice(0,4).join(", "))}</span>
    <span class="small">${wo&&!wo.closed?esc(t("admin.workOrderTag",{id:wo.id})):""}${esc(t("admin.furthestBehind",{step:t("step."+minS)}))}</span>
    <div class="row"><button class="btn sm" data-g="${g.w}:${g.c}" data-act="next" type="button">${esc(t("admin.moveAllTo",{step:t("step."+Math.min(4,minS+1))}))}</button><button class="btn sm primary" data-g="${g.w}:${g.c}" data-act="resolve" type="button">${ic("check",16)} ${esc(t("admin.resolveAll",{n:g.o.length}))}</button></div></div>`}).join(""):`<p class="muted">${esc(t("admin.noRepeats"))}</p>`;
  const merge=$("#a-merge").checked,leadOf={};if(merge)iss.forEach(i=>i.members.forEach(m=>leadOf[m.ref]=i));
  let rows=filtered();if(merge){const inRows=new Set(rows.map(c=>c.ref));rows=rows.filter(c=>{const i=leadOf[c.ref];return !i||i.lead===c||!inRows.has(i.lead.ref)})}
  const grp=c=>merge&&leadOf[c.ref]&&leadOf[c.ref].members.length>1&&leadOf[c.ref].lead===c?leadOf[c.ref]:null;
  $("#a-count").textContent=merge?t("admin.issues",{n:rows.length,m:mergedN}):t("admin.complaints",{n:rows.length});
  $("#a-mergestate").innerHTML=merge?mergeStateHTML():"";
  $("#a-rows").innerHTML=rows.map(c=>`<tr class="${c.ref===detailRef?"selrow":""}" data-ref="${c.ref}"><td><input type="checkbox" data-sel="${c.ref}" ${aSel.has(c.ref)?"checked":""} aria-label="${esc(t("admin.selectOne",{ref:c.ref}))}"></td><td class="num">${c.ref}${c.escalated?` <span style="color:var(--crit)" title="${esc(t("tl.escalated"))}">▲</span>`:""}${c.emergency&&!c.resolved?`<br><span class="pill p-high nodot">${esc(t("admin.emergencyTag"))}</span>`:""}${grp(c)?`<br><span class="pill p-info nodot" title="${esc(t("admin.mergedTitle"))}">${esc(t("admin.mergedTag",{n:grp(c).members.length-1}))}</span>`:""}</td><td class="num small">${fmtTime(c.t)}</td><td>${esc(wardName(c.ward))}<br><span class="small muted">${esc(c.spot)}${c.photo?" · "+esc(t("admin.photoTag")):""}</span></td><td>${esc(t("cat."+c.cat+".label"))}</td><td class="small">${esc(c.source)}</td><td class="num">${grp(c)?grp(c).reports:reporters(c)}</td><td>${dueHTML(c)}</td><td><span class="pill ${stepPill(c.status)}">${esc(t("step."+c.status))}</span></td></tr>`).join("")||`<tr><td colspan="9" class="muted">${esc(t("admin.noMatch"))}</td></tr>`;
  $("#a-bulkn").textContent=aSel.size;$("#a-bulkapply").disabled=!aSel.size;
  let c=byRef(detailRef);if(!c){c=rows[0];detailRef=c?c.ref:null}
  const out=$("#a-detail");if(!c){out.innerHTML=`<p class="muted">${esc(t("admin.pick"))}</p>`;return}
  const openSame=vis().filter(x=>x.ward===c.ward&&x.cat===c.cat&&!x.resolved).length;
  const ci=merge&&!c.resolved?issueOf(c):null;
  const mergedHTML=ci&&ci.members.length>1?`<div class="dup"><b>${ic("users",18)} ${esc(t("admin.reportsMerged",{n:ci.members.length,m:ci.reports}))}</b>${ci.members.map(m=>`<div class="mrow"><span class="mono small">${m.ref}</span><span class="small">“${esc(m.text)}”</span>${m!==ci.lead?`<button class="linkbtn" data-split="${m.ref}" type="button">${esc(t("admin.splitOut"))}</button>`:`<span class="small muted">${esc(t("admin.firstReport"))}</span>`}<span class="small muted">${Math.round(distM(ci.lead.lat,ci.lead.lng,m.lat,m.lng))} m away · ${esc(m.source)}${m.lang?" · "+esc(m.lang):""} · ${fmtTime(m.t)}</span></div>`).join("")}<span class="small muted">${ic("ai",14)} ${esc(aiMerge.state==="done"?t("admin.groupChecked"):t("admin.groupedBy"))}${esc(t("admin.changingUpdates",{n:ci.members.length}))}</span></div>`:"";
  const emHTML=c.emergency&&!c.resolved?`<div class="callout crit"><b>${ic("alert",16)} ${esc(t("admin.emergencyCard",{h:emergH()}))}${cycloneMode?esc(t("admin.cycloneTag")):""}</b><span class="small">${esc(reasonText(c.triage&&c.triage.reason))}</span></div>`:c.triage&&c.triage.moved==="down"?`<div class="callout warn"><span class="small">${ic("ai",14)} ${esc(t("admin.movedDown",{reason:reasonText(c.triage.reason)}))}</span></div>`:"";
  if(proofDraft.ref!==c.ref){proofDraft.ref=c.ref;proofDraft.photo=null;proofDraft.loc=null}
  const proofHTML=`<div class="proof"><div class="row between"><b>${ic("camera",18)} ${esc(t("proof.title"))}</b>${c.afterPhoto?`<span class="pill ${verdictPill(c.afterCheck)} nodot">${esc(verdictLabel(c.afterCheck))}</span>`:`<span class="pill p-med nodot">${esc(t("proof.required"))}</span>`}</div>
    ${typeof c.afterPhoto==="string"?`<img src="${c.afterPhoto}" alt="${esc(t("admin.photoAlt"))}" style="border-radius:10px;max-height:180px;object-fit:cover">`:""}
    ${c.afterCheck?`<p class="small muted">${ic("ai",14)} ${esc(t("admin.checkedBy",{by:triageBy(c.afterCheck.by)}))}${c.afterCheck.note?" · "+esc(c.afterCheck.note):""}</p>`:""}
    ${c.resolved&&c.status===4?`<p class="small muted">${esc(t("proof.awaiting"))}</p>`:""}
    ${!c.resolved?`<p class="small muted">${esc(t("proof.help"))}</p>
      <input type="file" id="a-proof-photo" accept="image/*" hidden>
      <div class="row"><button class="btn sm" id="a-proof-choose" type="button">${ic("camera",16)} ${esc(t("proof.choose"))}</button><button class="btn sm" id="a-proof-loc" type="button">${ic("pin",16)} ${esc(t("proof.useLocation"))}</button></div>
      <div id="a-proof-thumb"></div><p class="small muted" id="a-proof-msg"></p>
      <button class="btn primary" id="a-proof-submit" type="button" disabled>${ic("check",18)} ${esc(t("proof.submit"))}</button>`:""}
  </div>`;
  out.innerHTML=`<div class="row between"><span class="eyebrow">${esc(t("admin.detailsEyebrow"))}</span><span class="pill ${stepPill(c.status)}">${esc(t("step."+c.status))}</span></div>
    <h3 class="mono">${c.ref}</h3><p>“${esc(c.text)}”</p>${c.summary&&c.lang&&c.lang!=="English"?`<p class="small muted">${ic("ai",14)} ${esc(t("admin.inEnglish"))} <b>${esc(c.summary)}</b></p>`:""}${emHTML}${mergedHTML}
    ${typeof c.photo==="string"?`<img src="${c.photo}" alt="${esc(t("admin.photoAlt"))}" style="border-radius:10px;max-height:200px;object-fit:cover">`:c.photo?`<span class="small muted">${ic("camera",16)} ${esc(t("admin.photoAttached"))}</span>`:""}
    ${c.photoCheck?`<p class="small"><span class="pill ${c.photoCheck.matches?"p-low":"p-med"} nodot">${esc(c.photoCheck.matches?t("admin.photoMatches"):t("admin.photoMismatch"))}</span> <span class="small muted">${ic("ai",14)} ${esc(c.photoCheck.note||"")} · ${esc(t("admin.checkedBy",{by:triageBy(c.photoCheck.by)}))}</span></p>`:""}
    ${proofHTML}
    <dl class="kv"><div><dt>${esc(t("admin.logged"))}</dt><dd>${fmtTime(c.t)}</dd></div><div><dt>${esc(t("admin.channelL"))}</dt><dd>${esc(c.source)}</dd></div><div><dt>${esc(t("admin.wardL"))}</dt><dd>${esc(wardName(c.ward))}</dd></div><div><dt>${esc(t("admin.locationL"))}</dt><dd>${esc(c.spot)}</dd></div><div><dt>${esc(t("admin.departmentL"))}</dt><dd>${deptOf(c.cat,c.ward)}</dd></div><div><dt>${esc(t("admin.targetL"))}</dt><dd>${dueHTML(c)}</dd></div><div><dt>${esc(t("admin.reporterL"))}</dt><dd class="mono small">${c.reporter}</dd></div><div><dt>${esc(t("admin.residentsL"))}</dt><dd>${reporters(c)}${c.wo?` · <span class="mono">${c.wo}</span>`:""}</dd></div></dl>
    ${openSame>=2&&!c.resolved?`<div class="callout warn"><span class="small">${esc(t("admin.openSame",{n:openSame,cat:t("cat."+c.cat+".label").toLowerCase()}))}</span><div><button class="btn sm primary" data-g="${c.ward}:${c.cat}" data-act="resolve" type="button">${esc(t("admin.resolveAll",{n:openSame}))}</button></div></div>`:""}
    <div class="row" style="align-items:end"><label class="f" for="a-dstatus" style="flex:1;min-width:150px">${esc(t("admin.changeStatus"))}<select id="a-dstatus">${STEPS.map((s,i)=>`<option value="${i}" ${i===c.status?"selected":""}>${esc(t("step."+i))}</option>`).join("")}</select></label><button class="btn primary" id="a-dapply" type="button">${esc(t("admin.update"))}</button></div>
    <div class="pinwrap"><span class="eyebrow">${esc(t("admin.pinned"))}</span><div class="pinmap" id="a-map"></div>${coordsHTML(c)}${c.lang?`<p class="small muted">${esc(t("admin.writtenIn",{lang:c.lang}))}</p>`:""}</div>
    <span class="eyebrow">${esc(t("admin.history"))}</span>${timeline(c)}`;
  pinMap("a-map",c);
}
["#a-q","#a-ward","#a-cat","#a-status","#a-source","#a-overdue","#a-merge"].forEach(id=>$(id).addEventListener("input",()=>{aSel.clear();$("#a-all").checked=false;renderAdmin()}));
$("#a-rows").addEventListener("click",e=>{const cb=e.target.closest("[data-sel]");if(cb){cb.checked?aSel.add(cb.dataset.sel):aSel.delete(cb.dataset.sel);$("#a-bulkn").textContent=aSel.size;$("#a-bulkapply").disabled=!aSel.size;return}
  const tr=e.target.closest("tr[data-ref]");if(tr){detailRef=tr.dataset.ref;renderAdmin()}});
$("#a-all").addEventListener("change",e=>{filtered().forEach(c=>e.target.checked?aSel.add(c.ref):aSel.delete(c.ref));renderAdmin()});
$("#a-bulkapply").addEventListener("click",async()=>{const s=+$("#a-bulkstatus").value;const refs=new Set();
  aSel.forEach(r=>{const c=byRef(r);const i=c&&$("#a-merge").checked&&!c.resolved?issueOf(c):null;(i?i.members.map(m=>m.ref):[r]).forEach(x=>refs.add(x))});
  const todo=[...refs].filter(r=>{const c=byRef(r);return c&&c.status!==s});
  await Promise.all(todo.map(r=>patchStatus(r,{status:s,note:t("stepNote."+s)+t("admin.bulkSuffix")})));
  aSel.clear();$("#a-all").checked=false;toast(t("toast.bulkMoved",{n:todo.length,step:t("step."+s)}));updateCounts();renderAdmin()});
function onGroup(e){const b=e.target.closest("button[data-g]");if(!b)return;const [w,c]=b.dataset.g.split(":");bulkAdvance(+w,c,b.dataset.act==="resolve"?4:undefined);renderAdmin()}
$("#a-groups").addEventListener("click",onGroup);
/* Proof of fix: choose/shrink an after photo, share the device location, then submit both to the server. */
async function submitProof(){
  const c=byRef(detailRef);if(!c)return;
  if(!proofDraft.photo)return toast(t("proof.required"));
  if(!proofDraft.loc)return toast(t("proof.needLoc"));
  const btn=$("#a-proof-submit");if(btn){btn.disabled=true;btn.innerHTML=ic("check",18)+esc(t("proof.locating"))}
  const restore=()=>{const b=$("#a-proof-submit");if(b){b.disabled=false;b.innerHTML=ic("check",18)+esc(t("proof.submit"))}};
  try{const res=await fetch(`/api/complaints/${encodeURIComponent(c.ref)}/proof`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({photo:proofDraft.photo,lat:proofDraft.loc.lat,lng:proofDraft.loc.lng})});
    if(!res.ok){const b=await res.json().catch(()=>({}));toast(b.error||t("proof.failed"));restore();return}
    const updated=await res.json();const i=complaints.findIndex(x=>x.ref===c.ref);if(i>=0)complaints[i]=updated;else complaints.push(updated);
    proofDraft.photo=null;proofDraft.loc=null;toast(t("proof.uploaded"));updateCounts();renderAdmin()}
  catch(_){toast(t("proof.failed"));restore()}}
$("#a-detail").addEventListener("change",e=>{if(e.target.id!=="a-proof-photo")return;const f=e.target.files[0];if(!f)return;
  if(!f.type.startsWith("image/")){toast(t("report.photoErr"));return}
  if(f.size>PHOTO_MAX_MB*1024*1024){toast(t("report.photoTooBig",{mb:PHOTO_MAX_MB}));e.target.value="";return}
  shrinkPhoto(f).then(r=>{proofDraft.photo=r.data;syncProof()}).catch(()=>{const r=new FileReader();r.onload=()=>{proofDraft.photo=r.result;syncProof()};r.readAsDataURL(f)})});
$("#a-detail").addEventListener("click",async e=>{const sp=e.target.closest("[data-split]");if(sp){manualSplit.add(sp.dataset.split);toast(t("toast.splitOut",{ref:sp.dataset.split}));renderAdmin();return}
  if(e.target.closest("#a-proof-choose")){$("#a-proof-photo").click();return}
  if(e.target.closest("#a-proof-loc")){const b=e.target.closest("#a-proof-loc");
    if(!navigator.geolocation){toast(t("report.noLocation"));return}
    b.disabled=true;const was=b.innerHTML;b.innerHTML=ic("pin",16)+esc(t("proof.locating"));
    navigator.geolocation.getCurrentPosition(p=>{b.disabled=false;b.innerHTML=was;proofDraft.loc={lat:p.coords.latitude,lng:p.coords.longitude};syncProof()},
      ()=>{b.disabled=false;b.innerHTML=was;toast(t("report.noGeo"))},{enableHighAccuracy:true,timeout:10000});return}
  if(e.target.closest("#a-proof-submit")){await submitProof();return}
  if(e.target.closest("#a-dapply")){const c=byRef(detailRef);const s=+$("#a-dstatus").value;if(!c){renderAdmin();return}
    const i=$("#a-merge").checked&&!c.resolved?issueOf(c):null,list=i?i.members:[c];
    // Proof-based closure: resolve/confirm needs an after photo, so send the officer to the proof panel.
    if(s>=4&&list.some(x=>!x.afterPhoto)){toast(t("proof.required"));const p=$("#a-proof-choose");if(p)p.scrollIntoView({behavior:"smooth",block:"center"});return}
    const todo=list.filter(x=>x.status!==s);
    await Promise.all(todo.map(x=>patchStatus(x.ref,{status:s,note:t("stepNote."+s)+t("admin.updatedSuffix",{extra:list.length>1?t("admin.mergedReportsCount",{n:list.length}):""})})));
    if(todo.length)toast(list.length>1?t("toast.mergedMoved",{n:todo.length,step:t("step."+s)}):t("toast.movedTo",{ref:c.ref,step:t("step."+s)}));updateCounts();renderAdmin();return}onGroup(e)});
$("#a-mergestate").addEventListener("click",e=>{if(e.target.closest("#a-recheck")){aiMerge.state="idle";aiMerge.split.clear();verifyMerges()}});

/* ---------- DEPARTMENTS ---------- */
function renderDepts(){
  const rowsD=Object.entries(CATS).map(([k,C])=>{const list=vis().filter(c=>c.cat===k);const res=list.filter(c=>c.resolved&&resolvedAt(c));const rated=list.filter(c=>c.rating);
    return{k,C,open:list.filter(c=>!c.resolved).length,res:res.length,avg:res.length?res.reduce((a,c)=>a+(resolvedAt(c)-c.t),0)/res.length:0,within:res.length?Math.round(res.filter(c=>resolvedAt(c)<=due(c)).length/res.length*100):null,od:list.filter(overdue).length,rating:rated.length?rated.reduce((a,c)=>a+c.rating,0)/rated.length:null,nr:rated.length}});
  const allRes=vis().filter(c=>c.resolved&&resolvedAt(c));const within=allRes.length?Math.round(allRes.filter(c=>resolvedAt(c)<=due(c)).length/allRes.length*100):0;
  const rated=vis().filter(c=>c.rating);const avgR=rated.length?rated.reduce((a,c)=>a+c.rating,0)/rated.length:null;const escN=vis().filter(c=>c.escalated).length;
  $("#p-kpis").innerHTML=summary(`<b>${allRes.length}</b> ${t("depts.sumLine",{pct:`<b>${within}%</b>`})} ${escN?t("depts.sumOpenEsc",{n:escN}):t("depts.sumNoEsc")} · ${t("depts.sumRating",{r:avgR?avgR.toFixed(1)+" / 5":t("depts.sumNoRating")})}.`);
  const best=[...rowsD].filter(r=>r.within!==null).sort((a,b)=>b.within-a.within)[0];
  $("#p-rows").innerHTML=rowsD.map(r=>`<tr><td><b>${deptOf(r.k,scopeW()[0])}</b><br><span class="small muted">${esc(t("cat."+r.k+".label"))} · ${esc(t("depts.target",{d:fmtDur(r.C.sla*HR)}))}</span></td><td class="num">${r.open}</td><td class="num">${r.res}</td><td class="num">${r.res?fmtDur(r.avg):"–"}</td>
    <td>${r.within===null?"–":`<div class="barrow" style="grid-template-columns:minmax(0,1fr) auto"><span class="track"><i style="width:${r.within}%;background:${r.within>=80?"var(--ok)":r.within>=60?"var(--warn)":"var(--crit)"}"></i></span><span class="mono small">${r.within}%</span></div>`}</td>
    <td>${r.od?`<span class="pill p-high">${r.od}</span>`:`<span class="pill p-low">0</span>`}</td><td>${r.rating?`<span class="mono">${r.rating.toFixed(1)}</span> <span class="small muted">★ · ${r.nr}</span>`:"–"}${best&&best.k===r.k?` <span class="pill p-info nodot">${esc(t("depts.bestOnTime"))}</span>`:""}</td></tr>`).join("");
  const escs=vis().filter(c=>c.escalated&&!c.resolved).sort((a,b)=>a.t-b.t);
  $("#p-esc").innerHTML=escs.length?escs.slice(0,8).map(c=>`<div><span class="pill p-high nodot">${esc(t("depts.late",{d:fmtDur(Date.now()-due(c))}))}</span><span><span class="mono small">${c.ref}</span> · ${esc(t("cat."+c.cat+".label"))}, ${esc(WARDS[c.ward-1])}<br><span class="small muted">${esc(t("step."+c.status))} · ${deptOf(c.cat,c.ward)}</span></span><button class="btn sm" data-open="${c.ref}" type="button">${esc(t("depts.open"))}</button></div>`).join(""):`<p class="muted">${esc(t("depts.noEscalations"))}</p>`;
  const dist=[5,4,3,2,1].map(n=>[n,rated.filter(c=>c.rating===n).length]);const maxD=Math.max(1,...dist.map(d=>d[1]));
  $("#p-ratings").innerHTML=`<div class="bars">${dist.map(([n,k])=>barRow(t("depts.stars",{n}),k,maxD)).join("")}</div><p class="small muted">${esc(t("depts.ratingsNote"))}</p>`;
}
$("#p-esc").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b){detailRef=b.dataset.open;go("admin")}});

/* ---------- routing ---------- */
function render(){({home:renderHome,report:renderReport,track:renderTrack,schemes:renderSchemes,dashboard:renderDashboard,admin:renderAdmin,depts:renderDepts})[view]()}
function go(v){if(!user)return;if(!VIEWS[v]||VIEWS[v][1]!==roleGroup())v=roleGroup()==="gov"?"dashboard":"home";view=v;Object.keys(VIEWS).forEach(k=>$("#v-"+k).hidden=k!==v);markNav();render();try{history.replaceState(null,"","#"+v)}catch(_){}window.scrollTo({top:0})}
document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(!a)return;e.preventDefault();if(a.dataset.ward)selectedWard=+a.dataset.ward;if(a.dataset.ref)trackRef=a.dataset.ref;$("#notif").hidden=true;go(a.getAttribute("href").slice(1))});

renderShell();updateBell();
/* Restore an existing session (signed httpOnly cookie) on reload, so a refresh keeps you signed in. */
(async()=>{
  try{
    const r=await fetch("/api/session",{cache:"no-store"});
    if(r.ok){const p=await r.json();if(p&&p.role)await enterApp(p);return}
    if(navigator.onLine)return;
  }catch(_){if(navigator.onLine)return}
  if(!window.CivicPWA)return;
  try{const saved=await window.CivicPWA.restoreProfile();if(saved&&saved.role)await enterApp(saved,{offlineRestore:true})}catch(_){}
})();
})();
