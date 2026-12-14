/* =========================================================================
   MAGDARAME — content data
   Prepared for JPaul Manzanilla — Presented by Ruston Ocampo Banal Jr.

   Edit THIS file to update the site. No build step is needed.
   Every record carries a `basis` label so readers can tell evidence apart:
     "published"   – published article / documented source (with link)
     "oral"        – oral-history account as reported in a published source
     "ethnographic"– the presenter's own field observation / exhibition text
     "interpretive"– critical / theoretical interpretation, not evidence
     "placeholder" – to be supplied or verified
   ========================================================================= */

var MAG = window.MAG = {};

/* ---------- SOURCES (cited throughout by id) ---------- */
MAG.sources = {
  gma2015: {
    short: "GMA 2015",
    title: "28 years of thanksgiving and penance",
    author: "Ruston Banal (text and photos)",
    outlet: "GMA News Online — Lifestyle",
    date: "2 April 2015",
    url: "https://www.gmanetwork.com/news/lifestyle/content/463018/28-years-of-thanksgiving-and-penance/story/"
  },
  gma2016: {
    short: "GMA 2016",
    title: "Crucified Senakulo actor takes beer to fight wound infection",
    author: "Ruston Banal",
    outlet: "GMA News Online — Lifestyle / Art and Culture",
    date: "25 March 2016",
    url: "https://www.gmanetwork.com/news/lifestyle/artandculture/560370/crucified-senakulo-actor-takes-beer-to-fight-wound-infection/story/"
  },
  gma2018: {
    short: "GMA 2018",
    title: "A 55-year-old woman collapses after prayerful crucifixion",
    author: "Ruston Banal",
    outlet: "GMA News Online — Lifestyle (Portraits of Devotion)",
    date: "30 March 2018",
    url: "https://www.gmanetwork.com/news/lifestyle/content/648338/a-55-year-old-woman-collapses-after-prayerful-crucifixion/story/"
  },
  gma2019: {
    short: "GMA 2019",
    title: "56-year-old woman cries out in pain when nailed to cross on Good Friday",
    author: "Ruston Banal",
    outlet: "GMA News Online — Lifestyle / Art and Culture",
    date: "20 April 2019",
    url: "https://www.gmanetwork.com/news/lifestyle/artandculture/691814/56-year-old-woman-cries-out-in-pain-when-nailed-to-cross-on-good-friday/story/"
  },
  vimeo: {
    short: "Vimeo 2018",
    title: "Migratory Magdarame",
    author: "Produced by Guia Hasegawa Tolentino (Gi Ya); TheFilmAcademy of Pampanga",
    outlet: "Vimeo (video 803238069)",
    date: "Project year 2018 (as listed on Vimeo)",
    url: "https://vimeo.com/803238069"
  },
  gmafb: {
    short: "GMA News FB",
    title: "Penitent nailed to a cross in front of San Gabriel Church, Bacolor (GMA News photo)",
    author: "Photo: Ruston Banal Jr.",
    outlet: "GMA News — Facebook (gmane.ws/PbhXdk)",
    date: "Good Friday — year to be confirmed",
    url: "https://www.facebook.com/gmanews/photos/an-unidentified-penitent-is-nailed-to-a-cross-during-good-friday-crucifixion-rit/10152058351231977/"
  },
  gma2014: {
    short: "GMA 2014",
    title: "Magdarame passes a church on his way to Cutud, San Fernando (GMA News photo)",
    author: "Photo: Ruston Banal Jr.",
    outlet: "GMA News (gmane.ws/1l6c0gI)",
    date: "Maundy Thursday, 17 April 2014",
    url: "http://gmane.ws/1l6c0gI"
  },
  route: {
    short: "Route map",
    title: "Driving route: Westville Homes Subdivision → Sta. Catalina de Alexandria Parish Church, Porac → San Pedro, San Fernando",
    author: "Google Maps directions supplied by the presenter",
    outlet: "Google Maps",
    date: "December 2026",
    url: "https://maps.app.goo.gl/twsySMR3fRXN4WTJ8"
  },
  compasyun: {
    short: "Compasyun",
    title: "COMPASYUN — exhibition statement",
    author: "Ruston Ocampo Banal Jr. (text: Laya Boquiren; photography: Gi Ya / Guia Hasegawa Tolentino; poster design: Chico Dellosa)",
    outlet: "Group exhibition, Bulwagan ng Dangal, University of the Philippines Diliman",
    date: "Exhibition date to be confirmed",
    url: ""
  },
  hollywood: {
    short: "Diaspora 2015",
    title: "Magdarame in Hollywood and Magdarame in Paris — from the series Magdarame in Diaspora",
    author: "Ruston Ocampo Banal Jr., in collaboration with Yopyop Angeles",
    outlet: "Conceptual photographic series, Los Angeles and Paris",
    date: "2015",
    url: ""
  },
  abbey: {
    short: "Abe Road 2023",
    title: "Abe Road: Magdarame — exhibition statement",
    author: "Ruston Ocampo Banal Jr.",
    outlet: "Exhibition at the residence of His Majesty’s Ambassador Laure Beaufils, 102 Cambridge Circle, North Forbes Park, Makati City",
    date: "23 October 2023",
    url: ""
  },
  limbun: {
    short: "LIMBUN",
    title: "LIMBUN — A Gastro-Cultural Tour Experience, Lower Pampanga",
    author: "Ruston Banal",
    outlet: "limbun.netlify.app (design and storytelling reference)",
    date: "—",
    url: "https://limbun.netlify.app/"
  },
  sfCathedral: {
    short: "Cathedral refs",
    title: "San Fernando Cathedral (Pampanga)",
    author: "Wikipedia contributors; NHCP marker reporting (Manila Bulletin, 21 Aug 2023)",
    outlet: "Wikipedia / Manila Bulletin",
    date: "accessed Dec 2026",
    url: "https://en.wikipedia.org/wiki/San_Fernando_Cathedral_(Pampanga)"
  },
  poracChurch: {
    short: "Porac Church refs",
    title: "Saint Catherine of Alexandria Parish Church (Porac)",
    author: "Wikipedia contributors; Joel V. Ocampo, Dominus Est (5 Oct 2022)",
    outlet: "Wikipedia / Dominus Est",
    date: "accessed Dec 2026",
    url: "https://en.wikipedia.org/wiki/Saint_Catherine_of_Alexandria_Parish_Church_(Porac)"
  }
};

/* ---------- PHOTOGRAPHS ---------- */
MAG.photos = {
  field: {
    src: "images/porac-field-2019.jpg",
    alt: "A man leads a carabao across a cassava field while four young men, bound with cord and wearing headcloths and leaf crowns, stand among the plants.",
    caption: "Magdarame ampo Magdadamulag (Magdarame and the carabao herder), Porac, 2019.",
    credit: "Ruston Ocampo Banal Jr.",
    location: "Porac, Pampanga", year: "2019", basis: "ethnographic",
    note: "Title and year from the original file name. Barangay to be confirmed."
  },
  crossing: {
    src: "images/crossing.jpg",
    alt: "A barefoot flagellant with a bloodied back, a pink headcloth and a crown of leaves crosses a pedestrian lane while motorcycle riders wait at the line.",
    caption: "A magdarame crosses the road as riders wait at the pedestrian lane.",
    credit: "Ruston Ocampo Banal Jr.",
    location: "Pampanga — town to be confirmed", year: "Year to be confirmed", basis: "ethnographic",
    note: "Original file DSC08550.JPG (6000 × 4000)."
  },
  whip: {
    src: "images/flagellation-whip-2019.jpg",
    alt: "A flagellation whip laid on a white cloth: an orange rope handle wound tight, a taped grip, and a cluster of short wooden sticks on chains.",
    caption: "The flagellant’s whip: wound rope handle, taped grip and wooden strikers.",
    credit: "Ruston Ocampo Banal Jr.",
    location: "Goldsmiths, University of London", year: "2 June 2019 (camera timestamp)", basis: "ethnographic",
    note: "Photographed in London during the Abbey Road shoot. Local name of the implement to be verified with practitioners."
  },
  masked: {
    src: "images/masked-penitent.jpg",
    alt: "A shirtless penitent with a yellow headcloth and a leaf crown swings a corded whip on a road, a jeepney behind him.",
    caption: "A magdarame passes a church on his way to Barangay Cutud. Penitents repeat the flagellation on Good Friday to fulfil their Holy Week vows.",
    credit: "Ruston Banal Jr. / GMA News",
    location: "San Fernando, Pampanga", year: "Maundy Thursday, 17 April 2014", basis: "published",
    note: "Published by GMA News: gmane.ws/1l6c0gI"
  },
  nyc: {
    src: "images/times-square-new-york.jpg",
    alt: "Shirtless flagellants with red headcloths, leaf crowns and rope-bound jeans walk across Times Square beneath billboards.",
    caption: "Magdarame in New York: Times Square.",
    credit: "Ruston Ocampo Banal Jr. (watermarked “Ruston Banal”)",
    location: "Times Square, New York City", year: "Series begun 2014", basis: "ethnographic",
    note: "File titled “Magdarame Ating Arlen”. Series start year per the COMPASYUN statement."
  }
};

MAG.photos.abbey = {
  src: "images/abbey-road-magdarame.jpg",
  alt: "A barefoot magdarame, face covered by a white cloth, rope-bound jeans, crosses the zebra crossing on Abbey Road, London, as passers-by watch.",
  caption: "Magdarame on Abe Road.",
  credit: "Ruston Ocampo Banal Jr.", location: "Abbey Road, London", year: "2019", basis: "ethnographic",
  note: "Exhibited at the residence of His Majesty’s Ambassador Laure Beaufils, Makati City, 23 October 2023."
};
MAG.photos.abbeyShoot = {
  src: "images/abbey-bts-shoot.jpg",
  alt: "On the Abbey Road crossing, a photographer in a leather jacket frames a shirtless, rope-bound man holding an orange whip; onlookers wait by the white wall.",
  caption: "Behind the scenes: framing the figure on the crossing.",
  credit: "Behind-the-scenes photographer to be confirmed", location: "Abbey Road, London", year: "2019", basis: "ethnographic", note: ""
};
MAG.photos.abbeyBinding = {
  src: "images/abbey-bts-binding.jpg",
  alt: "On a pavement bench, a man in a leather jacket binds the participant’s jeans with natural-fibre rope; the orange whip lies beside the bench.",
  caption: "Behind the scenes: binding the legs with rope before the walk, as practitioners do in Pampanga.",
  credit: "Behind-the-scenes photographer to be confirmed", location: "London", year: "2019", basis: "ethnographic", note: ""
};
MAG.photos.abbeyCross = {
  src: "images/abbey-bts-crossing.jpg",
  alt: "The photographer directs the barefoot, rope-bound participant crossing the Abbey Road zebra stripes.",
  caption: "Behind the scenes: directing the crossing.",
  credit: "Behind-the-scenes photographer to be confirmed", location: "Abbey Road, London", year: "2019", basis: "ethnographic", note: ""
};

MAG.photos.calaguas = {
  src: "images/story-calaguas.jpg",
  alt: "Monching Calaguas, in a blue shirt, rests his hand on a rough wooden cross on a vacant lot at golden hour, chickens and bamboo behind him.",
  caption: "Hermogenes “Monching” Calaguas with his cross.",
  credit: "Ruston Ocampo Banal Jr.", location: "San Guillermo, Bacolor", year: "2015", basis: "published",
  note: "From the GMA News Online feature “28 years of thanksgiving and penance” (text and photos by the presenter)."
};
MAG.photos.cunanan = {
  src: "images/story-cunanan.jpg",
  alt: "Elsie Cunanan, in a red robe and bound with rope, is raised on a cross before a chapel while onlookers hold up phones to record her.",
  caption: "Elsie Cunanan on the cross, surrounded by raised phones.",
  credit: "Ruston Ocampo Banal Jr.", location: "San Vicente, Bacolor", year: "Good Friday 2018", basis: "published",
  note: "From the GMA News Online feature “A 55-year-old woman collapses after prayerful crucifixion” (2018)."
};
MAG.photos.virey = {
  src: "images/story-virey.jpg",
  alt: "Nyong Virey, in a red robe, lies on a wooden cross on the grass, ropes on his arms, as companions prepare the nailing and a crowd stands close.",
  caption: "Nyong Virey is prepared on the cross on Good Friday.",
  credit: "Ruston Ocampo Banal Jr.", location: "San Guillermo, Bacolor", year: "Good Friday 2016", basis: "published",
  note: "From the GMA News Online feature “Crucified Senakulo actor takes beer to fight wound infection” (2016)."
};

MAG.photos.hwStar = {
  src: "images/hollywood-walk-of-fame.jpg",
  alt: "A magdarame lies face down with arms outstretched on the Hollywood Walk of Fame, wrists bound with rope, crown of twigs on his head and the whip across his back, above a star on the pavement.",
  caption: "Magdarame in Hollywood: on the Walk of Fame.",
  credit: "Ruston Ocampo Banal Jr.", location: "Hollywood Boulevard, Los Angeles", year: "2015", basis: "ethnographic",
  note: "Collaboration with Filipino American artist Yopyop Angeles."
};
MAG.photos.hwGriffith = {
  src: "images/hollywood-griffith.jpg",
  alt: "Four frames of a masked magdarame in rope-bound jeans walk in sequence past Griffith Observatory at dusk.",
  caption: "Magdarame in Hollywood: Griffith Observatory at dusk.",
  credit: "Ruston Ocampo Banal Jr. (watermarked “copyright rustonbanal”)", location: "Griffith Observatory, Los Angeles", year: "2015", basis: "ethnographic",
  note: "Collaboration with Yopyop Angeles."
};
MAG.photos.hwBts = {
  src: "images/hollywood-bts.jpg",
  alt: "At night on Hollywood Boulevard at Argyle Avenue, near the Pantages Theatre, a photographer sets up a tripod while a man in a camouflage jacket and rope-bound jeans waits by the wall.",
  caption: "Behind the scenes on Hollywood Boulevard at Argyle Avenue.",
  credit: "Behind-the-scenes photographer to be confirmed", location: "Hollywood, Los Angeles", year: "2015", basis: "placeholder",
  note: "This file carries a Gemini edit mark (bottom right). Confirm whether it was AI-edited, or supply the original."
};

MAG.photos.paris = {
  src: "images/paris-eiffel.jpg",
  alt: "Four frames of a shirtless magdarame, head wrapped in a blood-marked white cloth and jeans bound with rope, walk in sequence below the Eiffel Tower under a heavy sky.",
  caption: "Magdarame in Paris, below the Eiffel Tower.",
  credit: "Ruston Ocampo Banal Jr.", location: "Trocadéro, Paris", year: "2015", basis: "ethnographic",
  note: "From the series Magdarame in Diaspora."
};

/* ---------- GLOSSARY ---------- */
MAG.glossary = [
  { term: "Magdarame", def: "A flagellant: a penitent who whips his own back during Holy Week as an act of devotion.", src: "compasyun", basis: "ethnographic" },
  { term: "Pamagdarame / Pamagsalibatbat", def: "The practice of flagellation itself, a Holy Week ritual still kept in Pampanga.", src: "compasyun", basis: "ethnographic" },
  { term: "Panata", def: "A personal vow or devotional commitment, often renewed every year for a reason the devotee keeps close: penance, thanksgiving or a petition for someone loved.", src: "gma2018", basis: "published" },
  { term: "Damayan / Abayan", def: "Co-suffering, keeping company in hardship. Damayan in Filipino; abayan in Kapampangan. The COMPASYUN statement reads the ritual through this idea.", src: "compasyun", basis: "ethnographic" },
  { term: "Puni", def: "Used in the COMPASYUN statement for the church the magdarame reaches at the end of the procession.", src: "compasyun", basis: "ethnographic" },
  { term: "Magpapaku keng Krus", def: "A devotee who is nailed to a cross on Good Friday (also spelled Magapapaku Keng Krus). Distinct from the magdarame, though the two often share the same day and route.", src: "gma2015", basis: "published" },
  { term: "Senakulo", def: "A staged Passion play of Christ’s suffering and death; in some Pampanga villages it ends with an actual crucifixion.", src: "gma2016", basis: "published" },
  { term: "Camino", def: "The walk or procession a devotee makes on the road before the ritual; one devotee started his from Betis on Good Friday.", src: "gma2015", basis: "published" },
  { term: "Pasyon", def: "The chanted verse narrative of Christ’s Passion, sung during Holy Week. Definition to be checked against the presenter’s research.", src: null, basis: "placeholder" },
  { term: "Penitensya", def: "Penance; the general term for penitential acts during Holy Week.", src: null, basis: "placeholder" },
  { term: "Pamamaku", def: "Nailing (to the cross). Spelling and usage to be verified with Kapampangan speakers.", src: null, basis: "placeholder" },
  { term: "Magdadamulag", def: "From the photograph title “Magdarame ampo Magdadamulag” (damulag: carabao). Exact sense to be verified.", src: null, basis: "placeholder" }
];

/* ---------- ORAL HISTORIES (as published) ---------- */
MAG.stories = [
  {
    title: "A vision, a daughter, a cross every Good Friday",
    person: "Hermogenes “Monching” Calaguas, 45 at the time",
    narrative: "A pipeline worker in Bacolor, he began in the late 1980s, when he was ill and poor. He said he prayed to be healed and then saw the Nazareno in a vision, who asked him to be nailed to a cross each Good Friday. He describes the act as penance and thanksgiving. The year before the article, he offered it for his daughter, who has heart disease, and he believes she was healed. He pays for his own cross and robes and will not take donations for his devotion.",
    themes: ["Thanksgiving", "Illness and healing", "Sacrifice for loved ones", "Panata"],
    location: "San Guillermo, Bacolor", year: "2015", src: "gma2015", basis: "oral",
    photo: "calaguas"
  },
  {
    title: "A vow for a mother’s legs",
    person: "Elsie Cunanan, 55 (2018) and 56 (2019)",
    narrative: "She was crucified early on Good Friday near San Vicente Church in Bacolor as a panata for her mother, whose legs are impaired by an illness. She chose the early hour for a quiet rite without crowds. In 2018 she stayed on the cross for about fifteen minutes and collapsed when brought down. In 2019 she called out to her mother as the nails went in. The rite was kept among family and relatives, opened with chants and prayers, and was guided in part by magdarame.",
    themes: ["Panata", "Sacrifice for loved ones", "Illness and healing", "Compassion"],
    location: "San Vicente, Bacolor", year: "2018–2019", src: "gma2018", src2: "gma2019", basis: "oral",
    photo: "cunanan"
  },
  {
    title: "Redemption for his parents",
    person: "Nyong Virey, Senakulo actor",
    narrative: "He returned to crucifixion after a break, moved by Monching Calaguas’s long devotion. He said he did it so his parents would be redeemed, and that he would accept any illness God might send them. His camino began at dusk in Mexico, Pampanga, carrying the cross; he was nailed between 9 and 10 in the morning before a small crowd of relatives.",
    themes: ["Penance", "Devotion to family", "Personal faith"],
    location: "San Guillermo, Bacolor", year: "2016", src: "gma2016", basis: "oral",
    photo: "virey"
  },
  {
    title: "Why the magdarame bleeds",
    person: "Typical answers gathered in the field",
    narrative: "Asked why they do what first looks like self-mutilation, practitioners commonly give atonement for sin, penance and devotion, or a petition to God for the wellbeing of loved ones. The procession ends at the church, where the magdarame understands himself ready to stand before God and ask for forgiveness, healing and absolution.",
    themes: ["Penance", "Forgiveness", "Compassion"],
    location: "Pampanga", year: "—", src: "compasyun", basis: "ethnographic",
    photo: "crossing"
  },
  {
    title: "One hundred magdarame of Sta. Cruz",
    person: "Field documentation by Ruston Ocampo Banal Jr.",
    narrative: "Placeholder. The presenter documented a group of about 100 magdarame in Sta. Cruz, Porac, and collected stories from practitioners and community members. Individual testimonies, names (with consent), dates and photographs are to be added from the field notes.",
    themes: ["Panata", "Community"],
    location: "Sta. Cruz, Porac", year: "Year to be confirmed", src: "compasyun", basis: "placeholder",
    photo: "field"
  }
];

/* ---------- ARCHIVE ---------- */
MAG.archive = [
  { id: "a1", src: "gma2015", type: "News feature", year: 2015, location: "Bacolor", themes: ["Thanksgiving", "Healing", "Crucifixion"],
    summary: "Profile of Monching Calaguas, the last remaining crucified devotee in his area. Notes that dozens once kept the rite in Cabalantian, Bacolor, before lahar buried the village after Mt. Pinatubo’s 1991 eruption, and lays out his three-stage Holy Week.",
    relevance: "Origin story of a panata; displacement by lahar as social memory; three-day ritual structure useful for planning." },
  { id: "a2", src: "gma2016", type: "News feature", year: 2016, location: "Bacolor", themes: ["Penance", "Family", "Crucifixion"],
    summary: "A Senakulo actor in San Guillermo, Bacolor, returns to crucifixion, inspired by Calaguas; reports his camino from Mexico, Pampanga, and his home treatment of the wounds.",
    relevance: "Shows the bond between Passion play and devotion, and how one devotee’s example passes to another." },
  { id: "a3", src: "gma2018", type: "News feature", year: 2018, location: "Bacolor", themes: ["Panata", "Healing", "Crucifixion", "Ethics"],
    summary: "Elsie Cunanan’s crucifixion near San Vicente Church, Bacolor, as a vow for her mother. Contrasts the quiet rite with the crowds expected at Cutud, and notes Department of Health and Church campaigns against the practice over infection risk.",
    relevance: "Panata for a loved one; the gap between small village rites and the mediatised Cutud event." },
  { id: "a4", src: "gma2019", type: "News feature", year: 2019, location: "Bacolor", themes: ["Panata", "Ethics", "Media"],
    summary: "Follow-up on Elsie Cunanan a year later. The 2018 story was shared more than 10,000 times; relatives said it drew hostile comments, and the writer felt unwelcome at the rite. Magdarame guided parts of the event.",
    relevance: "A first-hand case of what publication can cost the people photographed; core reading for the ethics section." },
  { id: "a5", src: "vimeo", type: "Video", year: 2018, location: "Porac", themes: ["Diaspora", "Media", "Community"],
    summary: "Short film “Migratory Magdarame”, shot in Sta. Cruz, Porac, and produced by Guia Hasegawa Tolentino (Gi Ya) with TheFilmAcademy of Pampanga, project year 2018.",
    relevance: "Moving-image record of the Sta. Cruz community the visitors will meet; companion to the New York narrative." },
  { id: "a6", src: "gmafb", type: "Photograph", year: null, location: "Bacolor", themes: ["Crucifixion", "Media"],
    summary: "An unidentified penitent is nailed to a cross during Good Friday crucifixion rites in front of San Gabriel Church, Bacolor. The caption notes that the reenactment continues despite opposition from the Roman Catholic Church.",
    relevance: "Adds San Gabriel Church to the Bacolor map of rites; shows the Church–devotee tension." },
  { id: "a11", src: "gma2014", type: "Photograph", year: 2014, location: "San Fernando", themes: ["Flagellation", "Panata", "Media"],
    summary: "A magdarame passes a church on Maundy Thursday on his way to Barangay Cutud; penitents repeat the flagellation on Good Friday to fulfil their Holy Week vows.",
    relevance: "Documents the two-day rhythm (Thursday and Friday) useful for planning the visit." },
  { id: "a7", src: "compasyun", type: "Exhibition", year: null, location: "UP Diliman", themes: ["Compassion", "Installation", "Ethics"],
    summary: "Installation with blood imprints on white cloth hung on a household clothesline; a step from documentary photography toward conceptual practice.",
    relevance: "The presenter’s current interpretive frame for the visit." },
  { id: "a8", src: "compasyun", type: "Photographic series", year: 2014, location: "New York", themes: ["Diaspora", "Pop culture"],
    summary: "Series of photographs of magdarame in New York City, begun in 2014.",
    relevance: "Basis for the “Magdarame in New York” section." },
  { id: "a14", src: "hollywood", type: "Photographic series", year: 2015, location: "Los Angeles", themes: ["Diaspora", "Pop culture"],
    summary: "Conceptual series made with Filipino American artist Yopyop Angeles on the Hollywood Walk of Fame and at Griffith Observatory, exploring the physical and emotional realities of migration and transit.",
    relevance: "The Los Angeles chapter of Magdarame in Diaspora, between New York (2014) and London (2019)." },
  { id: "a15", src: "hollywood", type: "Photographic series", year: 2015, location: "Paris", themes: ["Diaspora", "Pop culture"],
    summary: "Magdarame in Paris: the penitent walks in sequence below the Eiffel Tower, made in 2015 alongside Magdarame in Hollywood.",
    relevance: "The European chapter of Magdarame in Diaspora." },
  { id: "a12", src: "abbey", type: "Photographic series", year: 2019, location: "London", themes: ["Diaspora", "Pop culture", "Media"],
    summary: "Concept photography at Abbey Road and Goldsmiths, University of London: a magdarame crossing the Beatles’ zebra crossing, part of the series Magdarame in New York, LA, Paris and at Abbey.",
    relevance: "Extends the New York argument to a global pop-culture icon; behind-the-scenes images show the staging." },
  { id: "a13", src: "abbey", type: "Exhibition", year: 2023, location: "Makati City", themes: ["Diaspora", "Exhibition"],
    summary: "“Magdarame on Abe Road” exhibited at the residence of His Majesty’s Ambassador Laure Beaufils, North Forbes Park, Makati City, on 23 October 2023.",
    relevance: "Public presentation of the transcultural series and its statement." },
  { id: "a9", src: "compasyun", type: "Field documentation", year: null, location: "Porac", themes: ["Community", "Oral history"],
    summary: "Documentation of a group of about 100 magdarame in Sta. Cruz, Porac, with stories from practitioners and community members.",
    relevance: "Primary field base for the Porac module. Materials to be uploaded." },
  { id: "a10", src: "limbun", type: "Web project", year: null, location: "Lower Pampanga", themes: ["Design reference"],
    summary: "The presenter’s gastro-cultural tour site for lower Pampanga: full-bleed photographs, numbered stops, tap-to-open historical source cards, and a route map.",
    relevance: "Storytelling and itinerary pattern this site adapts." }
];

/* ---------- LOCATIONS ---------- */
MAG.locations = [
  {
    id: "sf", name: "City of San Fernando",
    intro: "The provincial capital and seat of the Archdiocese of San Fernando. Its village of Cutud stages the most widely publicised Good Friday reenactment in Pampanga, expected in 2018 to draw more than 50,000 visitors.",
    context: "Cutud is where Ruben Enaje has played Christ for more than three decades. The presenter’s reporting treats it as the theatrical, mediatised pole of the practice, against the small family rites of Bacolor.",
    ritual: "Cutud Good Friday reenactment (crucifixions). Magdarame walk toward Cutud from Maundy Thursday and repeat the flagellation on Good Friday (GMA 2014 photo). Routes: to be confirmed with organisers.",
    photo: "Crowds and media dominate; long lenses and early positions. Look for the spectators as much as the rite.",
    sources: ["gma2018", "gma2016", "gma2014", "sfCathedral"], photoKey: "masked",
    maps: "https://www.google.com/maps/search/?api=1&query=Cutud%2C+City+of+San+Fernando%2C+Pampanga"
  },
  {
    id: "bac", name: "Bacolor",
    intro: "A former provincial capital largely buried by lahar after Mt. Pinatubo erupted in 1991. Its village crucifixion rites are small, solemn and kept among families.",
    context: "Devotees who once kept the rite in Cabalantian scattered after the lahar. Rites recorded by the presenter took place on a lot near San Guillermo Church, near San Vicente Church and in front of San Gabriel Church.",
    ritual: "Family crucifixions on Good Friday morning, guided in part by magdarame (2018–2019 reports). Dates and times for the visit: to be confirmed.",
    photo: "Intimate; families may not welcome cameras. Ask first, stay back, and expect to put the camera down.",
    sources: ["gma2015", "gma2016", "gma2018", "gma2019", "gmafb"],
    maps: "https://www.google.com/maps/search/?api=1&query=San+Guillermo+Parish+Church%2C+Bacolor%2C+Pampanga"
  },
  {
    id: "por", name: "Porac",
    intro: "Upland town at the foot of the Zambales range, where the presenter documented about 100 magdarame in Sta. Cruz and photographed practitioners among cassava fields in 2019.",
    context: "The short film Migratory Magdarame (2018) was shot in Sta. Cruz. Agricultural setting that frames the agrarian reading of the rite (see “Faith, class and social memory”). Porac Church lost its belfry in the 22 April 2019 earthquake; the restored belfry was blessed on 22 April 2022.",
    ritual: "Magdarame groups in Sta. Cruz. Routes and times: to be confirmed with community contacts.",
    photo: "Fields, roads and village yards; environmental portraits with consent; heat and dust.",
    sources: ["compasyun", "vimeo", "poracChurch"], photoKey: "field",
    maps: "https://www.google.com/maps/search/?api=1&query=Sta.+Cruz%2C+Porac%2C+Pampanga"
  }
];

/* ---------- CHURCHES ---------- */
MAG.churches = [
  {
    id: "c-sg", name: "San Guillermo Parish Church", town: "Bacolor", link: "direct",
    history: "Near this church a devotee kept his yearly crucifixion on a vacant lot (2015 report), and a Senakulo actor was crucified (2016 report). The church itself is known for having been half-buried by lahar; building history to be verified with parish sources.",
    holyWeek: "Good Friday rites nearby (2015, 2016 reports).",
    photo: "Low doorways and lahar-raised ground; ask before photographing inside.",
    src: "gma2015", hasPhoto: false
  },
  {
    id: "c-sv", name: "San Vicente Church", town: "Bacolor", link: "direct",
    history: "Site of Elsie Cunanan’s early-morning crucifixion in 2018. Architecture and history to be added.",
    holyWeek: "Good Friday crucifixions, about 9 a.m. (2018 report). Schedule for the visit to be confirmed.",
    photo: "Family rite; keep distance and follow the family’s wishes.",
    src: "gma2018", hasPhoto: false
  },
  {
    id: "c-sgab", name: "San Gabriel Church", town: "Bacolor", link: "direct",
    history: "Site of a Good Friday crucifixion photographed by the presenter for GMA News. Architecture and history to be added.",
    holyWeek: "Good Friday crucifixion rites in front of the church (GMA News photo). Year and schedule to be confirmed.",
    photo: "Public rite before the church; stay behind family and marshals.",
    src: "gmafb", hasPhoto: false
  },
  {
    id: "c-sf", name: "Metropolitan Cathedral of San Fernando", town: "City of San Fernando", link: "context",
    history: "Founded by the Augustinians in 1754 and formerly the Cathedral of the Assumption; rededicated as the Metropolitan Cathedral on 12 December 1998. Neoclassical; NHCP historical marker installed in August 2023. Seat of the Archdiocese of San Fernando.",
    holyWeek: "Archdiocesan Holy Week liturgies. Schedule to be confirmed with the cathedral.",
    photo: "Liturgy, not spectacle: no flash, no photography at the altar during rites.",
    src: "sfCathedral", hasPhoto: false
  },
  {
    id: "c-po", name: "Saint Catherine of Alexandria Parish Church (Porac Church)", town: "Porac", link: "context",
    history: "Nineteenth-century Baroque church in Poblacion, consecrated 1872; the patroness is known locally as Apung Tali. Its octagonal bell tower collapsed in the 22 April 2019 earthquake; the restored belfry was blessed in April 2022.",
    holyWeek: "Parish Holy Week liturgies; relationship to Sta. Cruz magdarame routes to be confirmed.",
    photo: "Restored belfry against the rebuilt town; post-quake memory.",
    src: "poracChurch", hasPhoto: false
  },
  {
    id: "c-tbc", name: "Chapels on the magdarame routes", town: "Porac / Bacolor / San Fernando", link: "direct",
    history: "Placeholder. Barangay chapels where processions end (the puni of the COMPASYUN statement) to be listed from field notes.",
    holyWeek: "To be confirmed with local organisers and community contacts.",
    photo: "End point of the procession; the moment of arrival.",
    src: "compasyun", hasPhoto: false
  }
];

/* ---------- ITINERARY ACTIVITIES ----------
   status: confirmed | tentative | suggested | permission
   Nothing is confirmed yet: no ritual schedule is invented here. */
MAG.activities = [
  { id: "x1", name: "Orientation briefing with the presenter", loc: "sf", cat: "Documentary research", status: "suggested", when: "Arrival day", dur: "2 h (estimate)", desc: "Walk through this site, the ethics guide and the route plan before going into the field.", rel: "Sets expectations and consent practice.", travel: "At lodging.", gear: "None.", access: "None.", notes: "" },
  { id: "x2", name: "Equipment preparation", loc: "sf", cat: "Equipment preparation", status: "suggested", when: "Evening before Good Friday", dur: "—", desc: "Batteries, cards, rain and dust covers, water.", rel: "Long hours outdoors in heat.", travel: "—", gear: "Spare batteries, wide and short-tele primes, lens cloths.", access: "—", notes: "" },
  { id: "x3", name: "Magdarame procession on the highways", loc: "sf", cat: "Flagellation rites", status: "tentative", when: "Schedule to be confirmed with local organisers and community contacts.", dur: "—", desc: "Flagellants walk the main roads toward their chapel or church.", rel: "Movement, roadside spectators, the everyday street.", travel: "Traffic slows on Holy Week roads; walk where possible.", gear: "Wide lens; stay out of the path.", access: "Public road; follow marshals.", notes: "" },
  { id: "x4", name: "Cutud Good Friday reenactment", loc: "sf", cat: "Religious processions", status: "tentative", when: "Good Friday — time to be confirmed with the city.", dur: "—", desc: "The large public reenactment, with crucifixions.", rel: "Mediatisation and spectatorship as subject.", travel: "Arrive very early; heavy crowds.", gear: "Telephoto; small kit.", access: "Media accreditation may be required.", notes: "" },
  { id: "x5", name: "Visit San Guillermo Parish Church", loc: "bac", cat: "Church visits", status: "suggested", when: "Any day before Good Friday", dur: "1 h (estimate)", desc: "Visit the church and the area where crucifixion rites were reported.", rel: "Lahar landscape and memory.", travel: "From San Fernando by car.", gear: "Normal kit.", access: "Respect parish rules.", notes: "", church: "c-sg" },
  { id: "x6", name: "Family crucifixion rite (Bacolor)", loc: "bac", cat: "Flagellation rites", status: "permission", when: "Good Friday morning — to be confirmed.", dur: "—", desc: "Small rites kept among families; magdarame guided parts of past events.", rel: "Panata for loved ones; intimacy and restraint.", travel: "—", gear: "Quiet camera; no flash.", access: "Family consent required, through the presenter.", notes: "Past reporting drew hostile reactions online; the family decides." },
  { id: "x7", name: "Visit San Vicente Church", loc: "bac", cat: "Church visits", status: "suggested", when: "Any day", dur: "1 h (estimate)", desc: "Church near the 2018 crucifixion site.", rel: "Context for the Cunanan story.", travel: "Short drive within Bacolor.", gear: "Normal kit.", access: "Respect parish rules.", notes: "", church: "c-sv" },
  { id: "x8", name: "Sta. Cruz magdarame (Porac)", loc: "por", cat: "Flagellation rites", status: "permission", when: "Schedule to be confirmed with local organisers and community contacts.", dur: "—", desc: "The group the presenter documented; preparation, procession, arrival.", rel: "Community, preparation and aftermath.", travel: "Upland roads; allow extra time.", gear: "Wide and normal primes.", access: "Introduction through the presenter.", notes: "" },
  { id: "x9", name: "Environmental portraits in the fields", loc: "por", cat: "Environmental portraits", status: "permission", when: "Before or after the rite, by arrangement", dur: "—", desc: "Portraits of practitioners who agree, in the cassava and cane fields.", rel: "Agrarian setting; the person behind the ritual.", travel: "—", gear: "Reflector optional.", access: "Informed consent from each sitter.", notes: "" },
  { id: "x10", name: "Interviews with practitioners and families", loc: "por", cat: "Interview sessions", status: "permission", when: "By arrangement", dur: "—", desc: "Recorded conversations, with an interpreter.", rel: "Verifies motivations instead of assuming them.", travel: "—", gear: "Audio recorder.", access: "Consent; Kapampangan interpreter.", notes: "" },
  { id: "x11", name: "Visit Porac Church", loc: "por", cat: "Church visits", status: "suggested", when: "Any day", dur: "1 h (estimate)", desc: "Baroque church with its restored belfry.", rel: "Post-quake memory; parish context.", travel: "—", gear: "Normal kit.", access: "Respect parish rules.", notes: "", church: "c-po" },
  { id: "x12", name: "Visit the Metropolitan Cathedral", loc: "sf", cat: "Church visits", status: "suggested", when: "Any day", dur: "1 h (estimate)", desc: "Seat of the archdiocese.", rel: "Institutional Church context.", travel: "City centre.", gear: "No flash.", access: "Respect liturgy.", notes: "", church: "c-sf" },
  { id: "x13", name: "Aftermath and community documentation", loc: "bac", cat: "Community documentation", status: "suggested", when: "After the rites", dur: "—", desc: "Rest, washing, the meal, the street after.", rel: "The ritual does not end at the church.", travel: "—", gear: "—", access: "Ask first.", notes: "" },
  { id: "x14", name: "Rest and image review", loc: "sf", cat: "Rest", status: "suggested", when: "Evening", dur: "—", desc: "Back up files; review captions and consent notes.", rel: "Caption accuracy.", travel: "—", gear: "Laptop, drives.", access: "—", notes: "" },
  { id: "x15", name: "Transfer between towns", loc: "bac", cat: "Travel and transfers", status: "suggested", when: "As needed", dur: "Variable", desc: "San Fernando ↔ Bacolor ↔ Porac.", rel: "—", travel: "Holy Week closures and slow traffic.", gear: "—", access: "—", notes: "" }
];

/* ---------- FIELD GUIDE THEMES ---------- */
MAG.themes = [
  "Individual practitioners", "Fulfillment of panata", "Ritual preparation", "Processions and movement",
  "Ritual environments", "Religious communities", "Practitioners and their families", "Sacred landscapes",
  "Spectators and community participation", "Social contexts of suffering", "Aftermath of the ritual",
  "The photographer’s own encounter with Magdarame"
];

/* ---------- ROUTE MAP ----------
   Waypoints and route from the presenter's Google Maps directions (46.8 km, about 1 h 19 min by car,
   via Jose Abad Santos Ave). Church coordinates are from Wikipedia; the other points and the line were
   traced from the Google Maps screenshot and are approximate (± a few hundred metres). */
MAG.route = {
  summary: "46.8 km · about 1 h 19 min by car · via Jose Abad Santos Ave",
  gmaps: "https://maps.app.goo.gl/twsySMR3fRXN4WTJ8",
  stops: [
    { n: "A", name: "Westville Homes Subdivision", note: "Start / base (approximate position)", ll: [15.0103, 120.6897], loc: "bac" },
    { n: "B", name: "Sta. Catalina de Alexandria Parish Church, Porac", note: "Verified coordinates", ll: [15.072388, 120.539951], loc: "por" },
    { n: "C", name: "San Pedro, San Fernando", note: "End (approximate position)", ll: [15.0046, 120.7058], loc: "sf" }
  ],
  context: [
    { name: "Metropolitan Cathedral of San Fernando", ll: [15.028378, 120.693135], loc: "sf" },
    { name: "Bacolor (town centre, approximate)", ll: [15.0009, 120.6638], loc: "bac" }
  ]
};
MAG.route.line = [[[15.01032, 120.68971], [15.00486, 120.68861], [15.0002, 120.6824], [15.0002, 120.67137], [15.00086, 120.66833], [15.00353, 120.66654], [14.9982, 120.65896], [14.98954, 120.64793], [14.9942, 120.64379], [15.00552, 120.63551], [15.01485, 120.62793], [15.01152, 120.61897], [15.01418, 120.60931], [15.02351, 120.60518], [15.04215, 120.59897], [15.04682, 120.59414], [15.05015, 120.58449], [15.05281, 120.57622], [15.0608, 120.56519], [15.06746, 120.56174], [15.06879, 120.5576], [15.07545, 120.55277], [15.08345, 120.55002], [15.08145, 120.54726], [15.07412, 120.54312], [15.07239, 120.53995]], [[15.07239, 120.53995], [15.07412, 120.54312], [15.08145, 120.54726], [15.08345, 120.55002], [15.07545, 120.55277], [15.06879, 120.5576], [15.06746, 120.56174], [15.0608, 120.56519], [15.05281, 120.57622], [15.05015, 120.58449], [15.04682, 120.59414], [15.04215, 120.59897], [15.02351, 120.60518], [15.01418, 120.60931], [15.01152, 120.61897], [15.01485, 120.62793], [15.00552, 120.63551], [14.9942, 120.64379], [14.98954, 120.64793], [14.9982, 120.65896], [15.00353, 120.66654], [15.00819, 120.67551], [15.01685, 120.68723], [15.01085, 120.69757], [15.00459, 120.70584]]];

/* ---------- FOOD STOPS (in-between stops, from LIMBUN + presenter's picks) ----------
   loc "food" = Lower Pampanga food corridor (Guagua, Betis, Sta. Rita, San Fernando).
   Guagua and Betis lie a short detour south of the Bacolor–Santa Rita road.
   Hours are NOT verified: many kitchens close or change hours on Maundy Thursday and Good Friday. */
MAG.food = [
  { id: "f1", name: "The Original Razon's Halo-Halo", town: "Guagua", meal: "Merienda",
    desc: "The family halo-halo whose recipe the LIMBUN tour dates to 1908; ask also for palabuk.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=The+Original+Razon%27s+Guagua+Pampanga" },
  { id: "f2", name: "Basisang", town: "Betis, Guagua", meal: "Lunch or merienda",
    desc: "The Ocampo family kitchen of Betis, tied to the presenter's research on the 1930s Sisig Matua of Betis. Ask for the okwi.", src: null,
    maps: "https://www.google.com/maps/search/?api=1&query=Basisang+Betis+Guagua+Pampanga" },
  { id: "f3", name: "Apag Marangle", town: "Guagua", meal: "Lunch",
    desc: "MICHELIN Bib Gourmand. LIMBUN lunch spread: umba, suam mais, sisig, buru and asan danum, kare-kare, betute tugak, camaru.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=Apag+Marangle+Guagua+Pampanga" },
  { id: "f4", name: "Conching's", town: "Siran, Guagua (near the Floridablanca terminal)", meal: "Lunch",
    desc: "LIMBUN lunch option: lechon hornu, kare-kare with crispy pata, lumpiang ubud, ligang baka, lagat apalya, arobung pugu. The presenter's favourite sisig.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=Conching%27s+Siran+Guagua+Pampanga" },
  { id: "f5", name: "Mongkok", town: "Guagua", meal: "Lunch or dinner",
    desc: "The presenter's pick in Guagua. Menu and hours to be added.", src: null,
    maps: "https://www.google.com/maps/search/?api=1&query=Mongkok+Guagua+Pampanga" },
  { id: "f6", name: "Gosioco Ancestral Manor", town: "Sta. Rita", meal: "Breakfast",
    desc: "Breakfast in a bahay na bato: suklating batirul or taho, tamales or suman banus, galletas. By reservation.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=Gosioco+Ancestral+House+Santa+Rita+Pampanga" },
  { id: "f7", name: "Monet's Garden", town: "Lower Pampanga", meal: "Lunch (cook-along)",
    desc: "LIMBUN cook-along: bringhe, asadung matua, kare-kare, sisig matua, sabo bule. By arrangement.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=Monet%27s+Garden+Pampanga" },
  { id: "f8", name: "Apung Gari LBS Bakeshop & Kitchenette", town: "San Fernando", meal: "Merienda",
    desc: "Bakeshop and kitchenette where LIMBUN guests cook alongside a local cook. Near the end point of the route.", src: "limbun",
    maps: "https://www.google.com/maps/search/?api=1&query=LBS+Bakeshop+San+Fernando+Pampanga" }
].map(f => ({ ...f, loc: "food", cat: "Food stop", status: "suggested", when: `${f.meal} — hours to confirm; Holy Week closures likely`,
  dur: "45–90 min (estimate)", rel: "Rest between rites; Kapampangan foodways as part of the same culture of devotion and hospitality.",
  travel: "Detour from the main route; check traffic.", gear: "Small kit only.", access: "Call ahead; reserve for groups.",
  notes: "Good Friday is a day of fasting and abstinence for many Catholics: expect meatless menus or closures.", food: true }));
MAG.activities.push(...MAG.food);
