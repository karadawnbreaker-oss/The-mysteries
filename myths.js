/* MYTH LAB — beliefs that science has settled as unsupported.
   These are deliberately NOT in CASES: the case files are open questions.
   These five are stories people still believe that testing has already answered. */

const MYTHS=[
{
 id:'astrology',no:'M1',short:'ASTROLOGY',symbol:'zodiac',
 title:'Astrology',sub: 'Your birth chart decides your personality and future',
 badge:'SETTLED · TESTED AND NOT SUPPORTED',claim:'The position of the Sun, Moon and planets at the moment you were born shapes your personality, your love life and your luck.',
 lead:'It is one of the oldest belief systems on Earth, and about one in four Americans says they believe it. But when astrologers were tested blind — with no way to guess — they could not match charts to people.',
 why:[
  ['It describes everyone a little','Read any horoscope and almost every line sounds like you: “you are kind but private”, “you sometimes doubt yourself”. In 1949 psychologist Bertram Forer gave 39 students the exact same personality paragraph — taken mostly from an astrology book. They rated it 4.26 out of 5 for accuracy. This is now called the Barnum effect.'],
  ['You remember the hits','When a horoscope “comes true” you notice and tell people. The other 29 days you forget. That is confirmation bias, and it works on everybody.'],
  ['It is a social ritual','Pew found most people consult astrology “just for fun” — only about 1 in 10 says they do it for real guidance. Sharing signs is often a way of talking about yourself, not a prediction.']
 ],
 tests:[
  ['The double-blind test (Nature, 1985)','Physicist Shawn Carlson tested 28 professional astrologers. Each was given a birth chart with no name and three personality profiles — one real, two decoys. If astrology works they should pick the right one about half the time. They picked it about one time in three: exactly what random guessing gives.'],
  ['The sky has moved on','Earth’s axis wobbles slowly — one full circle every ~26,000 years. Since the zodiac was fixed around 2,000 years ago, the Sun now sits in a different constellation on your birthday. Most “Aries” birthdays are spent with the Sun in front of Pisces.'],
  ['There is a 13th constellation','The Sun passes through 13 constellations, not 12. The extra one, Ophiuchus, is real — the Sun spends 18 days in it every year. Astrology keeps 12 because the system was built on a tidy 12-month calendar, not on the sky as it is.'],
  ['No mechanism exists','No known force makes a planet millions of kilometres away influence a newborn’s character. Gravity from Mars on a baby is weaker than the gravity of the doctor standing beside it.']
 ],
 believers:'Pew Research Center, Oct 2024 (9,593 U.S. adults): 27% believe in astrology; 28% consult a horoscope at least once a year. Belief is unchanged since 2017 (29%).',
 science:'What is real: the seasons, precession and the constellations themselves are real astronomy. Astrology borrows their names but makes claims astronomy cannot support.',
 lesson:'A description that fits everyone tells you nothing about you.',
 sources:[['Nature','Carlson, “A double-blind test of astrology” (1985)','https://www.nature.com/articles/318419a0'],['Pew Research','30% of Americans consult astrology, tarot or fortune tellers (2025)','https://www.pewresearch.org/religion/2025/05/21/3-in-10-americans-consult-astrology-tarot-cards-or-fortune-tellers/'],['Wikipedia','The zodiac, precession and the 13th constellation','https://en.wikipedia.org/wiki/Zodiac']]
},
{
 id:'fullmoon',no:'M2',short:'FULL MOON',symbol:'moon',
 title:'The full moon effect',sub:'Full moons make people strange, crazy or unlucky',
 badge:'SETTLED · NO EFFECT FOUND',claim:'Full moons cause madness, crime, hospital chaos, births and strange behaviour — the word “lunatic” comes from luna, the Moon.',
 lead:'It feels obviously true. The Moon moves oceans, and something visible changes in the sky once a month. But when researchers pooled decades of data, the effect vanished.',
 why:[
  ['You only notice the strange nights','On a full moon an odd thing happens and you remember it forever. On the other 25 nights, the same odd things happen and you never connect them. Psychologists call it illusory correlation.'],
  ['It is a great story','Films, police stories and jokes all repeat “must be a full moon”. After hearing it a hundred times, it feels like common knowledge.'],
  ['One real thing is true','A 2021 study of communities in Argentina found people sleep slightly less and go to bed later in the nights before a full moon — probably because moonlight is bright. Less sleep is real; madness is not.']
 ],
 tests:[
  ['37 studies pooled (1985)','Psychologists Rotton and Kelly combined 37 separate studies of moon phase against mental-hospital admissions, crisis calls, suicides, homicides and other crime. Moon phase explained at most 1% of the difference — essentially nothing.'],
  ['Births say no','Large studies of millions of births find no peak at the full moon. If the Moon pulled on bodies, births would cluster. They do not.'],
  ['The traffic study that collapsed','One famous study found more accidents on full-moon nights. Then someone noticed full moons in that period happened to fall on weekends, when more people drive. Remove the weekend effect and the finding vanished.'],
  ['Behaviour, not tides','The Moon’s gravity shapes open oceans. A human body is mostly water but it is enclosed and tiny — the tidal difference across your body is far smaller than everyday forces like a passing lorry.']
 ],
 believers:'Surveys regularly find roughly 40–50% of people say the full moon affects behaviour. Police forces in several countries have added patrols on full-moon nights based on the belief.',
 science:'What is real: the Moon causes tides, moonlight changes sleep a little, and the lunar cycle is genuinely useful for calendars and fishing. None of that reaches the level of “makes people crazy”.',
 lesson:'“After this, therefore caused by this” is the oldest mistake in the book.',
 sources:[['Psychological Bulletin','Rotton & Kelly, “Much ado about the full moon” (1985)','https://doi.org/10.1037/0033-2909.97.2.286'],['Scientific American','Lunacy and the full moon — how the myth survives','https://www.scientificamerican.com/article/lunacy-and-the-full-moon/'],['CMAJ','“Bad moon rising” review (2005)','https://www.cmaj.ca/content/173/12/1498']]
},
{
 id:'palmistry',no:'M3',short:'PALMISTRY',symbol:'palm',
 title:'Reading palms',sub:'The lines on your hand predict your life and death',
 badge:'SETTLED · NO PREDICTIVE VALUE',claim:'The “life line”, “heart line” and “head line” on your palm reveal how long you will live, who you will love and what kind of person you are.',
 lead:'You can see the lines. That is the trick — real features, real differences between people, and a story attached that no test has ever supported.',
 why:[
  ['The lines really exist','They are not random scratches: they are flexion creases, folds where your skin bends so your hand can close. That makes palmistry feel anatomical and scientific.'],
  ['Readings are written to fit','Palm readings use the same trick as horoscopes: broad, flattering statements you can apply to yourself. Different palmists reading the same hand often give contradictory readings, and both feel accurate.'],
  ['Hands do carry real information','A labourer’s hands may be calloused, and a single deep crease across the palm is genuinely linked to some genetic conditions. Those are medical observations about the body — not predictions about your future.']
 ],
 tests:[
  ['Formed before you are born','Studies of fetal hands show the main creases are present by about the 13th week of pregnancy — often before the fetus moves its fingers. They cannot record your thoughts or decisions, because nothing has happened yet.'],
  ['No study has passed','Decades of testing have found no controlled study in which palm lines predict personality, health or lifespan. Psychologist James Herbert of Drexel University: “There is scientifically no evidence whatsoever to support the claims about palmistry.”'],
  ['The “life line” myth','A short life line does not mean a short life. Careful palmists themselves say it never did. Length of the crease depends on how your hand folds in the womb and on your skin, not on your lifespan.'],
  ['Identical twins differ','Even identical twins have different fine palm prints, because the small creases form partly at random. A system that predicted destiny from the palm would have to explain why one twin’s fate differs.']
 ],
 believers:'Palmistry is offered at fairs, in apps and online. Unlike astrology, it is rarely polled — a sign that many treat it as entertainment rather than belief.',
 science:'What is real: dermatoglyphics — the study of palm and fingerprint ridges — is a genuine science used in forensics and in some genetic diagnoses. It says nothing about your future.',
 lesson:'A real feature plus a fake meaning still equals a fake claim.',
 sources:[['ScienceABC','Why we have lines on our palms (embryology)','https://www.scienceabc.com/humans/why-do-we-have-lines-on-our-palms'],['PhillyVoice','Why people believe palmistry — illusory correlation','https://www.phillyvoice.com/palm-readings-how-pseudo-science/']]
},
{
 id:'dowsing',no:'M4',short:'DOWSING',symbol:'rod',
 title:'Dowsing for water',sub:'A stick twitches and finds hidden water or treasure',
 badge:'SETTLED · FAILS CONTROLLED TESTS',claim:'Holding a forked stick or two rods, a gifted person can feel hidden water, pipes, graves or treasure underground — the rod dips when they walk over it.',
 lead:'This is the best-tested “gift” in history. Governments have paid for serious trials. When the target is hidden and the test is blind, dowsers do exactly as well as guessing.',
 why:[
  ['Your hand moves the rod','The rod does not move by itself. Tiny unconscious muscle movements — the ideomotor effect — tilt it. You feel a pull; in reality your own expectation moved it. French chemist Chevreul showed in the 1800s that a pendulum swings the way you expect it to, and stops doing so when you cannot see it.'],
  ['Water is everywhere','In most inhabited places groundwater is widespread. A well dug almost anywhere finds some. Dowsers also read the land: plants, slopes and ditches hint where water collects.'],
  ['Field “success” is not a test','Dowsing companies report high success in the field. But nobody counts the dry holes, and a driller choosing a sensible spot will also succeed. Only blind trials can separate the skill from the guess.']
 ],
 tests:[
  ['The Munich barn experiments','Germany funded a two-year trial (1987–88). About 500 dowsers were screened; the best 43 walked a line above a barn floor while water ran through a pipe moved to a random spot each time. Across 843 double-blind trials, results were no better than chance. A re-analysis in 1999 found the few “hits” could not be repeated.'],
  ['Kassel, 1991','Thirty dowsers agreed the test was fair, predicted near-perfect scores, and were tested over buried pipes with randomly switched water. They scored at chance.'],
  ['The US Geological Survey, 1917','After a flood of claims, hydrologist Arthur Ellis reviewed the whole history and found no reliable evidence. The Survey advised the public not to pay for a “water witch” — and still does.'],
  ['The drilling industry agrees','The National Ground Water Association, the professional body for well drillers, states that controlled evidence shows dowsing has no scientific merit.']
 ],
 believers:'Dowsing is still sold for well-siting, lost pipes and even “ghost hunting”. The USGS has received dowsing queries for over a century.',
 science:'What is real: groundwater science, geology and hydrological surveys genuinely locate water — with instruments, maps and test drilling, not twitching sticks.',
 lesson:'If a power only works when nobody is checking, it is not a power.',
 sources:[['Skeptical Inquirer','Enright, “Testing dowsing: the failure of the Munich experiments”','https://skepticalinquirer.org/1999/01/testing-dowsing-the-failure-of-the-munich-experiments/'],['USGS','Ellis, “The Divining Rod” (Water-Supply Paper 416, 1917)','https://pubs.usgs.gov/wsp/0416/report.pdf'],['Wikipedia','Dowsing: history and controlled tests','https://en.wikipedia.org/wiki/Dowsing']]
},
{
 id:'ouija',no:'M5',short:'OUIJA',symbol:'planchette',
 title:'The Ouija board',sub:'The glass spells out messages from spirits',
 badge:'SETTLED · EXPLAINED BY SCIENCE',claim:'Two people rest their fingers on a planchette and it glides to letters by itself — spelling answers from the dead, or from a spirit guide.',
 lead:'This one has a clean scientific answer, demonstrated more than 150 years ago and repeated with modern cameras and blindfolds. Nobody is lying. The movement is real. The spirit is not.',
 why:[
  ['It really does move','The planchette travels under your fingers without you deciding to push. That is the ideomotor effect: an idea triggers a tiny muscle movement you do not notice. Your body does something and your brain does not feel authorship.'],
  ['Several people make it smoother','Each person adds a small unconscious push. Two minds predicting each other can produce words neither would spell alone — which is why sessions with a friend feel eerier than solo ones.'],
  ['It feels like someone else','In 2018 researchers eye-tracked 40 people at a paranormal conference. Believers reported far less sense of control than sceptics — the same movement, a very different feeling. Feeling possessed is not evidence of possession.']
 ],
 tests:[
  ['Faraday, 1853','Michael Faraday put slips of card between sitters’ hands and a turning table. If the table moved itself, the cards would lag. They did not — the hands pushed first. When he showed sitters their own pushing, the table stopped moving.'],
  ['Blindfold test, 2012','Participants answered yes/no facts on an Ouija board, blindfolded, believing a partner was helping — the partner had let go. On questions they said they were guessing, they scored about 65% on the board versus 50% aloud. The board revealed their own hidden knowledge, not a spirit.'],
  ['Turn the board','Blindfold a group and secretly rotate the board: the planchette keeps spelling toward where the letters used to be. Spirits would know. Hands do not.'],
  ['Chevreul’s pendulum','In the 1800s the chemist Michel Chevreul found his pendulum swung as he expected — and stopped when he could not see it. The effect is about expectation, not the object.']
 ],
 believers:'Ouija boards are sold as toys and used in “ghost hunting” shows. Surveys of paranormal belief typically find around 1 in 5 people say communication with the dead is possible.',
 science:'What is real: the ideomotor effect is a genuine, well-documented part of how the brain controls movement, and it is used in real research on unconscious knowledge.',
 lesson:'“I did not do it” and “nobody did it” are different sentences.',
 sources:[['Wellcome Collection','The psychology of Ouija','https://wellcomecollection.org/stories/the-psychology-of-ouija'],['Consciousness and Cognition','Gauchou, Rensink & Fels, Ouija and unconscious knowledge (2012)','https://doi.org/10.1016/j.concog.2012.01.001'],['Inverse','Eye-tracking study on Ouija and sense of control (2018)','https://www.inverse.com/article/47826-ouija-board-cognitive-science-study']]
}
,
{
 id:'friday13',no:'M6',short:'FRIDAY 13',symbol:'13',
 title:'Friday the 13th',sub:'Thirteen is unlucky, and Friday 13th is the worst day of all',
 badge:'SETTLED · NO PATTERN FOUND',claim:'Thirteen brings bad luck. On Friday the 13th you are more likely to crash, get hurt or have a terrible day.',
 lead:'Buildings skip the 13th floor, streets skip house number 13, and some people refuse to fly on Friday the 13th. But when researchers actually counted the accidents, the unlucky day looked exactly like every other day.',
 why:[
  ['You notice the bad days','If something goes wrong on Friday the 13th you remember it and say “of course”. Nothing goes wrong on the other 364 days and you never count those. That is confirmation bias in its purest form.'],
  ['It is a genuinely old habit','Thirteen has been treated as awkward for centuries in Europe — partly because twelve was so tidy (12 months, 12 hours, 12 signs). The idea crossed into popular culture through novels and films, not from any observation.'],
  ['The fear has a name','Triskaidekaphobia is the fear of 13. In some countries the unlucky number is not 13 at all: Italy fears 17, and in parts of East Asia the number 4 is avoided because it sounds like a word for death. If the number were truly unlucky, everyone would agree on which one it is.']
 ],
 tests:[
  ['The famous 1993 study was a joke','A much-quoted BMJ paper claimed 52% more transport accidents on Friday 13th. Its own author later explained it was written “with tongue firmly in cheek” for the BMJ’s Christmas fun issue, and the samples were tiny.'],
  ['Finland, 1971–1997','Researchers checked every traffic death in Finland across 27 years. For men there was essentially no difference; an early suggestion that women were at higher risk was tested again in 2004 and did not replicate.'],
  ['Dutch insurers, 2008','The Dutch Centre for Insurance Statistics found insurers received around 7,800 crash reports on an average Friday — and about 7,500 on Friday the 13th. Fewer, not more.'],
  ['Stock markets too','Studies of international stock returns found no consistent “unlucky” drop on Friday the 13th; if anything returns were marginally higher. Numbers do not know what day it is.']
 ],
 believers:'Surveys suggest roughly 1 in 5 people in some countries say Friday the 13th is unlucky, and many admit to changing plans because of it. Some airlines and hotels still skip row or room 13.',
 science:'What is real: superstitions genuinely reduce anxiety for some people — carrying a lucky charm can make a task feel easier. The ritual helps the person; it does not change the world.',
 lesson:'Coincidence needs no explanation, only a calendar.',
 sources:[['BMJ','Scanlon et al., “Is Friday the 13th bad for your health?” (1993)','https://www.bmj.com/content/307/6919/1584'],['BMC Public Health','Radun & Summala, “Females do not have more injury road accidents on Friday the 13th” (2004)','https://bmcpublichealth.biomedcentral.com/articles/10.1186/1471-2458-4-54'],['Live Science','Why Friday the 13th is not really unlucky','https://www.livescience.com/63032-friday-the-13th-superstitions.html']]
},
{
 id:'tenpercent',no:'M7',short:'10% BRAIN',symbol:'◐',
 title:'We only use 10% of our brain',sub:'Most of your brain is unused, waiting to be unlocked',
 badge:'SETTLED · COMPLETELY FALSE',claim:'Humans use only about 10% of their brains. Geniuses, psychics and people who “unlock” the rest can do extraordinary things.',
 lead:'It is quoted by teachers, comedians and self-help books, and usually credited to Albert Einstein — who never said it. Brain scanning has made the claim impossible to defend.',
 why:[
  ['It is flattering','The idea that you have 90% untapped potential is exciting. Nobody sells a book called “You are already using all of it”.'],
  ['It sounds scientific','It name-drops a percentage and a genius, which is enough to make a claim travel. The quote cannot be traced to Einstein in any documented source.'],
  ['A grain of truth','Different areas are busier at different times: you do not use every region equally for every task. That small truth got stretched into “most of it is asleep”.']
 ],
 tests:[
  ['Imaging shows activity everywhere','fMRI and PET scans show no dormant regions. Even in deep sleep the whole brain is active, and simple tasks light up many areas at once.'],
  ['Damage always costs something','If 90% were spare, damage there would do nothing. In reality, injury to almost any region produces specific, measurable losses.'],
  ['It is expensive to run','Your brain is about 2% of your body weight but uses about 20% of your energy. A body does not pay for 90% of an organ to sit idle.'],
  ['Where it came from','Historians trace it to early-1900s self-improvement writing, not to neuroscience. MIT researchers call it the most durable false statement in popular brain science.']
 ],
 believers:'A 2013 survey by the Michael J. Fox Foundation found 65% of Americans agreed with the statement — one of the most widely believed science myths ever measured.',
 science:'What is real: your brain has plasticity — it rewires after injury and with practice — and sleep, exercise and learning genuinely improve how it performs. That is the honest version of “unlocking potential”.',
 lesson:'A percentage with no source is a slogan, not a finding.',
 sources:[['MIT McGovern Institute','Do we only use 10 percent of our brain? (2024)','https://mcgovern.mit.edu/2024/01/26/do-we-use-only-10-percent-of-our-brain/'],['BMJ','Vreeman & Carroll, “Medical myths even doctors believe” (2007)','https://www.bmj.com/content/335/7633/1289']]
},
{
 id:'shaving',no:'M8',short:'SHAVING',symbol:'⋮',
 title:'Shaving makes hair grow back thicker',sub:'Razor hair returns darker, coarser and faster',
 badge:'SETTLED · AN OPTICAL ILLUSION',claim:'If you shave your legs, beard or head, the hair grows back thicker, darker and faster than before.',
 lead:'This one survives because it looks true in the mirror a day later. But the razor never reaches the part of the hair that decides thickness.',
 why:[
  ['Blunt ends look bigger','A natural hair tapers to a fine point. A shaved hair ends in a flat cut, so the regrowth feels scratchy and looks heavier — same hair, different tip.'],
  ['Sunlight bleaches hair','Untouched hair has been lightened by the sun. Freshly exposed hair has not, so it looks darker even though its colour has not changed.'],
  ['Folklore handed down','Parents say it, so it feels like common knowledge. It has been tested repeatedly for nearly a century and keeps failing.']
 ],
 tests:[
  ['A 1928 randomised trial','Researchers shaved patches of skin and compared regrowth with unshaved patches. The new hair was no darker, no thicker and no faster.'],
  ['Dermatology agrees','Hair thickness, colour and growth rate are set by the follicle under the skin. Shaving cuts the shaft above the surface and cannot change the follicle.'],
  ['Repeated modern checks','Reviews in the 2000s re-confirmed the 1928 result. What does change: shaving can cause ingrown hairs and irritation — a real skin issue, not a hair-growth effect.']
 ],
 believers:'The belief is near-universal and drives marketing for “thickening” razors and growth serums. It is also why some people avoid shaving entirely.',
 science:'What is real: hair growth is controlled by genetics, hormones and age. If you want to change growth, those are the levers — not the razor.',
 lesson:'Feeling rougher is not the same as growing thicker.',
 sources:[['BMJ','Vreeman & Carroll, “Medical myths even doctors believe” (2007)','https://www.bmj.com/content/335/7633/1289'],['ScienceDaily','Indiana University review of seven medical myths','https://www.sciencedaily.com/releases/2007/12/071220195639.htm']]
},
{
 id:'knuckles',no:'M9',short:'KNUCKLES',symbol:'⋯',
 title:'Cracking knuckles causes arthritis',sub:'That pop is your joints wearing out',
 badge:'SETTLED · NO LINK FOUND',claim:'Cracking your knuckles wears the joint down and gives you arthritis later in life.',
 lead:'The sound is alarming, so it feels damaging. But the noise is gas, not grinding bone — and the largest test of this idea was one doctor versus his own two hands.',
 why:[
  ['The pop sounds like damage','A loud crack from a joint feels like something breaking. In fact it is a bubble forming and collapsing in the fluid that lubricates the joint — a process called cavitation.'],
  ['Disapproval borrows a health warning','People find the habit irritating. “It will give you arthritis” is a much more effective objection than “please stop”.'],
  ['Aches get blamed on the habit','If your hands ache and you crack them, the two feel connected. Correlation, not cause.']
 ],
 tests:[
  ['Sixty years, two hands','Dr Donald Unger cracked the knuckles of his left hand only, every day, for over 60 years. Neither hand developed arthritis. He won an Ig Nobel Prize in 2009 for the dedication.'],
  ['A 1990 comparison study','Researchers compared habitual knuckle-crackers with non-crackers and found no higher rate of arthritis. Later studies found only minor, harmless soft-tissue swelling in some crackers.'],
  ['Imaging and joint mechanics','Cracking does not damage cartilage in normal joints. Forceful, painful manipulation is a different matter — that is injury, not cracking.']
 ],
 believers:'Roughly a quarter to a half of people crack their knuckles, and most were warned against it as children.',
 science:'What is real: osteoarthritis is driven by age, genetics, injury, weight and repetitive strain. Habitual cracking is not on that list.',
 lesson:'A scary sound is not evidence of harm.',
 sources:[['BMJ','Vreeman & Carroll, “Medical myths even doctors believe” (2007)','https://www.bmj.com/content/335/7633/1289'],['Wikipedia','Knuckle cracking and the Unger self-experiment','https://en.wikipedia.org/wiki/Cracking_knuckles']]
},
{
 id:'groundhog',no:'M10',short:'GROUNDHOG',symbol:'☀',
 title:'A groundhog predicts the spring',sub:'If Phil sees his shadow, winter lasts six more weeks',
 badge:'SETTLED · CHANCE LEVEL',claim:'On 2 February a groundhog emerges, and whether it sees its shadow tells us if spring will come early or winter will drag on.',
 lead:'It is one of the friendliest traditions in North America — a rodent with a press conference. It is also testable, and it has been tested for over a century.',
 why:[
  ['It is a coin-flip dressed as a forecast','There are only two possible predictions, so even guessing gets you about half right. A 50% score feels like real skill when you remember the hits.'],
  ['Everyone remembers the dramatic ones','The years Phil “got it right” become stories. The misses quietly disappear.'],
  ['The date is not arbitrary','2 February sits halfway between the winter solstice and the spring equinox, an old seasonal marker. A festival grew around that date; the animal came later.']
 ],
 tests:[
  ['National records','Stormfax Almanac, tracking since 1887, puts Punxsutawney Phil at about 39% correct — worse than guessing. NOAA’s ten-year checks put him around 40%.'],
  ['A study of 33 groundhogs','A 2021 Lakehead University study compared 530 predictions by 33 weather-predicting groundhogs against the local first flowering of a spring wildflower. Result: pure chance.'],
  ['Spring has a real cause','Season length comes from Earth’s axial tilt and orbit. No animal behaviour feeds into that calculation — which is why no groundhog has ever beaten a seasonal forecast.']
 ],
 believers:'Groundhog Day draws tens of thousands of visitors and national news coverage every year. Several towns keep their own forecasting animal.',
 science:'What is real: day length, the solstice-to-equinox calendar and long-range weather models are the genuine tools for seasonal prediction — and they beat the groundhog comfortably.',
 lesson:'A tradition can be lovely and still be wrong.',
 sources:[['CBS News','How accurate is Punxsutawney Phil? (NOAA figures)','https://www.cbsnews.com/news/punxsutawney-phil-groundhog-day-predictions-accuracy/'],['Wikipedia','Groundhog Day: history and accuracy studies','https://en.wikipedia.org/wiki/Groundhog_Day']]
},
{
 id:'monsters',no:'M11',short:'MONSTERS',symbol:'✖',
 title:'Vampires and werewolves',sub:'The dead rise to drink blood; men turn into wolves',
 badge:'SETTLED · FOLKLORE, NOT FACT',claim:'Vampires are corpses that leave their graves at night to drain the living. Werewolves are people who transform into wolves under a full moon.',
 lead:'This is real folklore with a real history: village panics, exhumed graves, court reports. The mystery is not whether vampires exist — it is what people were actually seeing when they dug up a body and found it “fresh”.',
 why:[
  ['Bodies really do look wrong','After death, skin pulls back from hair and nails so they seem to have grown. Gases push dark fluid out of the mouth — what villagers called “fresh blood”. The dead appear to have been moving and feeding.'],
  ['Families died in clusters','Tuberculosis spread through households because families shared air and beds. The first to die was blamed for pulling the others after them — which is exactly how an infection looks if you have no germ theory.'],
  ['Rabies matched the story','Rabies causes aggression, biting, fear of water and light, and delirium. Its symptoms and its bite transmission fit the werewolf and vampire image closely.']
 ],
 tests:[
  ['An empress sent a doctor','In the 1750s Maria Theresa sent her physician Gerard van Swieten to investigate vampire reports. He concluded the cases were epidemics and normal decomposition misread, and published that vampires were medically impossible in 1768.'],
  ['Forensic explanation','Modern pathology explains every “sign”: purge fluid, skin slippage exposing the nail bed, gas bloating. No exhumed body has ever shown a wound that could not be explained.'],
  ['The New England cases','In 19th-century Rhode Island and Connecticut, families dying of tuberculosis exhumed relatives and burned their hearts — including Mercy Brown in 1892. The disease, not a vampire, was killing them.'],
  ['Porphyria is often over-claimed','A blood disorder that causes light sensitivity is frequently offered as “the vampire disease”. It is a genuine condition, but it is extremely rare, and historians warn it cannot explain a widespread legend on its own.']
 ],
 believers:'Vampire and werewolf stories are worth billions in books and films. Belief in literal vampires is now rare, but “energy vampires” and similar ideas keep the shape of the old story.',
 science:'What is real: decomposition is a documented biological process; tuberculosis, rabies and porphyria are real diseases. Their symptoms shaped the legends — the monsters themselves were never there.',
 lesson:'A frightening pattern is often a disease nobody had named yet.',
 sources:[['BBC Future','The real-life diseases that spread the vampire myth','https://www.bbc.com/future/article/20161031-the-real-life-disease-that-spread-the-vampire-myth'],['Britannica','Vampire: folklore history and explanations','https://www.britannica.com/topic/vampire'],['Discover','Real medical conditions behind vampire and werewolf myths','https://www.discovermagazine.com/real-medical-conditions-that-may-have-inspired-vampire-and-werewolf-myths-42943']]
},
{
 id:'hopediamond',no:'M12',short:'CURSED GEM',symbol:'◆',
 title:'The curse of the Hope Diamond',sub:'A beautiful stone brings death to everyone who owns it',
 badge:'SETTLED · A MARKETING STORY',claim:'The Hope Diamond is cursed. Every owner suffers disaster, bankruptcy or a violent death.',
 lead:'It is the world’s most famous “cursed” object, and the curse is one of the best-documented inventions in jewellery history.',
 why:[
  ['The list of victims is edited','Curse stories count the owners who had bad luck and quietly leave out the ones who lived comfortably. Several “cursed” owners died of ordinary causes at ordinary ages.'],
  ['A dramatic backstory raises value','When a gem has a legend, people queue to see it. A curse is free advertising that makes an object memorable.'],
  ['Bad luck is easy to remember','Anyone’s life contains illness and setbacks. Attach a famous stone to a life and every misfortune looks like evidence.']
 ],
 tests:[
  ['The curse was likely invented to sell it','The dealer Pierre Cartier, who sold the stone in 1910, is widely credited with promoting the curse story to make it more exciting for a wealthy buyer. The Smithsonian, which now owns the diamond, states plainly that the curse is a marketing legend.'],
  ['Real owners, ordinary lives','Documented owners include families who kept it for decades without catastrophe. The “victims” list mixes real tragedies with unrelated events across different generations.'],
  ['The geology is the interesting part','The Hope is a 45.52-carat blue diamond, coloured by boron in its crystal structure. Its genuine story — cutting, theft, resale, a donation to the Smithsonian in 1958 — is dramatic enough without ghosts.']
 ],
 believers:'Millions of visitors see the Hope Diamond each year, and most have heard the curse. It is a textbook example of a legend attached to a real object.',
 science:'What is real: blue diamonds get their colour from boron atoms trapped in the carbon lattice. That is a genuinely strange fact about the stone — and a much better one than a curse.',
 lesson:'When a story increases an object’s price, ask who benefits from telling it.',
 sources:[['Smithsonian','The Hope Diamond: facts and the legend','https://www.si.edu/spotlight/hope-diamond'],['Wikipedia','Hope Diamond: curse and documented history','https://en.wikipedia.org/wiki/Hope_Diamond']]
}
];


/* The motif is drawn, not typed: emoji glyphs ignore CSS colour and overflow their box. */
function mythMark(m){
 const s=m.symbol; if(s==='zodiac')return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="4" fill="currentColor"/>'+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180,x=50+Math.cos(r)*26,y=50+Math.sin(r)*26;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="currentColor" opacity=".7"/>`}).join('')+'<circle cx="50" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
 if(s==='moon')return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="currentColor" opacity=".85"/><circle cx="36" cy="40" r="7" fill="#000" opacity=".08"/><circle cx="60" cy="62" r="5" fill="#000" opacity=".08"/><circle cx="58" cy="32" r="3.5" fill="#000" opacity=".08"/></svg>';
 if(s==='palm')return '<svg viewBox="0 0 100 100"><path d="M30 88V44a5 5 0 0 1 10 0v22M40 66V26a5 5 0 0 1 10 0v40M50 64V20a5 5 0 0 1 10 0v44M60 64V30a5 5 0 0 1 10 0v34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M30 70c0 12 8 18 20 18s22-8 22-20V54" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
 if(s==='rod')return '<svg viewBox="0 0 100 100"><path d="M50 88V52M50 52L26 18M50 52L74 18" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="currentColor"/><path d="M14 84h72" stroke="currentColor" stroke-width="1.2" opacity=".45" stroke-dasharray="3 4"/></svg>';
 if(s==='planchette')return '<svg viewBox="0 0 100 100"><path d="M50 14l26 58H24z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="44" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="50" cy="44" r="2.6" fill="currentColor"/><path d="M14 84h72" stroke="currentColor" stroke-width="1.2" opacity=".45"/></svg>';

 if(s==='13')return '<svg viewBox="0 0 100 100"><text x="50" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="46" fill="currentColor">13</text><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".55"/></svg>';
 if(s==='◐')return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M50 8a42 42 0 0 1 0 84z" fill="currentColor" opacity=".8"/></svg>';
 if(s==='⋮')return '<svg viewBox="0 0 100 100"><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M30 22l14 56"/><path d="M45 22l14 56"/><path d="M60 22l14 56"/></g><circle cx="22" cy="18" r="3.4" fill="currentColor"/><circle cx="78" cy="82" r="3.4" fill="currentColor"/></svg>';
 if(s==='⋯')return '<svg viewBox="0 0 100 100"><circle cx="26" cy="50" r="6" fill="currentColor"/><circle cx="50" cy="50" r="6" fill="currentColor"/><circle cx="74" cy="50" r="6" fill="currentColor"/><path d="M14 76h72" stroke="currentColor" stroke-width="1.4" opacity=".5"/></svg>';
 if(s==='☀')return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="21" fill="currentColor" opacity=".85"/><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M50 8v13M50 79v13M8 50h13M79 50h13M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g></svg>';
 if(s==='✖')return '<svg viewBox="0 0 100 100"><g stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M24 24l52 52M76 24L24 76"/></g></svg>';
 if(s==='◆')return '<svg viewBox="0 0 100 100"><path d="M50 8l30 42-30 42L20 50z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 8L50 92M20 50h60" stroke="currentColor" stroke-width="1" opacity=".55"/></svg>';
 return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
}

function mythPanel(m){
 const index=MYTHS.indexOf(m);
 return `<div class="myth-head">
   <div><span class="myth-symbol" aria-hidden="true">${mythMark(m)}</span>
     <p class="myth-kicker">MYTH ${m.no.slice(1)} / ${m.short}</p>
     <h3>${m.title}</h3><p class="myth-sub">${m.sub}</p></div>
   <div class="myth-stamp"><span>VERDICT</span><strong>${m.badge}</strong></div></div>
 <div class="myth-body">
   <section class="myth-block"><h4><span>01</span> The belief</h4><p class="myth-claim">“${m.claim}”</p><p>${m.lead}</p></section>
   <section class="myth-block"><h4><span>02</span> Why it feels true</h4><div class="myth-why">${m.why.map(w=>`<div><b>${w[0]}</b><p>${w[1]}</p></div>`).join('')}</div></section>
   <section class="myth-block"><h4><span>03</span> What testing showed</h4><div class="myth-tests">${m.tests.map(t=>`<div><b>${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div></section>
   <section class="myth-block myth-split">
     <div class="myth-note"><h5>WHAT IS ACTUALLY REAL</h5><p>${m.science}</p></div>
     <div class="myth-note"><h5>WHO STILL BELIEVES</h5><p>${m.believers}</p></div>
   </section>
   <section class="myth-block myth-lesson"><span>✦</span><p>${m.lesson}</p></section>
   <details class="source-list"><summary class="source-toggle">VIEW SOURCES &amp; STUDIES (${m.sources.length}) ↓</summary>
     ${m.sources.map(s=>`<a href="${s[2]}" target="_blank" rel="noopener"><b>${s[0]}</b><span>${s[1]}</span><em>OPEN ↗</em></a>`).join('')}
   </details>
 </div>`;
}

function renderMyths(){
 const tabs=document.getElementById('myth-tabs'),panel=document.getElementById('myth-panel');
 if(!tabs||!panel)return;
 tabs.innerHTML=MYTHS.map((m,i)=>`<button type="button" data-myth="${i}" class="${i===activeMyth?'active':''}" aria-pressed="${i===activeMyth}"><span>${m.no}</span>${m.short}</button>`).join('');
 panel.innerHTML=mythPanel(MYTHS[activeMyth]);
 tabs.querySelectorAll('[data-myth]').forEach(b=>b.addEventListener('click',()=>{activeMyth=Number(b.dataset.myth);renderMyths();}));
}
let activeMyth=0;
renderMyths();
