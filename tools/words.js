// Word lists for the current round of word searches (round 4).
// Round 4 has only hard and very hard puzzles: 22 themes x 4 puzzles
// (2 hard + 2 very hard) = 88 word searches per language.
// Words are written as plain space-separated lists (single words only).
// tools/generate.js gives the very hard puzzles the longest words, uses every
// word once only, and skips any word in tools/retired-words.json (rounds 1-3)
// or tools/blocked-words.json.
// Earlier rounds' lists are kept in words-round1.js, words-round2.js and words-round3.js.
const w = (s) => s.split(/\s+/).filter(Boolean);

module.exports.categories = [
  { id: 'dinos', en: 'Dinosaurs & Prehistory', el: 'Δεινόσαυροι & Προϊστορία', icon: '🦖' },
  { id: 'pirates', en: 'Pirates & Sailing Ships', el: 'Πειρατές & Ιστιοφόρα', icon: '🏴‍☠️' },
  { id: 'circus', en: 'Circus & Fairground', el: 'Τσίρκο & Λούνα Παρκ', icon: '🎪' },
  { id: 'knights', en: 'Castles & Knights', el: 'Κάστρα & Ιππότες', icon: '🛡️' },
  { id: 'desert', en: 'Deserts & Oases', el: 'Έρημοι & Οάσεις', icon: '🐪' },
  { id: 'polar', en: 'Polar Regions', el: 'Πολικές Περιοχές', icon: '🐧' },
  { id: 'jungle', en: 'Rainforest & Jungle', el: 'Τροπικό Δάσος', icon: '🦜' },
  { id: 'bakery', en: 'Bread & Bakery', el: 'Ψωμί & Φούρνος', icon: '🥖' },
  { id: 'dairy', en: 'Cheese & Dairy', el: 'Τυριά & Γαλακτοκομικά', icon: '🧀' },
  { id: 'grains', en: 'Grains, Beans & Nuts', el: 'Δημητριακά, Όσπρια & Ξηροί Καρποί', icon: '🌾' },
  { id: 'metals', en: 'Elements & Metals', el: 'Στοιχεία & Μέταλλα', icon: '⚗️' },
  { id: 'maths', en: 'Maths & Geometry', el: 'Μαθηματικά & Γεωμετρία', icon: '📐' },
  { id: 'internet', en: 'Internet & Computers', el: 'Διαδίκτυο & Υπολογιστές', icon: '💻' },
  { id: 'jewelry', en: 'Jewellery & Accessories', el: 'Κοσμήματα & Αξεσουάρ', icon: '💍' },
  { id: 'theatre', en: 'Theatre & Opera', el: 'Θέατρο & Όπερα', icon: '🎭' },
  { id: 'books', en: 'Books & Poetry', el: 'Βιβλία & Ποίηση', icon: '📚' },
  { id: 'aviation', en: 'Aviation & Airports', el: 'Αεροπορία & Αεροδρόμια', icon: '✈️' },
  { id: 'railway', en: 'Railways & Trains', el: 'Σιδηρόδρομοι & Τρένα', icon: '🚂' },
  { id: 'crime', en: 'Crime & Mystery', el: 'Έγκλημα & Μυστήριο', icon: '🔍' },
  { id: 'dining', en: 'Restaurant & Dining', el: 'Εστιατόριο & Γεύμα', icon: '🍽️' },
  { id: 'beauty', en: 'Beauty & Spa', el: 'Ομορφιά & Σπα', icon: '💆' },
  { id: 'coast', en: 'Islands & Coasts', el: 'Νησιά & Ακτές', icon: '🏝️' },
];

module.exports.en = {
  dinos: w(`TYRANNOSAURUS VELOCIRAPTOR TRICERATOPS STEGOSAURUS BRACHIOSAURUS DIPLODOCUS ALLOSAURUS ANKYLOSAURUS
    SPINOSAURUS IGUANODON PTERODACTYL PTERANODON PLESIOSAUR ICHTHYOSAUR MOSASAUR APATOSAURUS PARASAUROLOPHUS
    CARNOTAURUS GIGANOTOSAURUS COMPSOGNATHUS OVIRAPTOR MAIASAURA PROTOCERATOPS DILOPHOSAURUS CERATOSAURUS
    CORYTHOSAURUS EDMONTOSAURUS GALLIMIMUS HADROSAUR TROODON UTAHRAPTOR ARCHAEOPTERYX MEGALODON MASTODON
    SABRETOOTH TRILOBITE AMMONITE FOSSIL EXTINCTION JURASSIC TRIASSIC CRETACEOUS PALEONTOLOGY PALAEONTOLOGIST
    PREHISTORIC PREDATOR HERBIVORE CARNIVORE OMNIVORE SCAVENGER RAPTOR DINOSAUR SAUROPOD THEROPOD ORNITHOPOD
    ASTEROID METEORITE FOOTPRINT SKELETON FANGS CLAWS TALONS HORNS FRILL SPIKES HATCHLING NESTING EGGSHELL AMBER
    MESOZOIC PALEOZOIC PERMIAN CAMBRIAN DEVONIAN GLACIER MEGAFAUNA GLYPTODON DIPROTODON ARGENTINOSAURUS
    BARYONYX STYRACOSAURUS EUOPLOCEPHALUS KENTROSAURUS SCELIDOSAURUS ELASMOSAURUS LIOPLEURODON KRONOSAURUS
    DUNKLEOSTEUS DIMETRODON EXCAVATION DIGSITE EVOLUTION ANCESTOR CAVEMAN CAVEWOMAN STONEAGE FLINT HUNTERGATHERER
    NEANDERTHAL CROMAGNON MAMMOTHS WOOLLY RHINOCEROS CAVEBEAR CAVEPAINTING CARNOSAUR HERRERASAURUS ICHTHYOSAURUS
    ANATOTITAN TITANOSAUR SAUROPODS TARBOSAURUS ALBERTOSAURUS GORGOSAURUS DEINONYCHUS VELOCISAURUS`),
  pirates: w(`BUCCANEER CORSAIR PRIVATEER PLUNDER TREASURE DOUBLOON CUTLASS CANNON CANNONBALL GALLEON FRIGATE
    SCHOONER BRIGANTINE SLOOP CARAVEL CLIPPER LONGBOAT DINGHY MAROONED MUTINY MUTINEER CAPTAIN QUARTERMASTER
    BOATSWAIN CABINBOY HELMSMAN NAVIGATOR LOOKOUT CREWMATE SHIPMATE SAILOR MARINER SEAFARER RIGGING MAINMAST
    MIZZEN FOREMAST BOWSPRIT FIGUREHEAD STARBOARD LARBOARD RUDDER TILLER CAPSTAN WINDLASS ANCHOR HAWSER
    GANGWAY GANGPLANK BULKHEAD HATCHWAY FORECASTLE CROWSNEST SPYGLASS TELESCOPE COMPASS SEXTANT ASTROLABE
    PARROT EYEPATCH PEGLEG CUTTHROAT SCALLYWAG SWASHBUCKLER BLACKBEARD LANDLUBBER BARNACLE KEELHAUL SHIPWRECK
    HORIZON VOYAGE EXPEDITION SMUGGLER SMUGGLING CONTRABAND RANSOM HOSTAGE BOOTY PILLAGE RAIDER MARAUDER
    BLOCKADE BROADSIDE BOARDING GRAPPLING CROSSBONES TORTUGA CARIBBEAN LAGOON TREASURES HIDEOUT BOUNTY OUTLAW
    SAILCLOTH MAINSAIL TOPSAIL JIBSAIL SPINNAKER STAYSAIL YARDARM HALYARD LANYARD SHEETS BILGE GALLEY HAMMOCK
    PORTHOLE KEELSON BALLAST CARGO FLOTILLA ARMADA FLAGSHIP WARSHIP SEAWORTHY SEAFARING WINDWARD LEEWARD
    DOLDRUMS MAELSTROM WHIRLPOOL SQUALL TEMPEST CUTTER KETCH YAWL FELUCCA DHOW GALLEY LONGSHIP`),
  circus: w(`CIRCUS FAIRGROUND CARNIVAL BIGTOP RINGMASTER ACROBAT TRAPEZE TIGHTROPE JUGGLER CONTORTIONIST
    FIREEATER SWORDSWALLOWER STRONGMAN CLOWN CLOWNS MIME MAGICIAN ILLUSIONIST UNICYCLE STILTWALKER SPECTACLE
    SIDESHOW MENAGERIE ELEPHANT LIONTAMER BAREBACK EQUESTRIAN TRAMPOLINE CANNONBALL SAWDUST SPOTLIGHT FANFARE
    GRANDSTAND MERRYGOROUND CAROUSEL FERRISWHEEL ROLLERCOASTER DODGEMS BUMPERCARS GHOSTTRAIN HOOPLA COCONUT
    CANDYFLOSS TOFFEE POPCORN HOTDOG LOLLIPOP GINGERBREAD FUNFAIR STALLS ARCADE SHOOTING GALLERY HAUNTED
    FUNHOUSE MIRRORS ATTRACTION AMUSEMENT THRILLS ROUNDABOUT SWINGBOAT WALTZER HELTERSKELTER BIGWHEEL
    WATERCHUTE LOGFLUME SPINNING TEACUPS PARADE FIREWORKS MARQUEE TENTPOLE CANVAS BLEACHERS INTERMISSION
    SOMERSAULT CARTWHEEL HANDSTAND BALANCING TUMBLER GYMNAST CATAPULT PIROUETTE LEOTARD SEQUINS GREASEPAINT
    WIGGLES RINGLEADER PERFORMER ENTERTAINER SPECTATOR AUDIENCE APPLAUSE ENCORE CURTAIN SHOWMAN BARKER
    CIRCUSES RINGMASTERS TAMER DAREDEVIL HUMAN CANNON STUNTMAN SIDEKICK FOOLERY ANTICS HORSEPLAY GIGGLES`),
  knights: w(`CASTLE KNIGHT FORTRESS DRAWBRIDGE PORTCULLIS BATTLEMENT RAMPART PARAPET TURRET DUNGEON MOAT KEEP
    BAILEY BARBICAN GATEHOUSE TOWER STRONGHOLD CITADEL STOCKADE PALISADE ARROWSLIT MURDERHOLE OUBLIETTE
    GARRISON ARMOURY ARMOUR HELMET VISOR GAUNTLET BREASTPLATE CHAINMAIL SHIELD CREST HERALDRY BANNER PENNANT
    LANCE SWORD BROADSWORD DAGGER MACE FLAIL HALBERD CROSSBOW LONGBOW CATAPULT TREBUCHET BATTERINGRAM
    SIEGE BESIEGED ASSAULT CHIVALRY CHIVALROUS TOURNAMENT JOUSTING JOUST SQUIRE PAGE VASSAL LIEGE FEUDAL
    SERF PEASANT BARON BARONESS DUKE EARL COUNT COUNTESS LORD LADY KING QUEEN PRINCE PRINCESS CROWN SCEPTRE
    THRONE COURT JESTER MINSTREL TROUBADOUR CHAMBERLAIN STEWARD BUTLER FALCONER CRUSADER CRUSADE PILGRIM
    EXCALIBUR CAMELOT AVALON ROUNDTABLE LANCELOT GALAHAD GUINEVERE MERLIN WIZARD SORCERER DRAGON QUEST
    BANQUET FEAST GOBLET TRENCHER TAPESTRY GREATHALL SOLAR GARDEROBE CHAPEL CLOISTER ABBEY MONASTERY MEDIEVAL`),
  desert: w(`DESERT SAHARA GOBI KALAHARI ATACAMA MOJAVE SONORAN ARABIAN NAMIB NEGEV SINAI THAR TAKLAMAKAN
    OASIS DUNE DUNES SANDSTORM SIROCCO MIRAGE CARAVAN CAMEL DROMEDARY NOMAD BEDOUIN TUAREG NOMADIC TENT
    CACTUS SUCCULENT AGAVE YUCCA TUMBLEWEED SAGEBRUSH MESQUITE DATEPALM PALMGROVE SCORPION RATTLESNAKE
    VIPER COBRA LIZARD GECKO IGUANA GILAMONSTER ROADRUNNER COYOTE JACKRABBIT KANGAROORAT FENNEC MERERKAT
    VULTURE BUZZARD TORTOISE ARID DROUGHT BARREN SCORCHING PARCHED SANDY DUSTY WADI CANYON MESA BUTTE
    PLATEAU SALTFLAT DRYLAKE PLAYA ERG REG HAMADA SANDSTONE ARCH HOODOO PETRIFIED FOSSILS OUTCROP
    SANDPAPER SANDBLASTED EROSION WINDBLOWN SHIFTING BARCHAN CRESCENT RIPPLES DEHYDRATION THIRST CANTEEN
    WATERHOLE SPRING WELL CISTERN IRRIGATION DATES FIGS PASTORAL HERDER CARAVANSERAI SILKROAD TRADEROUTE
    PYRAMIDS SPHINX PHARAOH PETRA TIMBUKTU ULURU OUTBACK SAVANNAH STEPPE SEMIARID SCRUBLAND HEATWAVE`),
  polar: w(`ARCTIC ANTARCTIC ANTARCTICA GREENLAND SVALBARD SIBERIA TUNDRA PERMAFROST GLACIER ICEBERG ICECAP
    ICESHEET FLOE FJORD CREVASSE PACKICE SNOWDRIFT BLIZZARD WHITEOUT FROSTBITE HYPOTHERMIA IGLOO INUIT
    ESKIMO SAMI HUSKY MALAMUTE SLED SLEDGE PARKA MUKLUK SNOWSHOES SKIDOO ICEBREAKER EXPEDITION EXPLORER
    SHACKLETON AMUNDSEN PEARY NANSEN SCOTT ENDURANCE DISCOVERY NORTHPOLE SOUTHPOLE AURORA BOREALIS
    MIDNIGHTSUN POLARNIGHT PENGUIN EMPEROR ADELIE CHINSTRAP KING SEAL WALRUS NARWHAL BELUGA ORCA POLARBEAR
    ARCTICFOX REINDEER CARIBOU MUSKOX LEMMING SNOWYOWL PTARMIGAN PUFFIN SKUA PETREL ALBATROSS KRILL
    PLANKTON LICHEN MOSS HARPOON WHALER WHALING SEALING TRAWLER CRAMPONS ICEAXE SLEEPINGBAG RATIONS
    PEMMICAN OUTPOST RESEARCH STATION SCIENTIST CLIMATE WARMING MELTING THAWING SEALEVEL SUBZERO FREEZING
    FROZEN WINDCHILL KATABATIC OZONE MAGNETIC COMPASS LATITUDE LONGITUDE MERIDIAN CIRCLE ARCTICCIRCLE`),
  jungle: w(`JUNGLE RAINFOREST AMAZON CANOPY UNDERSTORY EMERGENT LIANA VINE EPIPHYTE ORCHID BROMELIAD BAMBOO
    MAHOGANY ROSEWOOD EBONY BALSA TEAK CACAO RUBBER KAPOK MANGROVE FERN MOSSY TENDRIL LEAFLITTER HUMID
    STEAMY MONSOON DOWNPOUR DRIPPING TROPICAL EQUATOR JAGUAR OCELOT PUMA TAPIR SLOTH ANTEATER ARMADILLO
    CAPYBARA PECCARY AGOUTI COATI KINKAJOU MARMOSET TAMARIN HOWLER SPIDERMONKEY CAPUCHIN GORILLA CHIMPANZEE
    ORANGUTAN GIBBON MACAQUE LEMUR TIGER LEOPARD PANTHER OKAPI PANGOLIN MACAW TOUCAN PARROT HARPY QUETZAL
    HUMMINGBIRD HORNBILL COCKATOO PARAKEET ANACONDA BOA PYTHON CAIMAN IGUANA CHAMELEON GECKO BASILISK
    TREEFROG POISONDART TARANTULA BUTTERFLY MORPHO BEETLE HERCULES LEAFCUTTER ARMYANT MOSQUITO PIRANHA
    ELECTRICEEL MANATEE RIVERDOLPHIN TRIBE SHAMAN MACHETE BLOWGUN CANOE EXPLORER BIODIVERSITY ENDANGERED
    DEFORESTATION LOGGING CONSERVATION REFUGE RESERVE ECOSYSTEM HABITAT CAMOUFLAGE PREDATOR PREY NOCTURNAL`),
  bakery: w(`BAKERY BAKER BAGUETTE BAGUETTES CIABATTA FOCACCIA SOURDOUGH BRIOCHE CROISSANT CROISSANTS PRETZEL
    BAGEL CRUMPET MUFFIN SCONE ROLLS BUNS BATON PUMPERNICKEL RYE WHOLEMEAL WHOLEGRAIN MULTIGRAIN SODA
    NAAN CHAPATI PITTA TORTILLA FLATBREAD LAVASH MATZO CRACKER BREADSTICK CROUTON BREADCRUMB TOAST LOAF
    SLICED DOUGH KNEADING PROVING RISING YEAST LEAVEN STARTER FLOUR WHEAT SEMOLINA GLUTEN SALT WATER
    OVEN BRICKOVEN PEEL BANNETON LAME SCORING CRUST CRUMB CRUSTY SOFT CHEWY AROMA FRESH WARM DAWN
    BAKING BREADMAKER MIXER PROOFING SHAPING GLAZING EGGWASH SESAME POPPYSEED SUNFLOWER CARAWAY FENNEL
    CINNAMON RAISIN CURRANT DANISH STRUDEL PASTRY PUFFPASTRY ECLAIR PROFITEROLE TURNOVER DOUGHNUT
    DONUT CRULLER BEIGNET CHURRO WAFFLE PANCAKE CRUMPETS PANETTONE STOLLEN BABKA CHALLAH KOULOURI
    TSOUREKI BREADBASKET BUTTERED JAMMY MARMALADE SANDWICH BAKESHOP PATISSERIE BOULANGERIE`),
  dairy: w(`CHEESE CHEDDAR STILTON BRIE CAMEMBERT ROQUEFORT GORGONZOLA PARMESAN MOZZARELLA RICOTTA MASCARPONE
    PECORINO GRUYERE EMMENTAL GOUDA EDAM MANCHEGO HALLOUMI FETA KEFALOTYRI GRAVIERA MANOURI KASSERI
    FETAKI MIZITHRA ANTHOTYRO CREAM CREAMERY CURDS WHEY RENNET CULTURE MATURING AGEING RIND MOLD WAXED
    BUTTER BUTTERMILK GHEE MARGARINE YOGURT YOGHURT KEFIR SKYR LASSI CUSTARD ICECREAM GELATO MILKSHAKE
    MILK SKIMMED WHOLEMILK SEMISKIMMED CONDENSED EVAPORATED POWDERED CREAMER DAIRY DAIRYMAID MILKMAN
    CHURN CHURNING PASTEURISED HOMOGENISED UDDER HEIFER COW GOAT EWE SHEEP BUFFALO COWSHED MILKING
    PAILS CHEESEBOARD CHEESECLOTH FONDUE RACLETTE QUICHE LASAGNE GRATIN CHEESECAKE CHEESEBURGER NACHOS
    PIZZA PARMIGIANO PROVOLONE TALEGGIO FONTINA ASIAGO COLBY MONTEREY CHESHIRE WENSLEYDALE LANCASHIRE
    DERBY LEICESTER CAERPHILLY JARLSBERG HAVARTI MUENSTER LIMBURGER PANEER COTTAGE CREAMCHEESE SOURCREAM`),
  grains: w(`WHEAT BARLEY OATS RYE MILLET SORGHUM QUINOA BUCKWHEAT AMARANTH SPELT EMMER EINKORN FARRO BULGUR
    COUSCOUS SEMOLINA POLENTA CORNMEAL MAIZE RICE BASMATI JASMINE ARBORIO RISOTTO PILAF PORRIDGE MUESLI
    GRANOLA CEREAL BRAN GERM HUSK CHAFF SHEAF HARVEST THRESHING WINNOWING MILLING GRINDING FLOURMILL
    LENTILS CHICKPEAS KIDNEYBEANS BLACKBEANS PINTOBEANS BUTTERBEANS BROADBEANS HARICOT CANNELLINI
    SOYBEANS MUNG ADZUKI PEAS SPLITPEAS BLACKEYED LUPINS FAVA GARBANZO PULSES LEGUMES DAHL HUMMUS
    TOFU TEMPEH EDAMAME PEANUTS ALMONDS WALNUTS HAZELNUTS CASHEWS PISTACHIOS PECANS BRAZILNUTS MACADAMIA
    CHESTNUTS PINENUTS COCONUT SESAME FLAXSEED LINSEED CHIA POPPY SUNFLOWER PUMPKINSEEDS HEMP PEANUTBUTTER
    NUTMEG ACORN HICKORY KOLA CASHEW MARZIPAN NOUGAT PRALINE PASTE KERNEL SHELL CRACKER NUTCRACKER
    SILO GRANARY BARN SACKS BUSHEL STORAGE SOWING SEEDLING PADDY RICEFIELD TERRACE PLOUGH COMBINE`),
  metals: w(`ALUMINIUM ALUMINUM ANTIMONY ARSENIC BARIUM BERYLLIUM BISMUTH BORON BROMINE CADMIUM CAESIUM CALCIUM
    CARBON CERIUM CHLORINE CHROMIUM COBALT COPPER FLUORINE GALLIUM GERMANIUM HELIUM HYDROGEN IODINE IRIDIUM
    IRON KRYPTON LEAD LITHIUM MAGNESIUM MANGANESE MERCURY MOLYBDENUM NEON NICKEL NIOBIUM NITROGEN OSMIUM
    OXYGEN PALLADIUM PHOSPHORUS PLATINUM PLUTONIUM POLONIUM POTASSIUM RADIUM RADON RHODIUM RUBIDIUM
    SELENIUM SILICON SILVER SODIUM STRONTIUM SULPHUR SULFUR TANTALUM TELLURIUM THALLIUM THORIUM TITANIUM
    TUNGSTEN URANIUM VANADIUM XENON ZINC ZIRCONIUM GOLD TIN BRASS BRONZE PEWTER STEEL STAINLESS SOLDER
    ELECTRUM NICHROME DURALUMIN INVAR ALLOY SMELTING FORGING CASTING ANNEALING TEMPERING QUENCHING
    ROLLING WELDING MINING ORE BAUXITE HEMATITE MAGNETITE GALENA CINNABAR MALACHITE CASSITERITE ISOTOPE
    PROTON NEUTRON ELECTRON NUCLEUS PERIODIC TRANSITION ALKALI HALOGEN NOBLEGAS LANTHANIDE ACTINIDE
    ATOMIC MOLECULE COMPOUND CATALYST OXIDATION CORROSION RUSTING GALVANISED PLATING CONDUCTOR MALLEABLE`),
};

// (English themes 12-22)
Object.assign(module.exports.en, {
  maths: w(`ALGEBRA GEOMETRY ARITHMETIC CALCULUS TRIGONOMETRY STATISTICS PROBABILITY TOPOLOGY EQUATION FORMULA
    THEOREM PROOF LEMMA AXIOM POSTULATE COROLLARY CONJECTURE HYPOTHESIS VARIABLE CONSTANT COEFFICIENT
    EXPONENT POLYNOMIAL QUADRATIC CUBIC LINEAR FUNCTION DERIVATIVE INTEGRAL LIMIT SEQUENCE SERIES
    FRACTION DECIMAL PERCENTAGE RATIO PROPORTION INTEGER NUMERATOR DENOMINATOR QUOTIENT REMAINDER FACTOR
    MULTIPLE PRIME COMPOSITE SQUARE CUBE ROOT POWER LOGARITHM SUM DIFFERENCE PRODUCT DIVISION
    MULTIPLY ADDITION SUBTRACT TRIANGLE RECTANGLE PENTAGON HEXAGON OCTAGON POLYGON CIRCLE ELLIPSE
    PARABOLA HYPERBOLA SPHERE CYLINDER CONE PYRAMID PRISM CUBOID RHOMBUS TRAPEZIUM PARALLELOGRAM
    DIAMETER RADIUS CIRCUMFERENCE CHORD TANGENT SECANT ARC SECTOR SEGMENT ANGLE ACUTE OBTUSE
    REFLEX RIGHTANGLE PERPENDICULAR PARALLEL VERTEX VERTICES EDGE FACE PERIMETER AREA VOLUME
    SYMMETRY ROTATION REFLECTION TRANSLATION ENLARGEMENT CONGRUENT SIMILAR PYTHAGORAS EUCLID ARCHIMEDES
    FIBONACCI NEWTON LEIBNIZ EULER GAUSS FERMAT PASCAL DESCARTES COORDINATES GRAPH AXIS ORIGIN GRADIENT
    MEDIAN AVERAGE MODE RANGE VARIANCE SIGMA INFINITY ABACUS COMPASSES PROTRACTOR`),
  internet: w(`INTERNET WEBSITE WEBPAGE BROWSER SEARCH ENGINE HYPERLINK BOOKMARK DOWNLOAD UPLOAD STREAMING
    PODCAST BLOGGER VLOGGER INFLUENCER HASHTAG EMOJI MEME SELFIE AVATAR PROFILE USERNAME PASSWORD LOGIN
    LOGOUT ACCOUNT EMAIL INBOX ATTACHMENT SPAMMER PHISHING MALWARE VIRUS FIREWALL ANTIVIRUS ENCRYPTION
    CYBERSECURITY HACKER PASSCODE FINGERPRINT SERVER CLIENT NETWORK ROUTER MODEM BROADBAND WIRELESS
    BLUETOOTH ETHERNET CABLE BANDWIDTH LATENCY PROTOCOL DOMAIN HOSTING CLOUD DATABASE ALGORITHM SOFTWARE
    HARDWARE FIRMWARE PROCESSOR MEMORY KEYBOARD MOUSE MONITOR SCREEN LAPTOP DESKTOP TABLET SMARTPHONE
    PRINTER SCANNER WEBCAM MICROPHONE SPEAKER HEADSET JOYSTICK CONSOLE GAMING PIXEL ICON FOLDER FILE
    WINDOW CURSOR CLICK SCROLL TOUCHSCREEN APPLICATION PROGRAM PROGRAMMER CODING SCRIPT COMPILER DEBUG
    UPDATE UPGRADE INSTALL BACKUP RECOVERY CACHE COOKIES BROADCAST CHATROOM FORUM NEWSFEED FOLLOWER
    SUBSCRIBE NOTIFICATION ONLINE OFFLINE VIRTUAL DIGITAL BINARY ROBOTICS TELECOMMUTING`),
  jewelry: w(`JEWELLERY JEWELRY NECKLACE BRACELET EARRINGS PENDANT LOCKET BROOCH CUFFLINKS TIARA DIADEM
    CROWN CIRCLET ANKLET CHOKER CHOKERS BANGLE CHARM CHAIN CLASP PEARLS BEADS GEMSTONE DIAMOND EMERALD
    RUBY SAPPHIRE OPAL TOPAZ GARNET AMETHYST TURQUOISE ONYX JADE AMBER CORAL IVORY GOLD SILVER PLATINUM
    PLATED ENGRAVED POLISHED FILIGREE ENAMEL CAMEO SIGNET WEDDINGRING ENGAGEMENT SOLITAIRE ETERNITY
    JEWELLER GOLDSMITH SILVERSMITH LAPIDARY WATCHMAKER SETTING CARAT FACET CUT BRILLIANT BAGUETTE
    SCARF SHAWL GLOVES MITTENS BELT BUCKLE BRACES BOWTIE NECKTIE CRAVAT HANDBAG PURSE CLUTCH WALLET
    BACKPACK SATCHEL UMBRELLA PARASOL FAN SUNGLASSES SPECTACLES MONOCLE HAIRPIN BARRETTE HEADBAND
    HAIRBAND BANDANA TURBAN VEIL BERET FEDORA TOPHAT BONNET LANYARD KEYRING WATCH WRISTWATCH POCKETWATCH
    PIERCING STUDS HOOPS DANGLES TASSEL SEQUIN RHINESTONE TRINKET KEEPSAKE HEIRLOOM JEWELBOX`),
  theatre: w(`THEATRE THEATER OPERA OPERETTA MUSICAL BALLET PANTOMIME PLAYHOUSE AUDITORIUM STALLS CIRCLE GALLERY
    BALCONY BOX FOYER LOBBY BOXOFFICE USHER PROGRAMME INTERVAL CURTAIN PROSCENIUM STAGE BACKSTAGE
    WINGS FLYTOWER ORCHESTRA PIT CONDUCTOR BATON OVERTURE ARIA RECITATIVE LIBRETTO LIBRETTIST COMPOSER
    SOPRANO MEZZO CONTRALTO TENOR BARITONE BASS CHORUS DIVA PRIMA DONNA MAESTRO ACTOR ACTRESS DIRECTOR
    PRODUCER PLAYWRIGHT DRAMATIST SCRIPT MONOLOGUE DIALOGUE SOLILOQUY PROLOGUE EPILOGUE ACT SCENE CUE
    PROMPT REHEARSAL UNDERSTUDY AUDITION CASTING TROUPE ENSEMBLE PREMIERE ENCORE BRAVO APPLAUSE OVATION
    COSTUME WARDROBE MAKEUP WIG PROPS SCENERY BACKDROP FLATS LIGHTING SPOTLIGHT FOOTLIGHTS GELS
    SOUNDCHECK STAGEHAND PROMPTER SHAKESPEARE HAMLET MACBETH OTHELLO TRAGEDY COMEDY FARCE MELODRAMA
    SATIRE DRAMA PERFORMANCE MATINEE LIBRETTO TRAGEDIAN COMEDIAN MIMIC ECSTASY TOSCA CARMEN AIDA TRAVIATA`),
  books: w(`LIBRARY LIBRARIAN BOOKSHOP BOOKSTORE PUBLISHER PUBLISHING AUTHOR WRITER NOVELIST POET POETRY POEM
    SONNET HAIKU LIMERICK BALLAD ELEGY ODE EPIC VERSE STANZA COUPLET RHYME METER RHYTHM VERSE NOVEL
    NOVELLA FICTION FANTASY MYSTERY THRILLER ROMANCE ADVENTURE BIOGRAPHY MEMOIR DIARY JOURNAL ESSAY
    ANTHOLOGY ALMANAC ATLAS DICTIONARY THESAURUS ENCYCLOPEDIA GLOSSARY INDEX CONTENTS CHAPTER PROLOGUE
    EPILOGUE PARAGRAPH SENTENCE FOOTNOTE APPENDIX PREFACE FOREWORD BLURB TITLE SUBTITLE COVER SPINE
    BINDING HARDBACK PAPERBACK EDITION VOLUME BOOKMARK BOOKCASE BOOKWORM READER READING MANUSCRIPT
    TYPESCRIPT DRAFT PROOFREADER EDITOR EDITING PLOT CHARACTER PROTAGONIST VILLAIN HERO HEROINE NARRATOR
    SETTING THEME SYMBOL METAPHOR SIMILE IRONY ALLEGORY FABLE LEGEND MYTH FAIRYTALE FOLKTALE CLASSIC
    BESTSELLER DICKENS AUSTEN TOLSTOY HOMER VIRGIL DANTE MILTON KEATS BYRON SHELLEY WORDSWORTH TENNYSON
    HEMINGWAY ORWELL KAFKA CAMUS NERUDA TOLKIEN ROWLING CHRISTIE`),
  aviation: w(`AIRPORT AIRCRAFT AIRPLANE AEROPLANE AIRLINER JUMBOJET HELICOPTER GLIDER BIPLANE MONOPLANE SEAPLANE
    TURBOPROP AIRSHIP ZEPPELIN BALLOON JETPACK DRONE SPACEPLANE FIGHTER BOMBER CARGO COCKPIT FLIGHTDECK
    FUSELAGE WINGTIP FLAPS AILERON RUDDER ELEVATOR TAILPLANE FIN PROPELLER ROTOR ENGINE TURBINE JETENGINE
    UNDERCARRIAGE LANDINGGEAR FUELTANK BLACKBOX AUTOPILOT RADAR TRANSPONDER ALTIMETER ALTITUDE CRUISING
    TAKEOFF LANDING RUNWAY TAXIWAY APRON HANGAR TERMINAL CONCOURSE GATE BOARDING CHECKIN BAGGAGE LUGGAGE
    CAROUSEL CUSTOMS PASSPORT VISA SECURITY DEPARTURES ARRIVALS TRANSIT LAYOVER STOPOVER DELAYED
    CANCELLED PILOT COPILOT CAPTAIN STEWARD STEWARDESS CABINCREW PURSER FLIGHTATTENDANT CONTROLLER
    CONTROLTOWER BEACON WINDSOCK LANDINGSTRIP TURBULENCE HEADWIND TAILWIND CLOUDS AIRSPACE AIRLINE
    AIRMAIL AVIATOR AVIATRIX WRIGHT LINDBERGH EARHART BLERIOT CONCORDE SPITFIRE HURRICANE BOEING AIRBUS`),
  railway: w(`RAILWAY RAILROAD LOCOMOTIVE ENGINE TENDER CARRIAGE COACH WAGON FREIGHT SLEEPER PULLMAN DININGCAR
    GUARDSVAN CABOOSE BOGIE COUPLING BUFFER PANTOGRAPH BULLETTRAIN EXPRESS COMMUTER SUBURBAN TRAMWAY
    FUNICULAR MONORAIL TUBE METRO UNDERGROUND SUBWAY STATION PLATFORM CONCOURSE TICKET TICKETOFFICE
    TIMETABLE SEASONTICKET RAILCARD CONDUCTOR GUARD DRIVER STOKER FIREMAN SIGNALMAN PORTER STATIONMASTER
    TRACK SLEEPERS BALLAST POINTS SWITCH SIGNAL SEMAPHORE LEVELCROSSING VIADUCT TUNNEL EMBANKMENT CUTTING
    TURNTABLE ROUNDHOUSE SIDING JUNCTION TERMINUS DEPOT SHUNTING GAUGE STEAM COAL BOILER FIREBOX CHIMNEY
    WHISTLE PISTON CYLINDER FLYWHEEL DIESEL ELECTRIC HYDRAULIC MAGLEV VISTADOME ORIENTEXPRESS FLYINGSCOTSMAN
    TRANSSIBERIAN ROCKET MALLARD TRAINSPOTTER TRAINSET MODELRAILWAY BRANCHLINE MAINLINE RAILHEAD
    DERAILMENT COLLISION TIMETABLED PUNCTUAL DELAYED OVERCROWDED BUFFET TROLLEY WINDOWSEAT LUGGAGERACK`),
  crime: w(`DETECTIVE INSPECTOR SERGEANT CONSTABLE POLICEMAN INVESTIGATOR SLEUTH SHERLOCK HOLMES WATSON POIROT
    MARPLE MORSE MAIGRET COLUMBO CLUE EVIDENCE FINGERPRINT FOOTPRINT DNA FORENSIC AUTOPSY CORONER
    WITNESS TESTIMONY STATEMENT ALIBI MOTIVE SUSPECT CULPRIT CRIMINAL BURGLAR ROBBER THIEF PICKPOCKET
    FORGER SMUGGLER KIDNAPPER ARSONIST FRAUDSTER CONMAN GANGSTER MOBSTER HITMAN ASSASSIN MURDERER
    VICTIM CRIME MURDER MANSLAUGHTER ROBBERY BURGLARY THEFT FORGERY FRAUD ARSON KIDNAP BLACKMAIL
    RANSOM HEIST SWINDLE DECEPTION DISGUISE ESCAPE FUGITIVE MANHUNT PURSUIT STAKEOUT SURVEILLANCE
    WIRETAP INFORMER INTERROGATION INTERVIEW CONFESSION ARREST HANDCUFFS WARRANT SEARCH RAID PATROL
    SIREN BADGE TRUNCHEON LINEUP PRISON JAILER CELL VERDICT TRIAL JURY JUDGE PROSECUTOR DEFENDANT
    CONVICTED ACQUITTED SENTENCE PAROLE SCOTLANDYARD INTERPOL CASEBOOK WHODUNNIT MYSTERY RIDDLE
    ENIGMA CIPHER CODEBREAKER DECODE SECRET SPY ESPIONAGE AGENT INFILTRATE REDHERRING CLIFFHANGER SUSPENSE`),
  dining: w(`RESTAURANT BISTRO BRASSERIE TAVERNA CAFETERIA CANTEEN DINER EATERY TRATTORIA PIZZERIA STEAKHOUSE
    GRILLROOM MENU STARTER APPETISER ENTREE MAINCOURSE DESSERT CHEESEBOARD DIGESTIF APERITIF SPECIALS
    TASTING BUFFET BANQUET BRUNCH LUNCH DINNER SUPPER BREAKFAST WAITER WAITRESS HOSTESS HEADWAITER
    SOMMELIER MAITRED BARTENDER BARMAN CHEF SOUSCHEF PASTRYCHEF COMMIS KITCHEN GALLEY PASS TABLE BOOTH
    RESERVATION BOOKING COVERS TABLECLOTH NAPKIN SERVIETTE CUTLERY KNIFE FORK SPOON TEASPOON LADLE
    CHOPSTICKS PLATE SAUCER BOWL TUREEN PLATTER CARAFE DECANTER GOBLET TUMBLER FLUTE WINEGLASS TANKARD
    CRUET SALTCELLAR PEPPERMILL CONDIMENT BREADBASKET CANDLE CENTREPIECE TIP GRATUITY BILL RECEIPT
    SERVICE COVERCHARGE DRESSCODE MICHELIN GOURMET CUISINE FLAVOUR SEASONING GARNISH PRESENTATION
    PORTION SIGNATURE SPECIALITY HOUSEWINE VINTAGE CORKAGE COMPLIMENTARY DELICIOUS SUCCULENT TASTY
    TAKEAWAY DELIVERY CATERING CATERER DINING FEASTING BANQUETING HOSPITALITY PATRON REGULAR CUSTOMER`),
  beauty: w(`MAKEUP COSMETICS LIPSTICK MASCARA EYELINER EYESHADOW FOUNDATION CONCEALER BLUSHER POWDER BRONZER
    HIGHLIGHTER PRIMER LIPGLOSS LIPLINER NAILPOLISH MANICURE PEDICURE NAILFILE CUTICLE TWEEZERS
    PERFUME FRAGRANCE COLOGNE DEODORANT LOTION MOISTURISER CLEANSER TONER SERUM EXFOLIATE SCRUB
    FACEMASK FACIAL STEAMING MASSAGE REFLEXOLOGY AROMATHERAPY ACUPUNCTURE SAUNA JACUZZI HAMMAM
    HYDROTHERAPY WHIRLPOOL TREATMENT THERAPIST BEAUTICIAN HAIRDRESSER BARBER STYLIST SALON PARLOUR
    SHAMPOO CONDITIONER HAIRSPRAY MOUSSE GEL POMADE HAIRDRYER STRAIGHTENERS CURLERS TONGS COMB BRUSH
    HIGHLIGHTS PERM DYE BLEACH TRIM LAYERS FRINGE BOB PLAIT PONYTAIL BRAID BUN UPDO WAXING THREADING
    SHAVING RAZOR ALOE LAVENDER JASMINE ROSEWATER ESSENTIAL ORGANIC COLLAGEN RETINOL SUNSCREEN
    SUNTAN BRONZING SKINCARE WRINKLES COMPLEXION RADIANT GLOWING SMOOTH SUPPLE BATHROBE SLIPPERS
    TOWEL CANDLES RELAXATION WELLNESS PAMPERING TRANQUIL SERENITY DETOX RETREAT HEALTHCLUB`),
  coast: w(`ISLAND ISLET ARCHIPELAGO PENINSULA PROMONTORY HEADLAND CAPE CLIFF CLIFFS COVE BAY GULF STRAIT
    INLET CREEK ESTUARY DELTA LAGOON ATOLL REEF SANDBAR SPIT TOMBOLO CAUSEWAY HARBOUR HARBOR MARINA
    JETTY PIER QUAY WHARF BREAKWATER LIGHTHOUSE BEACON BUOY SHORELINE SEASHORE COASTLINE SEABOARD
    FORESHORE SHINGLE PEBBLES SANDDUNE SEAWEED KELP DRIFTWOOD SEASHELL LIMPET WINKLE COCKLE CRAB
    ROCKPOOL TIDEPOOL HIGHTIDE LOWTIDE NEAPTIDE EBBTIDE CURRENT UNDERTOW RIPTIDE BREAKERS SURF WAVES
    SPRAY SPINDRIFT SEAGULL TERN CORMORANT GANNET PELICAN SANDPIPER OYSTERCATCHER FISHERMAN TRAWLER
    LOBSTERPOT NETS CREEL SMACK COASTGUARD LIFEBOAT LIFEGUARD CLIFFTOP COASTAL MARITIME NAUTICAL
    CYCLADES SPORADES IONIAN AEGEAN DODECANESE CRETE RHODES CORFU SANTORINI MYKONOS NAXOS PAROS
    ZAKYNTHOS KEFALONIA LESBOS CHIOS SAMOS KOS HYDRA SPETSES SKIATHOS SKOPELOS TINOS SIFNOS MILOS
    MALTA SICILY SARDINIA CORSICA MAJORCA MINORCA IBIZA CYPRUS TENERIFE MADEIRA AZORES BERMUDA TAHITI`),
});

module.exports.el = {
  dinos: w(`δεινόσαυρος δεινόσαυροι τυραννόσαυρος βελοκιράπτορας τρικεράτοπας στεγόσαυρος βραχιόσαυρος διπλόδοκος
    αλλόσαυρος πτεροδάκτυλος ιχθυόσαυρος πλησιόσαυρος μαμούθ μαστόδοντας σμιλόδοντας τριλοβίτης αμμωνίτης
    απολίθωμα απολιθώματα απολιθωμένος παλαιοντολόγος παλαιοντολογία προϊστορικός προϊστορία ιουρασική
    τριασική κρητιδική μεσοζωική παλαιοζωική εξαφάνιση εξαφανισμένος αστεροειδής μετεωρίτης κρατήρας
    παγετώνας σπηλαιάνθρωπος νεάντερταλ τσακμακόλιθος πυριτόλιθος τροφοσυλλέκτης σπήλαιο βραχογραφία
    σπηλαιογραφία φυτοφάγος σαρκοφάγος παμφάγος αρπακτικό θηρευτής ερπετό σαύρα αυγό φωλιά κέλυφος
    νεοσσός οστά σκελετός κρανίο δόντια κυνόδοντες νύχια λέπια κέρατα ανασκαφή ανασκαφές εξέλιξη πρόγονος
    κατάλοιπα ίχνη αποτύπωμα κεχριμπάρι ιγκουανόδοντας αρχαιόπτερυξ σπινόσαυρος ανκυλόσαυρος μεγαλόδοντας
    πτερανόδοντας μοσάσαυρος κομψογνάθος μεγάθηριο γιγαντόσαυρος τιτανόσαυρος ορνιθόποδα σαυρόποδα
    θηρόποδα κοπρόλιθος παλαιοντολογικός γεωλογία στρώματα ιζήματα ασβεστόλιθος ηφαιστειακός στάχτη
    κομήτης κατακλυσμός κλιματική αλλαγή ψυχρός πάγος νεολιθική λίθινη πρωτόγονος κυνηγός ανθρωποειδές
    πίθηκος χαρακτηριστικό μεταλλαγή επιβίωση προσαρμογή περιβάλλον αρχέγονος ανακάλυψη ανακαλύφθηκε
    μουσείο έκθεμα αναπαράσταση`),
  pirates: w(`πειρατής πειρατές πειρατικό κουρσάρος κουρσάροι θησαυρός θησαυροί ναυάγιο ναυαγός λάφυρα λεία
    λεηλασία επιδρομή ιστιοφόρο γαλιόνι φρεγάτα κορβέτα μπρίκι σκούνα κότερο κανόνι κανονιά σπαθί
    ξίφος μαχαίρι πιστόλι κατάρτι κατάρτια πανί πανιά ιστίο πρύμνη πλώρη κουβέρτα αμπάρι κατάστρωμα
    τιμόνι τιμονιέρης ναύκληρος καπετάνιος ναύτης ναυτικός μούτσος ναύαρχος πλήρωμα άγκυρα
    αγκυροβόλιο σχοινί κάβος πυξίδα τηλεσκόπιο χάρτης ναυσιπλοΐα ορίζοντας φάρος κρυψώνα σπήλαιο
    νησάκι ερημονήσι ναυαγισμένος εξέγερση ανταρσία στασιαστής ληστής ληστεία κακοποιός απαγωγή
    λύτρα όμηροι δεσμώτης αλυσίδες καταδίκη σανίδα κουρσεύω ιστορία περιπέτεια ταξίδι εξερεύνηση
    ωκεανός θάλασσα καταιγίδα τρικυμία κύμα κύματα φουρτούνα θύελλα άνεμος μπουνάτσα καλοκαιρία
    παπαγάλος μαϊμού ρούμι βαρέλι βαρέλια κρασί ταβέρνα λιμάνι αποβάθρα προκυμαία ναυπηγείο
    ναυπηγός καραβοποιός καρίνα νομίσματα δουκάτο δουκάτα πολύτιμος χρυσός ασήμι μαργαριτάρια
    κοσμήματα σεντούκι κλειδαριά κλειδί σκούφια μαντήλι καπέλο περικεφαλαία γάντζος ξύλινο πόδι
    κουρσεύω καταδίωξη ξεφόρτωμα φορτίο φορτηγίδα σημαία μαύρη νεκροκεφαλή κόκαλα`),
  circus: w(`τσίρκο ακροβάτης ακροβάτες ζογκλέρ γελωτοποιός κλόουν θηριοδαμαστής μάγος ταχυδακτυλουργός
    ταχυδακτυλουργία τραπέζιο ισορροπιστής σχοινοβάτης ξυλοπόδαρος πυροφάγος ξιφοφάγος ελέφαντας λιοντάρι
    φώκια καμηλοπάρδαλη πόνι άλογο καβαλάρης ιππέας ιππασία λούνα καρουζέλ αλογάκια αμαξάκια τρενάκι
    τρενάκια σκοποβολή λαχνός ποπκορν μπαλόνι μπαλόνια ζαχαρωτά καραμέλα παγωτό διασκέδαση θέαμα
    παράσταση πρεμιέρα χειροκρότημα θεατής θεατές ορχήστρα αρένα πίστα παρέλαση μεταμφίεση μακιγιάζ
    περούκα κοστούμι τρομπέτα τύμπανο αυλαία σκηνή πανί κοντάρι φωτισμός προβολέας πυροτεχνήματα
    πυροτέχνημα φαντασμαγορία εντυπωσιακός ριψοκίνδυνος κίνδυνος τόλμη ισορροπία ακροβατικά
    τούμπα κύβος κουτσό κούνια κούνιες τσουλήθρα περιστρεφόμενος αυτοκινητάκια καραμελωμένα
    μήλο κολοκύθα φάντασμα σπίτι καθρέφτες λαβύρινθος γίγαντας νάνος γενειοφόρος παράξενος
    θηριοτροφείο ζώα θηρία ιπποδρόμιο πανηγύρι πανηγύρια παιχνιδότοπος ρόδα ουράνιο τόξο
    σκοπευτήριο κατάρρευση ρίψη μαχαίρια μάγισσα ψευδαίσθηση ψευδαισθήσεις απάτη κόλπο κόλπα
    πρόσωπο αστείο αστεία γέλιο γέλια ξεκαρδιστικός ειρωνεία καρικατούρα φάρσα παιδιά οικογένεια`),
  knights: w(`κάστρο κάστρα πύργος πύργοι τείχος τείχη επάλξεις προμαχώνας οχυρό φρούριο τάφρος ιππότης ιππότες
    σκουτάρης ασπίδα ασπίδες κράνος πανοπλία θώρακας δόρυ σπαθί ξίφος τόξο βέλος βαλλίστρα καταπέλτης
    πολιορκία πολιορκητής μάχη μονομαχία τουρνουά ιπποσύνη ευγένεια βασιλιάς βασίλισσα πρίγκιπας
    πριγκίπισσα δούκας κόμης βαρώνος άρχοντας αρχόντισσα υπηρέτης δουλοπάροικος αγρότης κήρυκας
    τροβαδούρος μάγος δράκος μάγισσα νεράιδα θρύλος μύθος μεσαίωνας μεσαιωνικός σταυροφόρος
    σταυροφορία φεουδάρχης φέουδο δουλοπαροικία δεσμωτήριο μπουντρούμι πύλη σημαία οικόσημο
    θυρεός στέμμα θρόνος σκήπτρο αυλή αίθουσα βασίλειο βασιλικός αυτοκράτορας αυτοκρατορία
    πράσινος υπόγειο λαβύρινθος κρύπτη κρυψώνα παρεκκλήσι μοναστήρι μοναχός ηγούμενος ναός
    ορκωμοσία όρκος πίστη υπακοή τιμή δόξα θάρρος γενναιότητα γενναίος ανδρεία τολμηρός
    αναμέτρηση αντίπαλος αντίπαλοι εχθρός σύμμαχος συμμαχία συνθήκη συνωμοσία προδοσία προδότης
    τιμωρία κολαστήριο αποκεφαλισμός δήμιος κρεμάλα βασανιστήριο ταφόπλακα ιστορία παλάτι`),
  desert: w(`έρημος ερήμοι σαχάρα καλαχάρι οάσεις κοιλάδα κάκτος κάκτοι φοινικόδεντρο φοίνικας χουρμάς
    δρομάδα καμήλα καραβάνι νομάδας βεδουίνος σκηνή άμμος αμμόλοφος θίνα αμμοθύελλα καταιγίδα
    αντικατοπτρισμός αντικατοπτρισμοί σκορπιός φίδι κροταλίας σαύρα χαμαιλέων τρωκτικό αλεπού γύπας
    ξηρασία ξηρός άνυδρος καύσωνας ζέστη ήλιος διψασμένος δίψα φλασκί πηγάδι πηγή υδραγωγός άρδευση
    πυραμίδες σφίγγα φαραώ αίγυπτος βράχος φαράγγι οροπέδιο αμμόλοφοι ανεμοθύελλα ανεμοδαρμένος
    διάβρωση ερημοποίηση φαινόμενο θερμοκρασία ημέρα νύχτα ψύχος παγετός αστέρια αστροφεγγιά
    εξερευνητής εξερεύνηση ταξιδιώτης οδηγός ντελάλης έμπορος εμπόριο μπαχαρικά μετάξι αρώματα
    θυμίαμα σμύρνα φοινίκια πέτρα χαλίκι άργιλος πηλός κεραμίδι ψαμμίτης ασβεστόλιθος αλάτι
    αλατισμένος αλυκή αλμυρός ρηχός χείμαρρος ξεροπόταμος φυτό φυτά θάμνος αγκάθι αγκάθια
    αγαύη γιούκα αλόη βελανιδιά ακακία ευκάλυπτος τσακάλι ύαινα γαζέλα λεοπάρδαλη στρουθοκάμηλος
    καμηλιέρης κοπάδι κοπάδια τσοπάνης βοσκός ποιμένας στάνη φεγγάρι λυκόφως αυγή ανατολή δύση`),
  polar: w(`αρκτική ανταρκτική πόλος πολικός πάγος παγόβουνο παγετώνας παγοκρύσταλλος χιόνι χιονοθύελλα
    χιονοθύελλες παγετός ψύχος τούνδρα αρκούδα πιγκουίνος πιγκουίνοι φώκια τάρανδος ελάφι λύκος
    αλεπού κουκουβάγια φάλαινα όρκα μπελούγκα πλαγκτόν εσκιμώος ιγκλού έλκηθρο έλκηθρα σκύλος
    χάσκι εξερευνητής εξερεύνηση αποστολή σκιέρ χιονοπέδιλα γούνα γούνινος μπουφάν θερμότητα
    παγοθραυστικό σέλας ωκεανός πάγωμα παγωμένος κατεψυγμένος υποθερμία κρυοπαγήματα
    υπόθερμος θερμόμετρο θερμοκρασία υπομηδέν μεσάνυχτα μεσονύχτιος ήλιος πολική νύχτα
    ανακάλυψη αμούντσεν σκοτ σάκλετον πίρι νάνσεν ένδουρανς ερευνητής ερευνητές επιστήμονες
    επιστημονικός σταθμός βάση καταφύγιο σκηνή υπνόσακος εφόδια τρόφιμα πεμμικάνη κράμπον
    σκαπάνη σχοινί χάρτης πυξίδα μαγνητικός μαγνητισμός γεωγραφικό πλάτος μήκος μεσημβρινός
    παράλληλος κύκλος αρκτικός νότιος βόρειος θερμοκρασίες υπερθέρμανση κλίμα κλιματική
    τήξη λιώσιμο στάθμη θάλασσας παγοκάλυψη θαλάσσιος ίππος θαλάσσιοι ιπποπόταμος μαμούθ
    ψάρι βακαλάος κριλ φύκια λειχήνες βρύα αλμπατρός πάφιν πελεκάνος κύκνος κύκνοι χήνα`),
  jungle: w(`ζούγκλα τροπικό δάσος αμαζόνιος κορμός φύλλωμα φυλλωσιά κληματίδα ορχιδέα φτέρη μπαμπού μαόνι
    έβενος κακαόδεντρο καουτσούκ βροχή υγρασία τροπικός ισημερινός ιαγουάρος τίγρη πάνθηρας
    λεοπάρδαλη μαϊμού χιμπατζής γορίλας ουραγκοτάγκος γίββωνας παπαγάλος τουκάν κολιμπρί βόας
    ανακόντα πύθωνας κροκόδειλος αλιγάτορας βάτραχος δηλητηριώδης ταραντούλα πεταλούδα σκαθάρι
    μυρμήγκι πιράνχας φυλή ινδιάνος σαμάνος κανό βιοποικιλότητα αποψίλωση αποδάσωση ξυλεία
    ξυλοκόπος πρωτόγονος εξερευνητής εξερεύνηση μάτσετε ακόντιο φαρμάκι δηλητήριο θεραπευτικός
    βότανα ιθαγενής ιθαγενείς οικοσύστημα βιότοπος καταφύγιο προστασία απειλούμενος χαμένος
    άγνωστος πυκνός πυκνότητα σκιά σκιερός δροσιά ομίχλη ατμός καταρράκτης ποτάμι ρυάκι
    βάλτος έλος λάσπη ιλύς σάπιος κλαδί κλαδιά ρίζα ρίζες φύλλο φύλλα άνθος άνθη καρπός
    μπανάνα ανανάς καρύδα μάνγκο παπάγια φοίνικας κουκουνάρι δέντρο δέντρα ύψος ύψη
    κάτοικος κάτοικοι ντόπιος χωριό καλύβα καλύβες σκοτεινός βαθύς άγριος άγρια θηρία
    θηρευτής λεία κυνήγι κυνηγός ιχνηλάτης ίχνος ήχοι κραυγή κραυγές ουρλιαχτό βρυχηθμός`),
  bakery: w(`αρτοποιείο φούρνος αρτοποιός φουρνάρης ψωμί ψωμάκι καρβέλι φραντζόλα κουλούρι κουλούρια τσουρέκι
    τσουρέκια πρόσφορο αρτοσκεύασμα αρτοσκευάσματα προζύμι μαγιά ζύμη ζύμωμα ζυμάρι αλεύρι σιτάρι
    σίκαλη σιμιγδάλι σουσάμι κανέλα κρουασάν μπριός μπαγκέτα φρυγανιά φρυγανιές παξιμάδι παξιμάδια
    κριτσίνι κριτσίνια κράκερ μπισκότο μπισκότα μπουγάτσα τυρόπιτα σπανακόπιτα πίτα πίτες πιτάκι
    λαγάνα λαγάνες τηγανίτα λουκουμάς λουκουμάδες βάφλα κέικ κεκάκι ντόνατ πεντανόστιμος ζεστός
    φρέσκος τραγανός μαλακός αρωματικός ξυλόφουρνος ταψί πλάστης κουλουράκι κουλουράκια ψωμοτύρι
    βουτήματα κουραμπιές κουραμπιέδες μελομακάρονα κανελόνια παστάρια πάστα πάστες γλυκό γλυκά
    ζαχαροπλαστείο ζαχαροπλάστης τούρτα τούρτες κρέμα σοκολάτα μαρέγκα σιρόπι μέλι καρύδια
    αμύγδαλα ρόδι σταφίδα σταφίδες σύκο σύκα τριμμένο τριμμένη ψίχα κόρα κρούστα ψημένος
    ψήσιμο φουρνιά ξύλα καμίνι φλογισμένος καπνισμένος ζύγισμα ζυγαριά κόσκινο κοσκινισμένο
    ανάμειξη μίξερ μπολ ξύλινος πάγκος ταψιά ταψάκι χαρτί λαδόχαρτο πετσέτα πανάκι πρωινό
    πρωινός ξημέρωμα αυγή αρωματισμένος γεύση μυρωδιά μυρωδιές κουλουρτζής κουλουράς`),
  dairy: w(`τυρί τυριά φέτα γραβιέρα κεφαλοτύρι κασέρι μανούρι ανθότυρο μυζήθρα κεφαλογραβιέρα ημίσκληρο
    σκληρό μαλακό παρμεζάνα μοτσαρέλα ρικότα μασκαρπόνε γκοργκοντζόλα ροκφόρ καμαμπέρ τσένταρ γκούντα
    γάλα γαλακτοκομικά γιαούρτι στραγγιστό βούτυρο σαντιγί ξινόγαλο τυρόγαλο πυτιά κεφίρ παγωτό
    γαλακτοκομείο γαλατάς βοσκός κτηνοτρόφος αγελάδα πρόβατο γίδα βουβάλι κατσίκα στάνη μαντρί
    τυροκομείο τυροκόμος τυροκομία ωρίμανση τυροσαλάτα γαλατόπιτα γαλακτομπούρεκο ρυζόγαλο
    ξινομυζήθρα κρέμα γάλακτος πηχτή παστεριωμένο αποβουτυρωμένο πλήρες εβαπορέ συμπυκνωμένο
    σκόνη κρεμώδης βουτυράτος γαλάζιο μούχλα κρούστα κόρα τρίμμα τριμμένο ψιλοκομμένο
    φέτες κύβοι σκόρδο κρεμμύδι βλίτα γιαουρτλού τζατζίκι τζατζίκι σάλτσα ντιπ ντιπάκι
    πίτσα λαζάνια μακαρονάδα ριζότο κίς κις φοντύ ρακλέτ γκρατέν τοστ σάντουιτς μπέργκερ
    τυρομπουρέκι τυρόπιτα κεφαλάκι τυρί φρέσκο σκληρότυρο αλμυρό ξινό γλυκό πικάντικο
    καπνιστό καπνιστός ελαιόλαδο βαρέλι φορμαρισμένο καλούπι τυρόπανο στραγγιστήρι
    άρμη άλμη σαλαμούρα κουβάς καλάθι μαντρί γαλάρι μανάβης μπακάλης παντοπωλείο`),
  grains: w(`σιτάρι κριθάρι βρώμη σίκαλη καλαμπόκι ρύζι κεχρί φαγόπυρο κινόα πλιγούρι σιμιγδάλι τραχανάς χυλός
    όσπρια φακές ρεβίθια φασόλια φάβα μπιζέλια κουκιά λαθούρι αρακάς βίγνα σόγια ξηροί καρποί
    αμύγδαλα καρύδια φουντούκια φιστίκια κάσιους κάστανα κουκουνάρι κουκουνάρια σουσάμι ηλιόσπορος
    ηλιόσποροι λιναρόσπορος θερισμός αλώνι αλώνισμα λίχνισμα αλευρόμυλος μυλωνάς σιτοβολώνας σιλό
    σάκος άρτος ταχίνι φυστικοβούτυρο παστέλι καρυδόψιχα αμυγδαλόψιχα δημητριακά δημητριακό μούσλι
    γκρανόλα πίτουρο στάχυ στάχυα άχυρο άχυρα καλαμιά βώλος σπόρος σπόροι σπορά σπορέας
    οργωμένος όργωμα αλέτρι τρακτέρ κομπίνα θεριστής θεριζοστάτης δεμάτι δεμάτια θημωνιά
    σιταποθήκη αποθήκη χωράφι χωράφια καλλιέργεια καλλιεργητής αγρότης γεωργός γεωργία
    ορυζώνας ορυζώνες βάλτος καστανιά καρυδιά αμυγδαλιά φουντουκιά φιστικιά ελιά
    κουκούτσι κέλυφος φλούδα κελυφωτός ψημένος ροδισμένος αλατισμένος ωμός ωμά ψητά
    στραγάλια στραγάλι λιαστός ξερός ξερά βρασμένος μουσκεμένο μούσκεμα βράσιμο
    σούπα φακόσουπα φασολάδα ρεβιθάδα φασολάκια γίγαντες γίγαντας μαυρομάτικα
    πλιγούρι κρίθινος παξιμάδι ντάκος κριθαρένιο καρυκεύματα καρύκευμα ρύζι`),
  metals: w(`σίδηρος χαλκός χρυσός άργυρος ασήμι μόλυβδος κασσίτερος ψευδάργυρος αλουμίνιο τιτάνιο νικέλιο
    κοβάλτιο χρώμιο μαγγάνιο βολφράμιο ουράνιο πλουτώνιο ράδιο υδράργυρος υδρογόνο ήλιο οξυγόνο
    άζωτο άνθρακας πυρίτιο φώσφορος θείο χλώριο φθόριο βρώμιο ιώδιο νάτριο κάλιο ασβέστιο
    μαγνήσιο λίθιο βηρύλλιο βόριο αργό νέον κρυπτό ξένο ραδόνιο πλατίνα παλλάδιο ορείχαλκος
    μπρούντζος ατσάλι χάλυβας κράμα κράματα μετάλλευμα μεταλλείο μεταλλωρύχος χυτήριο χύτευση
    σφυρηλάτηση συγκόλληση τήξη κάμινος υψικάμινος σκουριά οξείδωση διάβρωση ηλεκτρόνιο
    πρωτόνιο νετρόνιο ατομικός άτομο μόριο ένωση στοιχείο στοιχεία περιοδικός ισότοπο
    ραδιενέργεια μαγνήτης αγωγός αντιμόνιο αρσενικό βισμούθιο βάριο στρόντιο ζιρκόνιο βανάδιο
    γάλλιο ίνδιο κάδμιο σελήνιο τελλούριο μολυβδαίνιο ρόδιο όσμιο ιρίδιο τάνταλο νιόβιο
    πυρήνας φορτίο θετικό αρνητικό χημικός χημεία χημικά αντίδραση αντιδραστήριο καταλύτης
    διάλυμα μίγμα κρύσταλλος κρύσταλλοι αλάτι οξύ βάση ελατός όλκιμος ανθεκτικός σκληρός
    γυαλιστερός αγώγιμος ηλεκτρισμός θερμότητα σημείο βρασμού τήξεως πυκνότητα ορυκτό
    βωξίτης αιματίτης μαγνητίτης γαληνίτης κιννάβαρι μαλαχίτης ύλη υλικό υλικά`),
  maths: w(`μαθηματικά γεωμετρία άλγεβρα αριθμητική τριγωνομετρία στατιστική πιθανότητα λογισμός εξίσωση
    εξισώσεις τύπος θεώρημα απόδειξη αξίωμα υπόθεση λήμμα πόρισμα μεταβλητή σταθερά συντελεστής
    εκθέτης πολυώνυμο συνάρτηση παράγωγος ολοκλήρωμα όριο ακολουθία κλάσμα δεκαδικός ποσοστό
    αναλογία ακέραιος αριθμητής παρονομαστής πηλίκο υπόλοιπο παράγοντας πολλαπλάσιο πρώτος
    τετράγωνο κύβος ρίζα δύναμη λογάριθμος άθροισμα διαφορά γινόμενο διαίρεση πολλαπλασιασμός
    πρόσθεση αφαίρεση τρίγωνο ορθογώνιο πεντάγωνο εξάγωνο οκτάγωνο πολύγωνο κύκλος έλλειψη
    παραβολή υπερβολή σφαίρα κύλινδρος κώνος πυραμίδα πρίσμα παραλληλόγραμμο ρόμβος τραπέζιο
    διάμετρος ακτίνα περιφέρεια χορδή εφαπτομένη τόξο τομέας γωνία οξεία αμβλεία ορθή
    παράλληλες κάθετες κορυφή ακμή έδρα περίμετρος εμβαδόν όγκος συμμετρία στροφή ανάκλαση
    μετατόπιση ισότητα ομοιότητα πυθαγόρας ευκλείδης αρχιμήδης φιβονάτσι νεύτωνας συντεταγμένες
    άξονας κλίση διάμεσος μέσος επικρατούσα εύρος άπειρο άβακας διαβήτης μοιρογνωμόνιο
    υποδεκάμετρο χάρακας γνώμονας μονάδα δεκάδα εκατοντάδα χιλιάδα εκατομμύριο δισεκατομμύριο
    ζυγός μονός άρτιος περιττός θετικός αρνητικός ανισότητα ισοδύναμο αντίστροφος αριθμός
    ψηφίο ψηφία υπολογισμός υπολογιστής λύση απάντηση πρόβλημα άσκηση μέθοδος γράφημα`),
  internet: w(`διαδίκτυο ιστότοπος ιστοσελίδα φυλλομετρητής αναζήτηση υπερσύνδεσμος σελιδοδείκτης λήψη
    μεταφόρτωση ροή ιστολόγιο ιστολόγος εικονίδιο μιμίδιο ψευδώνυμο κωδικός σύνδεση αποσύνδεση
    λογαριασμός ηλεκτρονικός ταχυδρομείο φάκελος συνημμένο ανεπιθύμητο ιός κακόβουλο
    κρυπτογράφηση χάκερ διακομιστής πελάτης δίκτυο δρομολογητής μόντεμ ασύρματο ιδιωτικότητα
    ταχύτητα πρωτόκολλο τομέας φιλοξενία σύννεφο δεδομένα αλγόριθμος λογισμικό υλικό
    επεξεργαστής μνήμη πληκτρολόγιο ποντίκι οθόνη φορητός υπολογιστής ταμπλέτα κινητό
    εκτυπωτής σαρωτής κάμερα μικρόφωνο ηχείο ακουστικά παιχνίδι εικονοστοιχείο αρχείο παράθυρο
    δρομέας εφαρμογή πρόγραμμα προγραμματιστής προγραμματισμός ενημέρωση εγκατάσταση αντίγραφο
    ασφαλείας ψηφιακός δυαδικός ρομποτική ιστός κοινωνικό δίκτυο ακόλουθος ακόλουθοι
    ειδοποίηση ειδοποιήσεις συνδρομή συνδρομητής εγγραφή χρήστης χρήστες διαχειριστής
    ηλεκτρονικά ψηφιοποίηση ψηφιακά τεχνητή νοημοσύνη εφαρμογές ηλεκτρονικό εμπόριο
    ηλεκτρονικό κατάστημα πληρωμή κάρτα καλάθι παραγγελία ιστότοποι ανάρτηση αναρτήσεις
    σχόλιο σχόλια ψήφος κοινοποίηση βίντεο βιντεοκλήση συνομιλία μήνυμα μηνύματα
    τηλεργασία τηλεκπαίδευση ηλεκτρονικά βιβλία ανάγνωση ετικέτα ετικέτες τρολ τρολάρισμα
    ασφάλεια απειλή απάτη ψεύτικος ψευδείς ειδήσεις ειδήσεις παραπληροφόρηση ταυτότητα`),
  jewelry: w(`κόσμημα κοσμήματα κοσμηματοπωλείο κοσμηματοποιός χρυσοχόος αργυροχόος δαχτυλίδι βέρα μονόπετρο
    βραχιόλι περιδέραιο κολιέ μενταγιόν σκουλαρίκι σκουλαρίκια καρφίτσα καρφίτσες μανικετόκουμπα
    διάδημα τιάρα κορώνα πέρλα μαργαριτάρι χάντρα χάντρες πολύτιμος λίθος διαμάντι σμαράγδι ρουμπίνι
    ζαφείρι οπάλιο τοπάζι γρανάτης αμέθυστος τυρκουάζ νεφρίτης κεχριμπάρι κοράλλι ελεφαντόδοντο
    επιχρυσωμένο γυαλιστερό χαραγμένο μονόγραμμα κλείστρο αλυσίδα αλυσιδάκι κρίκος κρίκοι κορδόνι
    φουλάρι εσάρπα γάντια ζώνη αγκράφα τιράντες παπιγιόν γραβάτα τσάντα πορτοφόλι σακίδιο ομπρέλα
    βεντάλια γυαλιά μονόκλ τσιμπιδάκι κοκαλάκι στεφάνι μαντίλι μαντήλι κασκόλ καπέλο σκούφος
    μπερές ρολόι ρολόγια ρολογάς μπιχλιμπίδι κειμήλιο φυλαχτό ματάκι τσαντάκι ταξιδιωτική
    κοσμηματοθήκη κουτάκι βελούδο ύφασμα μετάξι σατέν δαντέλα κέντημα κεντημένος διακοσμητικός
    στολίδι στολίδια λάμψη λαμπερός αστραφτερός λαμπύρισμα στίλβωση λείανση κοπή κάρατ
    όψη όψεις ένθετο καρφωτός πέτρα πέτρες ημιπολύτιμος ημιπολύτιμοι τιμαλφή θησαυροφυλάκιο
    ταμιευτήριο χρηματοκιβώτιο κληρονομιά οικογενειακό ανεκτίμητος πολύτιμα αρραβώνας γάμος`),
  theatre: w(`θέατρο όπερα οπερέτα μιούζικαλ μπαλέτο παντομίμα αίθουσα πλατεία εξώστης θεωρείο φουαγιέ ταμείο
    ταξιθέτης πρόγραμμα διάλειμμα αυλαία σκηνή παρασκήνια ορχήστρα μαέστρος μπαγκέτα εισαγωγή άρια
    λιμπρέτο συνθέτης σοπράνο μεσόφωνος κοντράλτο τενόρος βαρύτονος μπάσος χορωδία πρίμα ντόνα
    ηθοποιός ηθοποιοί σκηνοθέτης παραγωγός δραματουργός κείμενο μονόλογος διάλογος πρόλογος
    επίλογος πράξη υποβολέας πρόβα αντικαταστάτης οντισιόν διανομή θίασος πρεμιέρα χειροκρότημα
    θαυμασμός κοστούμι ενδυματολόγος μακιγιάζ περούκα σκηνικά σκηνογράφος φωτισμός προβολέας
    ράμπα σαίξπηρ αμλέτος μάκβεθ οθέλλος τραγωδία κωμωδία φάρσα μελόδραμα σάτιρα δράμα παράσταση
    απογευματινή τραγωδός κωμικός αισχύλος σοφοκλής ευριπίδης αριστοφάνης επίδαυρος αμφιθέατρο
    κοίλο ορχήστρα θυμέλη χορός κορυφαίος χορευτής χορεύτρια χορογράφος χορογραφία πρώτη
    παράσταση παραστάσεις θεατής θεατές κοινό κριτική κριτικός συντελεστές εισιτήριο
    εισιτήρια θέση θέσεις σειρά ακροατήριο ακουστική απόχρωση φωνή φωνητικός τραγουδιστής
    τραγουδίστρια ρόλος ρόλοι πρωταγωνιστής πρωταγωνίστρια δεύτερος κομπάρσος μάσκα μάσκες
    καλλιτέχνης τέχνη δημιουργία ερμηνεία ερμηνευτής ιντερμέδιο κουρτίνα καμαρίνι καμαρίνια`),
  books: w(`βιβλιοθήκη βιβλιοθηκάριος βιβλιοπωλείο εκδότης εκδοτικός συγγραφέας ποιητής ποίηση ποίημα σονέτο
    χάικου λιμερίκ μπαλάντα ελεγεία ωδή έπος στίχος στροφή δίστιχο ομοιοκαταληξία μέτρο ρυθμός
    μυθιστόρημα νουβέλα διήγημα πεζογραφία λογοτεχνία φαντασία αστυνομικό θρίλερ ρομάντζο
    περιπέτεια βιογραφία απομνημονεύματα ημερολόγιο δοκίμιο ανθολογία αλμανάκ άτλαντας λεξικό
    θησαυρός εγκυκλοπαίδεια γλωσσάρι ευρετήριο περιεχόμενα κεφάλαιο παράγραφος πρόταση
    υποσημείωση παράρτημα οπισθόφυλλο τίτλος υπότιτλος εξώφυλλο ράχη βιβλιοδεσία σκληρόδετο
    χαρτόδετο έκδοση τόμος σελιδοδείκτης αναγνώστης ανάγνωση χειρόγραφο δακτυλόγραφο πρόχειρο
    διορθωτής επιμελητής πλοκή ήρωας ηρωίδα αφηγητής σκηνικό θέμα σύμβολο μεταφορά παρομοίωση
    ειρωνεία αλληγορία μύθος θρύλος παραμύθι κλασικό ευπώλητο όμηρος βιργίλιος δάντης μίλτον
    κιτς βύρωνας σέλλεϋ καζαντζάκης σεφέρης ελύτης καβάφης σολωμός ρίτσος παπαδιαμάντης
    βιζυηνός κάλβος παλαμάς ντίκενς όστεν τολστόι ορουέλ κάφκα καμύ νερούδα τόλκιν ρόουλινγκ
    κρίστι βιβλίο βιβλία φύλλο σελίδα σελίδες σελίδα λέξη λέξεις γράμμα γράμματα αλφάβητο
    στιχουργός στιχουργία ποιητική ποιητικός λυρικός επικός δραματικός πεζός πεζά ιστορία
    ιστορίες αφήγηση αφήγημα χρονικό χρονογράφημα επιφυλλίδα κριτική κριτικός βραβείο`),
  aviation: w(`αεροδρόμιο αεροσκάφος αεροπλάνο ελικόπτερο ανεμοπλάνο διπλάνο υδροπλάνο αερόστατο ζέπελιν
    αεροσκάφη μαχητικό βομβαρδιστικό φορτηγό πιλοτήριο άτρακτος πτέρυγα πτερύγιο πηδάλιο έλικα
    κινητήρας στροβιλοκινητήρας τροχοί αεριωθούμενο ραντάρ υψόμετρο απογείωση προσγείωση
    διάδρομος τροχόδρομος υπόστεγο τερματικός αναχωρήσεις αφίξεις επιβίβαση εισιτήριο αποσκευές
    βαλίτσα διαβατήριο τελωνείο έλεγχος ασφάλεια διέλευση καθυστέρηση ακύρωση πιλότος
    συγκυβερνήτης αεροσυνοδός αεροσυνοδοί επιβάτης επιβάτες πλήρωμα ελεγκτής φάρος ανεμούριο
    αναταράξεις άνεμος σύννεφα εναέριος αεροπορική εταιρεία αεροπόρος ράιτ λίντμπεργκ έρχαρτ
    μπλεριό κονκόρντ σπιτφάιρ μπόινγκ έρμπας ιπτάμενος πτήση πτήσεις ταξίδι μετεπιβίβαση ζώνη
    θέση παράθυρο οξυγόνο μάσκα σωσίβιο έξοδος κινδύνου αεροπορία πτητικός πτητικά πυραύλος
    διαστημόπλοιο διαστημικός σταθμός τεχνικός μηχανικός συντήρηση καύσιμα καύσιμο ντεπόζιτο
    ταξί πύλη ταμπλό όργανα κομπιούτερ χάρτες πλοήγηση πορεία κατεύθυνση ταχύτητα επιτάχυνση
    ανύψωση άντωση αντίσταση βάρος βαρύτητα ισορροπία αεροδυναμική αεροδυναμικός αεροπορικώς
    αεροπορικό ταχυδρομείο αεροπλανοφόρο αεροπλανοφόρα στρατιωτικό ουρανός ύψος ύψη
    σκάφος πτερυγίων ανύψωσης αεροσκάφους καμπίνα καμπίνες επιβάτης διαδρόμου`),
  railway: w(`σιδηρόδρομος τρένο τρένα ατμομηχανή ατμάμαξα βαγόνι βαγόνια φορτηγό επιβατικό κλινάμαξα σταθμός
    πλατφόρμα αποβάθρα εισιτήριο εκδοτήριο δρομολόγιο ελεγκτής εισπράκτορας μηχανοδηγός θερμαστής
    κλειδούχος σηματωρός αχθοφόρος σταθμάρχης ράγα ράγες τροχιά τροχιές στρωτήρας στρωτήρες βαλάστος
    σηματοδότης σηματοδότηση διάβαση γέφυρα σήραγγα τούνελ επίχωμα ορυχείο αμαξοστάσιο
    σιδηροδρομικός κόμβος τερματικός ατμός κάρβουνο λέβητας καπνοδόχος σφυρίχτρα έμβολο
    σφόνδυλος ντίζελ ηλεκτρικός ηλεκτροκίνηση μετρό υπόγειος τραμ τελεφερίκ τρενάκι ταχύτητα
    καθυστέρηση συμβατικός διαδρομή διασταύρωση γραμμή γραμμές σιδηροτροχιά συρμός συρμοί
    ηλεκτράμαξα αυτοκινητάμαξα ντιζελάμαξα μηχανή οδοντωτός υπερσιβηρικός οριάν εξπρές
    αναχώρηση άφιξη επιβάτης επιβάτες πλήρωμα εστιατόριο κουκέτα κουκέτες κλινοθάλαμος
    παράθυρο θέση θέσεις αποσκευές ράφι βαλίτσα καρότσι καντίνα καφές σάντουιτς
    ανακοίνωση μεγάφωνο ρολόι πίνακας ανακοινώσεων αναμονή αίθουσα αναμονής
    ταξιδιώτης ταξίδι ταξίδια εκδρομή τουρισμός ιστορικό παλαιό ντόπιο τρένο
    ατμοκίνητο ατμοκίνητος σιδηρόδρομοι αμαξοστοιχία αμαξοστοιχίες ακτίνα κύκλος
    ανατροπή εκτροχιασμός σύγκρουση ατύχημα ασφάλεια φρένο φρένα συμπλέκτης τροχός
    τροχοί άξονας αμάξωμα σασί ανάρτηση ελατήριο προφυλακτήρας γάντζος σύνδεσμος`),
  crime: w(`έγκλημα εγκλήματα αστυνομία αστυνομικός ντετέκτιβ επιθεωρητής ανακριτής ανάκριση κατάθεση μάρτυρας
    μαρτυρία ένορκος δικαστής εισαγγελέας κατηγορούμενος κατηγορία ένοχος αθώος ετυμηγορία δίκη
    ποινή φυλακή φυλακισμένος δεσμοφύλακας κελί αποφυλάκιση κλέφτης κλοπή διάρρηξη διαρρήκτης
    ληστής ληστεία απατεώνας απάτη πλαστογράφος πλαστογραφία λαθρέμπορος λαθρεμπόριο απαγωγέας
    απαγωγή εκβιασμός εκβιαστής δολοφόνος δολοφονία φόνος φονιάς θύμα ύποπτος κίνητρο άλλοθι
    αποδεικτικό τεκμήριο ίχνη δακτυλικά αποτύπωμα ιατροδικαστής νεκροψία ιατροδικαστική
    γενετικό ανίχνευση καταδίωξη αναζήτηση παρακολούθηση υποκλοπή πληροφοριοδότης σύλληψη
    χειροπέδες ένταλμα έφοδος περιπολία σειρήνα μυστήριο αίνιγμα κρυπτογράφημα κώδικας
    μυστικό κατάσκοπος κατασκοπεία πράκτορας ενδείξεις ανεύρεση εξιχνίαση σέρλοκ χολμς
    ποιρό μαρπλ συνεργός συμμορία μαφία κακοποιός κακούργημα πλημμέλημα αδίκημα παράβαση
    πρόστιμο ανήλικος εγκληματίας εγκληματικός εγκληματολογία εγκληματολόγος ντοκουμέντο
    κατασκευασμένος σκηνοθετημένος ψεύτικος ψευδορκία ψευδομάρτυρας δωροδοκία δωροδόκος
    διαφθορά διεφθαρμένος ξέπλυμα χρήματα ναρκωτικά έμπορος διακίνηση διακινητής
    ταυτοποίηση αναγνώριση φωτογραφία φάκελος δικογραφία δικηγόρος συνήγορος απολογία
    ένορκη αθώωση καταδίκη ισόβια φυγάς φυγή διαφυγή απόδραση σύνορα αστυνόμευση
    ευθύνη αμέλεια σκοτεινός δρομάκι παράθυρο φακός γάντια κουκούλα μάσκα όπλο`),
  dining: w(`εστιατόριο ταβέρνα μπιστρό ψητοπωλείο πιτσαρία καφετέρια κυλικείο μενού κατάλογος ορεκτικό
    ορεκτικά κυρίως πιάτο επιδόρπιο γλυκό πρωινό μεσημεριανό βραδινό δείπνο γεύμα μπουφές συμπόσιο
    σερβιτόρος σερβιτόρα οικοδεσπότης οινοχόος αρχισερβιτόρος αρχιμάγειρας μάγειρας βοηθός κουζίνα
    τραπέζι τραπεζομάντιλο πετσέτα μαχαίρι πιρούνι κουτάλι κουταλάκι κουτάλα πιατάκι μπολ σουπιέρα
    πιατέλα καράφα ποτήρι κρασοπότηρο ποτήρια αλατιέρα πιπεριέρα λαδολέμονο μπαχαρικά κερί
    κηροπήγιο φιλοδώρημα λογαριασμός απόδειξη κράτηση κρατήσεις επιλογή ειδικότητα σπεσιαλιτέ
    γκουρμέ γεύση άρωμα καρύκευμα διακόσμηση μερίδα σπιτικό κρασί ρακί τσίπουρο ούζο μεζές
    μεζέδες ντελίβερι κέτερινγκ φιλοξενία πελάτης πελάτες θαμώνας γευστικός νόστιμος ζουμερός
    τραγανός ντόπιος σαλάτα σούπα πρώτο κυρίως δεύτερο ψητό μαγειρευτό μακαρονάδα ρύζι
    θαλασσινά κρέας ψάρι λαχανικά τυρί φρούτο καφές τσάι λικέρ απεριτίφ ντιζεστίφ
    τσιμπολόγημα κολατσιό σνακ τσιμπούσι γιορτινό τραπέζι γιορτή πάρτι δεξίωση
    εκδήλωση δεξιώσεις γαμήλιο γαμήλια χωριάτικη χωριάτικος παραδοσιακός παραδοσιακή
    ποικιλία ποικιλίες επιλεγμένος επιλεκτικός εξαιρετικός ευγενικός προσεκτικός
    ευχάριστος ατμόσφαιρα ατμόσφαιρες φωτισμός μουσική αναμονή ουρά τηλεφωνική
    ευχαριστώ παρακαλώ καλώς όρισες καλή όρεξη εις υγείαν στην υγειά μας`),
  beauty: w(`καλλυντικά μακιγιάζ κραγιόν μάσκαρα ρίμελ σκιά φόντε κονσίλερ ρουζ πούδρα γκλος βερνίκι
    μανικιούρ πεντικιούρ λίμα τσιμπιδάκι άρωμα κολόνια αποσμητικό λοσιόν ενυδατική καθαριστικό
    τονωτικό ορός απολέπιση απολεπιστικό ατμός μασάζ ρεφλεξολογία αρωματοθεραπεία βελονισμός
    σάουνα χαμάμ ιαματικά λουτρά υδρομασάζ θεραπεία θεραπευτής αισθητικός κομμωτής κουρέας
    κομμωτήριο κουρείο σαλόνι σαμπουάν μαλακτική λακ μους ζελέ πιστολάκι ισιωτικό ρολά χτένα
    βούρτσα ανταύγειες περμανάντ βαφή ντεκαπάζ κούρεμα φράντζα κοτσίδα αλογοουρά πλεξούδα
    κότσος αποτρίχωση ξύρισμα ξυράφι αλόη λεβάντα γιασεμί ροδόνερο αιθέριο βιολογικό κολλαγόνο
    ρετινόλη αντηλιακό μαύρισμα επιδερμίδα ρυτίδες όψη λαμπερός απαλός μπουρνούζι παντόφλες
    πετσέτα χαλάρωση ευεξία αποτοξίνωση ηρεμία γαλήνη περιποίηση φροντίδα ομορφιά όμορφη
    νεότητα αντιγήρανση αντιγηραντική ενυδάτωση θρέψη θρεπτικός θρεπτική μάσκα προσώπου
    ματιών χειλιών νυχιών μαλλιών κεφαλής δέρμα δέρματος τριχωτό τρίχα τρίχες μαλλιά
    κρέμα ημέρας νύχτας ματιών χεριών ποδιών λάδι λάδια αμυγδαλέλαιο ελαιόλαδο σαπούνι
    αφρόλουτρο λουτρό μπάνιο ιαματική πηγή ιαματικός θερμά νερά θερμαλισμός ευεξία
    κουκουτσέλαιο αρωματικό κερί αρωματικά κεριά ησυχία χαλαρωτικός αναζωογονητικός
    αναζωογόνηση ανανέωση φρεσκάδα φρέσκια λάμψη γυαλάδα απαλότητα απαλή σιλουέτα
    αδυνάτισμα γυμναστήριο γιόγκα πιλάτες διαλογισμός διαλογισμού αναπνοή`),
  coast: w(`νησί νησίδα αρχιπέλαγος χερσόνησος ακρωτήριο ακρωτήρι κόλπος κολπίσκος όρμος πορθμός στενό δέλτα
    λιμνοθάλασσα ατόλη ύφαλος αμμώδης αμμουδιά ακτή ακτογραμμή παραλία αιγιαλός βράχια βραχώδης
    γκρεμός γκρεμοί σπηλιά λιμάνι λιμανάκι μαρίνα αποβάθρα μόλος κυματοθραύστης φάρος σημαδούρα
    ναυάγιο φύκια κοχύλι κοχύλια καβούρι αχινός πεταλίδα ρεύμα παλίρροια άμπωτη κύματα κύμα
    αφρός αλμύρα γλάρος κορμοράνος αλμυρός ψαράς ψαράδες ψαροκάικο καΐκι καΐκια δίχτυα βάρκα
    βάρκες ναυαγοσώστης ακτοφυλακή κυκλάδες σποράδες ιόνια δωδεκάνησα κρήτη ρόδος κέρκυρα
    σαντορίνη μύκονος νάξος πάρος ζάκυνθος κεφαλονιά λέσβος χίος σάμος κως ύδρα σπέτσες
    σκιάθος σκόπελος τήνος σίφνος μήλος κάρπαθος ικαρία λήμνος θάσος σαμοθράκη αλόννησος
    κύθηρα λευκάδα ιθάκη πάξοι φολέγανδρος αμοργός σίκινος σέριφος κύθνος ανάφη αστυπάλαια
    πάτμος λέρος κάλυμνος σύμη τήλος νίσυρος μάλτα σικελία σαρδηνία κορσική μαγιόρκα
    ιμπίζα κύπρος καναρίνησοι μαδέρα αζόρες βερμούδες ταϊτή μαλδίβες σεϋχέλλες μπαλί
    χαβάη φίτζι τόνγκα σαμόα ταχίτι νήσος νησιώτης νησιώτικος νησιώτικα νησιωτικός
    ακρογιάλι ακρογιαλιά ακτοπλοΐα φέρι πλοίο καράβι τραβέρσα καλντερίμι ασβεστωμένος
    γαλανός γαλάζιο αιγαίο ιόνιο μεσόγειος ειρηνικός ατλαντικός ινδικός ωκεανός θάλασσα
    θαλασσινός θαλασσινά θαλασσοταραχή θαλάσσια σπορ πανσιόν ξενοδοχείο ταβερνάκι`),
};

// Extra words to top up the thinner themes.
const add = (lang, id, s) => module.exports[lang][id].push(...w(s));

add('en', 'circus', `TIGHTROPES STILTS CONFETTI STREAMERS BUNTING FAIRYLIGHTS TOMBOLA RAFFLE COCONUTSHY BOOTH HOOPLAS`);
add('en', 'desert', `DUNEFIELD SANDSEA SANDGROUSE THORNYDEVIL HORNEDVIPER SIDEWINDER OSTRICH ORYX ADDAX GERBIL JERBOA SPRINGBOK
  GEMSBOK MEERKAT AARDVARK DUNGBEETLE SCARAB LOCUST ARROYO BADLANDS NATRON POTASH GYPSUM SALTPAN SHEIKH EMIRATE SULTAN
  CARAVANEER KEFFIYEH BURNOUS DJELLABA SANDALS HEATSTROKE SUNBURN SUNSTROKE SCRUBBY DEHYDRATED SPARSE REMOTE VAST
  ENDLESS UNFORGIVING SHIMMERING SWELTERING BLISTERING SCORCHED CRACKED MOROCCO TUNISIA ALGERIA LIBYA EGYPT SUDAN NAMIBIA`);
add('en', 'polar', `SNOWMOBILE SNOWFIELD SNOWFLAKE SNOWSTORM SNOWCAP ICEFIELD ICICLE FROSTY WINTRY GLACIOLOGY CRYOSPHERE SLEDDING
  SLEDDOG MUSHER MUSHING SEALIONS FURSEAL GENTOO MACARONI ROCKHOPPER BAFFIN HUDSON LABRADOR NUNAVUT YUKON ALASKA LAPLAND
  FINNMARK TROMSO SPITSBERGEN KAMCHATKA VOSTOK MCMURDO WEDDELL BELLINGSHAUSEN FLOEBERG GROWLER ICEFLOE POLYNYA SASTRUGI
  NUNATAK MORAINE SERAC FIRN CIRQUE ARETE ICECAVE GOGGLES BALACLAVA WINDPROOF INSULATED BLUBBER HIBERNATE HIBERNATION
  MIGRATION COLONY ROOKERY HUDDLE BREEDING FULMAR SNOWPETREL ELEPHANTSEAL LEOPARDSEAL`);
add('en', 'jungle', `BANYAN STRANGLER CECROPIA CINCHONA ACAI GUARANA CASSAVA MANIOC PLANTAIN BREADFRUIT JACKFRUIT DURIAN RAMBUTAN
  MANGOSTEEN LYCHEE GUAVA PASSIONFRUIT CARDAMOM VANILLA CINNAMON CLOVES PEPPERCORN GINGER TURMERIC HEARTWOOD HARDWOOD
  SAPLING SEEDLING MYCELIUM FUNGI TOADSTOOL SPORES LEAFCUTTERS TERMITE CENTIPEDE MILLIPEDE LEECH SCORPION MOSQUITOES
  MALARIA ANTBIRD TINAMOU CURASSOW HOATZIN JACAMAR TANAGER MANAKIN OROPENDOLA FLYCATCHER HARPYEAGLE BOATBILL CANOPYWALK
  TREEHOUSE ROPEBRIDGE MACHETES TREEFROGS GLASSFROG SALAMANDER LEMURS INDRI AYEAYE TARSIER LORIS BINTURONG CIVET MONGOOSE
  BUSHBABY MANDRILL BONOBO SUNBEAR CLOUDFOREST`);
add('en', 'bakery', `BREADBIN BREADKNIFE BREADBOARD BREADMAKING BAKEHOUSE BAKEWARE BAKINGTRAY LOAFTIN ROLLINGPIN DOUGHNUTS
  CINNAMONBUN HOTCROSSBUN CHELSEA BATH SALLYLUNN TEACAKE BARMBRACK SODABREAD SCOTCH FARL BANNOCK OATCAKE BLINI ROTI PARATHA
  PURI DOSA TAPIOCA BAPS COBBLER COTTAGELOAF BLOOMER TIN PLAIT BATARD FICELLE EPI FOUGASSE PAINDECAMPAGNE LEVAIN
  POOLISH BIGA AUTOLYSE RETARDING STRETCHFOLD BULKFERMENT OVENSPRING CRUMBSHOT HYDRATION WHEATGERM SPELTBREAD`);
add('en', 'grains', `BARLEYCORN OATMEAL OATFLAKES PEARLBARLEY WILDRICE BROWNRICE LONGGRAIN SHORTGRAIN STICKYRICE WHOLEMEAL
  CORNFLOUR CORNCOB CORNSTALK POPCORN SWEETCORN HOMINY GRITS TORTILLA TAMALE MASA SORGHUMS TEFF FONIO FREEKEH
  ADLAY KAMUT TRITICALE CAROB LOCUSTBEAN TAMARIND FENUGREEK LUPIN SAINFOIN CLOVER ALFALFA VETCH LABLAB
  PIGEONPEA COWPEA MOTH URAD MASOOR TOOR CHANA RAJMA MOONG SPLITPEA CHICKPEA`);
add('en', 'jewelry', `TIEPIN TIECLIP COLLARSTUD BRACELETS NECKLACES RINGS CHAINS LINKS CLASPS PINS HATPIN LAPELPIN BADGE MEDAL
  MEDALLION CAMEOS INTAGLIO FILIGREES MOSAIC TORTOISESHELL MOTHEROFPEARL SEEDPEARL BAROQUE CULTURED FRESHWATER
  SOUTHSEA TAHITIAN AKOYA ROSEGOLD WHITEGOLD YELLOWGOLD STERLING NICKELSILVER GILDED GILDING HALLMARK ASSAY
  ASSAYER GEMOLOGIST GEMMOLOGY LOUPE TWEEZERS MANDREL BURNISHER CRUCIBLE`);
add('en', 'theatre', `WAGNER VERDI PUCCINI ROSSINI MOZART BIZET DONIZETTI HANDEL SONDHEIM FIGARO RIGOLETTO BOHEME TURANDOT NORMA
  FIDELIO FAUST SALOME ELEKTRA LOHENGRIN TANNHAUSER PARSIFAL ORFEO OTELLO FALSTAFF NABUCCO LUCIA BOXSET THRUST CATWALK
  GRIDIRON GREENROOM DRESSINGROOM CURTAINCALL STAGEFRIGHT STAGEDOOR TRAPDOOR REVOLVE CYCLORAMA FLYING PULLEY
  COUNTERWEIGHT CHOREOGRAPHER DANCER BALLERINA TUTU POINTE ARABESQUE SOLOIST REPERTORY REPERTOIRE MEZZANINE DRESSCIRCLE
  GRANDCIRCLE SEASONTICKET STANDINGOVATION`);
add('en', 'railway', `TRAINDRIVER LEVERFRAME SIGNALBOX INTERLOCKING TRACKBED FISHPLATE SPIKES RAILCHAIR SHUNTER COUPLER
  BUFFERSTOP WATERTOWER COALBUNKER SMOKEBOX REGULATOR INJECTOR SAFETYVALVE CONNECTINGROD DRIVINGWHEEL BOGIES
  GUARDSBRAKE VACUUM AIRBRAKE COMMUTE COMMUTERS RUSHHOUR FOOTBRIDGE SUBWAYS METROLINK TRAMCAR CABLECAR RACKRAILWAY
  NARROWGAUGE STANDARDGAUGE BROADGAUGE MINIATURE HERITAGE PRESERVED STEAMFAIR TRAINSPOTTING BRADSHAW NETWORK`);
add('en', 'internet', `WEBINAR WIDGET PLUGIN EXTENSION SPREADSHEET DOCUMENT TEXTING MESSENGER VIDEOCALL STREAMER GAMER ESPORTS
  LIVESTREAM PLAYLIST BUFFERING TROLLING CATFISH SPYWARE RANSOMWARE TROJAN KEYLOGGER BOTNET CAPTCHA PASSKEY BIOMETRIC
  QRCODE BARCODE HOMEPAGE SITEMAP BANNER POPUP SIDEBAR MENUBAR TOOLBAR DROPDOWN CHECKBOX TEXTBOX SLIDER TOGGLE
  HIGHLIGHT REFRESH RELOAD ENCODING UNICODE TYPEFACE STYLESHEET JAVASCRIPT PYTHON LINUX WINDOWS ANDROID SMARTWATCH
  WEARABLE AUGMENTED METAVERSE BLOCKCHAIN CRYPTOCURRENCY BITCOIN`);
add('en', 'coast', `BOARDWALK PROMENADE ESPLANADE SEAWALL GROYNE MARRAM SALTMARSH MUDFLATS MANGROVES HARBOURMASTER SEAMARK SKERRY
  BLOWHOLE SEACAVE SEASTACK FIORD LAGOONS CAYS ANTIGUA BARBADOS GRENADA JAMAICA TOBAGO TRINIDAD MARTINIQUE GUADELOUPE
  BAHAMAS HISPANIOLA FIJI SAMOA TONGA HAWAII MAUI OAHU KAUAI BORNEO SUMATRA LOMBOK SRILANKA MALDIVES SEYCHELLES MAURITIUS
  ZANZIBAR MADAGASCAR REUNION CAPRI ISCHIA ELBA LAMPEDUSA PANTELLERIA STROMBOLI VULCANO LIPARI ORKNEY SHETLAND HEBRIDES
  SKYE ISLAY ARRAN ANGLESEY WIGHT JERSEY GUERNSEY ALDERNEY SARK LUNDY SCILLY ICELAND FAROE GOTLAND BORNHOLM RUGEN SYLT`);
add('en', 'books', `BOOKPLATE BOOKEND BOOKBINDER BOOKCLUB BOOKFAIR BOOKWORMS ENDPAPER DUSTJACKET ISBN COLOPHON FRONTISPIECE
  ILLUSTRATOR ILLUSTRATION PICTUREBOOK COMICBOOK GRAPHIC ANNUAL PAMPHLET LEAFLET BROCHURE NEWSLETTER`);

add('el', 'circus', `κλόουν ακροβατικό ακροβατικά ζογκλάρισμα τραμπολίνο φωτοβολίδα λαμπιόνια φωταγωγημένος σημαιάκια
  σερπαντίνες κομφετί πανηγύρι πανηγυράκι κουκλοθέατρο καραγκιόζης θεατράκι κούκλες μαριονέτες μαριονέτα`);
add('el', 'knights', `περικεφαλαία ασπιδοφόρος οπλίτης ιππικό πεζικό στρατιώτης στρατηγός φρουρά φρούραρχος φρουρός σκοπός
  συνοδεία ακολουθία ακόλουθος αυλικός αυλάρχης τελετάρχης καγκελάριος σύμβουλος βεζίρης ηγεμόνας ηγεμονία δουκάτο
  κομητεία βαρωνία φεουδαλισμός οπλαρχηγός αρματωσιά αρματωμένος θωράκιση θωρακισμένος αλυσιδωτός χαλύβδινος σιδερένιος
  σιδεράς σιδηρουργός οπλουργός ξιφουλκία ξιφομάχος ξιφίδιο στιλέτο μάχαιρα πέλεκυς τσεκούρι ρόπαλο κορύνη σφενδόνη
  φλάμουρο σημαιοφόρος ιπποφορβείο στάβλος σαμάρι χαλινάρι αναβολέας πέταλο καλπασμός ιππόδρομος`);
add('el', 'desert', `ψάμμος ψαμμίτης αμμοχάλικο αμμόχωμα ερημικός ερημιά ερημίτης ερημόσπιτο ξεροπήγαδο ξεραΐλα ξερόχορτο
  ξεροβούνι καυτός καυτερός φλογερός ηλιοκαμένος ηλιοφάνεια ηλιοστάσιο ηλιαχτίδα δρομάς σκαραβαίος ακρίδα ακρίδες
  σκουλήκι ζωύφιο ασπάλακας ποντίκι ακανθόχοιρος σκαντζόχοιρος ασβός σακάλι γεράκι αετός κοράκι κορακοειδές
  σπουργίτι φαραωνικός μούμια τάφος νεκρόπολη οβελίσκος ιερογλυφικά πάπυρος νείλος κάιρο ασουάν λούξορ μαρόκο
  τυνησία αλγερία λιβύη σουδάν νιγηρία μαυριτανία αραβία ιορδανία ουάντι σινά νεγκέβ μογγολία ναμίμπια μποτσουάνα
  ατακάμα μοχάβε αριζόνα νεβάδα`);
add('el', 'polar', `χιονόπτωση χιονάνθρωπος χιονόμπαλα χιονονιφάδα χιονοστιβάδα χιονοδρόμος χιονοδρομία παγοδρόμιο
  παγοπέδιλα παγοδρόμος παγοθήκη παγάκι παγοκολόνα παγερός παγετώδης παγωνιά κρυάδα κρύο ψυχρός ψύξη κατάψυξη
  ψυγείο βορράς νότος αστέρας βορειοπολικός νοτιοπολικός αρκτικός ανταρκτικός εσκιμώοι λάπωνες ινουίτ γροιλανδία
  ισλανδία σιβηρία αλάσκα καναδάς νορβηγία φινλανδία σουηδία λαπωνία σπιτσβέργη ανταρκτίδα μακμέρντο βοστόκ
  φαλαινοθηρία φαλαινοθήρας φώκιες μονόκερως ναρβάλος όρκες σαρδέλα γαύρος σολομός πέστροφα βρύο λειχήνα
  πεύκο ελάτη έλατο σημύδα κωνοφόρα τάιγκα λάρος παγοσκαφέας`);
add('el', 'jungle', `δεντροκορφή δεντρόσπιτο αναρριχητικό αναρριχώμενος κρεμαστός κρεμαστή σκοινιά δασώδης δασολόγος
  δασάρχης δασοφύλακας δασικός ξύλο ξύλινος κούτσουρο κούτσουρα πριόνι πριονιστήριο τσεκούρι μπαμπουίνος
  μακάκος λεμούριος ιγκουάνα βασιλίσκος χελώνα χελώνες δενδρόβατραχος σαλαμάνδρα τρίτωνας βδέλλα βδέλλες
  ερπετά έντομα κουνούπια ελονοσία κίτρινος πυρετός παράσιτο παράσιτα μύκητες μανιτάρι μανιτάρια σπόρια
  σαπροφύτης φυλλοβόλος αειθαλής μπανιάν συκιά βανίλια πιπέρι τζίντζερ κουρκούμη γαρύφαλλο μοσχοκάρυδο κάρδαμο
  μάνιοκα ταπιόκα γκουάβα ντούριαν λίτσι ραμπουτάν`);
add('el', 'bakery', `αρτοποιική αρτοποιία ζυμωτήριο ζυμωτής μαγιάτικο προζυμένιο ξινοζύμι ψωμοκανίστρα καλάθι ψωμιού
  ψωμοτύρι ψωμολόι πρωτοψωμιά τσουρεκάκι βασιλόπιτα βασιλόπιτες κουλουρτζής κουλουρούδες σταφιδόψωμο καρυδόψωμο
  λαδοκούλουρο πασχαλινά κουλούρια ταχινόπιτα ελιόπιτα ελιόψωμο λαγάνα φούρνος ξυλοφούρνι ψωμάς αρτοπώλης
  φουρνιάρης ζαχαροψωμο σιροπιαστό σοκολατόπιτα μηλόπιτα κολοκυθόπιτα πορτοκαλόπιτα γαλατόπιτα`);
add('el', 'grains', `κριθαρένιος καλαμποκάλευρο αραβόσιτος ποπ κορν ρυζάλευρο ταπιόκα ζαχαρότευτλο ζαχαροκάλαμο
  φασολάκι αρακάς φακή ρεβίθι μπιζέλι κουκί σπάρτο μηδική τριφύλλι βίκος κουκιά αμυγδαλόπιτα κάσιους κάστανο
  καρύδι αμύγδαλο φουντούκι φιστίκι κουκουνάρι σησάμι ηλίανθος ηλιοτρόπιο λινάρι κάνναβη παπαρούνα`);
add('el', 'internet', `ιστοχώρος διαδικτυακός διαδικτυακά πλοηγός πλοήγηση περιήγηση περιηγητής εκτελέσιμο επέκταση επεκτάσεις
  μορφοποίηση γραμματοσειρά γραμματοσειρές υπολογιστικό έγγραφο έγγραφα προφίλ κοινότητα κοινότητες φόρουμ συζήτηση
  συζητήσεις κανάλι κανάλια τηλεδιάσκεψη διάσκεψη συνεργασία συνεργατικός διαμοιρασμός αποθήκευση χωρητικότητα
  μεγαβάιτ γιγαμπάιτ σάρωση γραφικά σχεδίαση σχεδιαστής λογοκρισία λογοκλοπή άδεια αδειοδότηση επανεκκίνηση
  ανανέωση αναβάθμιση διόρθωση σφάλμα σφάλματα αποσφαλμάτωση μεταγλωττιστής βιβλιοθήκη πακέτο πακέτα ανάπτυξη
  ρομπότ αυτοματισμός αυτόματος αισθητήρας αισθητήρες έξυπνος`);
add('el', 'jewelry', `λόγχη κοσμηματοπώλης διαμαντάς διαμαντένιος χρυσαφικό χρυσαφικά ασημικά ασημένιος χρυσοποίκιλτος
  ασημοκέντητος χρυσοκέντητος κοκκινόπετρα γαλαζόπετρα πράσινη λιθογλυφία ανάγλυφο ανάγλυφος κάμεο
  κοσμηματική αλυσιδίτσα καρφάκι πόρπη φιμπούλα πόρπες βραχιολάκι κολιέδες κοσμήματά δακτυλίδια
  δακτυλιδένιος μονοπέτρι σκουλαρικάκια κλιπ τσιμπίδα καρφιτσάκι διάδημα στέφανος στέφανα`);
add('el', 'theatre', `χορογράφος μπαλαρίνα χορευτής τουτού πουέντ αραμπέσκ σολίστ ρεπερτόριο εξώστης διάζωμα κυρία
  ντραμς κιθάρα βιολί βιολοντσέλο κοντραμπάσο φλάουτο όμποε κλαρινέτο φαγκότο κόρνο τρομπόνι τούμπα άρπα
  τσέμπαλο πιάνο ακορντεόν οργανοπαίκτης οργανοπαίχτης μουσικός μουσικοί συναυλία ρεσιτάλ θεατρίνος θεατρίνα
  θεατρινισμός τρακ σκηνοθεσία πρωτότυπο διασκευή μετάφραση μεταφραστής θεατρικό`);
add('el', 'railway', `ατμοκίνητος σιδηρόδρομοι τροχαλία κάρο κάρα ράβδος μοχλός ελατήριο χαλύβδινος σιδερένιος
  σιδηροτροχιά κατάστρωμα κυλιόμενος συρμοί πλευρά διάδρομος καμπίνα μηχανοστάσιο ντεπόζιτο νερό καμινάδα
  καπνός στάχτη κάρβουνα ξυλοκάρβουνο ανθρακωρύχος ορυχεία κομβικός σταθμοί προάστιο προαστιακός αστικός
  υπεραστικός ταχείας διεθνής εξπρές ταξίδεψε ακτοπλοΐα λεωφορείο`);
add('el', 'dining', `ψαροταβέρνα μεζεδοπωλείο ουζερί κρεοπωλείο ζαχαροπλαστείο ψησταριά σουβλατζίδικο γυράδικο
  ταβερνιάρης ταβερνιάρισσα καφετζής μάγειρας μαγείρισσα νοικοκυρά πιάτα κουτάλια πιρούνια μαχαίρια ποτήρια
  πετσέτες τραπεζομάντιλα κανάτα κανάτι ψωμοκάνιστρο ξυδάκι λάδι ξύδι αλάτι πιπέρι ρίγανη θυμάρι δυόσμος μαϊντανός`);
add('el', 'coast', `γιαλός γιαλά παραλιακός παραλιακή περιπατητής πλατεία προβλήτα λιμενάρχης λιμεναρχείο ψαρότοπος
  βυθός βυθίζομαι βούτηξη βουτιά βουτιές βατραχάνθρωπος αναπνευστήρας μάσκα βατραχοπέδιλα ιστιοπλοΐα ιστιοπλόος
  κανό κάγιακ κωπηλασία κωπηλάτης κουπί κουπιά σανίδα σέρφινγκ ιστιοσανίδα θαλάσσιο σκι αλιεία αλιευτικό
  αλιευτικά ψαρική ψαρόβαρκα ψαρότρατα τράτα τρατάρης παραγάδι καλαμάρι αστακός`);
add('el', 'books', `κολοφώνας βιβλιοφιλία βιβλιόφιλος βιβλιογραφία βιβλιοθηκονομία βιβλιοπώλης εικονογράφος εικονογράφηση
  κόμικς κόμιξ φυλλάδιο φυλλάδια ένθετο ένθετα περιοδικό εφημερίδα αφίσα πρόσκληση λευκωμα λεύκωμα`);
add('el', 'aviation', `αεροδυναμική αεροδυναμικός πτητικότητα αεροπλάνα ελικόπτερα ανεμόπτερο αλεξίπτωτο αλεξιπτωτιστής
  αερομαχία αεροπλανοφόρο υπερηχητικό υπερηχητικός κρουστικό ζώνη ασφαλείας φορητό καμπίνα φορτίο αγαθά
  φορτηγό σταθμός αεροπλάνων χώρος στάθμευσης πάρκινγκ μεταφορά μεταφορές αερομεταφορές`);
add('el', 'dinos', `ιγκουανόδοντας βελοκιράπτορας δρομαίοσαυρος θηρόσαυρος σαυρόποδος`);
add('el', 'jungle', `καμουφλάζ ενδημικός ενδημικά υπόροφος κορυφόδεντρα θόρυβος βουητό τιτιβίσματα βοή κελάηδημα σταγόνες ψιχάλα μουσώνας μουσώνες νεροποντή αστραπή κεραυνός βροντή ρωγμή αραχνοΰφαντος αράχνη αράχνες ιστός σκοτεινιά`);
add('el', 'dairy', `γαλατερό γαλακτοπαραγωγός γαλακτοπαραγωγή γαλακτοκομική γαλακτώδης τυρόπηγμα αλμυρόγαλο οξύγαλο γιαουρτάκι μαργαρίνη γαλακτοκομικός κεφαλοτύρια ανθότυρα μυζήθρες βουτυράκι κρεμούλα`);
add('en', 'dining', `CANAPE AMBIANCE ALFRESCO TERRACE PATIO VERANDA CARVERY ROTISSERIE SMORGASBORD TAPAS MEZZE DEGUSTATION FLAMBE PALATE
  PAIRING WINELIST CELLAR CORKSCREW DECANTING SPARKLING CHAMPAGNE CARVING GARNISHES SEATING BANQUETTE HIGHCHAIR HOSTING
  WELCOME ORDERING DINERS DINNERWARE CHINA PORCELAIN STONEWARE CRYSTAL LINEN PLACEMAT COASTER TOOTHPICK LEFTOVERS APPETITE
  RAVENOUS FAMISHED SATISFIED SAVOURY SIZZLING SPICY ZESTY TANGY CREAMY BUTTERY CRISPY MORSEL`);
add('en', 'railway', `BRAKEVAN SLEEPERCAR CATENARY OVERHEAD FOOTPLATE SMOKESTACK COWCATCHER HEADLAMP TAILLAMP BUFFERS CARRIAGES
  COMPARTMENT CORRIDOR VESTIBULE SALOON TRAMLINE TRAMSTOP RAILWAYMAN RAILWAYMEN RAILROADER TERMINI TRACKLAYER PLATELAYER
  GANGER LINESMAN SIGNALLER REFRESHMENT CLOAKROOM LOCOMOTIVES LOCOMOTION MONORAILS FREIGHTER EXCURSION SEASIDE`);
add('en', 'dairy', `BUTTERFAT MILKFAT LACTOSE CASEIN PROTEIN LACTIC PROBIOTIC SOURED CURDLED CURDLING PASTURE GRAZING FRIESIAN
  JERSEY GUERNSEY HOLSTEIN AYRSHIRE MILKMAID MILKPAIL DAIRYING SEPARATOR SKIMMING CREAMING CLOTTED WHIPPED CHANTILLY
  QUARK TZATZIKI LABNEH RAITA BURRATA STRACCIATELLA CACIOCAVALLO ROBIOLA PADANO BEAUFORT COMTE MORBIER REBLOCHON CANTAL
  MUNSTER LIVAROT EPOISSES BOURSIN CHAOURCE VACHERIN APPENZELLER TILSIT SAGANAKI`);
add('en', 'aviation', `AIRFIELD AIRSTRIP HELIPAD HELIPORT AIRFREIGHT AIRLIFT AIRDROP AIRBORNE AIRWORTHY AIRSICK AEROBATIC AEROBATICS
  LOOPING DOGFIGHT SORTIE SQUADRON SKYDIVER PARACHUTE PARAGLIDER HANGGLIDER MICROLIGHT AUTOGIRO GYROCOPTER ORNITHOPTER
  DIRIGIBLE BLIMP MONTGOLFIER KITTYHAWK SOPWITH JETSTREAM CONTRAIL SLIPSTREAM THRUST STALLING GLIDING SOARING THERMALS HOVERING`);
add('en', 'circus', `BIGTOP KNIFETHROWER TRAPEZIST TUMBLING JUGGLING BALANCER FLYINGTRAPEZE ELEPHANTS PONIES ACROBATICS`);
add('el', 'circus', `τσιρκολάνος σαλτιμπάγκος πλανόδιος θηριοδαμάστρια ακροβάτισσα σχοινοβασία ιπποδαμαστής μονόκυκλο τρίκυκλο λουναπάρκ βαρκάκια
  μαγεία κουνελάκι μαχαιροβόλος φλογοφάγος παλιάτσος παλιάτσοι καραγκιοζοπαίκτης θαυματοποιός γυμναστής γυμναστική κρίκοι`);
add('el', 'polar', `παγόβουνα παγετώνες φαλαινοθήρες χιονοδρόμοι αποστολές εξερευνητές παγοθραυστικά σκυλιά χιονοκουκουβάγια
  θερμομόνωση θερμομονωτικός πολικοί πολικές πολικών παγωμένα παγωμένη κατεψυγμένα χιονισμένος χιονισμένη χιονισμένο φάλαινες`);
add('el', 'jungle', `τζάγκουαρ οκελότος πούμα τάπιρος βραδύπους μυρμηγκοφάγος αρμαδίλος καπιμπάρα μαρμοζέτα καπουτσίνος κολίβριο μακάο
  κόνδορας καϊμάν παραπόταμος τροπικά εξωτικός εξωτικά ορχιδέες φτέρες μπανάνες ανανάδες κακάο καφεόδεντρο πιράνχα
  νυχτερίδα νυχτερίδες ουρακοτάγκος σκίουρος σκίουροι`);
add('el', 'bakery', `μάφιν μπάγκελ πρέτσελ φοκάτσια τσιαμπάτα κουλουροποιός πιροσκί τυροπιτάκια σπανακοπιτάκια κρουασανάκια κουλουράκια
  δίπλες ζύμωση διόγκωση φούσκωμα γλάσο γλασάρισμα επικάλυψη γέμιση γεμιστός μαρμελάδα πραλίνα`);
add('el', 'dairy', `αγελαδινό προβάτινο κατσικίσιο γιδινό βουβαλίσιο τυροκομικά τυροκομικός γαλακτοκομεία γιαούρτια ξινόγαλα τυρόγαλα
  κρεμοτυρί φιλαδέλφεια γραβιέρες γραβιέρας κασέρια`);
add('el', 'grains', `σιτηρά ξηροκάρπι ξηροκάρπια ρεβιθάδα σιτάρια κριθάρια ζυμαρικά μακαρόνια χυλοπίτες σπορέλαιο ηλιέλαιο σησαμέλαιο`);
add('el', 'theatre', `κωμωδός θεατρώνης θεατρολόγος θεατρολογία ραψωδός ραψωδία προσωπείο προσωπεία κοθόρνος κοθόρνοι ορχηστρίδα σκηνοθέτρια
  θεατρίνοι χειροκροτήματα αποθέωση ζητωκραυγές`);
add('el', 'railway', `βαγονέτο βαγονάκι βαγονάκια μηχανοδηγοί εισπράκτορες ατμομηχανές ντιζελοκίνητο ηλεκτροκίνητο σιδηροδρομικά τρενάκια
  τροχιόδρομος καθυστερήσεις δρομολόγια εισιτήρια αποβάθρες σηματοδότες σήραγγες γέφυρες σιδηρογέφυρα σιδηροτροχιές`);
add('el', 'dining', `σερβίτσιο σερβιτόροι σερβιτόρες μαγειρείο μαγειρεία τραπεζαρία τραπεζάκι τραπεζάκια καρέκλες πιατάκια ποτηράκια
  κουταλάκια δίσκοι δισκάκι αλατοπίπερο σαλατιέρα γαρνιτούρα γευσιγνωσία γευσιγνώστης γαστρονομία γαστρονόμος γαστρονομικός`);
