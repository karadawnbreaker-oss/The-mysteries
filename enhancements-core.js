// Navigation metadata and artwork. All case research remains in its original files.
const CASE_META={
 mh370:{topic:'disappearances',aliases:'flight aircraft malaysia boeing indian ocean plane'},dag:{topic:'disappearances',aliases:'plane crash un united nations congo ndola'},ayotzinapa:{topic:'history',aliases:'mexico 43 students iguala human rights'},jfk:{topic:'history',aliases:'kennedy dallas president assassination conspiracy'},voynich:{topic:'documents',aliases:'book manuscript yale cipher writing'},mel:{topic:'legends',aliases:'bottomless hole pit art bell washington'},bermuda:{topic:'disappearances',aliases:'flight 19 ocean ships triangle florida'},bigfoot:{topic:'legends',aliases:'sasquatch cryptid animal yeti ape'},skinwalker:{topic:'legends',aliases:'ranch utah ufo paranormal'},amityville:{topic:'legends',aliases:'haunting ghost house lutz new york'},taos:{topic:'natural',aliases:'hum sound new mexico tinnitus acoustic'},hessdalen:{topic:'natural',aliases:'norway lights plasma valley'},dyatlov:{topic:'history',aliases:'hikers russia urals mountain avalanche'},wow:{topic:'natural',aliases:'signal radio telescope aliens big ear space ohio'},dancing:{topic:'history',aliases:'dancing plague france strasbourg historical 1518'},area51:{topic:'secret',aliases:'area 51 groom lake nevada secret base ufo alien bob lazars s4 element 115 moscovium stealth u2 f117 moon landing'},denver:{topic:'secret',aliases:'denver airport dia den blucifer blue mustang murals tunnels freemason new world order baggage capstone lizard people'}
};
/* --- Cases added November 2026 --- */
Object.assign(CASE_META,{
 somerton:{topic:'history',aliases:'adelaide beach unknown man tamam shud rubaiyat code dna australia'},
 cooper:{topic:'disappearances',aliases:'db cooper hijack skyjack parachute boeing 727 ransom oregon washington fbi'},
 earhart:{topic:'disappearances',aliases:'amelia earhart noonan howland island nikumaroro tighar aviator pacific'},
 flannan:{topic:'disappearances',aliases:'flannan isles lighthouse keepers scotland hebrides wave eilean mor'},
 bloop:{topic:'natural',aliases:'bloop ocean sound hydrophone noaa icequake iceberg underwater'},
 kryptos:{topic:'documents',aliases:'kryptos cia sanborn sculpture cipher obkr k4 langley code'},
 zodiac:{topic:'documents',aliases:'zodiac killer 340 cipher san francisco oranchak symbols serial'},
 windsorhum:{topic:'natural',aliases:'windsor hum zug island steel blast furnace detroit novak noise'},
 marfa:{topic:'natural',aliases:'marfa lights texas desert headlights mirage orbs'},
 maxheadroom:{topic:'history',aliases:'max headroom chicago wgn wttw hijack broadcast 1987 intrusion'},
 otzi:{topic:'history',aliases:'otzi iceman mummmmy alps glacier arrow copper age bolzano'},
 moai:{topic:'history',aliases:'moai easter island rapa nui statues walking lipo hunt'},
 shagharbour:{topic:'secret',aliases:'shag harbour nova scotia ufo crash navy divers canada 1967'},
 enfield:{topic:'legends',aliases:'enfield poltergeist haunting green street ghost girls london'},
 nazca:{topic:'history',aliases:'nazca lines peru geoglyphs ai figures desert sakai'}
});
const NEW_CLAIMS=[
 ['The Somerton Man’s identity is still a mystery.','It was solved in 2022: DNA from hairs in his death mask led genetic genealogists to Carl “Charles” Webb, a Melbourne instrument maker. How he died is still unknown.'],
 ['D.B. Cooper was definitely caught or identified.','No. The FBI stopped actively investigating in 2016 and no suspect has ever been confirmed. About $5,800 of the ransom money was found, nothing else.'],
 ['Amelia Earhart’s plane has been found.','No wreckage has ever been confirmed. The Nikumaroro objects are 1930s rubbish from a settled island; the 2024 sonar “aircraft” was probably a rock formation.'],
 ['The Flannan Isles keepers vanished for supernatural reasons.','The official inquiry blamed an exceptional wave that tore away equipment 35 m above the sea. The “crying logbook” details were invented by later writers.'],
 ['The Bloop was an unknown giant sea creature.','NOAA matched it to Antarctic icequakes — icebergs cracking. The animal version came from audio played 16 times too fast.'],
 ['The Kryptos code is fully public and solved.','K4’s plaintext was confirmed in 2025, but the finders kept it private and the artist sealed his papers. The encoding method is not public either.'],
 ['Solving the Zodiac’s 340 cipher identified the killer.','The message taunts and confesses nothing useful. The FBI confirmed the decryption, but the murder case remains open.'],
 ['The Windsor Hum was a secret military project.','The 2021 final report blamed the blast furnaces at Zug Island. The hum stopped when U.S. Steel shut them down in 2020.'],
 ['The Marfa Lights are alien or supernatural.','Two university field studies matched most sightings to car headlights bent by hot air. A small number of lights remain unexplained.'],
 ['The Max Headroom hijacker was proven to be a known person.','No one was ever charged. The 2010 online claim named people without evidence and has never been verified.'],
 ['Ötzi the Iceman froze to death in a storm.','A CT scan in 2001 found a flint arrowhead in his shoulder. He bled to death from an arrow wound — the oldest known murder with a body.'],
 ['The Easter Island statues were moved only by log rollers.','The leading idea is that they were “walked” upright with ropes. Two experiments support it; other methods may also have been used.'],
 ['The Shag Harbour crash was proven to be an alien craft.','Canadian military documents log it as unidentified and rule out known objects — but no debris was ever found. Unexplained is not alien.'],
 ['The Enfield poltergeist was proven real by investigators.','Investigator Anita Gregory concluded the girls staged incidents, and Janet admitted cheating “about two percent of the time”. No ghost has ever been measured.'],
 ['The Nazca lines are landing strips for aliens.','They are shallow scrapes in gravel made with simple tools. AI surveys have now confirmed 893 figurative geoglyphs — mostly people and llamas.']
];
const CASE_VISUALS={
 voynich:{file:'assets/voynich.jpg',alt:'An unfolded illustrated Voynich manuscript page with botanical drawings and unfamiliar script.',caption:'A botanical section of the Voynich manuscript, held at Yale’s Beinecke Library. The meaning of its script remains undeciphered.',credit:'Beinecke Rare Book & Manuscript Library / Wikimedia Commons. Public-domain reproduction; resized.',url:'https://commons.wikimedia.org/wiki/File:Voynich_Manuscript_(178).jpg'},
 jfk:{file:'assets/jfk.jpg',alt:'Presidential motorcade on a Dallas street on 22 November 1963.',caption:'The presidential motorcade on Main Street, Dallas, 22 November 1963. This photograph precedes the assassination.',credit:'Cecil Stoughton / John F. Kennedy Presidential Library / Wikimedia Commons. U.S. federal government work, public domain; resized.',url:'https://commons.wikimedia.org/wiki/File:Motorcade_on_Main.jpg'},
 wow:{file:'assets/wow.jpg',alt:'A copy of the radio signal computer printout, with Wow handwritten beside circled characters.',caption:'A later scan of a colour copy of the Big Ear printout, annotated “Wow!” The source of the 1977 signal remains unknown.',credit:'Big Ear Radio Observatory and NAAPO / Wikimedia Commons. Public-domain factual printout as described on the source page; resized.',url:'https://commons.wikimedia.org/wiki/File:Wow_signal.jpg'},
 dancing:{file:'assets/dancing.jpg',alt:'A historical woodcut view of Strasbourg published in 1493.',caption:'A 1493 woodcut view of Strasbourg, created before the 1518 outbreak. It shows the city, not the dancing event.',credit:'Michel Wolgemut and Wilhelm Pleydenwurff, Nuremberg Chronicle / Wikimedia Commons. Public-domain reproduction; resized.',url:"https://commons.wikimedia.org/wiki/File:Strasbourg,_woodcut_from_Schedel's_Weltchronik_(1493),_compressed.jpg"},
};


let caseProgress={};let progressStorageOK=true;
try{let p=JSON.parse(localStorage.getItem('unresolved-progress-v1')||'{}');if(p&&typeof p==='object')caseProgress=p}catch(e){progressStorageOK=false}
function storeProgress(){try{localStorage.setItem('unresolved-progress-v1',JSON.stringify(caseProgress));progressStorageOK=true}catch(e){progressStorageOK=false}updateProgress()}
function progressLabel(id){let p=caseProgress[id]||{};return p.reviewed?'REVIEWED':p.visited?'VISITED':'NOT VISITED'}
function updateProgress(){let visited=CASES.filter(c=>caseProgress[c.id]?.visited).length,reviewed=CASES.filter(c=>caseProgress[c.id]?.reviewed).length;let el=document.getElementById('progress-summary');if(el)el.textContent=visited+' of '+CASES.length+' visited · '+reviewed+' reviewed'+(progressStorageOK?' · saved on this device':' · session only (storage unavailable)')}
function openCase(i){if(!Number.isInteger(i)||!CASES[i])return;selected=i;activeTab='evidence';slideIndex=0;caseProgress[CASES[i].id]={...(caseProgress[CASES[i].id]||{}),visited:true};storeProgress();renderNav();renderDossier();document.getElementById('dossier').scrollIntoView({behavior:(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)?'auto':'smooth'});}
function visualHTML(c){let v=CASE_VISUALS[c.id];if(!v)return '';const isIll=v.kind==='illustration';const label=isIll?'ARTIST’S ILLUSTRATION':'FROM THE ARCHIVE';const credit=isIll?'Original illustration made for this casebook — not a photograph. It shows the setting or subject, not the event itself.':v.credit;const link=isIll?'':' <a href="'+v.url+'" target="_blank" rel="noopener">IMAGE SOURCE &amp; RIGHTS ↗</a>';return `<figure class="archive-visual${isIll?' is-illustration':''}"><div class="archive-image"><img src="${v.file}" alt="${v.alt}" loading="lazy"></div><figcaption><span>${label} / ${c.no}</span><p>${v.caption}</p><small>${credit}</small>${link}</figcaption></figure>`}
function matchesFilters(c){let term=document.getElementById('case-search').value.trim().toLowerCase();let topic=document.getElementById('case-topic').value,period=document.getElementById('case-period').value,status=document.getElementById('case-status').value;let m=CASE_META[c.id]||{};let text=[c.title,c.short,c.region,c.year,c.kind,c.status,c.summary,m.aliases,...c.facts.flatMap(f=>[f[0],f[1]])].join(' ').toLowerCase();let yr=c.id==='voynich'?1404:parseInt(c.year,10);let location=document.getElementById('case-location').value;return (!location||c.region===location)&& (!term||term.split(/\s+/).every(t=>text.includes(t)))&&(!topic||m.topic===topic)&&(!period||(period==='before1900'?yr<1900:period==='1900-49'?yr>=1900&&yr<=1949:period==='1950-99'?yr>=1950&&yr<=1999:yr>=2000))&&(!status||c.status===status)}
