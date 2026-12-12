import type { FandomHub } from "./fandom-hubs";

export interface CategorizedFandomHub extends FandomHub {
  category?: "anime" | "games" | "books-tv";
}

export const EXTENDED_FANDOM_HUBS: CategorizedFandomHub[] = [
  {
    slug: "baldurs-gate-3",
    name: "Baldur's Gate 3",
    category: "games",
    title: "Baldur's Gate 3 Headcanon Generator & Campfire Ideas",
    description:
      "Generate Baldur's Gate 3 headcanons for Astarion, Shadowheart, Gale, Tav, and Durge. Explore camp banter, romance dynamics, and free instant BG3 scene prompts.",
    intro: [
      "Long rests in Baldur's Gate 3 are where companions stop fighting and start showing who they really are. A strong BG3 headcanon lives in the quiet hour between pitched tents: who guards the rations, who argues with Gale over soup spices, and who quietly watches the perimeter until dawn.",
      "Use the free generator below for any Origin companion, Tav, or Dark Urge character, or browse worked examples for Astarion, Shadowheart, and Gale.",
    ],
    angles: [
      { title: "Campfire routines", body: "Give each companion one recurring chore or quirk at camp, from sewing torn cloaks to hiding rare wine bottles behind the supply crate." },
      { title: "Act-by-act shifts", body: "A companion in Act 1 guards secrets tightly, while the same character in Act 3 shows trust through unannounced favors and dry humor." },
      { title: "Tav & party friction", body: "Contrast a chaotic Tav or conflicted Durge against companions who keep strict personal rules about loot, mercy, or sleep." },
    ],
    writingExamples: [
      { character: "Astarion", body: "Astarion inspects every silver goblet in a tavern like a connoisseur, then quietly pockets the clean linen napkin because camp rags offend him.", scenario: "A quiet evening at camp sorting loot from a dungeon" },
      { character: "Shadowheart", body: "Shadowheart insists she has no interest in camp gossip, yet somehow always chooses the tent spot with the clearest line of sight to the fire.", scenario: "Late-night watch duty after a difficult Act 1 encounter" },
      { character: "Gale", body: "Gale labels every spice pouch in his pack with overly formal notes and gets visibly offended if anyone stirs the stew in the wrong direction.", scenario: "Cooking dinner for the party before a long rest" },
    ],
    sceneStarts: [
      "Rain forces the entire party under one half-collapsed awning, and nobody agrees on who gets the dry bedroll.",
      "Someone reorganizes the camp chest by value instead of usefulness, triggering a twenty-minute argument before breakfast.",
      "A companion wakes early from a nightmare and finds another party member already sharpening gear beside the embers.",
    ],
    faqs: [
      { q: "Can I generate headcanons for my custom Tav or Dark Urge?", a: "Yes. Enter your Tav or Durge name in the character field with Baldur's Gate 3 as the fandom, or use Relationship mode to pair them with an Origin companion." },
      { q: "Are these Baldur's Gate 3 headcanons spoiler-free?", a: "The curated examples on this page avoid major Act 3 endings. For custom AI batches, specify your current Act in the Scene box." },
      { q: "Is the BG3 headcanon generator free?", a: "Yes. You can roll unlimited instant BG3 prompts and export PNG share cards for free without signing in." },
    ],
  },
  {
    slug: "harry-potter",
    name: "Harry Potter",
    category: "books-tv",
    title: "Harry Potter & Marauders Headcanon Generator",
    description:
      "Generate Harry Potter and Marauders era headcanons for Hogwarts dorms, post-war recovery, ships, and original students. Try free instant prompts and PNG cards.",
    intro: [
      "Hogwarts stories shine in the unscheduled hours: late-night common room study sessions, borrowed Quidditch jumpers, and quiet hallway truces after curfew. Whether you write Golden Trio, Marauders era, or Next Gen OCs, small magical inconveniences reveal character faster than duels.",
      "Roll free Harry Potter headcanons below or jump straight into character pages for Draco Malfoy and Sirius Black.",
    ],
    angles: [
      { title: "Common room & dorm habits", body: "Use shared dormitories, study tables, enchanted notes, and curfew runs to show loyalty and petty rivalries." },
      { title: "Marauders era energy", body: "Contrast loud pranks with quiet loyalty: who fixes the map margins, who saves toast from breakfast, and who notices when a joke hides worry." },
      { title: "Post-war quiet scenes", body: "Focus on ordinary adult errands, rebuilding friendships, and small habits carried over from school years." },
    ],
    writingExamples: [
      { character: "Draco Malfoy", body: "Draco complains loudly about drafty castle corridors while secretly carrying a neatly folded scarf he refuses to wear until nobody from Gryffindor is looking.", scenario: "A winter study session in the Hogwarts library" },
      { character: "Sirius Black", body: "Sirius leaves half-finished prank sketches in the margins of borrowed Charms essays and acts deeply offended if anyone erases them.", scenario: "Late evening in the Gryffindor common room during Marauders era" },
      { character: "Hermione Granger", body: "Hermione color-codes her revision timetables with ruthless precision, then quietly slips a simplified summary sheet into her friends' bags before exams.", scenario: "The night before O.W.L. practical exams" },
    ],
    sceneStarts: [
      "A misdirected enchanted paper airplane lands on the wrong study table during silent revision hours.",
      "Two rivals get stuck waiting out a rainstorm in the same empty greenhouse after Herbology.",
      "Someone discovers a forgotten photograph tucked inside a second-hand Potions textbook.",
    ],
    faqs: [
      { q: "Does this support Marauders era headcanons and ships?", a: "Yes. Enter Marauders era characters like Sirius, Remus, James, Lily, or Regulus and add 'Marauders era' in the fandom or scene field." },
      { q: "Can I create headcanons for my Hogwarts OC?", a: "Yes. Switch to OC Headcanon mode and include your OC's House, year, or favorite subject for tailored ideas." },
      { q: "Can I download headcanon cards for Tumblr or Pinterest?", a: "Yes. Click Save PNG Card under any generated headcanon to export a 4:5 share image." },
    ],
  },
  {
    slug: "hazbin-hotel",
    name: "Hazbin Hotel",
    category: "books-tv",
    title: "Hazbin Hotel Headcanon Generator & Hotel Chaos Ideas",
    description:
      "Generate Hazbin Hotel headcanons for Alastor, Angel Dust, Charlie, Husk, and Vaggie. Roll free hotel banter, backstage habits, and ship prompts instantly.",
    intro: [
      "Hazbin Hotel runs on big personalities colliding in the same lobby before breakfast. The best Hazbin headcanons take theatrical characters and drop them into mundane hotel chores: broken coffee machines, trust exercises nobody signed up for, and passive-aggressive notes left behind the bar.",
      "Roll instant Hazbin Hotel headcanons below or explore dedicated pages for Alastor and Angel Dust.",
    ],
    angles: [
      { title: "Lobby & bar downtime", body: "Use Husk's bar, Charlie's overly ambitious bulletin board, and late-night kitchen raids to build cast chemistry." },
      { title: "Theatrical mask vs. private habit", body: "Show what a dramatic character does the second the lobby empties and nobody is watching the performance." },
      { title: "Reluctant found family", body: "Let tough characters deny caring about the hotel while quietly repairing something before Charlie notices it broke." },
    ],
    writingExamples: [
      { character: "Alastor", body: "Alastor judges modern hotel appliances with theatrical disgust, yet secretly tunes the lobby radio whenever a song drags half a beat too slow.", scenario: "Early morning in the empty Hazbin Hotel lobby" },
      { character: "Angel Dust", body: "Angel Dust insists he hates Charlie's group activities, then shows up with suspiciously well-decorated props just to outdo everyone else.", scenario: "A chaotic hotel trust-building workshop" },
      { character: "Husk", body: "Husk keeps track of every resident's exact stress tell behind the bar and slides over water or tea before anyone asks.", scenario: "Closing time at the hotel bar after a long day" },
    ],
    sceneStarts: [
      "Charlie posts a new weekly chore chart, and three residents immediately begin trading tasks like contraband.",
      "A power flicker cuts the hotel music mid-argument, leaving everyone standing in awkward silence.",
      "Someone leaves a mysteriously thoughtful repair job in the lobby and refuses to take credit for it.",
    ],
    faqs: [
      { q: "Can I generate Hazbin Hotel ship headcanons like Huskerdust or Chaggie?", a: "Yes. Use Relationship mode or our Ship Headcanon Generator with both names and Hazbin Hotel as the fandom." },
      { q: "Are these prompts safe for general fanfiction?", a: "Yes. All curated prompts focus on character comedy, banter, and emotional dynamics suitable for general audiences." },
      { q: "Can I also use this for Helluva Boss characters?", a: "Yes. Enter Helluva Boss characters and set Helluva Boss in the fandom field." },
    ],
  },
  {
    slug: "percy-jackson",
    name: "Percy Jackson",
    category: "books-tv",
    title: "Percy Jackson Headcanon Generator & Camp Half-Blood Ideas",
    description:
      "Generate Percy Jackson headcanons for Percy, Annabeth, Nico, and Camp Half-Blood cabins. Roll free demigod habits, quest downtime, and Percabeth prompts.",
    intro: [
      "Between world-ending prophecies, demigods still have to survive capture-the-flag rivalries, cabin inspections, and terrible road-trip snacks. Percy Jackson headcanons shine when mythic powers collide with teenage logic and summer-camp chaos.",
      "Try the free generator below for any PJO or Heroes of Olympus character, or check out our Percy Jackson character page.",
    ],
    angles: [
      { title: "Cabin rivalries & chores", body: "Turn dining pavilion rules, archery range bets, and cabin inspections into quick comedy scenes." },
      { title: "Quest road-trip habits", body: "Who navigates, who loses the drachmas, and who falls asleep first on the bus between monster attacks?" },
      { title: "Mortal world contrast", body: "Show demigods trying to act normal at a coffee shop or high school while still scanning every hallway for exits." },
    ],
    writingExamples: [
      { character: "Percy Jackson", body: "Percy automatically checks whether any diner sells blue pancakes or blue frosting, even when he swears he is ordering something practical.", scenario: "A highway diner stop halfway through a quest" },
      { character: "Annabeth Chase", body: "Annabeth critiques the structural flaws of almost every building she walks into, stopping mid-sentence only when Percy asks if the roof will actually collapse on them.", scenario: "Walking through a museum before a meeting" },
      { character: "Nico di Angelo", body: "Nico insists he prefers sitting at the edge of the campfire ring, yet always shows up early enough to claim the exact log with the warmest windblock.", scenario: "Campfire sing-along night at Camp Half-Blood" },
    ],
    sceneStarts: [
      "Two cabins tie during inspection and turn cleaning the canoe lake into an overly serious rematch.",
      "A quest runs out of mortal cash twenty miles from the next bus stop, forcing an absurd bargain.",
      "Someone accidentally triggers a minor prank left behind by the Hermes cabin weeks earlier.",
    ],
    faqs: [
      { q: "Does this cover Heroes of Olympus and Camp Jupiter characters?", a: "Yes. Enter any character from Percy Jackson, Heroes of Olympus, or Trials of Apollo." },
      { q: "Can I generate Percabeth or Solangelo ship headcanons?", a: "Yes. Use our free Ship Headcanon Generator with both character names and Percy Jackson as the fandom." },
      { q: "Can I roll headcanons for a demigod OC?", a: "Yes. Enter your demigod OC and include their godly parent in the setting field." },
    ],
  },
  {
    slug: "arcane",
    name: "Arcane",
    category: "books-tv",
    title: "Arcane Headcanon Generator & Piltover / Zaun Ideas",
    description:
      "Generate Arcane headcanons for Vi, Caitlyn, Jinx, Ekko, Jayce, and Viktor. Explore Piltover vs. Zaun contrasts, workshop habits, and CaitVi ship prompts.",
    intro: [
      "Arcane thrives on sharp visual contrasts: polished Piltover porcelain beside Zaun's hand-welded brass, quiet tea rooms beside loud workshops. Grounded Arcane headcanons turn those class and world differences into tiny character habits.",
      "Roll free Arcane prompts below or jump directly to our Jinx and CaitVi pages.",
    ],
    angles: [
      { title: "Workshop & tinkering habits", body: "Use half-built gadgets, grease-stained cuffs, and midnight lab notebooks to show obsession and care." },
      { title: "Piltover vs. Zaun friction", body: "Let small everyday differences—tea etiquette, street food, boots, or slang—carry emotional weight." },
      { title: "Quiet recovery scenes", body: "Focus on patched jackets, shared rooftops, and brief silences between intense city crises." },
    ],
    writingExamples: [
      { character: "Jinx", body: "Jinx paints tiny angry faces onto bolts that refuse to tighten properly and refuses to throw the bolt away once it has a name.", scenario: "Late night tinkering in a cluttered Zaun workshop" },
      { character: "Vi", body: "Vi tests the weight of every chair before sitting down and automatically picks the seat facing the doorway, even in Caitlyn's quietest study.", scenario: "Sharing a late breakfast in Piltover" },
      { character: "Caitlyn", body: "Caitlyn keeps her investigation boards spotless, except for one stubborn mug ring she never wipes off because Vi put the cup down while making her laugh.", scenario: "Reviewing case notes after midnight" },
    ],
    sceneStarts: [
      "A rainstorm over the bridge strands two characters in a cramped upper-city tea shop with nothing to do but talk.",
      "Someone borrows a precision tool from the workshop and returns it fixed in an unorthodox Zaunite way.",
      "A quiet rooftop watch turns into an argument over which side of the river makes better street noodles.",
    ],
    faqs: [
      { q: "Can I generate CaitVi or Timebomb ship headcanons?", a: "Yes. Enter both names in our Ship Headcanon Generator or visit our dedicated CaitVi page." },
      { q: "Are these prompts tied to Season 1 or Season 2?", a: "The curated ideas work across both seasons and Modern/Fix-it AUs. Specify your preferred timeline in the AI generator's Scene box." },
      { q: "Is this free to use without an account?", a: "Yes. Roll unlimited instant prompts and save PNG cards with zero login." },
    ],
  },
  {
    slug: "chainsaw-man",
    name: "Chainsaw Man",
    category: "anime",
    title: "Chainsaw Man Headcanon Generator & Public Safety Ideas",
    description:
      "Generate Chainsaw Man headcanons for Denji, Aki, Power, Asa, and Yoshida. Roll chaotic apartment life, grocery-budget comedy, and quiet shift downtime.",
    intro: [
      "Chainsaw Man jumps from terrifying devil fights straight into arguments over grocery receipts and who forgot to flush. The best CSM headcanons lean into deadpan everyday chaos and tiny moments of unexpected loyalty.",
      "Roll free Chainsaw Man headcanons below for any Public Safety or high school arc character.",
    ],
    angles: [
      { title: "Apartment & meal chaos", body: "Use cooking duties, stolen snacks, and cheap convenience-store runs to show reluctant domesticity." },
      { title: "After-shift exhaustion", body: "Let tired devil hunters bond over vending-machine coffee and blunt, unsentimental observations." },
      { title: "Small ordinary dreams", body: "Give characters tiny, fiercely protected goals like a good breakfast, a clean shirt, or one quiet Sunday." },
    ],
    writingExamples: [
      { character: "Denji", body: "Denji ranks every supermarket discount sticker like a treasure hunt and gets genuinely proud when he builds a feast for under five hundred yen.", scenario: "Late-evening grocery run after a long shift" },
      { character: "Aki Hayakawa", body: "Aki writes strict apartment rules on the fridge, then silently buys extra apples anyway whenever the house gets too quiet.", scenario: "Morning breakfast prep in the Hayakawa apartment" },
      { character: "Power", body: "Power declares any clean blanket in the apartment her royal property until Meowy chooses to nap on someone else's lap.", scenario: "A rainy afternoon stuck indoors with nothing to do" },
    ],
    sceneStarts: [
      "Someone accidentally spends the weekly grocery budget on a ridiculous convenience-store raffle.",
      "Two devil hunters wait out a delayed train at midnight sharing one lukewarm can of vending-machine corn soup.",
      "A routine apartment cleanup uncovers three months of hidden snack wrappers and an immediate blame game.",
    ],
    faqs: [
      { q: "Does this support Part 1 and Part 2 Chainsaw Man characters?", a: "Yes. Enter Denji, Aki, Power, Asa, Yoru, or any Part 2 cast member." },
      { q: "Can I write fix-it domestic AUs with this tool?", a: "Yes. Pick Fluff tone or try our Fluff Headcanon Generator for cozy apartment AUs." },
      { q: "Are the instant rolls free?", a: "Yes. Unlimited free rolls and PNG downloads require no login." },
    ],
  },
  {
    slug: "my-hero-academia",
    name: "My Hero Academia",
    category: "anime",
    title: "My Hero Academia Headcanon Generator & Class 1-A Dorm Ideas",
    description:
      "Generate My Hero Academia (MHA) headcanons for Class 1-A dorm chaos, Bakugo, Deku, Todoroki, and pro heroes. Free instant prompts and PNG cards.",
    intro: [
      "Heights Alliance dorm life is built for headcanons: midnight kitchen raids, study groups that dissolve into quirk debates, and loud hallway arguments that somehow end with everyone sharing dinner. Focus on small school routines and quiet hero habits.",
      "Roll instant MHA headcanons below or customize with any student, pro hero, or UA OC.",
    ],
    angles: [
      { title: "Dorm kitchen & curfew", body: "Use shared common rooms, cooking rotations, and late-night exam cramming to bring the whole class together." },
      { title: "Quirk-related everyday quirks", body: "Show tiny daily adjustments characters make because of their quirks—like special gloves, extra calories, or temperature habits." },
      { title: "Pro hero downtime", body: "Write agency paperwork, patrol coffee stops, and tired banter after the media cameras turn off." },
    ],
    writingExamples: [
      { character: "Bakugo Katsuki", body: "Bakugo refuses to admit he notices anyone's dietary habits, yet consistently makes a separate mild portion whenever someone is recovering from training.", scenario: "Dinner prep in the Class 1-A dorm kitchen" },
      { character: "Midoriya Izuku", body: "Izuku keeps a backup notebook exclusively for mundane quirk conveniences—like who can chill a soda fastest during summer camp.", scenario: "Quiet study session in the common room" },
      { character: "Todoroki Shoto", body: "Shoto takes every figure of speech completely literally for three full seconds before deciding whether his classmates are joking.", scenario: "Group chat confusion over weekend dorm plans" },
    ],
    sceneStarts: [
      "A dorm power outage during finals week turns the common room into an impromptu candlelight study camp.",
      "Two students argue over who controls the training gym playlist and end up compromising on an absurd throwback track.",
      "Someone tries to sneak back into the dorm kitchen at 2 AM and runs straight into three classmates with the exact same idea.",
    ],
    faqs: [
      { q: "Can I generate MHA ship headcanons like BakuDeku, TodoDeku, or KiriBaku?", a: "Yes. Use our Ship Headcanon Generator or Relationship mode with both names and My Hero Academia as the fandom." },
      { q: "Does it work for UA student OCs?", a: "Yes. Enter your OC name and mention their quirk or hero course class in the setting field." },
      { q: "Is login required?", a: "No. Instant rolls and PNG share card downloads are free without an account." },
    ],
  },
  {
    slug: "one-piece",
    name: "One Piece",
    category: "anime",
    title: "One Piece Headcanon Generator & Thousand Sunny Crew Ideas",
    description:
      "Generate One Piece headcanons for Luffy, Zoro, Nami, Sanji, Law, and the Straw Hat crew. Explore shipboard downtime, island stops, and free instant prompts.",
    intro: [
      "Between massive island arcs, the Straw Hat crew spends weeks sailing across open sea on the Thousand Sunny. Shipboard headcanons shine in those quiet stretches: galley raids, tangled fishing lines, repaired coats, and late-night crow's-nest watches.",
      "Roll instant One Piece headcanons below for any pirate crew, Marine, or Grand Line OC.",
    ],
    angles: [
      { title: "Life aboard the Sunny", body: "Use deck hammocks, Nami's tangerine grove, Usopp's workshop, and the midnight fridge lock for instant cast comedy." },
      { title: "Between islands", body: "Show how the crew prepares before landing or unwinds with ridiculous bets on calm seas." },
      { title: "Quiet loyalty on watch", body: "Late-night lookout shifts are ideal for soft, understated conversations between two crewmates." },
    ],
    writingExamples: [
      { character: "Roronoa Zoro", body: "Zoro claims he only naps on deck to stay alert for trouble, yet somehow always wakes up the exact minute Sanji sets fresh food on the galley table.", scenario: "A calm afternoon sailing between islands" },
      { character: "Nami", body: "Nami keeps a secret secondary ledger just to track how many times Luffy's 'harmless detours' accidentally cost them a week of supplies.", scenario: "Charting the next Grand Line route in the map room" },
      { character: "Trafalgar Law", body: "Law swears he regrets forming an alliance every morning, yet silently adjusts his own schedule so he does not miss the crew's loudest meals.", scenario: "Reluctant downtime aboard the Thousand Sunny" },
    ],
    sceneStarts: [
      "A calm week at sea turns a routine fishing contest into a ship-wide rivalry with completely invented rules.",
      "Someone tries to crack the lock on the galley fridge at 2 AM and discovers two crewmates already built an alarm trap.",
      "During a starry night watch, two crewmates trade quiet stories about islands they want to revisit someday.",
    ],
    faqs: [
      { q: "Can I generate headcanons for non-Straw Hat crews like Heart Pirates or Red Hair Pirates?", a: "Yes. Enter any One Piece character and crew context." },
      { q: "Does it work for One Piece ships like ZoSan or LuLaw?", a: "Yes. Switch to our free Ship Headcanon Generator for two-character pairing rolls." },
      { q: "Are the instant rolls unlimited?", a: "Yes. Roll and download PNG cards freely with no login." },
    ],
  },
  {
    slug: "bungou-stray-dogs",
    name: "Bungou Stray Dogs",
    category: "anime",
    title: "Bungou Stray Dogs Headcanon Generator & Agency Ideas",
    description:
      "Generate Bungou Stray Dogs (BSD) headcanons for Dazai, Chuuya, Atsushi, Ranpo, and Akutagawa. Roll free Armed Detective Agency and Port Mafia prompts.",
    intro: [
      "Bungou Stray Dogs pairs sharp literary mind games with absurd office procrastination. Great BSD headcanons balance razor-thin alliances and unspoken history against mundane Yokohama coffee runs, overdue reports, and petty rival banter.",
      "Roll free BSD headcanons below or explore our dedicated Dazai Osamu page.",
    ],
    angles: [
      { title: "Office vs. Mafia routines", body: "Contrast Cafe Uzumaki tabs and Kunikida's strict schedules with Port Mafia late-night errands." },
      { title: "Rival chemistry (Soukoku / Shin Soukoku)", body: "Let sharp insults hide effortless teamwork and memorized habits from years of fighting side by side." },
      { title: "Layered motives", body: "Give a playful gesture a quiet practical purpose underneath without spelling out the whole speech." },
    ],
    writingExamples: [
      { character: "Dazai Osamu", body: "Dazai hides his unfinished paperwork inside increasingly elaborate places in the office, purely to measure how long it takes Kunikida's eye to start twitching.", scenario: "A slow Thursday afternoon at the Armed Detective Agency" },
      { character: "Chuuya Nakahara", body: "Chuuya complains relentlessly about cleaning up other people's messes, yet always remembers which hat rack holds his favorite coat and keeps spare gloves for cold dock patrols.", scenario: "Late evening walk along the Yokohama waterfront" },
      { character: "Edogawa Ranpo", body: "Ranpo solves a mundane office mystery in three seconds flat, then refuses to reveal where the missing stapler is until someone buys him marble soda.", scenario: "Snack break downstairs at Cafe Uzumaki" },
    ],
    sceneStarts: [
      "Rain traps two rivals inside a tiny Yokohama bookstore where neither wants to admit they recognize the clerk.",
      "Kunikida discovers someone replaced two pages of the Agency schedule with a surprisingly accurate weather forecast.",
      "A quiet cup of coffee at Cafe Uzumaki turns into a subtle duel over who is paying the overdue tab.",
    ],
    faqs: [
      { q: "Can I generate Soukoku or Shin Soukoku headcanons?", a: "Yes. Enter both characters in our Ship Headcanon Generator or Relationship mode with Rivals or Romance selected." },
      { q: "Does it work for Decay of Angels and Guild characters?", a: "Yes. Enter any BSD character name with Bungou Stray Dogs as the fandom." },
      { q: "Can I save BSD headcanons as images?", a: "Yes. Click Save PNG Card to download a clean 4:5 card." },
    ],
  },
  {
    slug: "attack-on-titan",
    name: "Attack on Titan",
    category: "anime",
    title: "Attack on Titan Headcanon Generator & Scout Regiment Ideas",
    description:
      "Generate Attack on Titan (AoT) headcanons for Levi, Hange, Eren, Mikasa, and Armin. Explore barracks routines, tea habits, and quiet Scout Regiment scenes.",
    intro: [
      "In a world as relentless as Attack on Titan, small barracks routines carry enormous emotional weight. A shared pot of tea, a mended cloak, or a quiet argument over cleaning duty reminds readers what the Scouts are trying to protect.",
      "Try the free generator below or visit our dedicated Levi Ackerman character page.",
    ],
    angles: [
      { title: "Barracks & mess hall downtime", body: "Use laundry days, ration trades, and late-night lantern light to ground high-stakes characters." },
      { title: "Quiet care under pressure", body: "Show affection through checked gear straps, saved bread rolls, and unspoken watch rotations." },
      { title: "Modern / Post-canon AUs", body: "Drop the cast into peaceful tea shops or university campuses where their intense habits become dry comedy." },
    ],
    writingExamples: [
      { character: "Levi Ackerman", body: "Levi inspects every cup in the mess hall against the lamplight before pouring tea, yet quietly slides the warmest mug toward whichever cadet looks closest to collapsing.", scenario: "Quiet late-night cleanup in Scout headquarters" },
      { character: "Hange Zoe", body: "Hange forgets where they left their own dinner plate twice a week, yet can immediately locate one scribbled diagram buried under forty pages of field notes.", scenario: "Midnight research notes in the headquarters study" },
      { character: "Armin Arlert", body: "Armin folds small scrap maps into neat pockets whenever the squad stops to rest, sketching landmarks nobody else noticed on the road.", scenario: "Brief supply stop before an expedition" },
    ],
    sceneStarts: [
      "A thunderstorm cancels outdoor ODM drills, leaving the entire squad stuck indoors for Levi's unannounced cleaning inspection.",
      "Two cadets trade mess-hall rations over a whispered bet about who will finish their boots first.",
      "A quiet cup of tea at midnight turns into an honest conversation about what ordinary life might look like someday.",
    ],
    faqs: [
      { q: "Are these Attack on Titan headcanons safe for Modern AUs too?", a: "Yes. Try pairing this page with our free AU Prompt Generator for Coffee Shop or Modern AU Scout scenes." },
      { q: "Can I generate Eruri, Levihan, or Eremika headcanons?", a: "Yes. Use our Ship Headcanon Generator with both character names." },
      { q: "Do I need an account?", a: "No. Instant rolls and PNG downloads are free." },
    ],
  },
  {
    slug: "haikyuu",
    name: "Haikyuu!!",
    category: "anime",
    title: "Haikyuu!! Headcanon Generator & Volleyball Team Ideas",
    description:
      "Generate Haikyuu!! headcanons for Karasuno, Nekoma, Fukurodani, and Aoba Johsai. Roll free training camp chaos, bus-ride banter, and team ship prompts.",
    intro: [
      "Haikyuu!! is pure team chemistry: sweaty gym warmups, meat-bun stops at Sakanoshita, chaotic training camp dorms, and rivals texting trash talk at midnight. Great Haikyuu headcanons turn everyday practice habits into hilarious or heartwarming moments.",
      "Roll free Haikyuu!! headcanons below for any school, rival duo, or post-timeskip pro team.",
    ],
    angles: [
      { title: "Training camp chaos", body: "Use cafeteria lines, borrowed kneepads, and shared futon rooms to spark instant cross-school banter." },
      { title: "Walks home after practice", body: "Evening walks past vending machines and meat-bun shops are ideal for quiet character check-ins." },
      { title: "Post-timeskip adult life", body: "Contrast pro volleyball rivalries with group-chat chaos and reunion dinners." },
    ],
    writingExamples: [
      { character: "Kageyama Tobio", body: "Kageyama studies convenience-store milk cartons with the same fierce intensity he brings to match footage, and gets genuinely betrayed when his favorite brand sells out.", scenario: "Vending-machine stop after late gym practice" },
      { character: "Bokuto Kotaro", body: "Bokuto invents dramatic victory celebrations for mundane tasks like carrying three grocery bags up the stairs without dropping a single orange.", scenario: "Training camp supply run with Akaashi" },
      { character: "Oikawa Tooru", body: "Oikawa claims his stretching routine is purely athletic professionalism while secretly checking whether anyone is impressed by his flexibility.", scenario: "Pre-match warmups in a noisy tournament gym" },
    ],
    sceneStarts: [
      "A sudden downpour traps two rival schools under the same train-station awning after a practice match.",
      "Someone accidentally swaps gym jackets at training camp and finds three bizarre lucky charms in the pocket.",
      "A late-night study session before exams turns into an intense argument over the best convenience-store snack.",
    ],
    faqs: [
      { q: "Can I generate Haikyuu ship headcanons like KageHina, BokuAka, or IwaOi?", a: "Yes. Use our free Ship Headcanon Generator with both names and Haikyuu!! as the fandom." },
      { q: "Does it work for post-timeskip MSBY and Schweiden Adlers scenes?", a: "Yes. Add 'timeskip' or the pro team name to the fandom field." },
      { q: "Is this free without signing in?", a: "Yes. Unlimited rolls and PNG cards require no account." },
    ],
  },
  {
    slug: "blue-lock",
    name: "Blue Lock",
    category: "anime",
    title: "Blue Lock Headcanon Generator & Rivalry Ideas",
    description:
      "Generate Blue Lock headcanons for Isagi, Bachira, Rin, Nagi, Reo, and Kaiser. Roll free facility dorm banter, rival tension, and off-pitch character quirks.",
    intro: [
      "Inside the Blue Lock facility, giant egos still have to share dining halls, laundry rooms, and cramped dorm monitors. The funniest and sharpest Blue Lock headcanons catch intense strikers off guard during mundane off-pitch moments.",
      "Roll free Blue Lock headcanons below for solo strikers, rival pairs, or NEL team squads.",
    ],
    angles: [
      { title: "Off-pitch dorm life", body: "Show what happens when fierce pitch rivals argue over cafeteria side dishes, shower schedules, or video games." },
      { title: "Ego vs. everyday habits", body: "Give a ruthless striker one surprisingly petty or cozy off-field habit they refuse to explain." },
      { title: "Rival-partner tension", body: "Use film-review rooms and late-night stretching sessions for sharp, competitive dialogue." },
    ],
    writingExamples: [
      { character: "Isagi Yoichi", body: "Isagi mutters tactical adjustments under his breath even while navigating a crowded cafeteria line, then apologizes immediately when he realizes he bumped someone's tray.", scenario: "Lunch break between Blue Lock training blocks" },
      { character: "Nagi Seishiro", body: "Nagi treats walking across the facility as an unfair cardio test, yet somehow finds infinite energy to beat everyone at a mobile rhythm game.", scenario: "Downtime in the shared lounge after scrimmage" },
      { character: "Itoshi Rin", body: "Rin insists on solitary midnight stretching sessions, yet memorizes every teammate's exact timing habit just in case it becomes useful on the pitch.", scenario: "Late night in the quiet conditioning room" },
    ],
    sceneStarts: [
      "A dorm laundry mix-up leaves two fierce rivals wearing each other's oversized training shirts to breakfast.",
      "Two strikers stay late in the monitor room rewatching the same ten-second clip and arguing over who read the pass first.",
      "A rare afternoon off turns an innocent card game into a psychological war nobody is willing to lose.",
    ],
    faqs: [
      { q: "Can I generate Blue Lock rival or ship headcanons like NagiReo or KaiSagi?", a: "Yes. Use our Relationship or Ship Headcanon Generator with Rivals or Romance selected." },
      { q: "Does it work for Neo Egoist League characters?", a: "Yes. Enter any character from Blue Lock including Kaiser, Ness, Sae, or Barou." },
      { q: "Are PNG share cards free?", a: "Yes. Click Save PNG Card under any prompt to export instantly." },
    ],
  },
  {
    slug: "resident-evil",
    name: "Resident Evil",
    category: "games",
    title: "Resident Evil Headcanon Generator & Squad Downtime Ideas",
    description:
      "Generate Resident Evil headcanons for Leon Kennedy, Claire, Ada, Chris, and Jill. Roll free off-duty habits, dry survivor humor, and mission debrief prompts.",
    intro: [
      "Resident Evil characters survive impossible nights and then somehow have to show up for normal paperwork, bad airport coffee, and quiet recovery days. The best RE headcanons mix dry survivor humor with hyper-vigilant everyday habits.",
      "Roll free Resident Evil prompts below or visit our Leon S. Kennedy character page.",
    ],
    angles: [
      { title: "Off-duty hyper-vigilance", body: "Show survivors checking locked doors, stockpiling weird herbs, or sitting with their backs to the wall at ordinary diners." },
      { title: "Deadpan mission debriefs", body: "Turn ridiculous survival moments into dry one-liners and chaotic paperwork excuses." },
      { title: "Old-friend check-ins", body: "Short texts, borrowed jackets, and quiet diner stops carry years of shared history." },
    ],
    writingExamples: [
      { character: "Leon S. Kennedy", body: "Leon delivers terrible one-liners during life-threatening crises because silence makes him think too hard about how little sleep he has had since Raccoon City.", scenario: "Post-mission debrief over terrible break-room coffee" },
      { character: "Claire Redfield", body: "Claire keeps a ridiculously overstocked first-aid kit in her motorcycle saddlebag and treats a scraped knuckle like a mandatory pit stop.", scenario: "Stopping at a roadside diner after a long ride" },
      { character: "Ada Wong", body: "Ada leaves impossibly neat, cryptic favors behind and genuinely enjoys imagining the exact five-second pause before Leon realizes she was there.", scenario: "Finding an unexpected spare key left on a hotel desk" },
    ],
    sceneStarts: [
      "Two survivors meet for a quiet coffee between assignments and spend five minutes silently sizing up every exit in the cafe.",
      "Someone tries to explain a completely absurd mission expense report to a bewildered bureaucrat.",
      "A stormy night knocks out the power at a safe house, leaving the team stuck playing cards by flashlight.",
    ],
    faqs: [
      { q: "Can I generate headcanons for Resident Evil Village or RE4 Remake?", a: "Yes. Enter any RE character from RE2, RE4, RE7, or Village with Resident Evil as the fandom." },
      { q: "Can I generate Aeon, Cleon, or Jill/Chris ship prompts?", a: "Yes. Switch to our free Ship Headcanon Generator with both character names." },
      { q: "Is login required?", a: "No. Instant rolls and PNG downloads are completely free." },
    ],
  },
  {
    slug: "undertale",
    name: "Undertale",
    category: "games",
    title: "Undertale Headcanon Generator & Underground Ideas",
    description:
      "Generate Undertale headcanons for Sans, Papyrus, Undyne, Alphys, Toriel, and Frisk. Roll free post-pacifist slice-of-life, Grillby's banter, and AU prompts.",
    intro: [
      "Undertale blends goofy puns with deeply sincere friendships. Whether you write Post-Pacifist surface life, Grillby's regulars, or Undertale AUs, the best headcanons keep the comedy warm and let small habits carry quiet emotional depth.",
      "Roll free Undertale headcanons below or explore our dedicated Sans character page.",
    ],
    angles: [
      { title: "Surface life adjustments", body: "Show monsters figuring out ordinary surface errands—grocery carts, traffic lights, or beach trips—with enthusiastic confusion." },
      { title: "Grillby's & Snowdin habits", body: "Use overdue tabs, terrible puns, and ambitious spaghetti experiments for instant cast charm." },
      { title: "Quiet kindness under jokes", body: "Let a goofy character reveal genuine care through one small, understated favor." },
    ],
    writingExamples: [
      { character: "Sans", body: "Sans claims he only takes shortcuts to avoid walking, yet always shows up at the exact moment Papyrus needs an audience for a new puzzle.", scenario: "Afternoon break at Grillby's in Snowdin" },
      { character: "Papyrus", body: "Papyrus labels every kitchen spice jar in enthusiastic block letters and insists that enthusiasm counts as a measurable cooking ingredient.", scenario: "Preparing dinner for surface-world neighbors" },
      { character: "Undyne", body: "Undyne turns ordinary surface hobbies like gardening or bike repair into full-volume training montages before calmly apologizing to the startled neighbors.", scenario: "A loud Saturday morning on the surface" },
    ],
    sceneStarts: [
      "Papyrus hosts a neighborhood potluck on the surface, and everyone quietly teams up to make sure the kitchen survives.",
      "A rainy afternoon at Grillby's turns into an escalating pun battle with zero survivors.",
      "Someone discovers an old Underground keepsake packed at the bottom of a moving box.",
    ],
    faqs: [
      { q: "Can I use this for Undertale AUs too?", a: "Yes. Enter your AU name in the fandom field or combine this with our free AU Prompt Generator." },
      { q: "Are Deltarune characters supported too?", a: "Yes—we also have a dedicated Deltarune Headcanon Generator hub." },
      { q: "Is the generator free?", a: "Yes. Unlimited browser rolls and PNG exports require no sign-in." },
    ],
  },
  {
    slug: "deltarune",
    name: "Deltarune",
    category: "games",
    title: "Deltarune Headcanon Generator & Fun Gang Ideas",
    description:
      "Generate Deltarune headcanons for Kris, Susie, Ralsei, Noelle, and Spamton. Roll free Hometown school banter, Dark World camp quirks, and ship prompts.",
    intro: [
      "Deltarune thrives on awkward teenage loyalty in Hometown colliding with surreal Dark World adventures. Great Deltarune headcanons capture Kris's deadpan pranks, Susie's reluctant softness, and Ralsei's overly earnest hospitality.",
      "Roll free Deltarune headcanons below for any Lightner or Darkner character.",
    ],
    angles: [
      { title: "Hometown afternoon errands", body: "Use QC's Diner, the library computer lab, and walks home from school for grounded Light World comedy." },
      { title: "Castle Town routines", body: "Show the Fun Gang decorating rooms, taste-testing cakes, and arguing over ridiculous team names." },
      { title: "Unspoken loyalty", body: "Let quiet characters express trust through shared snacks, traded jackets, or sitting together without talking." },
    ],
    writingExamples: [
      { character: "Susie", body: "Susie acts deeply offended whenever anyone suggests she cares about Castle Town, then immediately threatens anyone who smudges the chalk drawing on the wall.", scenario: "Hanging out in Castle Town after class" },
      { character: "Kris", body: "Kris performs absurdly elaborate deadpan pranks with zero change in facial expression, waiting quietly just to see who breaks first.", scenario: "Walking through Hometown after school" },
      { character: "Ralsei", body: "Ralsei keeps a tiny notebook of everyone's favorite tea flavors and gets flustered whenever Susie insists he actually sit down and drink a cup himself.", scenario: "Tea break in Castle Town" },
    ],
    sceneStarts: [
      "After school, the group splits a single plate of diner pancakes and argues fiercely over who deserves the last bite.",
      "Ralsei unveils a brand-new room decoration in Castle Town that is way too tidy to survive five minutes around Susie.",
      "A rainy afternoon traps Kris, Susie, and Noelle in the library working on a group project nobody prepared for.",
    ],
    faqs: [
      { q: "Can I generate Suselle, Krusie, or Kralsei headcanons?", a: "Yes. Use our Ship Headcanon Generator with both character names and Deltarune as the fandom." },
      { q: "Does it work for Darkners like Lancer, Rouxls, or Spamton?", a: "Yes. Enter any Lightner or Darkner name." },
      { q: "Is login required?", a: "No. Instant rolls and PNG share cards are free." },
    ],
  },
  {
    slug: "sonic-the-hedgehog",
    name: "Sonic the Hedgehog",
    category: "games",
    title: "Sonic the Hedgehog Headcanon Generator & Team Ideas",
    description:
      "Generate Sonic headcanons for Sonic, Shadow, Tails, Knuckles, Amy, and Silver. Roll free workshop banter, rival races, and cozy downtime prompts.",
    intro: [
      "When they are not outrunning giant robots, Sonic's cast has fantastic slice-of-life chemistry: Tails's cluttered plane workshop, Knuckles's deadpan literalism, and Shadow pretending he definitely did not show up just to check on everyone.",
      "Roll free Sonic headcanons below or explore our dedicated Shadow the Hedgehog page.",
    ],
    angles: [
      { title: "Workshop & travel downtime", body: "Use Tails's garage, road trips, and chili-dog pit stops to bring rivals and friends into the same room." },
      { title: "Friendly rivalries", body: "Turn ordinary errands—grocery runs, card games, or shortcut routes—into high-speed ego contests." },
      { title: "Quiet loyalty", body: "Show stoic rivals like Shadow or Knuckles helping out in blunt, practical ways without speeches." },
    ],
    writingExamples: [
      { character: "Sonic", body: "Sonic claims he cannot sit still for five minutes, yet somehow stays completely patient whenever Tails is explaining a new plane modification.", scenario: "Afternoon tune-up in Tails's workshop" },
      { character: "Shadow the Hedgehog", body: "Shadow insists he does not attend group hangouts, yet quietly drops off a missing part or coffee before vanishing out the back door.", scenario: "Unexpected drop-in after a joint mission" },
      { character: "Knuckles", body: "Knuckles treats basic board games with the strategic gravity of defending the Master Emerald and refuses to accept house rules.", scenario: "Rainy afternoon game night" },
    ],
    sceneStarts: [
      "A friendly race to the chili-dog stand gets derailed when two rivals argue over whether taking a rooftop counts as cheating.",
      "Rain forces everyone into Tails's workshop, where nobody can resist touching the one unfinished gadget marked 'do not touch.'",
      "Shadow gets roped into watching the team's supplies for ten minutes and accidentally organizes everything better than anyone else.",
    ],
    faqs: [
      { q: "Does this support IDW comics, Sonic Prime, and Sonic Movie characters?", a: "Yes. Enter any character from the games, IDW comics, movies, or animated series." },
      { q: "Can I generate Sonadow, Sonamy, or Silvaze ship prompts?", a: "Yes. Switch to our free Ship Headcanon Generator with both character names." },
      { q: "Is this free to use?", a: "Yes. Unlimited free browser rolls and PNG downloads." },
    ],
  },
  {
    slug: "persona-5",
    name: "Persona 5",
    category: "games",
    title: "Persona 5 Headcanon Generator & Phantom Thieves Ideas",
    description:
      "Generate Persona 5 headcanons for Joker, Ryuji, Ann, Makoto, Yusuke, Futaba, and Akechi. Roll free Cafe Leblanc routines, group-chat chaos, and confidant prompts.",
    intro: [
      "Half the magic of Persona 5 happens upstairs at Cafe Leblanc: curry simmering downstairs, group chats blowing up at midnight, and exhausted teenagers trying to pass math exams between Metaverse heists.",
      "Roll free Persona 5 headcanons below for any Phantom Thief, confidant, or Persona OC.",
    ],
    angles: [
      { title: "Cafe Leblanc evenings", body: "Use rainy Tokyo nights, Sojiro's coffee lessons, and attic study sessions for cozy cast interactions." },
      { title: "Phantom Thieves group chat", body: "Contrast Makoto's organized reminders with Ryuji's caps-lock panic and Yusuke's dramatic metaphors." },
      { title: "Post-heist decompression", body: "Show the team celebrating with cheap ramen or arguing over arcade prizes." },
    ],
    writingExamples: [
      { character: "Ren Amamiya (Joker)", body: "Joker learns how to adjust Sojiro's coffee grind by mood—stronger for Makoto's exam cramming, sweeter for Ann's post-shoot visits—without ever announcing it.", scenario: "Rainy evening upstairs at Cafe Leblanc" },
      { character: "Yusuke Kitagawa", body: "Yusuke accidentally turns a routine convenience-store snack run into a twenty-minute lecture on packaging composition while forgetting to buy actual dinner.", scenario: "Walking through Shibuya after a meeting" },
      { character: "Goro Akechi", body: "Akechi critiques cafe pancakes with suspiciously thorough precision while insisting he only stopped by for quiet research.", scenario: "An unexpected shared booth at a quiet Tokyo diner" },
    ],
    sceneStarts: [
      "A sudden Tokyo downpour traps half the Phantom Thieves inside Leblanc right before closing time.",
      "Someone accidentally sends a wildly dramatic Metaverse message into the regular school group chat.",
      "Two rivals end up reaching for the last table at the same quiet jazz cafe and refuse to leave first.",
    ],
    faqs: [
      { q: "Does this work for Persona 5 Royal, Strikers, and Persona 3/4 too?", a: "Yes. Enter any Persona cast member and adjust the fandom field to Persona 3, 4, or 5 Royal." },
      { q: "Can I generate Shuake, ShuAnn, or ShuMako ship headcanons?", a: "Yes. Use our Ship Headcanon Generator with both names." },
      { q: "Are PNG share cards free?", a: "Yes. Download 4:5 PNG cards with zero login." },
    ],
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    category: "games",
    title: "Call of Duty (TF141) Headcanon Generator & Base Ideas",
    description:
      "Generate Call of Duty Task Force 141 headcanons for Ghost, Soap, Price, and Gaz. Roll free barracks banter, quiet downtime, and team dynamics prompts.",
    intro: [
      "Task Force 141 fanfiction thrives on the contrast between high-pressure missions and dry, sarcastic base downtime: terrible barracks tea, radio banter, patched gear, and unspoken loyalty between teammates who rarely say feelings aloud.",
      "Roll free TF141 headcanons below or explore our dedicated Ghost (Simon Riley) character page.",
    ],
    angles: [
      { title: "Barracks & mess-hall banter", body: "Use bad base coffee, card games, and equipment checks to show easy squad trust." },
      { title: "Quiet loyalty without speeches", body: "Let gruff characters show care through an extra ration, a shared watch, or a dry joke." },
      { title: "Post-op decompression", body: "Show how each squad member unwinds once the gear comes off and the rain starts outside." },
    ],
    writingExamples: [
      { character: "Simon 'Ghost' Riley", body: "Ghost claims he hates noisy rooms, yet always ends up leaning in the exact corner of the rec room where he can hear Soap's terrible jokes without admitting he is listening.", scenario: "Quiet rainstorm downtime at base" },
      { character: "Johnny 'Soap' MacTavish", body: "Soap sketches tiny caricatures of squad members on the margins of dry briefing notes and quietly slides them across the table to break the tension.", scenario: "Waiting for a delayed transport flight" },
      { character: "John Price", body: "Price knows immediately when one of his squad has not slept in forty-eight hours and invents a trivial paperwork errand just to keep them off the cold night patrol.", scenario: "Late evening in the base office" },
    ],
    sceneStarts: [
      "A grounded transport flight strands the entire squad in a tiny hangar with one battered kettle and a missing deck of cards.",
      "Someone silently fixes a teammate's frayed pack strap before dawn and denies touching it at breakfast.",
      "A deadpan radio exchange during a slow stakeout turns into an absurd twenty-minute debate over tea vs. coffee.",
    ],
    faqs: [
      { q: "Can I generate GhostSoap or TF141 found-family headcanons?", a: "Yes. Use Relationship mode or our free Ship Headcanon Generator with Ghost and Soap (or any pair)." },
      { q: "Does it work for Modern Warfare OCs?", a: "Yes. Enter your OC's callsign and set Task Force 141 in the fandom field." },
      { q: "Is this free without an account?", a: "Yes. Unlimited free browser rolls and PNG exports require no login." },
    ],
  },
  {
    slug: "acotar",
    name: "ACOTAR",
    category: "books-tv",
    title: "ACOTAR Headcanon Generator & Night Court Ideas",
    description:
      "Generate A Court of Thorns and Roses (ACOTAR) headcanons for Feyre, Rhysand, Cassian, Nesta, Azriel, and the Inner Circle. Free instant BookTok prompts.",
    intro: [
      "From snowy snowball fights in Velaris to quiet rooftop talks above the House of Wind, ACOTAR headcanons shine when centuries-old fae drop their court masks and argue like an unruly found family.",
      "Roll free ACOTAR headcanons below for any Inner Circle character, ship, or Prythian OC.",
    ],
    angles: [
      { title: "Velaris & House of Wind downtime", body: "Use shared dinners, training-ring bets, and quiet library hours to build character warmth." },
      { title: "Court mask vs. family banter", body: "Contrast intimidating High Lord reputations with petty sibling teasing behind closed doors." },
      { title: "Slow-burn tension", body: "Use training sessions, balcony watches, and unspoken favors to create BookTok-worthy romantic beats." },
    ],
    writingExamples: [
      { character: "Azriel", body: "Azriel memorizes the exact tea or wine everyone in the House of Wind prefers and leaves quiet refills near the window before anyone notices he stepped inside.", scenario: "Late-night watch on the House of Wind balcony" },
      { character: "Nesta Archeron", body: "Nesta guards her favorite reading corner with icy precision, yet secretly leaves a bookmark in novels she thinks someone else might quietly need.", scenario: "Quiet afternoon in the House of Wind library" },
      { character: "Cassian", body: "Cassian turns even unpacking market crates in Velaris into an unnecessary lifting contest and immediately regrets it when everyone starts placing bets.", scenario: "Supply day in Velaris before a family dinner" },
    ],
    sceneStarts: [
      "A surprise snowstorm traps the Inner Circle inside the townhouse, turning a routine dinner into an escalating game of dares.",
      "Someone leaves an unsigned note inside a library book, sparking a week-long mystery across Velaris.",
      "Two stubborn characters refuse to end a training spar until the sun goes down and dinner gets cold.",
    ],
    faqs: [
      { q: "Does this work for Fourth Wing and other BookTok fantasy series too?", a: "Yes. Enter any romantasy character and replace the fandom field with Fourth Wing, Crescent City, or Throne of Glass." },
      { q: "Can I generate Feysand, Nessian, or Elriel/Gwynriel prompts?", a: "Yes. Use our Ship Headcanon Generator with both character names." },
      { q: "Are PNG cards free for BookTok and Pinterest?", a: "Yes. Click Save PNG Card under any prompt to export a 4:5 card." },
    ],
  },
  {
    slug: "stranger-things",
    name: "Stranger Things",
    category: "books-tv",
    title: "Stranger Things Headcanon Generator & Hawkins Ideas",
    description:
      "Generate Stranger Things headcanons for Steve, Eddie, Robin, Dustin, Eleven, and the Hawkins crew. Free instant 80s slice-of-life and ship prompts.",
    intro: [
      "Between Upside Down emergencies, Hawkins kids still work dead-end video-store shifts, argue over D&D campaigns, and trade cassette tapes in parked cars. Stranger Things headcanons work best when 1980s nostalgia meets fierce found-family loyalty.",
      "Roll free Stranger Things headcanons below for any Hawkins character, ship, or 80s OC.",
    ],
    angles: [
      { title: "Family Video & after-school shifts", body: "Use slow weekday shifts, rewinding tapes, and snack-aisle debates for effortless banter." },
      { title: "80s mixtapes & car rides", body: "Argue over cassette decks, late-night diner fries, and who gets shotgun in the car." },
      { title: "Quiet protective habits", body: "Show older characters checking in on the younger kids without making a sentimental speech." },
    ],
    writingExamples: [
      { character: "Steve Harrington", body: "Steve keeps a spare sweatshirt, three flashlights, and half a box of bandages in his trunk just in case the kids call him at midnight again.", scenario: "Closing shift outside Family Video" },
      { character: "Robin Buckley", body: "Robin reorganizes the Family Video recommendation shelf by absurdly specific personal moods and tracks whether customers actually rent her picks.", scenario: "A slow rainy Tuesday behind the video-store counter" },
      { character: "Eddie Munson", body: "Eddie spends three hours agonizing over the track order of a homemade mixtape, then tosses it across the table claiming he just threw random songs together.", scenario: "Prep night before a Hellfire Club session" },
    ],
    sceneStarts: [
      "A thunderstorm knocks out the lights during a late Family Video shift, turning closing duties into a chaotic movie-trivia bet.",
      "Someone borrows a car and returns it with a completely inexplicable cassette stuck in the tape deck.",
      "A Hellfire Club campaign night gets derailed for forty minutes over whether a ridiculous plan counts as legal.",
    ],
    faqs: [
      { q: "Can I generate Steddie, Byler, Lumax, or Jancy headcanons?", a: "Yes. Use our free Ship Headcanon Generator with both names and Stranger Things as the fandom." },
      { q: "Does it work for Hellfire Club D&D crossovers?", a: "Yes—check out our free D&D Character Headcanon Generator too." },
      { q: "Is this free with no login?", a: "Yes. Unlimited instant rolls and PNG share cards." },
    ],
  },
];
