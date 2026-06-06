const categories = {
  calgary: { name: "Calgary", color: "#d04f2f", labelCoords: [51.075, -114.19], symbol: "C" },
  drumheller: { name: "Drumheller / Badlands", color: "#9b6428", labelCoords: [51.62, -112.58], symbol: "D" },
  canmore: { name: "Canmore / Kananaskis", color: "#13856f", labelCoords: [50.78, -115.4], symbol: "K" },
  banff: { name: "Banff", color: "#2467c9", labelCoords: [51.12, -115.72], symbol: "B" },
  lakeLouise: { name: "Lake Louise / Moraine", color: "#1e9bb2", labelCoords: [51.36, -116.05], symbol: "L" },
  icefields: { name: "Icefields Parkway", color: "#5a6ad6", labelCoords: [52.05, -116.98], symbol: "I" },
  jasper: { name: "Jasper", color: "#574aa6", labelCoords: [52.95, -117.78], symbol: "J" },
  yoho: { name: "Yoho", color: "#2e8b57", labelCoords: [51.53, -116.62], symbol: "Y" },
  golden: { name: "Golden", color: "#986b22", labelCoords: [51.23, -117.18], symbol: "G" },
  kootenay: { name: "Kootenay / Radium", color: "#8a4f7d", labelCoords: [50.92, -116.04], symbol: "R" },
  waterton: { name: "Waterton", color: "#3f7897", labelCoords: [49.14, -113.78], symbol: "W" },
};

const priorities = {
  must: { name: "Must-do", emoji: "1️⃣" },
  core: { name: "Core", emoji: "2️⃣" },
  strong: { name: "Strong optional", emoji: "3️⃣" },
  optional: { name: "Optional", emoji: "4️⃣" },
  skip: { name: "Probably skip", emoji: "5️⃣" },
};

const priorityRank = {
  must: 1,
  core: 2,
  strong: 3,
  optional: 4,
  skip: 5,
};

const wikiTitles = {
  Calgary: "Calgary",
  "Calgary Tower": "Calgary Tower",
  "Peace Bridge": "Peace Bridge (Calgary)",
  "Prince's Island Park": "Prince's Island Park",
  "Studio Bell / National Music Centre": "National Music Centre",
  "Calgary Central Library": "Calgary Central Library",
  "Heritage Park Historical Village": "Heritage Park Historical Village",
  "Calgary Zoo": "Calgary Zoo",
  "TELUS Spark Science Centre": "Telus Spark",
  "CrossIron Mills Outlet": "CrossIron Mills",
  "Royal Tyrrell Museum": "Royal Tyrrell Museum of Palaeontology",
  "Horseshoe Canyon": "Horseshoe Canyon (Alberta)",
  "Drumheller Hoodoos": "Drumheller hoodoos",
  "Downtown Drumheller / World's Largest Dinosaur": "Drumheller",
  "Atlas Coal Mine National Historic Site": "Atlas Coal Mine",
  "Lake Louise Summer Gondola": "Lake Louise Ski Resort",
  "Banff Park Museum": "Banff Park Museum National Historic Site",
  "Wapta Falls": "Wapta Falls",
  "Dinosaur Provincial Park": "Dinosaur Provincial Park",
  Canmore: "Canmore, Alberta",
  "Canmore Town Centre": "Canmore, Alberta",
  "Grassi Lakes": "Grassi Lakes",
  "Canmore Nordic Centre": "Canmore Nordic Centre Provincial Park",
  Kananaskis: "Kananaskis Country",
  "Barrier Lake": "Barrier Lake",
  "Kananaskis Village": "Kananaskis Improvement District",
  "Banff Town / Banff Avenue": "Banff, Alberta",
  "Bow Falls": "Bow Falls",
  "Banff Gondola / Sulphur Mountain": "Sulphur Mountain (Alberta)",
  "Lake Minnewanka": "Lake Minnewanka",
  "Two Jack Lake": "Two Jack Lake",
  "Vermilion Lakes": "Vermilion Lakes",
  "Cave and Basin National Historic Site": "Cave and Basin National Historic Site",
  "Banff Upper Hot Springs": "Banff Upper Hot Springs",
  "Mount Norquay Lookout": "Mount Norquay",
  "Johnston Canyon": "Johnston Canyon",
  "Lake Louise": "Lake Louise (Alberta)",
  "Moraine Lake": "Moraine Lake",
  "Fairmont Chateau Lake Louise Area": "Chateau Lake Louise",
  "Lake Agnes Tea House Hike": "Lake Agnes (Alberta)",
  "Plain of Six Glaciers Hike": "Plain of Six Glaciers",
  "Morant's Curve": "Morant's Curve",
  "Icefields Parkway Scenic Drive": "Icefields Parkway",
  "Herbert Lake": "Herbert Lake",
  "Bow Lake": "Bow Lake (Alberta)",
  "Crowfoot Glacier Viewpoint": "Crowfoot Glacier",
  "Peyto Lake": "Peyto Lake",
  "Waterfowl Lakes": "Waterfowl Lakes",
  "Mistaya Canyon": "Mistaya Canyon",
  "Saskatchewan River Crossing": "Saskatchewan River Crossing",
  "Columbia Icefield / Athabasca Glacier": "Athabasca Glacier",
  "Glacier Skywalk": "Glacier Skywalk",
  "Sunwapta Falls": "Sunwapta Falls",
  "Athabasca Falls": "Athabasca Falls",
  "Parker Ridge": "Parker Ridge",
  "Wilcox Pass": "Wilcox Pass",
  "Jasper Town": "Jasper, Alberta",
  "Pyramid Lake": "Pyramid Lake (Alberta)",
  "Patricia Lake": "Patricia Lake (Alberta)",
  "Maligne Canyon": "Maligne Canyon",
  "Medicine Lake": "Medicine Lake (Alberta)",
  "Maligne Lake": "Maligne Lake",
  "Spirit Island Boat Cruise": "Spirit Island (Alberta)",
  "Jasper SkyTram": "Jasper SkyTram",
  "Miette Hot Springs": "Miette Hot Springs",
  "Valley of the Five Lakes": "Valley of the Five Lakes",
  "Mount Edith Cavell Area": "Mount Edith Cavell",
  "Emerald Lake": "Emerald Lake (British Columbia)",
  "Lake O'Hara": "Lake O'Hara",
  "Natural Bridge": "Natural Bridge (Yoho National Park)",
  "Field Village": "Field, British Columbia",
  "Takakkaw Falls": "Takakkaw Falls",
  "Golden Skybridge": "Golden Skybridge",
  "Kicking Horse Mountain Resort": "Kicking Horse Mountain Resort",
  "Downtown Golden": "Golden, British Columbia",
  "Marble Canyon": "Marble Canyon (British Columbia)",
  "Paint Pots": "Paint Pots",
  "Radium Hot Springs": "Radium Hot Springs, British Columbia",
  "Waterton Townsite": "Waterton Park, Alberta",
  "Cameron Falls": "Cameron Falls (Alberta)",
  "Red Rock Canyon": "Red Rock Canyon (Alberta)",
  "Waterton Lake": "Waterton Lake",
  "Prince of Wales Hotel Viewpoint": "Prince of Wales Hotel",
};

const officialSources = {
  calgaryCity: {
    label: "City / Visit Calgary official info",
    url: "https://www.visitcalgary.com/",
    text: "Use official Calgary visitor and city pages for current downtown access, events, and park details.",
  },
  parksBanff: {
    label: "Parks Canada Banff conditions",
    url: "https://parks.canada.ca/pn-np/ab/banff",
    text: "Check Parks Canada for current Banff bulletins, closures, trail conditions, and visitor guidance.",
  },
  lakeLouise: {
    label: "Parks Canada Lake Louise / Moraine shuttle",
    url: "https://parks.canada.ca/pn-np/on/~/~/~/link.aspx?_id=8E827CA789664D99BB5DA22EBF279BE3&_z=z",
    text: "Parks Canada says shuttle reservations are required; Moraine Lake runs June 1-Oct 12, 2026 weather permitting, and personal vehicles are not allowed.",
  },
  icefields: {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Parks Canada says to allow a full day one-way, expect no cell coverage, limited services, and check 511 Alberta before travel.",
  },
  jasper: {
    label: "Parks Canada Jasper what's open",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/visit/ouvert-fermee-open-closed?wbdisable=true",
    text: "Parks Canada asks visitors to check what's open before travelling; some areas can remain closed from wildfire impacts.",
  },
  kananaskis: {
    label: "Alberta Kananaskis Conservation Pass",
    url: "https://www.alberta.ca/kananaskis-conservation-pass",
    text: "Alberta requires a Conservation Pass for vehicles parked in Kananaskis Country and many Bow Valley provincial sites.",
  },
  yoho: {
    label: "Parks Canada Yoho trail and road conditions",
    url: "https://www.parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Check Yoho trail and road conditions; Yoho Valley Road/Takakkaw Falls vehicle access is seasonal and usually closed until mid-June.",
  },
  drumheller: {
    label: "Travel Alberta Canadian Badlands info",
    url: "https://www.travelalberta.com/places-to-go/canadian-badlands",
    text: "Use official Travel Alberta listings for Drumheller-area attraction details, access notes, and seasonal planning.",
  },
  otherRegions: {
    label: "Official regional planning info",
    url: "https://parks.canada.ca/",
    text: "Check the relevant official park, tourism, or operator page before committing to this optional detour.",
  },
};

const placeInfo = {
  "Royal Tyrrell Museum": {
    label: "Royal Tyrrell Museum hours and admission",
    url: "https://tyrrellmuseum.com/visit/hours_admission",
    text: "Summer hours are May 15-August 31, daily 9 a.m.-9 p.m.; last ticket time is 7:30 p.m. and no entry after 8 p.m.",
  },
  "Banff Gondola / Sulphur Mountain": {
    label: "Banff Gondola official hours",
    url: "https://www.banffjaspercollection.com/attractions/banff-gondola/hours-location/",
    text: "For May 1-June 19, 2026 the gondola lists daily 9 a.m.-9 p.m., last ride up 7:30 p.m.; free shuttle runs May 15-Oct 12 with a same-day ticket.",
  },
  "Columbia Icefield / Athabasca Glacier": {
    label: "Columbia Icefield official location and hours",
    url: "https://www.banffjaspercollection.com/attractions/columbia-icefield/location-hours/",
    text: "Tours depart from the Glacier Discovery Centre; arrive 30 minutes early and expect little-to-no cell service on the Icefields Parkway.",
  },
  "Glacier Skywalk": {
    label: "Columbia Icefield Skywalk official info",
    url: "https://www.banffjaspercollection.com/attractions/columbia-icefield/location-hours/",
    text: "Skywalk visitors check in at the Glacier Discovery Centre and take the included shuttle from the centre to the Skywalk.",
  },
  "Moraine Lake": officialSources.lakeLouise,
  "Lake Louise": officialSources.lakeLouise,
  "Fairmont Chateau Lake Louise Area": officialSources.lakeLouise,
  "Lake Louise Lakeshore Trail": officialSources.lakeLouise,
  "Lake Agnes Tea House Hike": {
    label: "Parks Canada Banff trail conditions",
    url: "https://www.parcs.canada.ca/pn-np/ab/banff/activ/randonnee-hiking/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Check Parks Canada trail reports before Lake Agnes, Plain of Six Glaciers, and other early-season hikes.",
  },
  "Plain of Six Glaciers Hike": {
    label: "Parks Canada Banff trail conditions",
    url: "https://www.parcs.canada.ca/pn-np/ab/banff/activ/randonnee-hiking/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Check Parks Canada trail reports before Lake Agnes, Plain of Six Glaciers, and other early-season hikes.",
  },
  "Icefields Parkway Scenic Drive": officialSources.icefields,
  "Bow Lake": officialSources.icefields,
  "Peyto Lake": officialSources.icefields,
  "Athabasca Falls": officialSources.icefields,
  "Sunwapta Falls": officialSources.icefields,
  "Jasper Town": officialSources.jasper,
  "Maligne Canyon": officialSources.jasper,
  "Valley of the Five Lakes": officialSources.jasper,
  "Mount Edith Cavell Area": officialSources.jasper,
  "Maligne Lake": officialSources.jasper,
  "Spirit Island Boat Cruise": officialSources.jasper,
  "Grassi Lakes": {
    label: "Alberta Parks Grassi Lakes trail report",
    url: "https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/advisories-and-public-safety/trail-reports/canmore-and-area/grassi-lakes-interpretive/?ut=",
    text: "Alberta Parks notes the interpretive route is the steeper option and can close in winter/icy conditions; stay on designated trails.",
  },
  "Quarry Lake": {
    label: "Town of Canmore parks info",
    url: "https://www.canmore.ca/your-community/recreation/outdoor-recreation/parks-playgrounds-sport-fields",
    text: "Town of Canmore describes Quarry Lake as a popular Spray Lakes Road recreation area with mountain views and summer lake use.",
  },
  Kananaskis: officialSources.kananaskis,
  "Barrier Lake": officialSources.kananaskis,
  "Kananaskis Village": officialSources.kananaskis,
  "Troll Falls": officialSources.kananaskis,
  "Wedge Pond": officialSources.kananaskis,
  "Rawson Lake / Upper Kananaskis Lake": officialSources.kananaskis,
  "Kananaskis Nordic Spa": officialSources.kananaskis,
  "Banff Upper Hot Springs": {
    label: "Parks Canada Banff Upper Hot Springs",
    url: "https://parks.canada.ca/pn-np/ab/banff/sources-banff-springs",
    text: "Parks Canada describes the pool as 37-40 C and notes paid parking near the hot springs from May 15-Oct 12, 9 a.m.-9 p.m.",
  },
  "Emerald Lake": officialSources.yoho,
  "Natural Bridge": officialSources.yoho,
  "Takakkaw Falls": officialSources.yoho,
  "Field Village": officialSources.yoho,
  "Drumheller Hoodoos": {
    label: "Travel Alberta Hoodoos and Hoodoo Trail",
    url: "https://www.travelalberta.com/listings/hoodoos-and-hoodoo-trail-4517",
    text: "Travel Alberta lists the Hoodoos as year-round, beginner-friendly, no ticket required; do not climb on the fragile formations.",
  },
  "Horseshoe Canyon": {
    label: "Travel Alberta Horseshoe Canyon",
    url: "https://www.travelalberta.com/listings/horseshoe-canyon-2003",
    text: "Travel Alberta places Horseshoe Canyon beside Highway 9, about 17 km west of Drumheller.",
  },
  "Prince's Island Park": {
    label: "City of Calgary Prince's Island Park",
    url: "https://www.calgary.ca/parks/princes-island-park.html",
    text: "City park page is the best official source for current park access, construction impacts, and event restrictions.",
  },
  "Calgary Central Library": {
    label: "Calgary Public Library Central Library",
    url: "https://www.calgarylibrary.ca/read-learn-and-explore/central-library/",
    text: "Central Library is at 800 3 Street SE, by City Hall CTrain; check the library page for current hours and access.",
  },
  "Heritage Park Historical Village": {
    label: "Heritage Park official info",
    url: "https://heritagepark.ca/discover-heritage-park/",
    text: "Heritage Park says the Historical Village reopens May 16, 2026; check official hours before going.",
  },
  "CrossIron Mills Outlet": {
    label: "CrossIron Mills official visitor info",
    url: "https://www.crossironmills.com/visit/",
    text: "Large outlet shopping centre north of Calgary; use the official visitor page for current hours, transport, parking, and services before planning it as a timed stop.",
  },
  Calgary: {
    label: "Visit Calgary official visitor info",
    url: "https://www.visitcalgary.com/",
    text: "City destination rather than a timed attraction; use Visit Calgary for current events, visitor services, and neighbourhood updates.",
  },
  "Calgary Tower": {
    label: "Calgary Tower official hours",
    url: "https://www.calgarytower.com/hours",
    text: "Open daily; September-May hours are 10 a.m.-9 p.m., June-August generally 10 a.m.-10 p.m. Mon-Sat and 10 a.m.-9 p.m. Sunday, with last ride up 30 minutes before close.",
  },
  "Stephen Avenue": {
    label: "City of Calgary Stephen Avenue project",
    url: "https://www.calgary.ca/stephenavenue",
    text: "Public downtown street/pedestrian area; check the City project page for current revitalization work and access impacts.",
  },
  "Peace Bridge": {
    label: "City of Calgary Peace Bridge",
    url: "https://www.calgary.ca/bike-walk-roll/peace-bridge.html",
    text: "Public pedestrian/cycling bridge; no ticketed hours found on the official City page, but check the City page for closures or pathway notices.",
  },
  "East Village / RiverWalk": {
    label: "CMLC RiverWalk official project page",
    url: "https://www.calgarymlc.ca/riverwalk/",
    text: "Public riverside promenade open year-round for recreation and commuting; CMLC lists it as connecting Centre Street, Fort Calgary, and the Elbow River route.",
  },
  Inglewood: {
    label: "Visit Calgary Inglewood",
    url: "https://www.visitcalgary.com/things-to-do/shopping/specialty-shops/inglewood",
    text: "Neighbourhood/main-street area with shop and restaurant hours varying by business; Visit Calgary highlights 9 Ave SE, venues, dining, and local retail.",
  },
  Kensington: {
    label: "Kensington Calgary district site",
    url: "https://www.kensingtonyyc.com/",
    text: "Neighbourhood shopping/dining district; no single opening schedule, so verify individual businesses before planning around a specific stop.",
  },
  "Studio Bell / National Music Centre": {
    label: "Studio Bell official hours",
    url: "https://www.studiobell.ca/",
    text: "Studio Bell lists regular daily hours of 10 a.m.-5 p.m.; hours may vary, so confirm before visiting.",
  },
  "Scotsman's Hill Viewpoint": {
    label: "Visit Calgary viewpoint guide",
    url: "https://www.visitcalgary.com/node/6551",
    text: "Outdoor public viewpoint; Visit Calgary recommends it for skyline views, with access by car or stairs near Stampede grounds/ENMAX Park.",
  },
  "Horsethief Canyon": {
    label: "Travel Alberta Horsethief Canyon",
    url: "https://www.travelalberta.com/listings/horsethief-canyon-1477",
    text: "Travel Alberta lists the viewpoint as year-round; hiking into the canyon is not allowed because it sits on private property.",
  },
  "Downtown Drumheller / World's Largest Dinosaur": {
    label: "World's Largest Dinosaur official site",
    url: "https://worldslargestdinosaur.com/",
    text: "Official site confirms the Drumheller attraction and gift shop; check the site before going if you want to climb inside the dinosaur.",
  },
  "Badlands Interpretive Trail": {
    label: "Royal Tyrrell Badlands Interpretive Trail",
    url: "https://tyrrellmuseum.com/whats_on/activities/badlands_interpretive_trail",
    text: "Royal Tyrrell lists this as a free, all-ages outdoor 1.4 km loop from the museum through Midland Provincial Park; stay on trail.",
  },
  Canmore: {
    label: "Town of Canmore visitor info",
    url: "https://www.canmore.ca/visit",
    text: "Town destination rather than a timed attraction; use the Town visitor page for current local services, parking, and community updates.",
  },
  "Canmore Town Centre": {
    label: "Visit Downtown Canmore",
    url: "https://visitdowntowncanmore.com/",
    text: "Downtown district with business-specific hours; use the official downtown map/site for current restaurants, shops, and events.",
  },
  "Policeman's Creek Boardwalk": {
    label: "Explore Canmore Policeman's Creek Boardwalk",
    url: "https://www.explorecanmore.ca/listings/policemans-creek-boardwalk/",
    text: "Explore Canmore describes an easy, year-round boardwalk route by Policeman's Creek, connected to the town trail system.",
  },
  "Three Sisters Viewpoints": {
    label: "Town of Canmore trails and pathways",
    url: "https://www.canmore.ca/your-community/recreation/trails-and-pathways",
    text: "Outdoor viewpoint/photo area; check Town trail guidance and parking rules, stay on public routes, and keep dogs leashed where required.",
  },
  "Canmore Nordic Centre": {
    label: "Alberta Parks Canmore Nordic Centre trail report",
    url: "https://www.albertaparks.ca/parks/kananaskis/canmore-nordic-centre-pp/trail-report/",
    text: "Alberta Parks trail report is the live source for closures and conditions; some trails have had construction/fireguard closures into spring 2026.",
  },
  "Bow River Walking Areas": {
    label: "Town of Canmore trails and pathways",
    url: "https://www.canmore.ca/your-community/recreation/trails-and-pathways",
    text: "Public local trail network; Town of Canmore highlights 80+ km of trails and asks users to stay right, leash dogs, and carry bear spray.",
  },
  "Banff Town / Banff Avenue": {
    label: "Town of Banff official visitor info",
    url: "https://banff.ca/91/Visiting",
    text: "Town destination rather than a timed attraction; use the Town of Banff visitor page for current parking, transit, events, and access notes.",
  },
  "Bow Falls": {
    label: "Parks Canada Banff current conditions",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/conditions",
    text: "Outdoor waterfall/viewpoint; no fixed attraction hours found, so verify Parks Canada current conditions and closures before visiting.",
  },
  "Surprise Corner": {
    label: "Parks Canada Banff current conditions",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/conditions",
    text: "Outdoor viewpoint near Banff town; no ticketed hours found, so check Parks Canada current conditions and road/path notices.",
  },
  "Lake Minnewanka": {
    label: "Parks Canada Lake Minnewanka",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/minnewanka.aspx",
    text: "Outdoor lake/day-use area; Parks Canada recommends Roam Public Transit or BanffNow for parking information during busy periods.",
  },
  "Two Jack Lake": {
    label: "Parks Canada Lake Minnewanka area",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/minnewanka.aspx",
    text: "Outdoor lake stop on the Minnewanka loop; check Parks Canada/BanffNow for parking, road, and day-use status before going.",
  },
  "Vermilion Lakes": {
    label: "Parks Canada Vermilion Lakes / Banff conditions",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/conditions",
    text: "Outdoor viewpoint/wetland drive near Banff town; no fixed attraction hours found, so check current conditions and road notices.",
  },
  "Cascade Ponds": {
    label: "Parks Canada Banff current conditions",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/conditions",
    text: "Outdoor day-use picnic/water area; check Parks Canada current conditions for seasonal access, road notices, and wildlife closures.",
  },
  "Cave and Basin National Historic Site": {
    label: "Parks Canada Cave and Basin hours",
    url: "https://parks.canada.ca/lhn-nhs/ab/caveandbasin?wbdisable=true",
    text: "Open daily 9:30 a.m.-5 p.m. from May 15-Oct 15, 2026; Parks Canada lists closures June 15-18 and other later dates.",
  },
  "Johnston Canyon": {
    label: "Parks Canada Bow Valley Parkway access",
    url: "https://parks.canada.ca/pn-np/ab/banff/info/%20gestion-management/cyclisme-cycling",
    text: "Access can be affected by the Bow Valley Parkway cycling pilot and wildlife restriction; vehicle access to Johnston Canyon remains via Castle Junction/west end during the pilot.",
  },
  "Bow Valley Parkway": {
    label: "Parks Canada Bow Valley Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/promenade-de-la-vallee-de-la-bow-bow-valley-parkway?wbdisable=true",
    text: "Scenic 48 km road; 2026 notices include Castle Junction bridge work and seasonal travel restrictions, so check Parks Canada before driving.",
  },
  "Morant's Curve": {
    label: "Parks Canada Bow Valley Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/promenade-de-la-vallee-de-la-bow-bow-valley-parkway?wbdisable=true",
    text: "Quick roadside viewpoint on Bow Valley Parkway near Lake Louise; check current Bow Valley Parkway access before relying on this stop.",
  },
  "Herbert Lake": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Parks Canada lists Herbert Lake as an Icefields Parkway point of interest and picnic stop; check 511 Alberta before travelling.",
  },
  "Crowfoot Glacier Viewpoint": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Roadside viewpoint on the Icefields Parkway; no facilities/hours specific to the viewpoint found, so check highway and weather status.",
  },
  "Waterfowl Lakes": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Icefields Parkway lake stop/campground area; services are seasonal and the parkway has no cell coverage, so check current road conditions first.",
  },
  "Mistaya Canyon": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Short canyon stop off the Icefields Parkway; check current trail/road conditions and avoid crossing barriers near canyon edges.",
  },
  "Saskatchewan River Crossing": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Service node on the Icefields Parkway; Parks Canada notes services on the parkway are generally available June through September.",
  },
  "Weeping Wall": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Roadside cliff/waterfall viewpoint; no fixed attraction hours found, so check 511 Alberta and parkway conditions before stopping.",
  },
  "Tangle Creek Falls": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Roadside waterfall stop near the Columbia Icefield; check road/weather status and use caution crossing or parking along the parkway.",
  },
  "Pyramid Lake": {
    label: "Parks Canada Jasper plan your visit",
    url: "https://parks.canada.ca/pn-np/ab/jasper/visit/",
    text: "Outdoor lake/day-use area near Jasper town; check Parks Canada's what's-open map and bulletins for wildfire recovery impacts before going.",
  },
  "Patricia Lake": {
    label: "Parks Canada Jasper plan your visit",
    url: "https://parks.canada.ca/pn-np/ab/jasper/visit/",
    text: "Outdoor lake/day-use area near Jasper town; check Parks Canada's what's-open map, road updates, and bulletins before visiting.",
  },
  "Medicine Lake": {
    label: "Parks Canada Medicine Lake",
    url: "https://parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/medicine",
    text: "Outdoor Maligne Valley lake stop; Parks Canada explains the seasonal drainage system and links it with Maligne Canyon hydrology.",
  },
  "Maligne Canyon": {
    label: "Parks Canada Maligne Canyon closure",
    url: "https://parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/canyon-maligne",
    text: "Parks Canada says Maligne Canyon remains closed until further notice and will remain closed for the 2026 season during wildfire recovery work.",
  },
  "Mount Edith Cavell Area": {
    label: "Parks Canada Mount Edith Cavell closure",
    url: "https://parks.canada.ca/en/pn-np/ab/jasper/activ/itineraires-itineraries/cavell",
    text: "Parks Canada says Cavell Road remains closed for the 2026 season while recovery and rehabilitation work continue.",
  },
  "Kicking Horse River Viewpoints": {
    label: "Parks Canada Yoho conditions",
    url: "https://www.parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Outdoor viewpoint stops around Field/Kicking Horse River; check Yoho road and trail conditions for current access.",
  },
  "Atlas Coal Mine National Historic Site": {
    label: "Atlas Coal Mine official hours",
    url: "https://atlascoalmine.ab.ca/",
    text: "Open daily May 15-September 7, 2026, 10 a.m.-5 p.m.; last site entry is 4 p.m. Public tours can be booked up to two weeks ahead.",
  },
  "Lake Louise Summer Gondola": {
    label: "Lake Louise Summer Gondola official opening",
    url: "https://www.skilouise.com/things-to-do/summer-gondola-opening-day/",
    text: "The operator lists Summer Gondola opening day as June 5, 2026, with lakeshore shuttles already running and Moraine Lake service starting June 1.",
  },
  "Banff Park Museum": {
    label: "Parks Canada Banff Park Museum hours",
    url: "https://parks.canada.ca/lhn-nhs/ab/banff/visit/heures-hours",
    text: "Parks Canada lists May 15-October 15 hours as Thursday-Monday, 9:30 a.m.-5 p.m.; closed Tuesday-Wednesday.",
  },
  "Wapta Falls": {
    label: "Parks Canada Yoho hiking information",
    url: "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day.aspx",
    text: "Parks Canada lists Wapta Falls as a short Yoho hike; check Yoho trail conditions because spring/early-summer road and trail status can vary.",
  },
  "Golden Skybridge": {
    label: "Golden Skybridge official hours",
    url: "https://www.skybridgegolden.com/Golden-Skybridge-Hours-of-Operation.html",
    text: "Seasonal attraction; official hours list May 19-June 20 as 10 a.m.-6 p.m. Mon-Fri and 10 a.m.-8 p.m. Sat-Sun, with last entry 30 minutes before close for bridge passes.",
  },
  "Royal Tyrrell Museum": {
    label: "Royal Tyrrell Museum official hours",
    url: "https://tyrrellmuseum.com/visit/hours_admission",
    text: "Open daily 9 a.m.-9 p.m. from May 15-August 31; last ticket time is 7:30 p.m. and no entry after 8 p.m.",
  },
  "Quarry Lake": {
    label: "Town of Canmore Quarry Lake",
    url: "https://www.canmore.ca/your-community/recreation/outdoor-recreation/parks-playgrounds-sport-fields",
    text: "Town-managed outdoor recreation area on Spray Lakes Road; check Town of Canmore pages for parking, lake-use rules, and seasonal notices.",
  },
  Kananaskis: {
    label: "Alberta Kananaskis Conservation Pass",
    url: "https://www.alberta.ca/kananaskis-conservation-pass",
    text: "Vehicle parking requires a Kananaskis Conservation Pass in Kananaskis Country and Bow Valley provincial sites; verify pass coverage before stopping.",
  },
  "Barrier Lake": {
    label: "Alberta Parks Barrier Lake area",
    url: "https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/",
    text: "Outdoor Kananaskis lake/day-use area; check Alberta Parks advisories and confirm your vehicle has the required Conservation Pass.",
  },
  "Kananaskis Village": {
    label: "Alberta Parks Kananaskis Country",
    url: "https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/",
    text: "Village/service area in Kananaskis Country; nearby trail and parking status can change, and vehicle parking requires a Conservation Pass.",
  },
  "Troll Falls": {
    label: "Alberta Parks Kananaskis trail reports",
    url: "https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/advisories-public-safety/trail-reports/",
    text: "Popular Kananaskis trail; check Alberta Parks trail reports/advisories for mud, ice, construction, wildlife, or closure updates before hiking.",
  },
  "Wedge Pond": {
    label: "Alberta Parks Kananaskis advisories",
    url: "https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/advisories-public-safety/",
    text: "Outdoor pond/day-use stop in Kananaskis Country; check Alberta Parks advisories and Conservation Pass requirements before parking.",
  },
  "Banff Gondola / Sulphur Mountain": {
    label: "Banff Gondola official hours",
    url: "https://www.banffjaspercollection.com/attractions/banff-gondola/hours-location/",
    text: "Official 2026 schedule lists May 1-June 19 as 9 a.m.-9 p.m., last ride up 7:30 p.m.; free shuttle runs May 15-Oct 12 with same-day ticket.",
  },
  "Lake Louise": {
    label: "Parks Canada Lake Louise shuttle and parking",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise?genid=thisiscanada_mtn_pc_shuttle",
    text: "Lake Louise Lakeshore shuttle runs May 15-Oct 12, 2026; departures every 30 minutes, parking is limited and paid at the lakeshore during shuttle season.",
  },
  "Moraine Lake": {
    label: "Parks Canada Moraine Lake shuttle",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise?genid=thisiscanada_mtn_pc_shuttle",
    text: "Moraine Lake shuttle runs June 1-Oct 12, 2026 weather permitting; Moraine Lake Road is closed to personal vehicles year-round.",
  },
  "Fairmont Chateau Lake Louise Area": {
    label: "Parks Canada Lake Louise access",
    url: "https://parks.canada.ca/pn-np/ab/banff/activ/~/~/~/link.aspx?_id=024C458B6B0A4916AC7C55F89C9ED6C3&_z=z",
    text: "The Lake Louise lakeshore parking lot often fills by sunrise in summer; Parks Canada recommends planning around shuttles and paid parking.",
  },
  "Lake Louise Lakeshore Trail": {
    label: "Parks Canada Lake Louise access",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise?genid=thisiscanada_mtn_pc_shuttle",
    text: "Lakeshore access is tied to Lake Louise parking/shuttle conditions; shuttle season is May 15-Oct 12, 2026.",
  },
  "Icefields Parkway Scenic Drive": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Parks Canada says to allow a full day one-way, carry a park pass, expect no cell coverage, and check 511 Alberta before travel.",
  },
  "Bow Lake": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Roadside lake stop on the Icefields Parkway; no fixed attraction hours, but road/weather conditions and limited parkway services matter.",
  },
  "Peyto Lake": {
    label: "Parks Canada Icefields Parkway",
    url: "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/glaciers-icefields.aspx",
    text: "Viewpoint stop on the Icefields Parkway; check 511 Alberta and Parks Canada conditions before travelling, especially early season.",
  },
  "Columbia Icefield / Athabasca Glacier": {
    label: "Parks Canada Athabasca Glacier safety",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/glacier-athabasca",
    text: "Parks Canada warns the glacier is dangerous; do not cross barriers. For paid tours, check Columbia Icefield operator hours separately.",
  },
  "Glacier Skywalk": {
    label: "Columbia Icefield official hours and location",
    url: "https://www.banffjaspercollection.com/attractions/columbia-icefield/location-hours/",
    text: "Skywalk access is via shuttle from the Glacier Discovery Centre; arrive 30 minutes early and expect little-to-no cell service on the parkway.",
  },
  "Athabasca Falls": {
    label: "Parks Canada Athabasca Falls",
    url: "https://parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/athabasca?pubDate=20250712",
    text: "Outdoor waterfall viewpoint; Parks Canada warns mist makes rocks slippery and visitors must not cross railings.",
  },
  "Sunwapta Falls": {
    label: "Parks Canada Sunwapta Falls",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/sunwapta",
    text: "Outdoor waterfall viewpoint on the Icefields Parkway; Parks Canada warns rocks can be slippery and visitors must not cross railings.",
  },
  "Jasper Town": {
    label: "Parks Canada Jasper what's open",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/visit/ouvert-fermee-open-closed?wbdisable=true",
    text: "Jasper town is worth planning around current wildfire-recovery updates; check Parks Canada's what's-open page before committing days there.",
  },
  "Maligne Lake": {
    label: "Parks Canada Maligne Lake",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/lac-maligne",
    text: "Parks Canada notes Spirit Island is 14 km up-lake with no road or trail access; boat tours or private non-motorized craft are required.",
  },
  "Spirit Island Boat Cruise": {
    label: "Parks Canada Maligne Lake / Spirit Island access",
    url: "https://www.parks.canada.ca/pn-np/ab/jasper/activ/itineraires-itineraries/lac-maligne",
    text: "Spirit Island has no road or trail access; reach it by commercial boat tour or private non-motorized craft, subject to seasonal/operator status.",
  },
  "Emerald Lake": {
    label: "Parks Canada Yoho trail and road conditions",
    url: "https://www.parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Outdoor lake stop in Yoho; check Parks Canada Yoho road/trail conditions for current access, snow, and seasonal advisories.",
  },
  "Lake O'Hara": {
    label: "Parks Canada Lake O'Hara reservations",
    url: "https://parks.canada.ca/pn-np/bc/yoho/activ/~/~/link.aspx?_id=0BFD42D6D86F4CD5BA7A11E332AB75DE&_z=z",
    text: "Parks Canada says the 2026 day-use shuttle runs June 19-October 4 by advance random-draw reservation; prime hiking season is July through late September, so this is not practical for June 6-14.",
  },
  "Natural Bridge": {
    label: "Parks Canada Yoho trail and road conditions",
    url: "https://www.parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/etat-sentiers-trail-conditions?wbdisable=true",
    text: "Outdoor Kicking Horse River viewpoint in Yoho; check Parks Canada conditions before visiting and stay behind barriers near fast water.",
  },
  "Field Village": {
    label: "Parks Canada Yoho visitor info",
    url: "https://parks.canada.ca/pn-np/bc/yoho/visit",
    text: "Small Yoho village/service stop; check Parks Canada visitor info and Yoho road conditions for current seasonal access.",
  },
};

const decisionInfo = {
  Calgary: {
    main: "City base, food, logistics, and light downtown wandering.",
    effort: "Easy, urban.",
    time: "Half day to 1 day, or use as an arrival/departure anchor.",
    bestFor: "Resetting after flights, restaurants, skyline views, and flexible weather-proof plans.",
    do: "Pick one compact area rather than trying to cover the whole city: downtown/RiverWalk, Inglewood, Kensington, or a viewpoint.",
  },
  "Calgary Tower": {
    main: "Paid skyline viewpoint.",
    effort: "Easy, elevator-based.",
    time: "45-75 min.",
    bestFor: "A quick orientation view over downtown and the Rockies on a clear day.",
    do: "Go near sunset if timing works, then walk Stephen Avenue or the downtown core after.",
  },
  "Stephen Avenue": {
    main: "Downtown pedestrian street and restaurant stroll.",
    effort: "Easy walk.",
    time: "30-90 min.",
    bestFor: "Food, architecture, people-watching, and a simple first-night Calgary walk.",
    do: "Use it as a low-effort dinner or coffee corridor rather than a destination that needs lots of time.",
  },
  "Peace Bridge": {
    main: "Short river walk and architecture photo stop.",
    effort: "Easy, flat.",
    time: "15-45 min.",
    bestFor: "Photos, Bow River paths, and linking downtown with Prince's Island Park.",
    do: "Combine with the river pathway instead of driving there as a standalone stop.",
  },
  "Prince's Island Park": {
    main: "Urban park and Bow River walk.",
    effort: "Easy, flat.",
    time: "30-90 min.",
    bestFor: "Green space, picnic energy, and a relaxed Calgary morning.",
    do: "Walk the island loop and connect to Peace Bridge or Eau Claire paths.",
  },
  "East Village / RiverWalk": {
    main: "Riverside urban walk.",
    effort: "Easy, flat.",
    time: "30-90 min.",
    bestFor: "A polished downtown stroll with cafes, public spaces, and river views.",
    do: "Pair with Central Library, Studio Bell, or Inglewood to avoid extra driving.",
  },
  Inglewood: {
    main: "Neighbourhood food, shops, and historic main street.",
    effort: "Easy, urban.",
    time: "1-2 hr.",
    bestFor: "Restaurants, small shops, breweries, and a more local Calgary feel.",
    do: "Use it for lunch/dinner and a short 9 Ave SE wander.",
  },
  Kensington: {
    main: "Neighbourhood cafes, restaurants, and browsing.",
    effort: "Easy, urban.",
    time: "1-2 hr.",
    bestFor: "Coffee, casual food, and a walkable district close to downtown.",
    do: "Make it a meal stop rather than a major sightseeing block.",
  },
  "Studio Bell / National Music Centre": {
    main: "Indoor music museum.",
    effort: "Easy, indoor.",
    time: "1.5-2.5 hr.",
    bestFor: "Bad weather, music history, architecture, and a more curated Calgary stop.",
    do: "Go if you want an indoor cultural stop; skip if the weather is perfect and you prefer outdoor time.",
  },
  "Calgary Central Library": {
    main: "Architecture and indoor browsing.",
    effort: "Easy, indoor.",
    time: "20-60 min.",
    bestFor: "A quick beautiful building stop near City Hall and East Village.",
    do: "Walk inside, look up through the atrium, and pair with Studio Bell or RiverWalk.",
  },
  "Scotsman's Hill Viewpoint": {
    main: "Drive-up skyline viewpoint.",
    effort: "Easy.",
    time: "15-30 min.",
    bestFor: "Calgary skyline photos, especially around golden hour.",
    do: "Treat it as a quick photo stop if you are nearby; no need to allocate a full block.",
  },
  "Heritage Park Historical Village": {
    main: "Large living-history museum.",
    effort: "Easy to moderate walking.",
    time: "2-5 hr.",
    bestFor: "Families, history, trains/boats, and a fuller Calgary attraction.",
    do: "Only choose it if you want a substantial museum-style stop, not just a quick look.",
  },
  "Calgary Zoo": {
    main: "Zoo and conservatory visit.",
    effort: "Easy to moderate walking.",
    time: "2-4 hr.",
    bestFor: "Families, animal exhibits, and a weather-flexible Calgary activity.",
    do: "Good backup if mountain weather is poor, but it can consume a large part of the day.",
  },
  "TELUS Spark Science Centre": {
    main: "Indoor science centre.",
    effort: "Easy, indoor.",
    time: "2-3 hr.",
    bestFor: "Kids, interactive exhibits, and bad-weather planning.",
    do: "Use as a family-oriented backup rather than a must-see Rockies trip stop.",
  },
  "Glenbow Museum": {
    main: "Art and culture museum stop.",
    effort: "Easy, indoor.",
    time: "1-2.5 hr.",
    bestFor: "Art, regional history, and a compact downtown indoor option.",
    do: "Check what is open before committing, then pair with Stephen Avenue or Central Library.",
  },
  "Olympic Plaza": {
    main: "Downtown public square.",
    effort: "Easy.",
    time: "10-30 min.",
    bestFor: "Passing through the civic core, not a standalone trip highlight.",
    do: "Use it as part of a downtown walk if construction/events make it worthwhile.",
  },
  "CrossIron Mills Outlet": {
    main: "Outlet shopping mall.",
    effort: "Easy, indoor.",
    time: "1-3 hr.",
    bestFor: "Shopping, snacks, and a practical stop between Calgary and Drumheller/airport routes.",
    do: "Add only if shopping is genuinely desired; it is useful, not scenic.",
  },
  "Royal Tyrrell Museum": {
    main: "World-class dinosaur and paleontology museum.",
    effort: "Easy, indoor.",
    time: "2-4 hr.",
    bestFor: "Dinosaurs, fossils, badlands context, and an all-weather anchor for Drumheller.",
    do: "Make this the main Drumheller timed attraction, then add one canyon and the hoodoos around it.",
  },
  "Horseshoe Canyon": {
    main: "Badlands viewpoint and optional short canyon walk.",
    effort: "Easy viewpoint; moderate if you descend.",
    time: "20-75 min.",
    bestFor: "Fast dramatic badlands scenery west of Drumheller.",
    do: "Stop at the rim even if you do not hike down; descend only if heat, mud, and footwear are reasonable.",
  },
  "Drumheller Hoodoos": {
    main: "Short badlands formation walk and photo stop.",
    effort: "Easy, short walk.",
    time: "20-45 min.",
    bestFor: "Iconic hoodoo photos and a quick geology stop.",
    do: "Stay on the paths and platforms; the formations are fragile and this works best as a short stop.",
  },
  "Horsethief Canyon": {
    main: "Badlands rim viewpoint.",
    effort: "Easy viewpoint.",
    time: "15-40 min.",
    bestFor: "Big layered canyon views without a long hike.",
    do: "Use it as a scenic add-on if you are already near the museum or north of Drumheller.",
  },
  "Downtown Drumheller / World's Largest Dinosaur": {
    main: "Town stop, food, and novelty photo.",
    effort: "Easy.",
    time: "30-90 min.",
    bestFor: "Lunch, bathrooms, souvenirs, and a playful dinosaur photo.",
    do: "Keep it practical: eat, stretch, see the big dinosaur, then move on to the museum or hoodoos.",
  },
  "Badlands Interpretive Trail": {
    main: "Short interpretive badlands loop near the museum.",
    effort: "Easy to moderate, exposed.",
    time: "30-60 min.",
    bestFor: "Learning the landscape right beside Royal Tyrrell without adding much driving.",
    do: "Do it before or after the museum if weather is not too hot, windy, or muddy.",
  },
  "Atlas Coal Mine National Historic Site": {
    main: "Historic coal mine site and guided tours.",
    effort: "Easy to moderate walking; some tours add stairs/uneven ground.",
    time: "1.5-3 hr.",
    bestFor: "Industrial history, guided storytelling, and a different side of the badlands.",
    do: "Book a tour if you care about history; otherwise it is less essential than the museum/canyons.",
  },
  "Star Mine Suspension Bridge": {
    main: "Short bridge walk and river photo stop.",
    effort: "Easy.",
    time: "15-30 min.",
    bestFor: "A quick historic/novelty stop near Drumheller.",
    do: "Add if nearby; skip if you are behind schedule.",
  },
  "Bleriot Ferry": {
    main: "Small seasonal cable ferry crossing.",
    effort: "Easy, drive-on if operating.",
    time: "10-25 min plus wait.",
    bestFor: "A quirky route moment and rural river scenery.",
    do: "Only route this way if it is operating and does not cost you key museum/canyon time.",
  },
  "Wayne / Last Chance Saloon": {
    main: "Tiny hamlet and character meal/drink stop.",
    effort: "Easy.",
    time: "45-90 min.",
    bestFor: "Atmosphere, old mining-road feel, and a memorable side stop.",
    do: "Good if you want a slower, quirky Drumheller day; skip on a tight itinerary.",
  },
  "Orkney Viewpoint": {
    main: "Roadside valley viewpoint.",
    effort: "Easy.",
    time: "10-25 min.",
    bestFor: "Wide Red Deer River/badlands views with minimal effort.",
    do: "Use as a quick scenic pullout if it fits your driving route.",
  },
  "Dinosaur Provincial Park": {
    main: "Major badlands park and fossil landscape.",
    effort: "Easy viewpoints to guided hikes.",
    time: "Half day to full day, plus long detour.",
    bestFor: "Deep badlands scenery if you are willing to commit a separate route.",
    do: "Skip for this itinerary unless you intentionally add a southeast Alberta detour.",
  },
  Canmore: {
    main: "Mountain town base, food, walks, and views.",
    effort: "Easy, flexible.",
    time: "Half day to multi-night base.",
    bestFor: "A less hectic base than Banff with strong access to Kananaskis and Banff.",
    do: "Use town walks, dinner, and nearby viewpoints as flexible pieces around bigger park days.",
  },
  "Canmore Town Centre": {
    main: "Walkable town core with food and shops.",
    effort: "Easy.",
    time: "45-120 min.",
    bestFor: "Dinner, coffee, supplies, and mountain-town atmosphere.",
    do: "Park once and wander; it is a practical base stop more than a major attraction.",
  },
  "Policeman's Creek Boardwalk": {
    main: "Easy boardwalk nature walk.",
    effort: "Easy, flat.",
    time: "30-60 min.",
    bestFor: "Low-effort creek, wetland, and mountain views right in town.",
    do: "Great arrival-evening or morning walk when you want scenery without a real hike.",
  },
  "Quarry Lake": {
    main: "Lake picnic, swim/sit spot, and mountain views.",
    effort: "Easy.",
    time: "30-90 min.",
    bestFor: "Relaxing near Canmore with Three Sisters views.",
    do: "Use it as a chill stop, not a hike; parking and crowds can decide whether it is worth it.",
  },
  "Grassi Lakes": {
    main: "Short hike to bright blue-green lakes.",
    effort: "Moderate, uphill; trail choice matters.",
    time: "1.5-2.5 hr.",
    bestFor: "A scenic Canmore hike with a strong payoff for modest effort.",
    do: "Check trail conditions, bring footwear, and choose the easier route if you want a gentler day.",
  },
  "Three Sisters Viewpoints": {
    main: "Mountain photo viewpoints.",
    effort: "Easy, depending on access point.",
    time: "15-45 min.",
    bestFor: "Classic Canmore peak photos.",
    do: "Use as a quick golden-hour or morning stop; respect signed private/property restrictions.",
  },
  "Canmore Nordic Centre": {
    main: "Trail network for walking, biking, and recreation.",
    effort: "Easy to strenuous depending on trail.",
    time: "1-3 hr.",
    bestFor: "Active time near town, especially biking or structured trails.",
    do: "Choose it if you want recreation, not a single scenic viewpoint; check trail closures first.",
  },
  "Bow River Walking Areas": {
    main: "Easy riverside walking in Canmore.",
    effort: "Easy, mostly flat.",
    time: "30-90 min.",
    bestFor: "Gentle scenery, town access, and a no-reservation walk.",
    do: "Pair with downtown coffee or dinner for a low-effort Canmore block.",
  },
  Kananaskis: {
    main: "Mountain region for lakes, hikes, and quieter scenery.",
    effort: "Easy viewpoints to strenuous hikes.",
    time: "Half day to full day.",
    bestFor: "A wilder-feeling alternative/add-on to Banff.",
    do: "Pick one cluster, such as Barrier Lake or Kananaskis Village/Troll Falls, and account for the vehicle pass.",
  },
  "Barrier Lake": {
    main: "Reservoir/lake viewpoint and shoreline stop.",
    effort: "Easy unless adding nearby hikes.",
    time: "20-75 min.",
    bestFor: "A quick Kananaskis lake scene close to Canmore/Calgary.",
    do: "Stop for photos or a picnic; do not over-prioritize it if you already have many alpine lakes.",
  },
  "Kananaskis Village": {
    main: "Service hub and trail access point.",
    effort: "Easy.",
    time: "30-90 min, more with nearby walks.",
    bestFor: "Bathrooms, food/services, spa access, and a civilized Kananaskis base.",
    do: "Use it as an anchor for Troll Falls, Nordic Spa, or short village walks.",
  },
  "Troll Falls": {
    main: "Short waterfall hike.",
    effort: "Easy to moderate.",
    time: "1-2 hr.",
    bestFor: "A family-friendly Kananaskis hike with a clear destination.",
    do: "Good if you want a manageable hike day; check for mud, ice, or closure notices.",
  },
  "Wedge Pond": {
    main: "Small pond and mountain reflection stop.",
    effort: "Easy.",
    time: "20-45 min.",
    bestFor: "Quiet scenery and a quick photo/picnic stop.",
    do: "Add as a low-effort Kananaskis stop, especially if driving deeper into the valley.",
  },
  "Rawson Lake / Upper Kananaskis Lake": {
    main: "Lake scenery and hiking area.",
    effort: "Easy lakeshore to moderate/strenuous hikes.",
    time: "1 hr for lakeshore; 3-5 hr for Rawson Lake.",
    bestFor: "A bigger hiking-oriented Kananaskis day.",
    do: "Only choose this if trail conditions are good and you want to trade sightseeing quantity for hiking quality.",
  },
  "Kananaskis Nordic Spa": {
    main: "Paid spa and relaxation stop.",
    effort: "Easy, reservation/timed entry may matter.",
    time: "2-4 hr.",
    bestFor: "Recovery after hikes and a deliberate rest block.",
    do: "Use when you want to slow the itinerary down; it competes with sightseeing time.",
  },
  "Banff Town / Banff Avenue": {
    main: "Mountain town centre, food, shops, and base logistics.",
    effort: "Easy, urban.",
    time: "1-3 hr.",
    bestFor: "Dinner, supplies, classic Banff atmosphere, and transit connections.",
    do: "Walk Banff Avenue, eat, and avoid trying to park repeatedly during busy hours.",
  },
  "Bow Falls": {
    main: "Waterfall viewpoint and short walk.",
    effort: "Easy.",
    time: "20-45 min.",
    bestFor: "A quick scenic stop close to town.",
    do: "Pair with Surprise Corner or Banff Springs area instead of treating it as a long activity.",
  },
  "Surprise Corner": {
    main: "Viewpoint toward Fairmont Banff Springs and Bow Valley.",
    effort: "Easy.",
    time: "10-25 min.",
    bestFor: "Classic Banff postcard view with minimal time.",
    do: "Combine with Bow Falls; stop only briefly unless the light is excellent.",
  },
  "Banff Gondola / Sulphur Mountain": {
    main: "Paid gondola to summit boardwalk and big views.",
    effort: "Easy by gondola; strenuous if hiking up.",
    time: "2-3 hr.",
    bestFor: "High-elevation views without a mountain hike.",
    do: "Book/plan timing carefully; clear weather matters more than almost anything here.",
  },
  "Lake Minnewanka": {
    main: "Large lake scenery, shoreline walk, picnic, or boat cruise.",
    effort: "Easy unless hiking further.",
    time: "30 min to 2.5 hr.",
    bestFor: "Big water/mountain views near Banff with multiple easy stops.",
    do: "Drive the Minnewanka loop and combine with Two Jack Lake or Cascade Ponds.",
  },
  "Two Jack Lake": {
    main: "Small scenic lake and reflection/photo stop.",
    effort: "Easy.",
    time: "20-60 min.",
    bestFor: "Calm lake views near Banff, especially morning/evening.",
    do: "Pair with Lake Minnewanka; do not spend long unless you picnic or sit by the water.",
  },
  "Vermilion Lakes": {
    main: "Wetland/lake drive and sunset viewpoint.",
    effort: "Easy.",
    time: "20-60 min.",
    bestFor: "Reflections, wildlife chances, and sunset near Banff town.",
    do: "Drive or bike the road slowly and stop at pullouts; best as a flexible evening add-on.",
  },
  "Cascade Ponds": {
    main: "Picnic area, ponds, and relaxed mountain views.",
    effort: "Easy.",
    time: "30-90 min.",
    bestFor: "Low-effort picnic or rest stop near Banff.",
    do: "Use when you want a calm break, not when you are chasing the most dramatic views.",
  },
  "Cave and Basin National Historic Site": {
    main: "Historic site about Banff's park origins and hot springs.",
    effort: "Easy, indoor/outdoor.",
    time: "1-1.5 hr.",
    bestFor: "History, interpretation, and a compact weather-flexible stop.",
    do: "Good if you want context; skip if your priority is only mountains and lakes.",
  },
  "Banff Park Museum": {
    main: "Small historic natural-history museum.",
    effort: "Easy, indoor.",
    time: "30-75 min.",
    bestFor: "Bad weather, quick heritage stop, and old Banff character.",
    do: "Use as a compact indoor backup near Banff Avenue.",
  },
  "Banff Upper Hot Springs": {
    main: "Paid hot springs soak.",
    effort: "Easy.",
    time: "1-2 hr.",
    bestFor: "Recovery after walking/hiking and a classic Banff relaxation stop.",
    do: "Go early/late to reduce crowds; combine with gondola area if timing works.",
  },
  "Tunnel Mountain Viewpoint": {
    main: "Short viewpoint or easy summit hike area.",
    effort: "Easy viewpoint; moderate hike if summiting.",
    time: "15 min to 2 hr.",
    bestFor: "Views over Banff without leaving town far behind.",
    do: "Choose the viewpoint for quick scenery or the hike if you want a manageable workout.",
  },
  "Hoodoos Viewpoint": {
    main: "Viewpoint over Bow Valley and hoodoo formations.",
    effort: "Easy viewpoint; optional short walking.",
    time: "20-45 min.",
    bestFor: "A quick Banff view that is different from lakes and waterfalls.",
    do: "Add if driving Tunnel Mountain Road; skip if time is tight.",
  },
  "Mount Norquay Lookout": {
    main: "Drive-up viewpoint above Banff.",
    effort: "Easy.",
    time: "15-35 min.",
    bestFor: "Town and valley views with very little walking.",
    do: "Good for a quick overlook; road/time tradeoff decides whether it is worth it.",
  },
  "Bankhead Ruins": {
    main: "Short walk through historic coal-mining ruins.",
    effort: "Easy to moderate short walk.",
    time: "30-75 min.",
    bestFor: "History plus forested ruins near the Minnewanka loop.",
    do: "Add if you like abandoned/history stops; skip if you only want scenery.",
  },
  "Lake Minnewanka Boat Cruise": {
    main: "Paid scenic boat cruise.",
    effort: "Easy, timed booking.",
    time: "1-1.5 hr plus arrival buffer.",
    bestFor: "Seeing more of Lake Minnewanka without hiking.",
    do: "Choose this instead of extra lakeside wandering if you want a structured activity.",
  },
  "Johnston Canyon": {
    main: "Popular canyon waterfall hike.",
    effort: "Easy to moderate, paved/railed but busy.",
    time: "1.5-3 hr depending on lower/upper falls.",
    bestFor: "Waterfalls, canyon walls, and a classic Banff walk.",
    do: "Start early or use transit/parking strategy; crowds and access rules matter.",
  },
  "Lake Louise": {
    main: "Iconic alpine lake viewpoint and lakeshore walk.",
    effort: "Easy at lakeshore; hikes range moderate to strenuous.",
    time: "45 min to 3 hr, more with hikes.",
    bestFor: "Classic scenery, photos, and access to Lake Agnes/Plain of Six Glaciers hikes.",
    do: "Plan parking/shuttle first; at minimum walk part of the lakeshore trail.",
  },
  "Moraine Lake": {
    main: "Iconic alpine lake viewpoint and short walks.",
    effort: "Easy once you arrive; access logistics are the hard part.",
    time: "1-2 hr, more with hikes.",
    bestFor: "One of the highest-value lake views in the Rockies.",
    do: "Secure shuttle/transport and go early if possible; climb the Rockpile viewpoint first.",
  },
  "Lake Louise Summer Gondola": {
    main: "Paid sightseeing gondola/chairlift at the ski resort.",
    effort: "Easy.",
    time: "1.5-2.5 hr.",
    bestFor: "Panoramic views and possible wildlife-viewing from a controlled area.",
    do: "Choose if weather is clear or Moraine/Lake Louise logistics leave extra time nearby.",
  },
  "Fairmont Chateau Lake Louise Area": {
    main: "Hotel/lakeshore area for views, food, and indoor backup.",
    effort: "Easy.",
    time: "30-90 min.",
    bestFor: "A polished lakeshore experience and shelter if weather turns.",
    do: "Use as part of the Lake Louise stop, not as a separate destination unless dining.",
  },
  "Lake Louise Lakeshore Trail": {
    main: "Easy lakeside walk.",
    effort: "Easy, mostly flat.",
    time: "45-90 min out and back as desired.",
    bestFor: "Enjoying Lake Louise beyond the crowded first viewpoint.",
    do: "Walk at least 10-20 minutes down the shore for calmer views.",
  },
  "Bow Valley Parkway": {
    main: "Scenic drive with viewpoints and Johnston Canyon access.",
    effort: "Easy driving; access restrictions can apply.",
    time: "1-3 hr depending on stops.",
    bestFor: "A slower, prettier alternative to the Trans-Canada between Banff and Lake Louise.",
    do: "Use when open and convenient; combine with Johnston Canyon or Castle Junction area.",
  },
  "Morant's Curve": {
    main: "Roadside train and mountain viewpoint.",
    effort: "Very easy; short pullout/photo stop.",
    time: "10-30 min, longer only if waiting for a train.",
    bestFor: "Classic Bow River, railway, and mountain photos.",
    do: "Add while driving Bow Valley Parkway; treat it as a quick stop unless you specifically want to wait for a train.",
  },
  "Lake Agnes Tea House Hike": {
    main: "Moderate hike to lake and historic tea house.",
    effort: "Moderate uphill.",
    time: "3-4.5 hr.",
    bestFor: "A classic Lake Louise hike with a rewarding destination.",
    do: "Check early-season trail conditions and bring layers; skip if you need a low-effort day.",
  },
  "Plain of Six Glaciers Hike": {
    main: "Longer hike toward glacier views and tea house area.",
    effort: "Moderate to strenuous.",
    time: "4.5-6.5 hr.",
    bestFor: "A bigger Lake Louise hiking day with alpine scenery.",
    do: "Choose only if conditions and energy are good; it will dominate the day.",
  },
  "Fairview Lookout": {
    main: "Short uphill lookout over Lake Louise.",
    effort: "Moderate short climb.",
    time: "45-90 min.",
    bestFor: "A quick elevated view when you do not want a long hike.",
    do: "Good compromise if Lake Agnes/Plain of Six Glaciers feel too much.",
  },
  "Paradise Valley": {
    main: "Hiking-oriented valley area near Moraine/Lake Louise.",
    effort: "Moderate to strenuous.",
    time: "Half day to full day.",
    bestFor: "Experienced hikers seeking a quieter, bigger outing.",
    do: "Do not add casually; check conditions, restrictions, and bear-safety guidance.",
  },
  "Icefields Parkway Scenic Drive": {
    main: "Full scenic mountain highway drive.",
    effort: "Easy driving, but long and remote.",
    time: "Full day one-way with stops.",
    bestFor: "One of the highest-value scenic drives in the trip.",
    do: "Start early, fuel up, pack food/water, expect no cell service, and choose stops before driving.",
  },
  "Herbert Lake": {
    main: "Easy roadside lake stop.",
    effort: "Easy.",
    time: "10-30 min.",
    bestFor: "A calm first Icefields Parkway stop and possible reflections.",
    do: "Stop if light is good; skip if you need to save time for Bow/Peyto/Icefield.",
  },
  "Bow Lake": {
    main: "Large roadside alpine lake viewpoint.",
    effort: "Easy.",
    time: "20-60 min.",
    bestFor: "Big glacier-fed lake scenery with minimal effort.",
    do: "Prioritize this as one of the core Icefields stops; walk the shore briefly if weather is nice.",
  },
  "Crowfoot Glacier Viewpoint": {
    main: "Roadside glacier viewpoint.",
    effort: "Easy.",
    time: "5-15 min.",
    bestFor: "Quick glacier photo and context near Bow Lake.",
    do: "Treat as a pullout, not a major activity.",
  },
  "Peyto Lake": {
    main: "Short walk to a famous turquoise lake overlook.",
    effort: "Easy to moderate short uphill.",
    time: "30-60 min.",
    bestFor: "Huge scenic payoff for relatively little effort.",
    do: "Prioritize it; bring layers because weather at the viewpoint can feel different from the road.",
  },
  "Waterfowl Lakes": {
    main: "Roadside lake scenery and picnic/campground area.",
    effort: "Easy.",
    time: "15-45 min.",
    bestFor: "A quieter lake stop between Peyto and Mistaya.",
    do: "Good if you need a break; skip if the day is already stop-heavy.",
  },
  "Mistaya Canyon": {
    main: "Short walk to a narrow canyon viewpoint.",
    effort: "Easy to moderate short trail.",
    time: "30-60 min.",
    bestFor: "Powerful river/canyon scenery on the Parkway.",
    do: "Worth adding if trail conditions are fine; stay back from edges and barriers.",
  },
  "Saskatchewan River Crossing": {
    main: "Service stop and route junction.",
    effort: "Easy.",
    time: "10-30 min.",
    bestFor: "Fuel/food/restroom planning more than scenery.",
    do: "Use practically; do not count on many services elsewhere along the Parkway.",
  },
  "Weeping Wall": {
    main: "Roadside cliff and seasonal waterfall view.",
    effort: "Easy pullout/drive-by.",
    time: "5-15 min.",
    bestFor: "A quick dramatic wall view, especially with flowing water.",
    do: "Stop only if parking and traffic make it easy.",
  },
  "Columbia Icefield / Athabasca Glacier": {
    main: "Glacier viewpoint and paid glacier tour hub.",
    effort: "Easy viewpoint; paid tour is structured.",
    time: "45 min viewpoint; 2-3 hr with tour.",
    bestFor: "Seeing a major icefield/glacier area and understanding glacier retreat.",
    do: "Do not walk onto the glacier unless on an approved tour; decide ahead if Ice Explorer is worth the time/cost.",
  },
  "Glacier Skywalk": {
    main: "Paid glass-floored canyon viewpoint.",
    effort: "Easy, shuttle-based.",
    time: "1-1.5 hr with logistics.",
    bestFor: "A structured attraction and dramatic valley view.",
    do: "Choose if you like engineered viewpoints; skip if you prefer free natural stops.",
  },
  "Tangle Creek Falls": {
    main: "Roadside waterfall stop.",
    effort: "Easy, but roadside caution needed.",
    time: "10-20 min.",
    bestFor: "A quick waterfall photo near the Columbia Icefield.",
    do: "Pull over only where safe; it is a short stop, not a hike.",
  },
  "Sunwapta Falls": {
    main: "Waterfall viewpoint with optional short walking.",
    effort: "Easy viewpoint.",
    time: "20-45 min.",
    bestFor: "A strong waterfall stop between Icefield and Jasper.",
    do: "Worth stopping if driving the full Parkway; stay behind barriers.",
  },
  "Athabasca Falls": {
    main: "Powerful waterfall and canyon viewpoint.",
    effort: "Easy, short paths/stairs.",
    time: "30-60 min.",
    bestFor: "One of the best low-effort waterfall stops near Jasper.",
    do: "Prioritize it; the paths and viewpoints are the activity.",
  },
  "Parker Ridge": {
    main: "Hike to Saskatchewan Glacier views.",
    effort: "Moderate to strenuous, exposed.",
    time: "2.5-4 hr.",
    bestFor: "A high-value hike if snow/trail conditions are good.",
    do: "Only add if you are hiking-ready and willing to reduce other Parkway stops.",
  },
  "Wilcox Pass": {
    main: "Alpine hike near Columbia Icefield.",
    effort: "Moderate to strenuous.",
    time: "3-5 hr depending on turnaround.",
    bestFor: "Big alpine views and a more serious hiking day.",
    do: "Check snow/conditions; this can be excellent but should not be casual filler.",
  },
  "Goats and Glaciers Viewpoint": {
    main: "Roadside wildlife/glacier viewpoint.",
    effort: "Easy.",
    time: "10-20 min.",
    bestFor: "A quick pullout on the Jasper side of the Parkway.",
    do: "Stop if visible wildlife, light, or traffic makes it worthwhile.",
  },
  "Stutfield Glacier Viewpoint": {
    main: "Roadside glacier viewpoint.",
    effort: "Easy.",
    time: "10-20 min.",
    bestFor: "Another quick glacier scene near the Icefield.",
    do: "Use as a pullout if you want more glacier views; skip if behind schedule.",
  },
  "Jasper Town": {
    main: "Town base, food, fuel, lodging, and recovery.",
    effort: "Easy.",
    time: "1-3 hr or multi-night base.",
    bestFor: "Logistics and a calmer mountain-town feel than Banff.",
    do: "Use current open/closure info to shape the Jasper part of the trip before locking plans.",
  },
  "Pyramid Lake": {
    main: "Lake views, island bridge, paddling, and relaxed walks.",
    effort: "Easy.",
    time: "45-120 min.",
    bestFor: "Classic Jasper lake scenery close to town.",
    do: "Prioritize for an easy scenic Jasper stop; pair with Patricia Lake.",
  },
  "Patricia Lake": {
    main: "Quiet lake view and shoreline stop.",
    effort: "Easy.",
    time: "20-60 min.",
    bestFor: "A calmer companion to Pyramid Lake.",
    do: "Stop briefly while doing the Pyramid Lake area; no need for a separate block.",
  },
  "Maligne Canyon": {
    main: "Canyon walk, but currently status-limited.",
    effort: "Normally easy to moderate; not plan-ready for 2026 closure.",
    time: "Normally 1-2 hr; currently use as context only.",
    bestFor: "Understanding what is closed and avoiding a wasted drive.",
    do: "Keep it on the map as a closure reminder; do not build the day around it unless Parks Canada status changes.",
  },
  "Medicine Lake": {
    main: "Roadside lake viewpoint on Maligne Road.",
    effort: "Easy.",
    time: "20-45 min.",
    bestFor: "Scenic stop en route to Maligne Lake and geology/context.",
    do: "Use as a pullout while driving to Maligne Lake; watch current road/access status.",
  },
  "Maligne Lake": {
    main: "Large alpine lake, viewpoints, boat tours, paddling.",
    effort: "Easy at shoreline; more if paddling/hiking.",
    time: "1-3 hr, more with cruise.",
    bestFor: "One of Jasper's signature scenic destinations.",
    do: "If open and accessible, pair with Medicine Lake and Spirit Island cruise planning.",
  },
  "Spirit Island Boat Cruise": {
    main: "Paid boat cruise to famous Spirit Island view.",
    effort: "Easy, timed booking.",
    time: "1.5-2.5 hr including buffer.",
    bestFor: "Seeing the most famous Maligne Lake scene without paddling for hours.",
    do: "Book ahead if it is important; weather and operator status matter.",
  },
  "Jasper SkyTram": {
    main: "Paid tram to high viewpoint and optional summit walk.",
    effort: "Easy by tram; moderate if walking higher.",
    time: "1.5-3 hr.",
    bestFor: "Big views near Jasper without a full hike.",
    do: "Choose on a clear day; add the upper walk only if weather and footing are good.",
  },
  "Miette Hot Springs": {
    main: "Paid hot springs soak east of Jasper.",
    effort: "Easy, but driving detour.",
    time: "2-4 hr including drive.",
    bestFor: "Relaxation if open and if the detour fits.",
    do: "Add only after checking current status; it can cost more route time than expected.",
  },
  "Valley of the Five Lakes": {
    main: "Lake loop hike.",
    effort: "Moderate.",
    time: "2-3 hr.",
    bestFor: "Colorful lakes and a true Jasper hike close to town, if open.",
    do: "Check wildfire recovery/open status before relying on it.",
  },
  "Mount Edith Cavell Area": {
    main: "High alpine viewpoint/hike area, but closed for 2026 road access.",
    effort: "Normally easy viewpoint to moderate hikes; not accessible by car in 2026.",
    time: "Normally 1-3 hr; currently do not plan.",
    bestFor: "A closure reminder so you do not overbuild Jasper plans around it.",
    do: "Skip unless Parks Canada status changes after the 2026 closure notice.",
  },
  "Old Fort Point": {
    main: "Short hill hike/viewpoint near Jasper town.",
    effort: "Moderate short climb.",
    time: "1-2 hr.",
    bestFor: "Views close to town with a bit of exercise.",
    do: "Good if open and you want a compact hike without driving far.",
  },
  "Annette Lake / Edith Lake": {
    main: "Easy lake beaches, picnics, and short walks.",
    effort: "Easy.",
    time: "45-120 min.",
    bestFor: "Relaxed lake time near Jasper town.",
    do: "Use as a flexible low-effort Jasper stop if access is open.",
  },
  "Maligne Lake Canoe / Kayak Area": {
    main: "Paddling area on Maligne Lake.",
    effort: "Moderate, weather-dependent.",
    time: "1-4 hr depending on rental/route.",
    bestFor: "Active lake time if conditions are calm.",
    do: "Choose only if you actually want paddling logistics; wind and cold water matter.",
  },
  "Emerald Lake": {
    main: "Lake viewpoint, lakeshore loop, paddling, and lodge area.",
    effort: "Easy viewpoint; easy to moderate full loop.",
    time: "45 min to 2.5 hr.",
    bestFor: "One of the best Yoho scenery stops with a strong payoff.",
    do: "Prioritize if adding Yoho; walk at least part of the lakeshore.",
  },
  "Lake O'Hara": {
    main: "Reservation-controlled alpine lake and hiking area.",
    effort: "Easy lakeshore once shuttled in; hikes range moderate to strenuous.",
    time: "Full day if you actually get access.",
    bestFor: "World-class alpine scenery and serious hiking in peak season.",
    do: "Keep as a future-trip reference for this itinerary; your June 6-14 window is before the 2026 day-use shuttle season.",
  },
  "Natural Bridge": {
    main: "Short Kicking Horse River rock-bridge viewpoint.",
    effort: "Easy.",
    time: "15-30 min.",
    bestFor: "A quick dramatic water stop very close to Emerald Lake road.",
    do: "Pair with Emerald Lake; stay behind barriers near fast water.",
  },
  "Field Village": {
    main: "Small village/service stop in Yoho.",
    effort: "Easy.",
    time: "20-60 min.",
    bestFor: "Food, coffee, washrooms, and a slower Yoho pause.",
    do: "Use as a practical stop, not the main scenic event.",
  },
  "Kicking Horse River Viewpoints": {
    main: "River and railway/mountain viewpoints around Field.",
    effort: "Easy.",
    time: "10-40 min.",
    bestFor: "Short scenic add-ons while moving through Yoho.",
    do: "Stop where signed and convenient; do not overcomplicate the route.",
  },
  "Wapta Falls": {
    main: "Waterfall hike in Yoho.",
    effort: "Easy to moderate trail.",
    time: "1.5-2.5 hr.",
    bestFor: "A powerful waterfall if you have Yoho time beyond Emerald Lake/Natural Bridge.",
    do: "Choose if trail access is good and you want a real walk; skip if the day is already full.",
  },
  "Takakkaw Falls": {
    main: "Tall waterfall viewpoint with seasonal road access.",
    effort: "Easy once road is open.",
    time: "45-90 min plus drive.",
    bestFor: "Huge waterfall scenery when Yoho Valley Road is open.",
    do: "For your early June window, treat as timing-dependent and verify road status first.",
  },
  "Golden Skybridge": {
    main: "Paid suspension bridge/adventure attraction.",
    effort: "Easy to moderate, attraction-based.",
    time: "1.5-3 hr.",
    bestFor: "A structured thrill/viewpoint stop if detouring to Golden.",
    do: "Good if you want paid adventure; skip if scenery-only stops are the priority.",
  },
  "Kicking Horse Mountain Resort": {
    main: "Mountain resort, gondola/activities depending on season.",
    effort: "Easy to moderate.",
    time: "2-4 hr.",
    bestFor: "A Golden-based activity day, not a quick Banff add-on.",
    do: "Add only if you intentionally spend time in Golden and confirm summer operations.",
  },
  "Downtown Golden": {
    main: "Small-town food, coffee, and river walk stop.",
    effort: "Easy.",
    time: "45-120 min.",
    bestFor: "Breaking up a drive, not replacing major Rockies scenery.",
    do: "Use for food and rest if routing through Golden.",
  },
  "Columbia River / Golden Mountain Views": {
    main: "River and mountain scenery around Golden.",
    effort: "Easy.",
    time: "15-60 min.",
    bestFor: "A pleasant drive/stretch stop if already in Golden.",
    do: "Treat as opportunistic scenery rather than a must-plan destination.",
  },
  "Marble Canyon": {
    main: "Short canyon walk in Kootenay National Park.",
    effort: "Easy to moderate.",
    time: "45-90 min.",
    bestFor: "A worthwhile Kootenay stop if you choose that detour.",
    do: "Good scenic value, but only add if Kootenay/Radium fits the route.",
  },
  "Paint Pots": {
    main: "Short walk to ochre mineral pools.",
    effort: "Easy to moderate, can be muddy.",
    time: "45-90 min.",
    bestFor: "Unusual colors/geology in Kootenay.",
    do: "Pair with Marble Canyon if doing Kootenay; otherwise skip for this route.",
  },
  "Radium Hot Springs": {
    main: "Hot springs town and paid soak.",
    effort: "Easy, but major route detour.",
    time: "2-4 hr plus drive impact.",
    bestFor: "Relaxation if you deliberately choose the Kootenay/Radium loop.",
    do: "Skip unless you restructure the itinerary around this region.",
  },
  "Sinclair Canyon": {
    main: "Roadside canyon/gateway near Radium.",
    effort: "Easy.",
    time: "10-30 min.",
    bestFor: "A quick scenic marker if already in Radium.",
    do: "Not worth a standalone detour from the Banff/Jasper core.",
  },
  "Waterton Townsite": {
    main: "Lakeside town base in Waterton Lakes National Park.",
    effort: "Easy.",
    time: "Half day to full day, but far from this route.",
    bestFor: "A separate southern Alberta mountain trip.",
    do: "Skip unless you intentionally add Waterton as its own region.",
  },
  "Cameron Falls": {
    main: "Easy waterfall viewpoint in Waterton townsite.",
    effort: "Easy.",
    time: "10-25 min.",
    bestFor: "A quick Waterton photo stop.",
    do: "Only relevant if you are already in Waterton.",
  },
  "Red Rock Canyon": {
    main: "Colorful canyon walk and scenic drive destination.",
    effort: "Easy to moderate.",
    time: "45-90 min.",
    bestFor: "One of Waterton's signature short scenic stops.",
    do: "Worthwhile for a Waterton trip, but too far for the main Banff/Jasper plan.",
  },
  "Waterton Lake": {
    main: "Large lake scenery, shoreline walks, and boat options.",
    effort: "Easy.",
    time: "1-3 hr.",
    bestFor: "Classic Waterton scenery if you make the southern detour.",
    do: "Skip for this trip unless Waterton becomes a deliberate separate leg.",
  },
  "Prince of Wales Hotel Viewpoint": {
    main: "Iconic hotel/lake overlook.",
    effort: "Easy.",
    time: "15-45 min.",
    bestFor: "The classic Waterton postcard view.",
    do: "Only add if in Waterton; it is not practical as a side stop from Banff.",
  },
};

function decisionInfoFor(place) {
  return (
    decisionInfo[place.name] || {
      main: "Flexible sightseeing stop.",
      effort: "Varies by conditions and how much you add.",
      time: "30-90 min.",
      bestFor: "Route flexibility and a quick decision on the day.",
      do: "Check the official info and decide based on weather, parking, and how full the day already is.",
    }
  );
}

const places = [
  { name: "Calgary", category: "calgary", priority: "must", coords: [51.0447, -114.0719], note: "Use this as the city anchor for downtown, food, walks, and arrival logistics." },
  { name: "Calgary Tower", category: "calgary", priority: "strong", coords: [51.0443, -114.0631] },
  { name: "Stephen Avenue", category: "calgary", priority: "core", coords: [51.0454, -114.0663] },
  { name: "Peace Bridge", category: "calgary", priority: "strong", coords: [51.0541, -114.0789] },
  { name: "Prince's Island Park", category: "calgary", priority: "core", coords: [51.0556, -114.0708] },
  { name: "East Village / RiverWalk", category: "calgary", priority: "core", coords: [51.0475, -114.0467] },
  { name: "Inglewood", category: "calgary", priority: "core", coords: [51.0396, -114.0303] },
  { name: "Kensington", category: "calgary", priority: "strong", coords: [51.0528, -114.0884] },
  { name: "Studio Bell / National Music Centre", category: "calgary", priority: "optional", coords: [51.0446, -114.0527] },
  { name: "Calgary Central Library", category: "calgary", priority: "strong", coords: [51.0450, -114.0573] },
  { name: "Scotsman's Hill Viewpoint", category: "calgary", priority: "strong", coords: [51.0353, -114.0480] },
  { name: "Heritage Park Historical Village", category: "calgary", priority: "optional", coords: [50.9829, -114.1018] },
  { name: "Calgary Zoo", category: "calgary", priority: "optional", coords: [51.0454, -114.0270] },
  { name: "TELUS Spark Science Centre", category: "calgary", priority: "optional", coords: [51.0536, -114.0248] },
  { name: "Glenbow Museum", category: "calgary", priority: "optional", coords: [51.0451, -114.0611], note: "Check current opening status and exhibitions before committing time." },
  { name: "Olympic Plaza", category: "calgary", priority: "optional", coords: [51.0458, -114.0590] },
  { name: "CrossIron Mills Outlet", category: "calgary", priority: "optional", coords: [51.2029, -113.9931], note: "Useful if you want outlet shopping on the Calgary/Drumheller side of the trip." },

  { name: "Royal Tyrrell Museum", category: "drumheller", priority: "must", coords: [51.4790, -112.7894], note: "Open daily 9 a.m. to 9 p.m. from May 15 to August 31, per your note." },
  { name: "Horseshoe Canyon", category: "drumheller", priority: "core", coords: [51.1958, -112.9798] },
  { name: "Drumheller Hoodoos", category: "drumheller", priority: "must", coords: [51.3814, -112.5377] },
  { name: "Horsethief Canyon", category: "drumheller", priority: "strong", coords: [51.5287, -112.9181] },
  { name: "Downtown Drumheller / World's Largest Dinosaur", category: "drumheller", priority: "core", coords: [51.4646, -112.7116] },
  { name: "Badlands Interpretive Trail", category: "drumheller", priority: "strong", coords: [51.4772, -112.7908] },
  { name: "Atlas Coal Mine National Historic Site", category: "drumheller", priority: "optional", coords: [51.4213, -112.4904] },
  { name: "Star Mine Suspension Bridge", category: "drumheller", priority: "optional", coords: [51.4397, -112.6684] },
  { name: "Bleriot Ferry", category: "drumheller", priority: "optional", coords: [51.5915, -112.8301] },
  { name: "Wayne / Last Chance Saloon", category: "drumheller", priority: "optional", coords: [51.4249, -112.6710] },
  { name: "Orkney Viewpoint", category: "drumheller", priority: "optional", coords: [51.4124, -112.8376] },
  { name: "Dinosaur Provincial Park", category: "drumheller", priority: "skip", coords: [50.7670, -111.4920], note: "Beautiful, but much farther southeast than Drumheller." },

  { name: "Canmore", category: "canmore", priority: "must", coords: [51.0890, -115.3590] },
  { name: "Canmore Town Centre", category: "canmore", priority: "core", coords: [51.0896, -115.3587] },
  { name: "Policeman's Creek Boardwalk", category: "canmore", priority: "core", coords: [51.0862, -115.3471] },
  { name: "Quarry Lake", category: "canmore", priority: "core", coords: [51.0717, -115.3741] },
  { name: "Grassi Lakes", category: "canmore", priority: "core", coords: [51.0826, -115.4070], note: "Check trail conditions before choosing this hike." },
  { name: "Three Sisters Viewpoints", category: "canmore", priority: "core", coords: [51.0708, -115.3271] },
  { name: "Canmore Nordic Centre", category: "canmore", priority: "optional", coords: [51.0879, -115.3954] },
  { name: "Bow River Walking Areas", category: "canmore", priority: "core", coords: [51.0909, -115.3531] },
  { name: "Kananaskis", category: "canmore", priority: "strong", coords: [50.9326, -115.1437] },
  { name: "Barrier Lake", category: "canmore", priority: "strong", coords: [51.0273, -115.0585] },
  { name: "Kananaskis Village", category: "canmore", priority: "strong", coords: [50.9187, -115.1477] },
  { name: "Troll Falls", category: "canmore", priority: "strong", coords: [50.9418, -115.1391] },
  { name: "Wedge Pond", category: "canmore", priority: "strong", coords: [50.8374, -115.1217] },
  { name: "Rawson Lake / Upper Kananaskis Lake", category: "canmore", priority: "optional", coords: [50.6284, -115.1404], note: "More hiking-oriented; conditions matter." },
  { name: "Kananaskis Nordic Spa", category: "canmore", priority: "optional", coords: [50.9200, -115.1502] },

  { name: "Banff Town / Banff Avenue", category: "banff", priority: "must", coords: [51.1778, -115.5708] },
  { name: "Bow Falls", category: "banff", priority: "core", coords: [51.1673, -115.5609] },
  { name: "Surprise Corner", category: "banff", priority: "core", coords: [51.1717, -115.5596] },
  { name: "Banff Gondola / Sulphur Mountain", category: "banff", priority: "must", coords: [51.1487, -115.5556] },
  { name: "Lake Minnewanka", category: "banff", priority: "core", coords: [51.2487, -115.4962] },
  { name: "Two Jack Lake", category: "banff", priority: "strong", coords: [51.2309, -115.5000] },
  { name: "Vermilion Lakes", category: "banff", priority: "strong", coords: [51.1815, -115.5941] },
  { name: "Cascade Ponds", category: "banff", priority: "strong", coords: [51.2037, -115.5415] },
  { name: "Cave and Basin National Historic Site", category: "banff", priority: "optional", coords: [51.1693, -115.5908] },
  { name: "Banff Park Museum", category: "banff", priority: "optional", coords: [51.1746, -115.5712], note: "Good compact weather-backup stop near Banff Avenue; verify weekday closure before planning around it." },
  { name: "Banff Upper Hot Springs", category: "banff", priority: "strong", coords: [51.1512, -115.5607] },
  { name: "Tunnel Mountain Viewpoint", category: "banff", priority: "optional", coords: [51.1756, -115.5483] },
  { name: "Hoodoos Viewpoint", category: "banff", priority: "optional", coords: [51.1770, -115.5341] },
  { name: "Mount Norquay Lookout", category: "banff", priority: "optional", coords: [51.2018, -115.5984] },
  { name: "Bankhead Ruins", category: "banff", priority: "optional", coords: [51.2327, -115.5202] },
  { name: "Lake Minnewanka Boat Cruise", category: "banff", priority: "optional", coords: [51.2485, -115.4962] },
  { name: "Johnston Canyon", category: "banff", priority: "strong", coords: [51.2457, -115.8395] },

  { name: "Lake Louise", category: "lakeLouise", priority: "must", coords: [51.4163, -116.2133] },
  { name: "Moraine Lake", category: "lakeLouise", priority: "must", coords: [51.3277, -116.1818], note: "Private vehicles are not allowed on Moraine Lake Road; use Parks Canada shuttle, licensed transport, or lodge guest access." },
  { name: "Lake Louise Summer Gondola", category: "lakeLouise", priority: "optional", coords: [51.4412, -116.1625], note: "A practical add-on because it opens June 5, just before your June 6-14 window." },
  { name: "Fairmont Chateau Lake Louise Area", category: "lakeLouise", priority: "core", coords: [51.4166, -116.2170] },
  { name: "Lake Louise Lakeshore Trail", category: "lakeLouise", priority: "core", coords: [51.4167, -116.2166] },
  { name: "Bow Valley Parkway", category: "lakeLouise", priority: "strong", coords: [51.3283, -116.0265], note: "Check seasonal access and closures before relying on this route." },
  { name: "Morant's Curve", category: "lakeLouise", priority: "strong", coords: [51.39963, -116.127166], note: "Quick photo/train viewpoint on Bow Valley Parkway near Lake Louise." },
  { name: "Lake Agnes Tea House Hike", category: "lakeLouise", priority: "skip", coords: [51.4177, -116.2441], note: "Trail conditions can matter in early to mid-June." },
  { name: "Plain of Six Glaciers Hike", category: "lakeLouise", priority: "skip", coords: [51.3984, -116.2578] },
  { name: "Fairview Lookout", category: "lakeLouise", priority: "optional", coords: [51.4122, -116.2206] },
  { name: "Paradise Valley", category: "lakeLouise", priority: "skip", coords: [51.3598, -116.1620] },

  { name: "Icefields Parkway Scenic Drive", category: "icefields", priority: "must", coords: [52.0000, -116.7500] },
  { name: "Herbert Lake", category: "icefields", priority: "strong", coords: [51.4650, -116.2240] },
  { name: "Bow Lake", category: "icefields", priority: "must", coords: [51.6741, -116.4552] },
  { name: "Crowfoot Glacier Viewpoint", category: "icefields", priority: "strong", coords: [51.6590, -116.4313] },
  { name: "Peyto Lake", category: "icefields", priority: "must", coords: [51.7177, -116.5157] },
  { name: "Waterfowl Lakes", category: "icefields", priority: "strong", coords: [51.8389, -116.6265] },
  { name: "Mistaya Canyon", category: "icefields", priority: "core", coords: [51.9496, -116.7159] },
  { name: "Saskatchewan River Crossing", category: "icefields", priority: "strong", coords: [51.9694, -116.7390] },
  { name: "Weeping Wall", category: "icefields", priority: "strong", coords: [52.1144, -116.8349] },
  { name: "Columbia Icefield / Athabasca Glacier", category: "icefields", priority: "must", coords: [52.2203, -117.2249] },
  { name: "Glacier Skywalk", category: "icefields", priority: "optional", coords: [52.2618, -117.2805] },
  { name: "Tangle Creek Falls", category: "icefields", priority: "core", coords: [52.2676, -117.2869] },
  { name: "Sunwapta Falls", category: "icefields", priority: "must", coords: [52.5321, -117.6432] },
  { name: "Athabasca Falls", category: "icefields", priority: "must", coords: [52.6642, -117.8830] },
  { name: "Parker Ridge", category: "icefields", priority: "skip", coords: [52.1874, -117.1152], note: "Worth it only when conditions are good." },
  { name: "Wilcox Pass", category: "icefields", priority: "skip", coords: [52.2256, -117.1977], note: "Worth it only when conditions are good." },
  { name: "Goats and Glaciers Viewpoint", category: "icefields", priority: "optional", coords: [52.4305, -117.4357] },
  { name: "Stutfield Glacier Viewpoint", category: "icefields", priority: "optional", coords: [52.3042, -117.3217] },

  { name: "Jasper Town", category: "jasper", priority: "must", coords: [52.8734, -118.0823], note: "Check current Parks Canada open/closure updates near your trip because some areas can still be affected by 2024 wildfire impacts." },
  { name: "Pyramid Lake", category: "jasper", priority: "must", coords: [52.9256, -118.0914] },
  { name: "Patricia Lake", category: "jasper", priority: "core", coords: [52.9004, -118.1002] },
  { name: "Maligne Canyon", category: "jasper", priority: "skip", coords: [52.9202, -117.9995], note: "Closed for the 2026 season per Parks Canada; keep as map context, not a planned stop." },
  { name: "Medicine Lake", category: "jasper", priority: "core", coords: [52.8616, -117.7741] },
  { name: "Maligne Lake", category: "jasper", priority: "must", coords: [52.6704, -117.5348] },
  { name: "Spirit Island Boat Cruise", category: "jasper", priority: "must", coords: [52.6381, -117.4938] },
  { name: "Jasper SkyTram", category: "jasper", priority: "optional", coords: [52.8260, -118.1127] },
  { name: "Miette Hot Springs", category: "jasper", priority: "optional", coords: [53.1290, -117.7685], note: "Check current opening status." },
  { name: "Valley of the Five Lakes", category: "jasper", priority: "strong", coords: [52.8093, -118.0502], note: "Check current access before you go." },
  { name: "Mount Edith Cavell Area", category: "jasper", priority: "skip", coords: [52.6898, -118.0579], note: "Cavell Road is closed for the 2026 season per Parks Canada." },
  { name: "Old Fort Point", category: "jasper", priority: "strong", coords: [52.8611, -118.0646] },
  { name: "Annette Lake / Edith Lake", category: "jasper", priority: "strong", coords: [52.8862, -118.0090] },
  { name: "Maligne Lake Canoe / Kayak Area", category: "jasper", priority: "optional", coords: [52.6709, -117.5318] },

  { name: "Emerald Lake", category: "yoho", priority: "strong", coords: [51.4442, -116.5310] },
  { name: "Lake O'Hara", category: "yoho", priority: "skip", coords: [51.3572, -116.3391], note: "World-class, but reservation-controlled and before the 2026 day-use shuttle season for your June 6-14 dates." },
  { name: "Natural Bridge", category: "yoho", priority: "strong", coords: [51.3761, -116.5426] },
  { name: "Field Village", category: "yoho", priority: "strong", coords: [51.3954, -116.4880] },
  { name: "Kicking Horse River Viewpoints", category: "yoho", priority: "strong", coords: [51.3936, -116.4862] },
  { name: "Wapta Falls", category: "yoho", priority: "strong", coords: [51.1884, -116.5748], note: "Worth considering if Yoho is already in the route and trail access is in good shape." },
  { name: "Takakkaw Falls", category: "yoho", priority: "skip", coords: [51.4993, -116.4739], note: "Yoho Valley Road is seasonally closed until mid-June, so vehicle access may not work during June 6-14." },

  { name: "Golden Skybridge", category: "golden", priority: "optional", coords: [51.3004, -116.9666] },
  { name: "Kicking Horse Mountain Resort", category: "golden", priority: "optional", coords: [51.2975, -117.0480] },
  { name: "Downtown Golden", category: "golden", priority: "skip", coords: [51.2963, -116.9631], note: "Better as a pass-through than a major detour for this route." },
  { name: "Columbia River / Golden Mountain Views", category: "golden", priority: "optional", coords: [51.3045, -116.9620] },
  { name: "Marble Canyon", category: "kootenay", priority: "skip", coords: [51.1907, -116.1166], note: "Good scenery, but Kootenay/Radium is a lower-priority side region for this trip." },
  { name: "Paint Pots", category: "kootenay", priority: "skip", coords: [51.1706, -116.1523] },
  { name: "Radium Hot Springs", category: "kootenay", priority: "skip", coords: [50.6209, -116.0731] },
  { name: "Sinclair Canyon", category: "kootenay", priority: "skip", coords: [50.6256, -116.0584] },
  { name: "Waterton Townsite", category: "waterton", priority: "skip", coords: [49.0526, -113.9086], note: "High scenic value, but far from the core Banff/Jasper route." },
  { name: "Cameron Falls", category: "waterton", priority: "skip", coords: [49.0520, -113.9154] },
  { name: "Red Rock Canyon", category: "waterton", priority: "skip", coords: [49.1091, -114.0431] },
  { name: "Waterton Lake", category: "waterton", priority: "skip", coords: [49.0272, -113.9074] },
  { name: "Prince of Wales Hotel Viewpoint", category: "waterton", priority: "skip", coords: [49.0667, -113.9008] },
];

const planDays = [
  {
    date: "Sat, Jun 6",
    title: "Calgary Arrival",
    base: "Overnight in Calgary",
    summary: "Arrive, pick up the rental car, and keep the rest light.",
    stops: [
      { label: "Calgary", place: "Calgary", detail: "Arrival around noon, rental car, hotel check-in." },
      { label: "CrossIron Mills Outlet", place: "CrossIron Mills Outlet", detail: "Optional after airport and car pickup if energy allows.", optional: true },
    ],
  },
  {
    date: "Sun, Jun 7",
    title: "Drumheller + Calgary",
    base: "Overnight in Calgary",
    summary: "Badlands day built around the museum and hoodoos.",
    stops: [
      { label: "Royal Tyrrell Museum", place: "Royal Tyrrell Museum", detail: "Main timed attraction for the day." },
      { label: "Drumheller Hoodoos", place: "Drumheller Hoodoos", detail: "Short walk/photo stop." },
      { label: "Dinner with Sarah", detail: "Evening plan back in Calgary." },
    ],
  },
  {
    date: "Mon, Jun 8",
    title: "Calgary to Jasper",
    base: "Overnight in Jasper / Jasper Gateway",
    summary: "Southern Icefields Parkway lakes and viewpoints.",
    stops: [
      { label: "Icefields Parkway Scenic Drive", place: "Icefields Parkway Scenic Drive", detail: "Treat the drive itself as the main attraction." },
      { label: "Bow Lake", place: "Bow Lake", detail: "Priority lake stop." },
      { label: "Peyto Lake / Bow Summit Viewpoint", place: "Peyto Lake", detail: "Priority viewpoint; expect possible snow/ice." },
      { label: "Mistaya Canyon", place: "Mistaya Canyon", detail: "Priority short canyon walk if conditions are good." },
      { label: "Herbert Lake", place: "Herbert Lake", detail: "Quick optional pullout.", optional: true },
      { label: "Crowfoot Glacier Viewpoint", place: "Crowfoot Glacier Viewpoint", detail: "Quick optional pullout.", optional: true },
      { label: "Waterfowl Lakes", place: "Waterfowl Lakes", detail: "Quick optional pullout.", optional: true },
      { label: "Saskatchewan River Crossing", place: "Saskatchewan River Crossing", detail: "Fuel/snacks/bathroom logistics.", optional: true },
      { label: "Weeping Wall / Big Bend Viewpoint", place: "Weeping Wall", detail: "Quick optional roadside viewpoint.", optional: true },
    ],
    notes: ["Skip Bow Glacier Falls for now; early-season conditions can make it unsafe/not recommended."],
  },
  {
    date: "Tue, Jun 9",
    title: "Jasper Lakes",
    base: "Overnight in Jasper / Jasper Gateway",
    summary: "Maligne Lake day plus easy Jasper lake scenery.",
    stops: [
      { label: "Maligne Lake", place: "Maligne Lake", detail: "Main lake destination." },
      { label: "Spirit Island Boat Cruise", place: "Spirit Island Boat Cruise", detail: "Do if booked." },
      { label: "Medicine Lake", place: "Medicine Lake", detail: "Scenic stop on the Maligne Road route." },
      { label: "Pyramid Lake", place: "Pyramid Lake", detail: "Easy scenic stop." },
      { label: "Patricia Lake", place: "Patricia Lake", detail: "Pair with Pyramid Lake." },
      { label: "Valley of the Five Lakes", place: "Valley of the Five Lakes", detail: "Optional short-to-medium hike only if trail status, daylight, and energy are good.", optional: true },
    ],
  },
  {
    date: "Wed, Jun 10",
    title: "Jasper to Canmore",
    base: "Overnight in Canmore",
    summary: "Northern Icefields Parkway waterfalls and glacier area.",
    stops: [
      { label: "Athabasca Falls", place: "Athabasca Falls", detail: "Priority waterfall stop." },
      { label: "Sunwapta Falls", place: "Sunwapta Falls", detail: "Priority waterfall stop." },
      { label: "Columbia Icefield / Athabasca Glacier", place: "Columbia Icefield / Athabasca Glacier", detail: "Main glacier-area stop." },
      { label: "Goats and Glaciers Viewpoint", place: "Goats and Glaciers Viewpoint", detail: "Quick optional pullout.", optional: true },
      { label: "Stutfield Glacier Viewpoint", place: "Stutfield Glacier Viewpoint", detail: "Quick optional pullout.", optional: true },
      { label: "Tangle Creek Falls", place: "Tangle Creek Falls", detail: "Quick optional roadside waterfall.", optional: true },
      { label: "Glacier Skywalk", place: "Glacier Skywalk", detail: "Optional paid stop only if booked/strongly desired.", optional: true },
      { label: "Peyto Lake / Bow Lake / Mistaya Canyon", detail: "Makeup stops if missed on Jun 8.", optional: true },
    ],
    notes: ["Skip Parker Ridge and Wilcox Pass unless official trail conditions improve significantly."],
  },
  {
    date: "Thu, Jun 11",
    title: "Moraine Lake + Lake Louise",
    base: "Overnight in West Calgary",
    summary: "Big lake day from the Canmore stay, then move to Calgary lodging.",
    stops: [
      { label: "Moraine Lake", place: "Moraine Lake", detail: "Morning tour/access; no private vehicle access." },
      { label: "Moraine Rockpile", place: "Moraine Lake", detail: "High-payoff short viewpoint walk." },
      { label: "Lake Louise", place: "Lake Louise", detail: "Main lakeshore stop." },
      { label: "Lake Louise Lakeshore Trail", place: "Lake Louise Lakeshore Trail", detail: "Easy scenic walk." },
      { label: "Little Beehive", place: "Lake Agnes Tea House Hike", detail: "Only if trail conditions are good.", optional: true },
    ],
  },
  {
    date: "Fri, Jun 12",
    title: "Banff Area",
    base: "Overnight in West Calgary",
    summary: "Banff Gondola day with a flexible scenic add-on.",
    stops: [
      { label: "Banff Gondola / Sulphur Mountain", place: "Banff Gondola / Sulphur Mountain", detail: "Morning anchor activity." },
      { label: "Banff Town / Banff Avenue", place: "Banff Town / Banff Avenue", detail: "Lunch and town time." },
      { label: "Bow Lake + Peyto Lake", detail: "Afternoon option only if weather/time makes it worthwhile.", optional: true },
    ],
  },
  {
    date: "Sat, Jun 13",
    title: "Bow Valley Parkway + Yoho + Golden",
    base: "Overnight in Calgary",
    summary: "Scenic road day: canyon, train viewpoint, Yoho lakes/water, then Golden if timing works.",
    stops: [
      { label: "Bow Valley Parkway", place: "Bow Valley Parkway", detail: "Drive this as part of the route; check seasonal restrictions first." },
      { label: "Johnston Canyon", place: "Johnston Canyon", detail: "Main walk of the day." },
      { label: "Morant's Curve", place: "Morant's Curve", detail: "Quick Bow Valley Parkway photo/train stop." },
      { label: "Natural Bridge", place: "Natural Bridge", detail: "Quick Yoho water stop." },
      { label: "Emerald Lake", place: "Emerald Lake", detail: "Main Yoho scenery stop." },
      { label: "Field Village", place: "Field Village", detail: "Food/coffee/rest stop." },
      { label: "Golden Skybridge", place: "Golden Skybridge", detail: "Only if timing works.", optional: true },
    ],
    notes: ["Check Bow Valley Parkway seasonal vehicle restrictions and Johnston Canyon access before relying on this route."],
  },
  {
    date: "Sun, Jun 14",
    title: "Calgary Departure",
    base: "Trip ends",
    summary: "Check out and fly home.",
    stops: [
      { label: "Calgary", place: "Calgary", detail: "Checkout, airport logistics, end of trip." },
    ],
  },
];

const map = L.map("map", {
  zoomControl: false,
  preferCanvas: true,
}).setView([51.7, -116.1], 7);
window.tripMap = map;

L.control.zoom({ position: "bottomright" }).addTo(map);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const icefieldsRoute = L.polyline(
  [
    [51.4254, -116.1773],
    [51.6741, -116.4552],
    [51.9694, -116.7390],
    [52.2203, -117.2249],
    [52.5321, -117.6432],
    [52.8734, -118.0823],
  ],
  {
    color: categories.icefields.color,
    weight: 5,
    opacity: 0.72,
    dashArray: "8 8",
  },
).addTo(map);

const activeCategories = new Set(Object.keys(categories));
const activePriorities = new Set(Object.keys(priorities));
const activePlanStopIds = new Set();
const markerRecords = [];
const regionLabelRecords = [];
const photoCache = new Map();
const PHOTO_LIMIT = 15;
const filterCheckboxes = {
  categories: new Map(),
  priorities: new Map(),
};

const categoryFiltersEl = document.querySelector("#categoryFilters");
const priorityFiltersEl = document.querySelector("#priorityFilters");
const placesTabButton = document.querySelector("#placesTab");
const planTabButton = document.querySelector("#planTab");
const placesPanelEl = document.querySelector("#placesPanel");
const planPanelEl = document.querySelector("#planPanel");
const planListEl = document.querySelector("#planList");
const showPlanBoardButton = document.querySelector("#showPlanBoard");
const planBoardEl = document.querySelector("#planBoard");
const planBoardListEl = document.querySelector("#planBoardList");
const savePlanPngButton = document.querySelector("#savePlanPng");
const closePlanBoardButton = document.querySelector("#closePlanBoard");
const visibleCountEl = document.querySelector("#visibleCount");
const mustCountEl = document.querySelector("#mustCount");
const toggleAllButton = document.querySelector("#toggleAll");
const viewerEl = document.querySelector("#photoViewer");
const viewerImageEl = document.querySelector("#viewerImage");
const viewerCaptionEl = document.querySelector("#viewerCaption");
const viewerCloseButton = document.querySelector("#viewerClose");
const viewerPrevButton = document.querySelector("#viewerPrev");
const viewerNextButton = document.querySelector("#viewerNext");

let activeViewerPhotos = [];
let activeViewerPlace = null;
let activeViewerIndex = 0;
let activeSidebarTab = "places";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[char];
  });
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function planStopId(dayIndex, stopIndex) {
  return `day-${dayIndex}-stop-${stopIndex}`;
}

function planDayStopIds(dayIndex) {
  return planDays[dayIndex].stops
    .map((stop, stopIndex) => (placeForPlanStop(stop) ? planStopId(dayIndex, stopIndex) : null))
    .filter(Boolean);
}

function selectedPlanPlaces() {
  const selected = new Set();
  planDays.forEach((day, dayIndex) => {
    day.stops.forEach((stop, stopIndex) => {
      if (!activePlanStopIds.has(planStopId(dayIndex, stopIndex))) return;
      const place = placeForPlanStop(stop);
      if (place) selected.add(place.name);
    });
  });
  return selected;
}

function makeIcon(place) {
  const category = categories[place.category];
  const symbol = priorities[place.priority]?.emoji || category.symbol;
  return L.divIcon({
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -28],
    html: `<div class="place-marker ${place.priority}" style="--marker:${category.color}"><span>${symbol}</span></div>`,
  });
}

function makeRegionLabel(category) {
  const style = [
    "display:block",
    "width:190px",
    "color:" + category.color,
    "font-size:1rem",
    "font-weight:900",
    "line-height:1.1",
    "text-align:center",
    "text-shadow:0 1px 0 white,0 -1px 0 white,1px 0 0 white,-1px 0 0 white,0 3px 9px rgba(8,20,18,0.22)",
    "pointer-events:none",
  ].join(";");

  return L.divIcon({
    className: "",
    iconSize: [190, 38],
    iconAnchor: [95, 19],
    html: `
      <div class="region-map-label" style="${style}">
        <span style="overflow-wrap:anywhere">${escapeHtml(category.name)}</span>
      </div>
    `,
  });
}

function priorityLabel(priority) {
  const item = priorities[priority];
  return item ? `${item.emoji} ${item.name}` : priority;
}

function officialInfoFor(place) {
  if (placeInfo[place.name]) return placeInfo[place.name];
  if (place.category === "calgary") return officialSources.calgaryCity;
  if (place.category === "drumheller") return officialSources.drumheller;
  if (place.category === "canmore") return officialSources.kananaskis;
  if (place.category === "banff") return officialSources.parksBanff;
  if (place.category === "lakeLouise") return officialSources.lakeLouise;
  if (place.category === "icefields") return officialSources.icefields;
  if (place.category === "jasper") return officialSources.jasper;
  if (place.category === "yoho") return officialSources.yoho;
  if (place.category === "golden") return officialSources.otherRegions;
  if (place.category === "kootenay") return officialSources.otherRegions;
  if (place.category === "waterton") return officialSources.otherRegions;
  return officialSources.otherRegions;
}

function popupHtml(place) {
  const id = slugify(`${place.category}-${place.name}`);
  const category = categories[place.category];
  const official = officialInfoFor(place);
  const decision = decisionInfoFor(place);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.coords[0]},${place.coords[1]}`;
  const imageSearchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${place.name} Alberta`)}`;
  return `
    <article class="place-popup" data-place-id="${id}">
      <div class="popup-title">
        <h3>${escapeHtml(place.name)}</h3>
        <span class="badge ${place.priority}">${escapeHtml(priorityLabel(place.priority))}</span>
      </div>
      <p class="popup-meta">${escapeHtml(category.name)}</p>
      ${place.note ? `<p class="note">${escapeHtml(place.note)}</p>` : ""}
      <div class="official-info">
        <strong>Official info</strong>
        <p>${escapeHtml(official.text)}</p>
        <a href="${official.url}" target="_blank" rel="noopener">${escapeHtml(official.label)}</a>
      </div>
      <div class="decision-info">
        <strong>Decision notes</strong>
        <dl>
          <div>
            <dt>Main activity</dt>
            <dd>${escapeHtml(decision.main)}</dd>
          </div>
          <div>
            <dt>Effort</dt>
            <dd>${escapeHtml(decision.effort)}</dd>
          </div>
          <div>
            <dt>Plan time</dt>
            <dd>${escapeHtml(decision.time)}</dd>
          </div>
          <div>
            <dt>Best for</dt>
            <dd>${escapeHtml(decision.bestFor)}</dd>
          </div>
        </dl>
        <p>${escapeHtml(decision.do)}</p>
      </div>
      <div class="gallery" id="gallery-${id}">
        <div class="loading">Loading photos...</div>
      </div>
      <div class="popup-actions">
        <a href="${mapsUrl}" target="_blank" rel="noopener">Open in Google Maps</a>
        <a href="${imageSearchUrl}" target="_blank" rel="noopener">More photos</a>
      </div>
    </article>
  `;
}

function shouldShow(place, planSelection = selectedPlanPlaces()) {
  if (activeSidebarTab === "plan") return planSelection.has(place.name);
  return activeCategories.has(place.category) && activePriorities.has(place.priority);
}

function updateMarkers() {
  let visible = 0;
  const planSelection = selectedPlanPlaces();
  markerRecords.forEach(({ marker, place }) => {
    const show = shouldShow(place, planSelection);
    const onMap = map.hasLayer(marker);
    if (show && !onMap) marker.addTo(map);
    if (!show && onMap) marker.removeFrom(map);
    if (show) visible += 1;
  });

  const showIcefieldsRoute =
    activeSidebarTab === "plan"
      ? places.some((place) => place.category === "icefields" && planSelection.has(place.name))
      : activeCategories.has("icefields");

  if (showIcefieldsRoute) {
    icefieldsRoute.addTo(map);
  } else {
    icefieldsRoute.removeFrom(map);
  }

  regionLabelRecords.forEach(({ marker }) => {
    if (!map.hasLayer(marker)) marker.addTo(map);
  });

  visibleCountEl.textContent = visible;
  mustCountEl.textContent = places.filter((place) => place.priority === "must" && shouldShow(place, planSelection)).length;
  updatePlaceListState();
  updatePlanSelectionState();
}

function updateFilterCheckboxes() {
  filterCheckboxes.categories.forEach((checkbox, key) => {
    checkbox.checked = activeCategories.has(key);
  });
  filterCheckboxes.priorities.forEach((checkbox, key) => {
    checkbox.checked = activePriorities.has(key);
  });
  toggleAllButton.textContent = activeCategories.size === Object.keys(categories).length ? "All off" : "All on";
}

function updatePlaceListState() {
  document.querySelectorAll("[data-place-name]").forEach((item) => {
    const place = places.find((candidate) => candidate.name === item.dataset.placeName);
    if (!place) return;
    item.classList.toggle("is-hidden", !shouldShow(place));
  });
}

function openPlace(place) {
  activeCategories.add(place.category);
  activePriorities.add(place.priority);
  updateFilterCheckboxes();
  updateMarkers();

  const record = markerRecords.find(({ place: candidate }) => candidate === place);
  if (!record) return;

  map.flyTo(place.coords, Math.max(map.getZoom(), 11), { duration: 0.65 });
  window.setTimeout(() => record.marker.openPopup(), 700);
}

function setSidebarTab(tabName) {
  const showPlan = tabName === "plan";
  activeSidebarTab = showPlan ? "plan" : "places";
  placesTabButton.classList.toggle("is-active", !showPlan);
  planTabButton.classList.toggle("is-active", showPlan);
  placesTabButton.setAttribute("aria-selected", String(!showPlan));
  planTabButton.setAttribute("aria-selected", String(showPlan));
  placesPanelEl.hidden = showPlan;
  planPanelEl.hidden = !showPlan;
  placesPanelEl.classList.toggle("is-active", !showPlan);
  planPanelEl.classList.toggle("is-active", showPlan);
  updateMarkers();
}

function placeForPlanStop(stop) {
  if (!stop.place) return null;
  return places.find((place) => place.name === stop.place) || null;
}

function initializePlanSelections() {
  planDays.forEach((day, dayIndex) => {
    day.stops.forEach((stop, stopIndex) => {
      if (placeForPlanStop(stop)) activePlanStopIds.add(planStopId(dayIndex, stopIndex));
    });
  });
}

function setPlanDaySelection(dayIndex, checked) {
  planDayStopIds(dayIndex).forEach((id) => {
    if (checked) activePlanStopIds.add(id);
    else activePlanStopIds.delete(id);
  });
  updateMarkers();
}

function setPlanStopSelection(stopId, checked) {
  if (checked) activePlanStopIds.add(stopId);
  else activePlanStopIds.delete(stopId);
  updateMarkers();
}

function updatePlanSelectionState() {
  document.querySelectorAll("[data-plan-day-index]").forEach((checkbox) => {
    const dayIndex = Number(checkbox.dataset.planDayIndex);
    const ids = planDayStopIds(dayIndex);
    const checkedCount = ids.filter((id) => activePlanStopIds.has(id)).length;
    checkbox.checked = ids.length > 0 && checkedCount === ids.length;
    checkbox.indeterminate = checkedCount > 0 && checkedCount < ids.length;
  });

  document.querySelectorAll("[data-plan-stop-id]").forEach((checkbox) => {
    checkbox.checked = activePlanStopIds.has(checkbox.dataset.planStopId);
  });
}

function handlePlanChange(event) {
  const dayCheckbox = event.target.closest("[data-plan-day-index]");
  if (dayCheckbox) {
    setPlanDaySelection(Number(dayCheckbox.dataset.planDayIndex), dayCheckbox.checked);
    return;
  }

  const stopCheckbox = event.target.closest("[data-plan-stop-id]");
  if (stopCheckbox) {
    setPlanStopSelection(stopCheckbox.dataset.planStopId, stopCheckbox.checked);
  }
}

function handlePlanClick(event) {
  if (event.target.closest(".plan-day-toggle, .plan-stop-toggle")) {
    event.stopPropagation();
    return;
  }

  const button = event.target.closest("[data-plan-place-name]");
  if (!button) return;
  if (button.dataset.planStopButtonId && !activePlanStopIds.has(button.dataset.planStopButtonId)) {
    activePlanStopIds.add(button.dataset.planStopButtonId);
    updateMarkers();
  }
  const place = places.find((candidate) => candidate.name === button.dataset.planPlaceName);
  if (place) openPlace(place);
}

function renderPlan(container = planListEl, options = {}) {
  const { openAll = false, board = false } = options;
  container.innerHTML = "";
  planDays.forEach((day, dayIndex) => {
    const details = document.createElement("details");
    details.className = `plan-day${board ? " plan-board-day" : ""}`;
    details.open = openAll || dayIndex < 3;
    const stopCount = day.stops.filter((stop) => placeForPlanStop(stop)).length;
    details.innerHTML = `
      <summary class="plan-day-summary">
        <span class="chevron" aria-hidden="true">›</span>
        <input class="plan-day-toggle" type="checkbox" data-plan-day-index="${dayIndex}" checked aria-label="Show ${escapeAttribute(day.date)} places on map" />
        <span class="plan-day-heading">
          <span class="plan-date">${escapeHtml(day.date)}</span>
          <span class="plan-title">${escapeHtml(day.title)}</span>
        </span>
        <span class="count-pill">${stopCount}</span>
      </summary>
      <div class="plan-day-body">
        <p class="plan-summary">${escapeHtml(day.summary)}</p>
        <p class="plan-base">${escapeHtml(day.base)}</p>
        <ol class="plan-stops"></ol>
        ${day.notes?.length ? `<div class="plan-notes">${day.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}</div>` : ""}
      </div>
    `;

    details.querySelector(".plan-day-toggle").addEventListener("click", (event) => {
      event.stopPropagation();
    });

    const stopsEl = details.querySelector(".plan-stops");
    day.stops.forEach((stop, stopIndex) => {
      const place = placeForPlanStop(stop);
      const stopId = planStopId(dayIndex, stopIndex);
      const li = document.createElement("li");
      li.className = `plan-stop${place ? " has-place" : ""}${stop.optional ? " is-optional" : ""}`;
      const category = place ? categories[place.category] : null;
      const priority = place ? priorities[place.priority] : null;
      li.innerHTML = `
        <span class="plan-stop-number">${stopIndex + 1}</span>
        ${
          place
            ? `<input class="plan-stop-toggle" type="checkbox" data-plan-stop-id="${escapeAttribute(stopId)}" checked aria-label="Show ${escapeAttribute(stop.label)} on map" />`
            : `<span class="plan-stop-toggle-spacer" aria-hidden="true"></span>`
        }
        <button class="plan-stop-main" type="button" ${place ? `data-plan-place-name="${escapeAttribute(place.name)}" data-plan-stop-button-id="${escapeAttribute(stopId)}"` : "disabled"}>
          <span class="plan-stop-top">
            <span class="plan-stop-name">${escapeHtml(stop.label)}</span>
            ${priority ? `<span class="plan-stop-priority">${priority.emoji}</span>` : ""}
          </span>
          <span class="plan-stop-detail">${escapeHtml(stop.detail || "")}</span>
          ${category ? `<span class="plan-stop-region" style="color:${category.color}">${escapeHtml(category.name)}</span>` : ""}
        </button>
      `;
      stopsEl.appendChild(li);
    });

    container.appendChild(details);
  });
}

function renderAllPlans() {
  renderPlan(planListEl);
  renderPlan(planBoardListEl, { openAll: true, board: true });
  updatePlanSelectionState();
}

function openPlanBoard() {
  setSidebarTab("plan");
  renderPlan(planBoardListEl, { openAll: true, board: true });
  updatePlanSelectionState();
  planBoardEl.hidden = false;
  document.body.classList.add("plan-board-open");
  closePlanBoardButton.focus();
}

function closePlanBoard() {
  planBoardEl.hidden = true;
  document.body.classList.remove("plan-board-open");
  showPlanBoardButton.focus();
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

async function savePlanBoardPng() {
  if (!window.html2canvas) {
    window.alert("PNG export library is still loading. Try again in a moment.");
    return;
  }

  const previousLabel = savePlanPngButton.textContent;
  savePlanPngButton.disabled = true;
  savePlanPngButton.textContent = "Saving...";

  const exportEl = document.createElement("section");
  exportEl.className = "plan-export";
  exportEl.innerHTML = `
    <header class="plan-export-header">
      <p class="eyebrow">Day-by-day route</p>
      <h2>Trip Plan</h2>
    </header>
    <div class="plan-export-grid plan-list"></div>
  `;

  document.body.appendChild(exportEl);
  const exportGrid = exportEl.querySelector(".plan-export-grid");
  renderPlan(exportGrid, { openAll: true, board: true });
  updatePlanSelectionState();

  try {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const canvas = await window.html2canvas(exportEl, {
      backgroundColor: "#f7faf8",
      scale: Math.min(2, window.devicePixelRatio || 1),
      useCORS: true,
      width: exportEl.scrollWidth,
      height: exportEl.scrollHeight,
      windowWidth: exportEl.scrollWidth,
      windowHeight: exportEl.scrollHeight,
    });
    downloadCanvas(canvas, "banff-trip-plan.png");
  } catch (error) {
    window.alert("Could not save the plan PNG. Please try again.");
  } finally {
    exportEl.remove();
    savePlanPngButton.disabled = false;
    savePlanPngButton.textContent = previousLabel;
  }
}

function buildFilter(container, key, label, count, color, activeSet, onChange) {
  const row = document.createElement("label");
  row.className = "filter-row";
  row.innerHTML = `
    <input type="checkbox" checked aria-label="${escapeHtml(label)}" />
    <span class="swatch" style="background:${color}"></span>
    <span class="filter-label">
      <span class="filter-name">${escapeHtml(label)}</span>
      <span class="count-pill">${count}</span>
    </span>
  `;
  const checkbox = row.querySelector("input");
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) activeSet.add(key);
    else activeSet.delete(key);
    onChange();
  });
  container.appendChild(row);
  return checkbox;
}

function buildPriorityFilter(container, key, item, count) {
  const label = `${item.emoji} ${item.name}`;
  const row = document.createElement("label");
  row.className = "filter-row priority-filter-row";
  row.innerHTML = `
    <input type="checkbox" checked aria-label="${escapeHtml(label)}" />
    <span class="filter-label">
      <span class="filter-name">${escapeHtml(label)}</span>
      <span class="count-pill">${count}</span>
    </span>
  `;
  const checkbox = row.querySelector("input");
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) activePriorities.add(key);
    else activePriorities.delete(key);
    updateMarkers();
  });
  container.appendChild(row);
  filterCheckboxes.priorities.set(key, checkbox);
}

function buildRegionFilter(container, key, item, regionPlaces) {
  const details = document.createElement("details");
  details.className = "region-card";
  details.innerHTML = `
    <summary class="region-summary">
      <span class="chevron" aria-hidden="true">›</span>
      <label class="region-check">
        <input type="checkbox" checked aria-label="${escapeHtml(item.name)}" />
        <span class="swatch" style="background:${item.color}"></span>
        <span class="filter-label">
          <span class="filter-name">${escapeHtml(item.name)}</span>
          <span class="count-pill">${regionPlaces.length}</span>
        </span>
      </label>
    </summary>
    <div class="place-list"></div>
  `;

  const checkbox = details.querySelector("input");
  const list = details.querySelector(".place-list");
  regionPlaces.forEach((place) => {
    const button = document.createElement("button");
    button.className = "place-list-item";
    button.type = "button";
    button.dataset.placeName = place.name;
    button.innerHTML = `
      <span class="place-priority" aria-hidden="true">${priorities[place.priority]?.emoji || "•"}</span>
      <span class="place-name">${escapeHtml(place.name)}</span>
    `;
    button.addEventListener("click", () => openPlace(place));
    list.appendChild(button);
  });

  checkbox.addEventListener("click", (event) => event.stopPropagation());
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) activeCategories.add(key);
    else activeCategories.delete(key);
    updateMarkers();
  });

  filterCheckboxes.categories.set(key, checkbox);
  container.appendChild(details);
}

function renderFilters() {
  Object.entries(priorities).forEach(([key, item]) => {
    const count = places.filter((place) => place.priority === key).length;
    buildPriorityFilter(priorityFiltersEl, key, item, count);
  });

  Object.entries(categories).forEach(([key, item]) => {
    const regionPlaces = places
      .filter((place) => place.category === key)
      .sort((a, b) => {
        const priorityDelta = priorityRank[a.priority] - priorityRank[b.priority];
        return priorityDelta || a.name.localeCompare(b.name);
      });
    buildRegionFilter(categoryFiltersEl, key, item, regionPlaces);
  });
}

function addMarkers() {
  places.forEach((place) => {
    const marker = L.marker(place.coords, { icon: makeIcon(place), riseOnHover: true })
      .bindTooltip(place.name, { direction: "top", offset: [0, -28], opacity: 0.92 })
      .bindPopup(popupHtml(place), { autoPanPadding: [32, 64], keepInView: true, maxWidth: 520 });
    marker.addTo(map);
    markerRecords.push({ marker, place });
  });
}

function addRegionLabels() {
  Object.entries(categories).forEach(([key, category]) => {
    const marker = L.marker(category.labelCoords, {
      icon: makeRegionLabel(category),
      interactive: false,
      keyboard: false,
      pane: "overlayPane",
      zIndexOffset: -900,
    });
    marker.addTo(map);
    regionLabelRecords.push({ key, marker });
  });
}

async function fetchCommonsPhotos(place) {
  const query = place.photoQuery || `${place.name} Alberta Canada`;
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("format", "json");
  api.searchParams.set("origin", "*");
  api.searchParams.set("generator", "search");
  api.searchParams.set("gsrnamespace", "6");
  api.searchParams.set("gsrlimit", "30");
  api.searchParams.set("gsrsearch", query);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url|mime");
  api.searchParams.set("iiurlwidth", "720");

  const response = await fetch(api.toString());
  if (!response.ok) throw new Error("Photo search failed");
  const data = await response.json();
  const pages = Object.values(data.query?.pages || {});
  return pages
    .map((page) => page.imageinfo?.[0])
    .filter((info) => info?.thumburl && info.mime?.startsWith("image/"))
    .slice(0, PHOTO_LIMIT)
    .map((info) => ({
      thumb: info.thumburl,
      full: info.url,
      page: info.descriptionurl || info.url,
      source: "Wikimedia Commons",
    }));
}

async function fetchWikipediaPhotos(place) {
  const title = wikiTitles[place.name];
  if (!title) return [];

  const url = `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title.replaceAll(" ", "_"))}`;
  const response = await fetch(url);
  if (!response.ok) return [];

  const data = await response.json();
  return (data.items || [])
    .filter((item) => item.type === "image" && item.showInGallery !== false && item.srcset?.length)
    .slice(0, PHOTO_LIMIT)
    .map((item) => {
      const src = item.srcset[Math.min(1, item.srcset.length - 1)].src;
      const thumb = src.startsWith("//") ? `https:${src}` : src;
      return {
        thumb,
        full: thumb,
        page: `https://commons.wikimedia.org/wiki/${item.title.replaceAll(" ", "_")}`,
        source: "Wikipedia / Wikimedia",
      };
    });
}

async function fetchOpenversePhotos(place) {
  const query = place.photoQuery || `${place.name} Alberta Canada`;
  const api = new URL("https://api.openverse.org/v1/images/");
  api.searchParams.set("q", query);
  api.searchParams.set("page_size", "30");
  api.searchParams.set("license_type", "commercial,modification");

  const response = await fetch(api.toString());
  if (!response.ok) throw new Error("Openverse photo search failed");
  const data = await response.json();
  return (data.results || [])
    .filter((item) => item.thumbnail || item.url)
    .slice(0, PHOTO_LIMIT)
    .map((item) => ({
      thumb: item.thumbnail || item.url,
      full: item.url || item.thumbnail,
      page: item.foreign_landing_url || item.url || item.thumbnail,
      source: item.source ? `Openverse / ${item.source}` : "Openverse",
      title: item.title || place.name,
      creator: item.creator || "",
    }));
}

function photoKey(photo) {
  return [photo.page, photo.full, photo.thumb].filter(Boolean)[0];
}

function photoTags(place) {
  const genericWords = new Set([
    "area",
    "boat",
    "canada",
    "centre",
    "center",
    "drive",
    "hike",
    "historic",
    "lake",
    "lookout",
    "mountain",
    "national",
    "park",
    "scenic",
    "the",
    "trail",
    "viewpoint",
    "viewpoints",
    "village",
    "walking",
  ]);
  const words = (place.photoQuery || place.name)
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !genericWords.has(word));
  const tags = [...new Set(words)].slice(0, 3);
  if (place.category !== "yoho" && place.category !== "golden") tags.push("alberta");
  if (!tags.includes("banff") && ["banff", "lakeLouise", "icefields"].includes(place.category)) tags.push("banff");
  return tags.slice(0, 5);
}

function fetchFlickrPhotos(place) {
  const tags = photoTags(place);
  if (!tags.length) return Promise.resolve([]);

  return new Promise((resolve) => {
    const callbackName = `flickrTripPhotos_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const cleanup = () => {
      delete window[callbackName];
      script.remove();
    };
    const timeout = window.setTimeout(() => {
      cleanup();
      resolve([]);
    }, 6500);

    window[callbackName] = (data) => {
      window.clearTimeout(timeout);
      cleanup();
      const photos = (data.items || [])
        .filter((item) => item.media?.m)
        .slice(0, PHOTO_LIMIT)
        .map((item) => {
          const full = item.media.m.replace(/_m(\.[a-z]+)$/i, "_b$1");
          return {
            thumb: item.media.m,
            full,
            page: item.link || full,
            source: "Flickr public feed",
            title: item.title || place.name,
            creator: item.author || "",
          };
        });
      resolve(photos);
    };

    script.onerror = () => {
      window.clearTimeout(timeout);
      cleanup();
      resolve([]);
    };

    const api = new URL("https://www.flickr.com/services/feeds/photos_public.gne");
    api.searchParams.set("format", "json");
    api.searchParams.set("jsoncallback", callbackName);
    api.searchParams.set("tagmode", "all");
    api.searchParams.set("tags", tags.join(","));
    script.src = api.toString();
    document.head.appendChild(script);
  });
}

async function fetchPlacePhotos(place) {
  const [wikipediaPhotos, commonsPhotos, openversePhotos, flickrPhotos] = await Promise.all([
    fetchWikipediaPhotos(place).catch(() => []),
    fetchCommonsPhotos(place).catch(() => []),
    fetchOpenversePhotos(place).catch(() => []),
    fetchFlickrPhotos(place).catch(() => []),
  ]);
  const seen = new Set();
  const buckets = [wikipediaPhotos, commonsPhotos, openversePhotos, flickrPhotos];
  const photos = [];
  const longestBucket = Math.max(...buckets.map((bucket) => bucket.length));

  for (let index = 0; index < longestBucket && photos.length < PHOTO_LIMIT; index += 1) {
    buckets.forEach((bucket) => {
      const photo = bucket[index];
      if (!photo || photos.length >= PHOTO_LIMIT) return;
      const key = photoKey(photo);
      if (!key || seen.has(key)) return;
      seen.add(key);
      photos.push(photo);
    });
  }

  return photos;
}

function renderPhotoState(container, photos, place) {
  if (!photos.length) {
    container.innerHTML = `<div class="placeholder">No embeddable photos found. Try the photo search link.</div>`;
    return;
  }
  container.innerHTML = photos
    .map(
      (photo, index) => `
        <button type="button" data-place-name="${escapeAttribute(place.name)}" data-photo-index="${index}" data-photo-source="${escapeAttribute(photo.source || "Photo source")}" aria-label="Open ${escapeAttribute(place.name)} photo ${index + 1}">
          <img src="${escapeAttribute(photo.thumb)}" alt="${escapeAttribute(place.name)} photo ${index + 1}" loading="lazy" />
        </button>
      `,
    )
    .join("");
}

function updatePhotoViewer() {
  if (!activeViewerPhotos.length || !activeViewerPlace) return;
  const photo = activeViewerPhotos[activeViewerIndex];
  const title = photo.title || `${activeViewerPlace.name} photo`;
  const creator = photo.creator ? ` by ${photo.creator}` : "";
  const source = photo.source ? `${photo.source}${creator}` : "Photo source";
  const page = photo.page || photo.full || photo.thumb;

  viewerImageEl.onerror = () => {
    if (photo.thumb && viewerImageEl.src !== photo.thumb) viewerImageEl.src = photo.thumb;
  };
  viewerImageEl.src = photo.full || photo.thumb;
  viewerImageEl.alt = `${activeViewerPlace.name} photo ${activeViewerIndex + 1}`;
  viewerCaptionEl.innerHTML = `
    <span>${escapeHtml(activeViewerPlace.name)} photo ${activeViewerIndex + 1} of ${activeViewerPhotos.length}</span>
    <span> · </span>
    <a href="${escapeAttribute(page)}" target="_blank" rel="noopener">${escapeHtml(source)}</a>
    ${title ? `<span> · ${escapeHtml(title)}</span>` : ""}
  `;
}

function openPhotoViewer(place, index) {
  const photos = photoCache.get(place.name) || [];
  if (!photos.length) return;
  activeViewerPlace = place;
  activeViewerPhotos = photos;
  activeViewerIndex = Math.max(0, Math.min(index, photos.length - 1));
  updatePhotoViewer();
  viewerEl.hidden = false;
  viewerCloseButton.focus();
}

function closePhotoViewer() {
  viewerEl.hidden = true;
  viewerImageEl.removeAttribute("src");
}

function movePhotoViewer(delta) {
  if (viewerEl.hidden || !activeViewerPhotos.length) return;
  activeViewerIndex = (activeViewerIndex + delta + activeViewerPhotos.length) % activeViewerPhotos.length;
  updatePhotoViewer();
}

async function loadPhotos(place) {
  const id = slugify(`${place.category}-${place.name}`);
  const container = document.querySelector(`#gallery-${id}`);
  if (!container) return;

  if (photoCache.has(place.name)) {
    renderPhotoState(container, photoCache.get(place.name), place);
    return;
  }

  try {
    const photos = await fetchPlacePhotos(place);
    photoCache.set(place.name, photos);
    renderPhotoState(container, photos, place);
  } catch (error) {
    container.innerHTML = `<div class="placeholder">Photos could not load. Try the photo search link.</div>`;
  }
}

map.on("popupopen", (event) => {
  const record = markerRecords.find(({ marker }) => marker === event.popup._source);
  if (record) loadPhotos(record.place);
});

document.addEventListener("click", (event) => {
  const photoButton = event.target.closest("[data-photo-index][data-place-name]");
  if (!photoButton) return;
  const place = places.find((candidate) => candidate.name === photoButton.dataset.placeName);
  if (!place) return;
  openPhotoViewer(place, Number(photoButton.dataset.photoIndex));
});

viewerCloseButton.addEventListener("click", closePhotoViewer);
viewerPrevButton.addEventListener("click", () => movePhotoViewer(-1));
viewerNextButton.addEventListener("click", () => movePhotoViewer(1));
viewerEl.addEventListener("click", (event) => {
  if (event.target === viewerEl) closePhotoViewer();
});
document.addEventListener("keydown", (event) => {
  if (!viewerEl.hidden) {
    if (event.key === "Escape") closePhotoViewer();
    if (event.key === "ArrowLeft") movePhotoViewer(-1);
    if (event.key === "ArrowRight") movePhotoViewer(1);
    return;
  }

  if (!planBoardEl.hidden && event.key === "Escape") closePlanBoard();
});

placesTabButton.addEventListener("click", () => setSidebarTab("places"));
planTabButton.addEventListener("click", () => setSidebarTab("plan"));
showPlanBoardButton.addEventListener("click", openPlanBoard);
savePlanPngButton.addEventListener("click", savePlanBoardPng);
closePlanBoardButton.addEventListener("click", closePlanBoard);

planListEl.addEventListener("change", handlePlanChange);
planBoardListEl.addEventListener("change", handlePlanChange);
planListEl.addEventListener("click", handlePlanClick);
planBoardListEl.addEventListener("click", handlePlanClick);

toggleAllButton.addEventListener("click", () => {
  const allActive = activeCategories.size === Object.keys(categories).length;
  activeCategories.clear();
  if (!allActive) Object.keys(categories).forEach((key) => activeCategories.add(key));
  updateFilterCheckboxes();
  updateMarkers();
});

initializePlanSelections();
renderAllPlans();
renderFilters();
addMarkers();
addRegionLabels();
updateMarkers();

const bounds = L.latLngBounds(places.map((place) => place.coords));
map.fitBounds(bounds.pad(0.08));

window.tripPlanner = {
  places,
  planDays,
  openPlace,
  fetchPlacePhotos,
  photoCache,
};
