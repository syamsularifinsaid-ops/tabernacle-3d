/* ------------------------------------------------------------------
   The Tabernacle — content data
   Coordinates are in cubits. +X = east (entrance), +Z = south, +Y = up.
   Court: x -50..50, z -25..25.  Tent: x -30..0, z -5..5, 10 high.
   Veil at x = -20.  Screen (tent door) at x = 0.
   ------------------------------------------------------------------ */
window.TAB = window.TAB || {};

TAB.CUBIT_M = 0.45;   // approx. 18 inches. Scholars range 44–52 cm.
TAB.CUBIT_FT = 1.5;

TAB.TOUR = [
  'overview', 'court', 'gate', 'altar', 'laver', 'priests',
  'tent', 'coverings', 'boards', 'screen',
  'table', 'menorah', 'incense', 'veil', 'ark', 'cloud', 'veil-torn'
];

TAB.GROUPS = [
  { id: 'g-over', name: 'Orientation', items: ['overview', 'cloud'] },
  { id: 'g-court', name: 'The Courtyard', items: ['court', 'gate', 'altar', 'laver', 'priests'] },
  { id: 'g-struct', name: 'The Tent Itself', items: ['tent', 'coverings', 'boards', 'screen'] },
  { id: 'g-holy', name: 'The Holy Place', items: ['table', 'menorah', 'incense'] },
  { id: 'g-mhp', name: 'The Most Holy Place', items: ['veil', 'ark', 'veil-torn'] }
];

/* cutaway levels: 0 = full tent, 1 = coverings removed, 2 = coverings + south wall removed */
TAB.ELEMENTS = {

  overview: {
    name: 'The Tabernacle',
    hebrew: 'Mishkan — "dwelling place"',
    ref: 'Exodus 25:8–9; 40:34–38',
    camera: { pos: [78, 46, 70], target: [-2, 2, 0] },
    cutaway: 0,
    label: null,
    summary: 'A portable sanctuary built at Mount Sinai so that God could dwell in the midst of his people as they travelled to the Promised Land.',
    details: [
      '"Let them make me a sanctuary, that I may dwell in their midst" (Exodus 25:8). The Tabernacle was designed by God himself, shown to Moses on the mountain, and built by skilled craftsmen led by Bezalel and Oholiab from freely given offerings (Exodus 35–36).',
      'It was completed and set up on the first day of the first month of the second year after leaving Egypt (Exodus 40:17). It faced east, and the twelve tribes camped around it in a set order (Numbers 2), with the Levites nearest.',
      'Everything increases in value as you move inward: bronze in the courtyard, gold inside the tent, and pure gold at the Ark. Access narrows in the same way: any Israelite could enter the court, only priests the Holy Place, and only the high priest the Most Holy Place, once a year.',
      'The Tabernacle served Israel for roughly 400 years: through the wilderness, then at Shiloh (Joshua 18:1), Nob and Gibeon, until Solomon built the Temple in Jerusalem (1 Kings 8:4).'
    ],
    dims: [
      { label: 'Courtyard', c: [100, 50] },
      { label: 'Tent', c: [30, 10, 10] },
      { label: '1 cubit', text: 'about 45 cm / 18 in (elbow to fingertip)' }
    ],
    materials: 'Gold ≈ 1 tonne, silver ≈ 3.4 tonnes, bronze ≈ 2.4 tonnes (Exodus 38:24–31), plus acacia wood, linen, dyed yarns, goat hair, and animal skins.',
    christ: 'John describes the incarnation with this very picture: "The Word became flesh and dwelt [literally "tabernacled"] among us, and we have seen his glory" (John 1:14). Hebrews 8–10 explains the Tabernacle as "a copy and shadow of the heavenly things", fulfilled in Jesus, our great High Priest. Revelation ends where Exodus points: "Behold, the dwelling place of God is with man" (Revelation 21:3).',
    fact: 'The word "tabernacle" simply means "tent" in Latin (tabernaculum). The Hebrew mishkan means "dwelling", and the tent is also called the ohel mo\'ed, the "Tent of Meeting".',
    cue: 'chime'
  },

  court: {
    name: 'The Courtyard',
    hebrew: 'Chatser — "enclosure"',
    ref: 'Exodus 27:9–19; 38:9–20',
    camera: { pos: [72, 32, 55], target: [0, 2, 0] },
    cutaway: 0,
    label: [0, 6, 25],
    summary: 'A rectangular enclosure of white linen hangings, five cubits high, marking off holy space from the ordinary camp.',
    details: [
      'The court was 100 cubits long and 50 cubits wide, enclosed by hangings of fine twisted linen hung on 60 pillars: 20 on each long side, 10 on each short side. The pillars stood in bronze bases, were joined with silver bands (fillets), and the hangings hung from silver hooks. Bronze pegs and cords held everything taut against the desert wind.',
      'At five cubits (about 2.3 m) the walls were too high to see over. The only way to see inside was to enter through the single gate on the east.',
      'The court was where ordinary Israelites brought their offerings. Here the priests slaughtered sacrifices, and here the people watched the smoke rise and the blood applied to the altar.'
    ],
    dims: [
      { label: 'Length × width', c: [100, 50] },
      { label: 'Height of hangings', c: [5] },
      { label: 'Pillars', text: '60, spaced 5 cubits apart' }
    ],
    materials: 'Fine twisted linen hangings; bronze bases and pegs; silver hooks and bands.',
    christ: 'The white linen wall reminded Israel that holiness has boundaries. Yet the New Testament announces that in Christ the wall has become a welcome: "You who once were far off have been brought near by the blood of Christ" (Ephesians 2:13).',
    fact: 'The court is exactly two 50 × 50 squares. In the traditional reconstruction the bronze altar sits at the centre of the eastern square and the Ark at the centre of the western one.',
    cue: 'chime'
  },

  gate: {
    name: 'The Gate',
    hebrew: 'Sha\'ar he-chatser — "gate of the court"',
    ref: 'Exodus 27:16; 38:18–19',
    camera: { pos: [74, 9, 16], target: [50, 3, 0] },
    cutaway: 0,
    label: [50, 6.5, 0],
    summary: 'One entrance, 20 cubits wide, on the east side, hung with a brightly coloured screen of blue, purple and scarlet.',
    details: [
      'Against the plain white walls of the court, the gate stood out in colour: a 20-cubit screen of blue, purple and scarlet yarn embroidered on fine linen, hung on four pillars. Flanking it on either side were 15-cubit sections of white hanging.',
      'The gate faced the sunrise. Anyone approaching God came from the east, toward the west, the opposite direction to the way Adam and Eve were driven out of Eden (Genesis 3:24).',
      'There was only one way in. No back door, no side entrance.'
    ],
    dims: [
      { label: 'Width', c: [20] },
      { label: 'Height', c: [5] },
      { label: 'Pillars', text: '4, with bronze bases' }
    ],
    materials: 'Blue, purple and scarlet yarn; fine twisted linen; bronze bases; silver hooks.',
    christ: 'Jesus said, "I am the door. If anyone enters by me, he will be saved" (John 10:9), and "I am the way ... no one comes to the Father except through me" (John 14:6). The single, colourful, welcoming gate has long been read as a picture of him.',
    fact: 'The three colours appear again and again as you move inward: at the gate, at the tent door, in the ceiling curtains, and in the veil. Blue was made from a Mediterranean sea snail, scarlet from a scale insect, and purple was the most expensive dye in the ancient world.',
    cue: 'chime'
  },

  altar: {
    name: 'The Bronze Altar',
    hebrew: 'Mizbeach ha-olah — "altar of burnt offering"',
    ref: 'Exodus 27:1–8; 38:1–7; Leviticus 1–7',
    camera: { pos: [37, 9, 13], target: [25, 2, 0] },
    cutaway: 0,
    label: [25, 6, 0],
    summary: 'The first thing met inside the gate: a hollow acacia-wood altar overlaid with bronze, where sacrifices were burned and blood was applied.',
    details: [
      'The altar was five cubits square and three cubits high, made of acacia wood covered in bronze, with a horn projecting from each corner. A bronze grating sat inside at half-height, and the altar was carried by poles through bronze rings. It was hollow and probably filled with earth or stones when in use (compare Exodus 20:24).',
      'Fire burned on it continually and was never to go out (Leviticus 6:12–13). Every morning and evening a lamb was offered (Exodus 29:38–42), and the altar received burnt offerings, peace offerings, sin offerings and guilt offerings.',
      'Steps were forbidden (Exodus 20:26), so tradition pictures an earthen ramp. Blood was applied to the horns of the altar (Leviticus 4:25), and the fire for the incense altar inside the tent was taken from here.'
    ],
    dims: [
      { label: 'Footprint', c: [5, 5] },
      { label: 'Height', c: [3] }
    ],
    materials: 'Acacia wood overlaid with bronze; bronze grating, rings, pots, shovels, basins, forks and fire pans.',
    christ: 'Nothing else in the Tabernacle could be approached until the altar had been passed. Hebrews says, "without the shedding of blood there is no forgiveness" (Hebrews 9:22), and points to Jesus as the once-for-all sacrifice: "we have been sanctified through the offering of the body of Jesus Christ once for all" (Hebrews 10:10). John the Baptist\'s words carry the altar\'s meaning: "Behold, the Lamb of God, who takes away the sin of the world" (John 1:29).',
    fact: 'After the rebellion of Korah, the bronze censers of the rebels were hammered into a covering for the altar as a warning (Numbers 16:38–40).',
    cue: 'chime'
  },

  laver: {
    name: 'The Bronze Basin',
    hebrew: 'Kiyyor — "basin, laver"',
    ref: 'Exodus 30:17–21; 38:8',
    camera: { pos: [17, 5.5, 7.5], target: [10, 1.4, 0] },
    cutaway: 0,
    label: [10, 4.2, 0],
    summary: 'A bronze basin between the altar and the tent, where the priests washed their hands and feet before serving.',
    details: [
      'Priests were required to wash their hands and feet at the basin before entering the tent or approaching the altar, "so that they do not die" (Exodus 30:20–21). Washing was not optional hygiene; it was a matter of life and death.',
      'No dimensions are given for the basin, which is unusual among the furnishings. What we are told is where its bronze came from: "the mirrors of the ministering women who ministered in the entrance of the tent of meeting" (Exodus 38:8). Polished bronze was the mirror of the ancient world.',
      'Solomon later scaled this up into the enormous "Sea" of the Temple, standing on twelve bronze oxen (1 Kings 7:23–26).'
    ],
    dims: [
      { label: 'Size', text: 'not recorded in Scripture (shown here about 3 cubits wide)' }
    ],
    materials: 'Bronze, made from women\'s mirrors; with a bronze stand.',
    christ: 'Priests were washed once completely at their ordination (Exodus 29:4) but washed hands and feet daily. Jesus said to Peter, "The one who has bathed does not need to wash, except for his feet, but is completely clean" (John 13:10). The New Testament speaks of "the washing of regeneration" (Titus 3:5) and of Christ cleansing the church "by the washing of water with the word" (Ephesians 5:26).',
    fact: 'The women gave up their mirrors to make it. Every time a priest bent to wash, he saw his own reflection in the water of a basin made from objects of self-regard.',
    cue: 'water'
  },

  priests: {
    name: 'The Priests',
    hebrew: 'Kohanim',
    ref: 'Exodus 28–29; Leviticus 8–9; Numbers 3–4',
    camera: { pos: [29.5, 6.5, -13.5], target: [22.5, 2.5, -2] },
    cutaway: 0,
    label: [20.3, 5.2, -2.6],
    summary: 'Aaron and his sons served as priests; the wider tribe of Levi carried and guarded the Tabernacle.',
    details: [
      'Aaron was the first high priest, and his sons served with him. Ordinary priests wore linen tunics, sashes, caps and undergarments (Exodus 28:40–43). They served barefoot on holy ground.',
      'The high priest wore, in addition, a blue robe hemmed with bells and pomegranates, the ephod woven with gold, and the breastpiece set with twelve stones engraved with the names of the tribes. On his turban a gold plate read "Holy to the LORD" (Exodus 28:36). He carried the people on his shoulders and over his heart as he went in before God.',
      'The Levites (Numbers 3–4) dismantled, carried and re-erected the Tabernacle each time the cloud moved. Kohathites carried the furniture (covered, on their shoulders), Gershonites the curtains, and Merarites the frames, pillars and bases.'
    ],
    dims: [
      { label: 'Figures shown', text: 'about 4 cubits tall (1.75 m), for scale' }
    ],
    materials: 'Fine linen; blue, purple and scarlet yarn; gold thread; onyx and eleven other precious stones.',
    christ: 'Hebrews calls Jesus "a great high priest who has passed through the heavens" (Hebrews 4:14). Unlike Aaron he needed no sacrifice for his own sin, and he does not die: "he holds his priesthood permanently ... he always lives to make intercession for them" (Hebrews 7:24–25). The bells on Aaron\'s robe told the people he was still alive and ministering within; Christians look to a living priest who "ever lives".',
    fact: 'The high priest could enter the Most Holy Place only one day a year, the Day of Atonement (Leviticus 16), and only in plain white linen, never in the golden garments.',
    cue: 'chime'
  },

  tent: {
    name: 'The Tent',
    hebrew: 'Ohel Mo\'ed — "Tent of Meeting"',
    ref: 'Exodus 26; 36:8–38',
    camera: { pos: [26, 15, 26], target: [-14, 5, 0] },
    cutaway: 0,
    label: [-15, 12.5, 0],
    summary: 'The sanctuary proper: 30 cubits long, 10 wide and 10 high, divided into the Holy Place and the Most Holy Place.',
    details: [
      'The tent stood in the western half of the court, facing east. Its interior was divided by the veil into two rooms: the Holy Place (20 × 10 × 10) where priests served daily, and the Most Holy Place (a perfect cube, 10 × 10 × 10) that housed the Ark.',
      'Its walls were gold-overlaid frames standing in silver bases, and its roof was four layers of curtains and skins laid one over another. From the outside it looked like a long, dark, leather-covered tent. Inside, it was gold and colour and lamplight.',
      'The dimensions are never stated directly; they are worked out from the 48 frames (each 1.5 cubits wide, 10 high) and the sizes of the curtains. The traditional flat-roofed reconstruction is shown here; some scholars argue for a ridged roof.'
    ],
    dims: [
      { label: 'Length × width × height', c: [30, 10, 10] },
      { label: 'Holy Place', c: [20, 10, 10] },
      { label: 'Most Holy Place', c: [10, 10, 10] }
    ],
    materials: 'Acacia frames overlaid with gold; silver bases; linen, goat hair, ram skins and fine leather coverings.',
    christ: 'Isaiah foretold a servant with "no form or majesty that we should look at him, and no beauty that we should desire him" (Isaiah 53:2). Many Christian readers have seen in the plain exterior and glorious interior of the tent a picture of Jesus, in whom "the whole fullness of deity dwells bodily" (Colossians 2:9) beneath an ordinary appearance.',
    fact: 'The Most Holy Place is a cube. So is the New Jerusalem in Revelation 21:16, whose "length and width and height are equal". The whole city has become the place where God dwells.',
    cue: 'chime'
  },

  coverings: {
    name: 'The Four Coverings',
    hebrew: 'Yeri\'ot — "curtains"; Mikseh — "covering"',
    ref: 'Exodus 26:1–14; 36:8–19',
    camera: { pos: [14, 17, 20], target: [-14, 6, 0] },
    cutaway: 0,
    peel: true,
    label: [-15, 12.5, 0],
    summary: 'Four layers draped over the frames: an inner ceiling of embroidered linen, then goat hair, then ram skins dyed red, then a tough outer hide.',
    details: [
      'Layer 1 (innermost): ten curtains of fine twisted linen with blue, purple and scarlet yarn, "with cherubim skilfully worked into them", each 28 × 4 cubits, joined into two sets of five with fifty gold clasps. This is what a priest saw when he looked up: a ceiling of colour and angels. This layer alone is called the mishkan, the "dwelling" (Exodus 26:1, 6).',
      'Layer 2: eleven curtains of goat hair, each 30 × 4 cubits, joined with bronze clasps, with the extra length doubled over at the front. Black goat-hair cloth was the ordinary tent fabric of the Near East; it swells when wet and sheds rain.',
      'Layer 3: ram skins dyed red. Layer 4 (outermost): tachash skins, a word translated variously as "badger", "sea cow", "porpoise", "goatskin" or simply "fine leather". Whatever the animal, this was the weatherproof, unremarkable exterior.'
    ],
    dims: [
      { label: 'Linen curtains', text: '10 curtains, each 28 × 4 cubits (40 × 28 assembled)' },
      { label: 'Goat-hair curtains', text: '11 curtains, each 30 × 4 cubits (44 × 30 assembled)' },
      { label: 'Skins', text: 'sizes not given' }
    ],
    materials: 'Linen with dyed yarns; goat hair; ram skins dyed red; tachash hide; gold and bronze clasps.',
    christ: 'The glory was on the inside. Paul writes, "we have this treasure in jars of clay" (2 Corinthians 4:7), and describes the Christian hope in tent language: "if the tent that is our earthly home is destroyed, we have a building from God ... eternal in the heavens" (2 Corinthians 5:1).',
    fact: 'The linen curtains were 40 cubits long over a 30-cubit tent, leaving exactly one cubit of the silver bases showing at the bottom of each side. Nothing in the design is accidental.',
    cue: 'whoosh'
  },

  boards: {
    name: 'The Frames and Bars',
    hebrew: 'Qerashim — "frames, boards"',
    ref: 'Exodus 26:15–30; 36:20–34; 38:27',
    camera: { pos: [12, 15, 18], target: [-14, 5, 0] },
    cutaway: 1,
    label: [-15, 11, 5],
    summary: 'Forty-eight upright acacia frames overlaid with gold, standing in silver bases and locked together by five gold-covered bars per side.',
    details: [
      'Each frame was 10 cubits tall and 1.5 wide, with two tenons ("hands") at the bottom that slotted into two silver bases. Twenty frames formed the south wall, twenty the north, six the west, plus two special corner frames: 48 in all, standing in 96 silver bases.',
      'Five bars of acacia wood overlaid with gold ran through gold rings along each wall to hold the frames rigid; the middle bar ran "from end to end" (Exodus 26:28). The whole wall could be taken apart and carried by the Levites, then re-erected wherever the cloud stopped.',
      'The silver for the bases came from the census: every man over twenty gave half a shekel as "atonement money" (Exodus 30:11–16; 38:25–27). The sanctuary literally stood on the price of the people\'s redemption.'
    ],
    dims: [
      { label: 'Each frame', c: [1.5, 10] },
      { label: 'Frames', text: '48 (20 + 20 + 6 + 2 corners)' },
      { label: 'Silver bases', text: '96, each one talent (about 34 kg)' }
    ],
    materials: 'Acacia wood overlaid with gold; silver bases; gold rings and gold-covered bars.',
    christ: 'The frames rested on redemption silver. Peter writes, "you were ransomed ... not with perishable things such as silver or gold, but with the precious blood of Christ" (1 Peter 1:18–19). The church is likewise "built on the foundation of the apostles and prophets, Christ Jesus himself being the cornerstone" (Ephesians 2:20).',
    fact: 'Acacia (shittim) is one of the few trees that grows in the Sinai desert. Hard, dense and resistant to insects and decay, it was the only wood used in the Tabernacle.',
    cue: 'chime'
  },

  screen: {
    name: 'The Door of the Tent',
    hebrew: 'Masakh — "screen"',
    ref: 'Exodus 26:36–37; 36:37–38',
    camera: { pos: [13, 6.5, 9], target: [0, 5, 0] },
    cutaway: 0,
    label: [0.5, 11, 0],
    summary: 'The entrance curtain of the tent, in the same blue, purple and scarlet as the gate, hung on five gold-overlaid pillars.',
    details: [
      'The door screen was embroidered in blue, purple and scarlet on fine linen, and hung with gold hooks on five acacia pillars overlaid with gold, standing in bronze bases. Unlike the veil within, it had no cherubim.',
      'Notice the transition: the pillars are gold (belonging to the tent) but their bases are bronze (belonging to the court). This is the boundary between the two zones.',
      'Only priests could pass through this screen. The people of Israel saw the golden Holy Place only as a glow of lamplight through the doorway at dusk.'
    ],
    dims: [
      { label: 'Width × height', c: [10, 10] },
      { label: 'Pillars', text: '5, gold-overlaid, in bronze bases' }
    ],
    materials: 'Blue, purple and scarlet yarn on fine linen; acacia pillars overlaid with gold; gold hooks; bronze bases.',
    christ: 'Where Israel\'s priests alone could enter, Hebrews invites every believer: "Let us then with confidence draw near to the throne of grace" (Hebrews 4:16). Five pillars have often been linked by Christian teachers to the fivefold witness to Christ in the Gospels and Acts, though Scripture itself does not draw the connection.',
    fact: 'Three curtained doorways guard the way in: the gate (20 cubits wide), the door (10 wide), and the veil (10 wide). Each is the same three colours. The way gets narrower the closer you come.',
    cue: 'chime'
  },

  table: {
    name: 'The Table of the Bread of the Presence',
    hebrew: 'Shulchan lechem ha-panim — "table of the bread of the face"',
    ref: 'Exodus 25:23–30; 37:10–16; Leviticus 24:5–9',
    camera: { pos: [-3.6, 5.4, 2.4], target: [-10, 1.3, -3] },
    cutaway: 2,
    label: [-10, 4, -3],
    summary: 'On the north side of the Holy Place stood a gold-covered table bearing twelve loaves, one for each tribe, renewed every Sabbath.',
    details: [
      'The table was two cubits long, one wide and 1.5 high, made of acacia overlaid with gold, with a gold moulding, a rim a handbreadth wide, and rings and poles for carrying. On it were gold plates, dishes, bowls and pitchers for drink offerings.',
      'Twelve loaves of fine flour were set out in two rows of six, with frankincense beside them, "before the LORD regularly" (Leviticus 24:8). Each Sabbath fresh loaves replaced the old, and the priests ate the week-old bread in the holy place.',
      'The Hebrew name is literally "bread of the face" or "bread of the Presence": bread set before God\'s face, a standing sign that the twelve tribes lived in his sight and were fed at his table.'
    ],
    dims: [
      { label: 'Length × width × height', c: [2, 1, 1.5] },
      { label: 'Loaves', text: '12, in two rows of six' }
    ],
    materials: 'Acacia wood overlaid with pure gold; gold plates, dishes, bowls and flagons.',
    christ: 'Jesus said, "I am the bread of life; whoever comes to me shall not hunger" (John 6:35). At the Last Supper he took bread and said, "This is my body" (Luke 22:19). David once ate this very bread when fleeing Saul (1 Samuel 21:6), and Jesus cited it to show that mercy stands above ritual (Matthew 12:3–4).',
    fact: 'The loaves were large: each was made from two-tenths of an ephah of flour, roughly 4.5 litres, about the size of a family\'s bread for a day.',
    cue: 'chime'
  },

  menorah: {
    name: 'The Golden Lampstand',
    hebrew: 'Menorah',
    ref: 'Exodus 25:31–40; 27:20–21; 37:17–24; Numbers 8:1–4',
    camera: { pos: [-5, 5, 10], target: [-10, 2, 3] },
    cutaway: 2,
    label: [-10, 4.6, 3],
    summary: 'Hammered from a single talent of pure gold, with six branches and a central shaft, it was the only light inside the tent.',
    details: [
      'The lampstand was beaten from one talent of pure gold (about 34 kg or 75 lb) as a single piece: base, shaft, six branches, and ornamental cups, calyxes and flowers shaped like almond blossoms. Seven lamps burned pure olive oil, tended by Aaron every evening and morning so that they gave light "before the LORD" continually.',
      'It stood on the south side of the Holy Place opposite the table, and Numbers 8:2 says the lamps were set to shine forward, lighting the table and the space in front of the lampstand.',
      'No dimensions are given. Jewish tradition (the Talmud) puts its height at 18 handbreadths, about three cubits. It is shaped like a stylised tree, reminiscent of the tree of life.'
    ],
    dims: [
      { label: 'Height', text: 'not given (tradition: about 3 cubits)' },
      { label: 'Weight', text: '1 talent of pure gold, about 34 kg' },
      { label: 'Lamps', text: '7' }
    ],
    materials: 'Pure gold, hammered work; pure beaten olive oil.',
    christ: 'In the Feast of Tabernacles, with great lamps blazing in the Temple courts, Jesus declared, "I am the light of the world. Whoever follows me will not walk in darkness" (John 8:12). In Revelation 1:12–20 the risen Christ walks among seven golden lampstands, which are his churches, and Zechariah 4 links the lampstand to the Spirit: "Not by might, nor by power, but by my Spirit".',
    fact: 'The almond is the first tree to blossom in Israel each year, in late January, while everything else is still bare. Aaron\'s staff that budded overnight was also almond (Numbers 17:8).',
    cue: 'chime'
  },

  incense: {
    name: 'The Altar of Incense',
    hebrew: 'Mizbeach ha-qetoret — "golden altar"',
    ref: 'Exodus 30:1–10, 34–38; 37:25–29; Leviticus 16:12–13',
    camera: { pos: [-13.5, 5, 8.5], target: [-18.6, 1.6, 0] },
    cutaway: 2,
    label: [-18.6, 4.4, 0],
    summary: 'A small gold altar standing directly before the veil, on which fragrant incense was burned every morning and evening.',
    details: [
      'One cubit square and two cubits high, made of acacia overlaid with gold, with horns on its corners, a gold moulding, and rings and poles for carrying. It stood "in front of the veil that is above the ark of the testimony" (Exodus 30:6), so that although the veil separated them, the incense altar and the Ark were in a straight line.',
      'The incense was a specific sacred recipe of stacte, onycha, galbanum and frankincense (Exodus 30:34–38), forbidden for any other use. Its coals were taken from the bronze altar outside, so the fragrance inside was kindled by the sacrifice outside.',
      'Once a year, on the Day of Atonement, blood was applied to its horns (Exodus 30:10), and the high priest carried a censer of its incense through the veil so that a cloud of smoke covered the mercy seat (Leviticus 16:12–13).'
    ],
    dims: [
      { label: 'Footprint', c: [1, 1] },
      { label: 'Height', c: [2] }
    ],
    materials: 'Acacia wood overlaid with pure gold; incense of stacte, onycha, galbanum and frankincense.',
    christ: 'The Bible explicitly connects incense with prayer: "Let my prayer be counted as incense before you" (Psalm 141:2); in heaven "golden bowls full of incense, which are the prayers of the saints" (Revelation 5:8; 8:3–4). Hebrews shows Christ as the one who "always lives to make intercession" (Hebrews 7:25), and Paul speaks of Christians as the fragrance of Christ (2 Corinthians 2:15).',
    fact: 'Zechariah, the father of John the Baptist, was serving at this altar in Herod\'s Temple when the angel Gabriel appeared to him (Luke 1:8–11).',
    cue: 'chime'
  },

  veil: {
    name: 'The Veil',
    hebrew: 'Paroket — "that which separates"',
    ref: 'Exodus 26:31–35; 36:35–36; Leviticus 16:2',
    camera: { pos: [-9, 7.5, 12.5], target: [-20, 5, 0] },
    cutaway: 2,
    label: [-20, 11, 0],
    summary: 'A curtain of blue, purple, scarlet and fine linen with cherubim woven in, hung on four gold pillars, dividing the Holy Place from the Most Holy Place.',
    details: [
      'The veil was made of the same materials as the inner ceiling curtains, "with cherubim skilfully worked into it", and hung on four pillars of acacia overlaid with gold, set in silver bases, with gold hooks. It hung beneath the clasps that joined the two halves of the linen ceiling (Exodus 26:33), so the seam in the roof marked the boundary of the two rooms.',
      'Cherubim last appeared in Genesis 3:24, guarding the way back to Eden and the tree of life. Now they are woven into the door that guards the way to God\'s presence. The veil said, in cloth, what the flaming sword said: not yet, not this way.',
      'Only one man passed it, one day a year, with blood and incense: "so that he does not die" (Leviticus 16:2, 13).'
    ],
    dims: [
      { label: 'Width × height', c: [10, 10] },
      { label: 'Pillars', text: '4, gold-overlaid, in silver bases' }
    ],
    materials: 'Blue, purple and scarlet yarn; fine twisted linen; cherubim embroidery; acacia pillars overlaid with gold; silver bases.',
    christ: 'Hebrews 10:19–20 says believers have confidence to enter the holy places "by the blood of Jesus, by the new and living way that he opened for us through the curtain, that is, through his flesh". When Jesus died, "the curtain of the temple was torn in two, from top to bottom" (Matthew 27:51). Continue the tour to the last stop to see this.',
    fact: 'The later Temple veil was, according to Jewish tradition, a handbreadth thick and needed 300 priests to handle it. Torn "from top to bottom" is the detail: no human hands tore it downward from the top.',
    cue: 'chime'
  },

  ark: {
    name: 'The Ark of the Covenant',
    hebrew: 'Aron ha-berit; Kapporet — "mercy seat / atonement cover"',
    ref: 'Exodus 25:10–22; 37:1–9; Leviticus 16:14–15; Hebrews 9:4–5',
    camera: { pos: [-20.5, 5.2, 7.5], target: [-25, 1.9, 0] },
    cutaway: 2,
    label: [-25, 4.8, 0],
    summary: 'A gold-covered chest holding the tablets of the covenant, crowned by the mercy seat and two cherubim, where God said "there I will meet with you".',
    details: [
      'The Ark was a chest of acacia wood, 2.5 × 1.5 × 1.5 cubits, overlaid with pure gold inside and out, with a gold moulding and four gold rings holding poles that were never to be removed. Inside lay the two tablets of the covenant (Exodus 25:16; 40:20); Hebrews 9:4 also mentions the golden urn of manna and Aaron\'s staff that budded, which were placed "before" the Ark (Exodus 16:33–34; Numbers 17:10).',
      'On top sat the kapporet, the "mercy seat" or "atonement cover", of pure gold, with two cherubim of hammered gold at either end, facing each other with wings spread over the cover. "There I will meet with you, and from above the mercy seat, from between the two cherubim ... I will speak with you" (Exodus 25:22).',
      'The Ark is the first item God describes to Moses in Exodus 25: everything else exists to house it. It is God\'s footstool and throne (1 Chronicles 28:2; Psalm 99:1). On the Day of Atonement the high priest sprinkled blood on and before the mercy seat, over the law that Israel had broken (Leviticus 16:14–15).'
    ],
    dims: [
      { label: 'Length × width × height', c: [2.5, 1.5, 1.5] },
      { label: 'Room', text: 'centred in a 10-cubit cube' }
    ],
    materials: 'Acacia wood overlaid with pure gold inside and out; mercy seat and cherubim of pure hammered gold.',
    christ: 'The Greek Old Testament calls the mercy seat the hilasterion. Paul uses the very same word of Jesus: "whom God put forward as a propitiation [hilasterion] by his blood" (Romans 3:25). The blood sprinkled over the broken law between the cherubim finds its meaning at the cross. And on Easter morning, two angels sat "one at the head and one at the feet" where the body of Jesus had lain (John 20:12), like two cherubim over an empty mercy seat.',
    fact: 'The Ark was carried through the Jordan (Joshua 3), around Jericho (Joshua 6), captured by the Philistines (1 Samuel 4–6), brought to Jerusalem by David (2 Samuel 6), and placed in Solomon\'s Temple (1 Kings 8). After the Babylonian destruction in 586 BC it is never mentioned again as present, and its fate is unknown.',
    cue: 'sacred'
  },

  cloud: {
    name: 'The Cloud of Glory',
    hebrew: 'Kavod — "glory"; later called the Shekinah',
    ref: 'Exodus 40:34–38; Numbers 9:15–23; Leviticus 16:2',
    camera: { pos: [22, 32, 42], target: [-25, 14, 0] },
    cutaway: 0,
    label: [-25, 30, 0],
    summary: 'When the Tabernacle was finished, the cloud covered it and the glory of the LORD filled it; a cloud by day and fire by night.',
    details: [
      '"Then the cloud covered the tent of meeting, and the glory of the LORD filled the tabernacle. And Moses was not able to enter" (Exodus 40:34–35). The same cloud had led Israel out of Egypt and stood on Sinai; now it settled on the tent in the middle of the camp.',
      'By day it looked like cloud, by night like fire, "in the sight of all the house of Israel" (Exodus 40:38). When it lifted, the people packed up and followed; when it settled, they camped, whether for a day or for a year (Numbers 9:15–23).',
      'Try the day/night switch to see the cloud become the pillar of fire.'
    ],
    dims: [],
    materials: '',
    christ: 'At the Transfiguration "a bright cloud overshadowed them, and a voice from the cloud said, This is my beloved Son" (Matthew 17:5). Jesus ascended into a cloud (Acts 1:9) and will return "with the clouds" (Revelation 1:7). The same word for "overshadow" is used when the Spirit came upon Mary (Luke 1:35): God taking up residence, once more, in the midst of his people.',
    fact: 'Ezekiel watched this glory depart from the Temple in stages before Jerusalem fell (Ezekiel 10–11). His book ends with it returning to a new temple whose name is "The LORD is There" (Ezekiel 48:35).',
    cue: 'sacred'
  },

  'veil-torn': {
    name: 'The Torn Veil',
    hebrew: 'Finale',
    ref: 'Matthew 27:50–51; Hebrews 10:19–22',
    camera: { pos: [-9.5, 6, 6.5], target: [-20, 4.5, 0] },
    cutaway: 2,
    tear: true,
    label: null,
    summary: '"And Jesus cried out again with a loud voice and yielded up his spirit. And behold, the curtain of the temple was torn in two, from top to bottom."',
    details: [
      'For fifteen centuries the veil said "keep out". At the moment Jesus died, it was torn, from the top, where only God could reach, down to the bottom. The Most Holy Place stood open.',
      'Hebrews draws the conclusion: "Therefore, brothers, since we have confidence to enter the holy places by the blood of Jesus, by the new and living way that he opened for us through the curtain, that is, through his flesh, and since we have a great priest over the house of God, let us draw near with a true heart in full assurance of faith" (Hebrews 10:19–22).',
      'Every element you have seen finds its meaning here: the one gate, the altar and its lamb, the cleansing water, the bread, the light, the rising prayer, the blood on the mercy seat. "The dwelling place of God is with man" (Revelation 21:3).'
    ],
    dims: [],
    materials: '',
    christ: 'Thank you for taking the tour. You can keep exploring freely: click any object in the scene, switch day and night, or peel back the layers of the tent. The veil will be restored when you leave this stop.',
    fact: 'The Temple veil torn in AD 30/33 was in Herod\'s Temple, a building far larger than the Tabernacle, but built on the same pattern God gave to Moses.',
    cue: 'tear'
  }
};

TAB.HELP = [
  ['Drag', 'Orbit the camera'],
  ['Scroll / pinch', 'Zoom in and out'],
  ['Right-drag / two fingers', 'Pan'],
  ['Click an object', 'Fly to it and read about it'],
  ['← →', 'Previous / next tour stop'],
  ['Space', 'Play / pause the guided tour'],
  ['N', 'Toggle day / night'],
  ['C', 'Cycle the cutaway (full / frame / interior)'],
  ['L', 'Show / hide labels'],
  ['M', 'Mute / unmute'],
  ['Esc', 'Close the panel']
];
