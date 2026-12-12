export interface CharacterHeadcanonEntry {
  id: string;
  characterName: string;
  workName: string;
  fandomSlug: string;
  characterSlug: string;
  shareUrl: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  content: string;
  whyItFits: string[];
  moreIdeas: string[];
  sceneIdeas: string[];
  writerNotes: string[];
  prompts: string[];
  faqs: { q: string; a: string }[];
  isShip?: boolean;
  secondCharacter?: string;
}

interface CharacterSeed {
  id: string;
  characterName: string;
  secondCharacter?: string;
  workName: string;
  fandomSlug: string;
  characterSlug: string;
  titleHook: string;
  summary: string;
  flagship: string;
  why: [string, string, string];
  ideas: [string, string, string, string, string, string];
  scenes: [string, string, string];
  notes: [string, string, string];
  prompts: [string, string, string];
}

function buildCharacterEntry(seed: CharacterSeed): CharacterHeadcanonEntry {
  const shareUrl = `/fandom/${seed.fandomSlug}/${seed.characterSlug}`;
  const isShip = Boolean(seed.secondCharacter);
  const label = seed.characterName;
  const metaTitle = `${label} Headcanons: ${seed.titleHook} (${seed.workName})`;
  const metaDescription = `Read ${label} headcanons for ${seed.workName} fanfiction and roleplay. Explore original ${isShip ? "ship dynamics" : "character habits"}, scene starters, writing prompts, and a free instant generator.`;

  return {
    id: seed.id,
    characterName: seed.characterName,
    secondCharacter: seed.secondCharacter,
    workName: seed.workName,
    fandomSlug: seed.fandomSlug,
    characterSlug: seed.characterSlug,
    shareUrl,
    isShip,
    metaTitle: metaTitle.length <= 68 ? metaTitle : `${label} Headcanons: ${seed.titleHook}`,
    metaDescription: metaDescription.slice(0, 160),
    summary: seed.summary,
    content: seed.flagship,
    whyItFits: seed.why,
    moreIdeas: seed.ideas,
    sceneIdeas: seed.scenes,
    writerNotes: seed.notes,
    prompts: seed.prompts,
    faqs: [
      {
        q: `Are these ${label} headcanons official canon?`,
        a: `No. Every habit and scene starter on this page is an original fan-writing idea built around ${label}'s personality in ${seed.workName}, not official lore.`,
      },
      {
        q: `Can I generate more custom ${label} headcanons for free?`,
        a: `Yes. Use the free instant generator on this page to roll unlimited ${label} ideas and export 4:5 PNG share cards, or open the AI generator for five custom fandom-aware results.`,
      },
      {
        q: `What tones work best when writing ${label}?`,
        a: `Start with one ordinary situation—a quiet break, a minor inconvenience, or an unexpected favor—so ${label}'s voice carries the scene naturally.`,
      },
    ],
  };
}

const CHARACTER_SEEDS: readonly CharacterSeed[] = [
  {
    id: "astarion-bg3",
    characterName: "Astarion",
    workName: "Baldur's Gate 3",
    fandomSlug: "baldurs-gate-3",
    characterSlug: "astarion",
    titleHook: "Funny, Soft & Campfire Ideas",
    summary: "Astarion hides guarded vulnerability behind sharp theater and immaculate taste. These Baldur's Gate 3 headcanons turn camp routines into dry comedy and quiet trust.",
    flagship: "Astarion insists he only inspects camp supplies to make sure nobody packs anything tacky, yet quietly swaps a companion's frayed blanket for the warmest wool one before Act 2's chill hits.",
    why: [
      "Keeps his theatrical vanity intact while letting genuine care slip out through practical stealth.",
      "Fits naturally into long-rest camp scenes without rushing his trust arc.",
      "Gives companions an easy opening to tease him—or let him pretend he did nothing.",
    ],
    ideas: [
      "He rates every tavern's glassware out loud, even when he has zero intention of drinking what is inside.",
      "He repairs small tears in his own doublet with surprisingly neat stitches and gets annoyed if anyone compliments his sewing.",
      "He memorizes the exact footsteps of every party member at camp so nobody ever genuinely startles him.",
      "He borrows Gale's mirror polish once, denies it completely, and leaves an unusually nice bottle of wine beside Gale's tent as silent payment.",
      "He pretends to despise camp pets while discreetly making sure Scratch never sleeps on damp ground.",
      "He turns minor loot negotiations into dramatic performances purely to distract the party after brutal fights.",
    ],
    scenes: [
      "During a rainy long rest, Tav catches Astarion meticulously cleaning mud off someone else's boots and hears a completely unconvincing excuse.",
      "At a Baldur's Gate market stall, Astarion haggles ruthlessly over silk ribbons while pretending it is a vital tactical disguise.",
      "Late on night watch, Astarion drops the sarcasm for one quiet minute when a companion asks what kind of house he would actually want.",
    ],
    notes: [
      "Let his humor stay crisp and slightly vain even in soft scenes.",
      "Show trust through small physical actions—sharing space, guarding sleep, returning an item—rather than sudden speeches.",
      "Keep Act 1 skepticism distinct from Act 3 loyalty.",
    ],
    prompts: [
      "Write Astarion defending a completely impractical luxury item he looted from a goblin camp.",
      "Let another companion notice he always chooses the camp spot with the best view of every approach.",
      "Write a post-canon morning where Astarion realizes he no longer has to check whether a door is locked from the outside.",
    ],
  },
  {
    id: "shadowheart-bg3",
    characterName: "Shadowheart",
    workName: "Baldur's Gate 3",
    fandomSlug: "baldurs-gate-3",
    characterSlug: "shadowheart",
    titleHook: "Soft, Camp & Quiet Trust Ideas",
    summary: "Shadowheart balances guarded dry wit with fierce quiet devotion once she lowers her wall. These BG3 headcanons focus on camp watches, animals, and gentle domestic moments.",
    flagship: "Shadowheart claims she keeps extra dried herbs and bandages purely out of clerical discipline, yet secretly tracks which companion forgets to drink water after long marches.",
    why: [
      "Connects her practical healer instincts to subtle emotional care.",
      "Preserves her dry humor and guarded boundaries in early acts.",
      "Scales smoothly from Act 1 camp friction to cozy post-game farm scenes.",
    ],
    ideas: [
      "She keeps a tiny pressed night orchid tucked inside her prayer notes long before she can explain why the color comforts her.",
      "She talks softly to Scratch and the owlbear cub when she thinks the rest of camp is asleep, instantly switching back to deadpan sarcasm if a twig snaps.",
      "She has an unspoken truce with Gale over camp wine pairings, though she insists her palate is far superior.",
      "She checks everyone's armor buckles during short rests with the brisk efficiency of someone pretending not to worry.",
      "She secretly enjoys terrible tavern ballads as long as nobody catches her tapping her boot to the chorus.",
      "In post-canon peace, she discovers she is fiercely competitive about growing the best garden herbs in the neighborhood.",
    ],
    scenes: [
      "After a rough skirmish, Shadowheart heals a minor scrape while lecturing Tav about recklessness in a voice that is far softer than her words.",
      "Rain forces the party to share one cramped tavern room, and Shadowheart calmly claims the chair by the hearth before anyone else notices the draft.",
      "A quiet morning on a post-canon farm starts with Shadowheart trying to convince a stubborn stray animal that it already lives there.",
    ],
    notes: [
      "Keep her voice composed, observant, and dryly funny.",
      "Let small sensory details—flowers, wine, rain, warm bandages—carry her emotional arc.",
      "Avoid making her overly passive; she always has an opinion on the plan.",
    ],
    prompts: [
      "Write Shadowheart getting caught sneaking extra scraps to the owlbear cub.",
      "Let her and Lae'zel find one mundane camp chore they surprisingly agree on.",
      "Write a quiet evening where Shadowheart chooses a brand-new favorite memory on purpose.",
    ],
  },
  {
    id: "gale-bg3",
    characterName: "Gale",
    workName: "Baldur's Gate 3",
    fandomSlug: "baldurs-gate-3",
    characterSlug: "gale",
    titleHook: "Cozy, Funny & Wizard Camp Ideas",
    summary: "Gale brings Waterdhavian warmth, terrible puns, and serious cooking pride to every chaotic adventuring camp. These BG3 headcanons celebrate his gentle nerd energy and hidden insecurities.",
    flagship: "Gale treats cooking over a muddy camp fire like hosting a Waterdeep salon, politely forbidding anyone from tasting the stew until he finishes delivering a two-minute preface on the herbs.",
    why: [
      "Matches his eloquent voice and genuine desire to make camp feel civilized.",
      "Creates instant comedic friction with impatient party members.",
      "Hides a softer motive: feeding people makes him feel useful beyond dangerous magic.",
    ],
    ideas: [
      "He carries at least three backup books wrapped in oilcloth and looks personally wounded whenever rain gets near his pack.",
      "He talks to Tara in full, polite correspondence even in his head, rehearsing how she would roast the party's latest reckless plan.",
      "He automatically corrects minor mispronunciations of arcane terms, then immediately apologizes and offers a simpler metaphor.",
      "He keeps a neat mental list of every companion's favorite comfort meal so he can surprise them after brutal dungeon delves.",
      "He loses track of time while explaining a fascinating spell theory and accidentally lets his own tea go completely cold.",
      "He secretly loves terrible dad jokes and looks absurdly proud whenever he makes Astarion or Lae'zel groan.",
    ],
    scenes: [
      "Gale tries to teach a completely uninterested companion how to dice camp vegetables properly and accidentally starts a philosophical debate.",
      "A late-night star-gazing break turns quiet when Gale admits how much he missed simply having friends around a table.",
      "Back in Waterdeep, Gale tries to show off his library tower while frantically hiding three stacks of overdue notes from Tara.",
    ],
    notes: [
      "Give his dialogue rhythmic, slightly formal charm without making it unreadable.",
      "Pair his humor with a quiet fear of being a burden so soft scenes land hard.",
      "Let cooking, books, and cats ground his grand wizard side.",
    ],
    prompts: [
      "Write Gale trying to rescue camp dinner after Karlach or Astarion 'helped' season the pot.",
      "Write a rainy afternoon in his Waterdeep tower where a minor spell backfires comically.",
      "Let a companion return the favor and cook an awful—yet sincere—meal for Gale.",
    ],
  },
  {
    id: "geto-suguru-jjk",
    characterName: "Geto Suguru",
    workName: "Jujutsu Kaisen",
    fandomSlug: "jujutsu-kaisen",
    characterSlug: "geto-suguru",
    titleHook: "Hidden Inventory, Soft & Angst Ideas",
    summary: "Geto Suguru carries calm manners, sharp observation, and heavy unspoken exhaustion. These JJK headcanons work for Hidden Inventory student days, fix-it AUs, and quiet character studies.",
    flagship: "During Jujutsu High years, Suguru always remembers to pack spare coins for the station vending machines because he knows Satoru will show up claiming he forgot his wallet again.",
    why: [
      "Grounds his caretaker role in an ordinary teenage habit.",
      "Highlights the contrast between his composed patience and Gojo's chaos.",
      "Adds quiet emotional weight when viewed alongside later arcs or fix-it AUs.",
    ],
    ideas: [
      "He keeps his hair tie looped around his wrist during morning training and redoes his bun neatly whenever a conversation gets tense.",
      "He buys strong mints or citrus candies after tough missions purely to clear the lingering taste without explaining why.",
      "He quietly reads the dullest mission briefs twice so Shoko and Satoru can skip straight to the part that actually matters.",
      "He has unexpectedly tidy handwriting on official reports and leaves tiny sarcastic annotations only his classmates catch.",
      "He enjoys quiet early-morning walks before Tokyo wakes up because nobody expects anything from him at 5 AM.",
      "In a fix-it AU, he becomes the teacher who remembers which student skips lunch and leaves an extra bento on their desk without a lecture.",
    ],
    scenes: [
      "After an exhausting summer mission, Suguru and Satoru sit on convenience-store steps arguing over popsicles while neither admits how tired they are.",
      "Shoko notices Suguru pouring a second cup of tea he never drinks and quietly asks when he last took a full day off.",
      "In a gentle modern AU, Suguru runs a calm neighborhood tea shop where one regular refuses to stop rearranging the counter coasters.",
    ],
    notes: [
      "Keep his voice polite, measured, and slightly wry.",
      "Let physical habits—fixing his hair, pouring tea, carrying extra supplies—show strain before dialogue does.",
      "Anchor the timeline clearly: Hidden Inventory student vs. later arcs vs. fix-it AU.",
    ],
    prompts: [
      "Write a rainy afternoon at Jujutsu High where Suguru tries to stop a ridiculous bet between Gojo and Haibara.",
      "Write a quiet fix-it scene where someone notices his exhaustion early and refuses to let him shoulder it alone.",
      "Write a Hidden Inventory summer road trip where an ordinary detour becomes their favorite memory.",
    ],
  },
  {
    id: "megumi-fushiguro-jjk",
    characterName: "Megumi Fushiguro",
    workName: "Jujutsu Kaisen",
    fandomSlug: "jujutsu-kaisen",
    characterSlug: "megumi-fushiguro",
    titleHook: "Dorm, Dry Humor & Soft Ideas",
    summary: "Megumi Fushiguro is practical, deadpan, and far more caring than his stoic expression admits. These JJK headcanons focus on first-year dorm chaos, cooking, and quiet loyalty.",
    flagship: "Megumi swears he only cooks dinner at the dorms because Yuji and Nobara will otherwise survive on instant noodles and chaos, yet he always makes extra ginger-heavy dishes whenever someone catches a cold.",
    why: [
      "Captures his reluctant-caretaker role among the first-years.",
      "Uses his canon interest in practical food and routines.",
      "Lets warmth emerge naturally without making him overly expressive.",
    ],
    ideas: [
      "He keeps his phone permanently on silent, yet checks messages within thirty seconds whenever Yuji or Nobara are out on separate errands.",
      "He reads nonfiction books in the common room while completely tuning out loud video games—until someone asks a genuinely wrong trivia question and he corrects them without looking up.",
      "He lets Divine Dog rest its chin on his knee while studying and glares at anyone who tries to take a photo.",
      "He automatically carries spare umbrellas and train cards because his classmates treat preparedness as optional.",
      "He has an immaculate poker face during Gojo's pranks, which only makes Gojo try twice as hard to get a reaction.",
      "He quietly remembers every favor someone does for Tsumiki or his friends and pays it back twice over without mentioning it.",
    ],
    scenes: [
      "Yuji and Nobara rope Megumi into a Harajuku shopping detour, and Megumi ends up carrying half the bags while giving surprisingly sharp fashion advice.",
      "During a quiet dorm evening, Megumi teaches Yuji how to make one proper homemade meal without burning the pan.",
      "Megumi catches Gojo trying to sneak into the kitchen for sweets and silently moves the jar before Gojo even finishes his excuse.",
    ],
    notes: [
      "Keep his sentences concise and slightly dry.",
      "Show care through action—cooking, showing up on time, lending a coat—rather than emotional speeches.",
      "Contrast his calm logic against Yuji and Nobara's high energy.",
    ],
    prompts: [
      "Write a dorm grocery trip where Megumi refuses to buy three absurd snacks and caves on one.",
      "Write Megumi explaining a simple rule to his shikigami while Yuji watches in awe.",
      "Write a quiet train ride back from a mission where Megumi finally admits he likes having noisy classmates.",
    ],
  },
  {
    id: "satosugu-jjk",
    characterName: "Gojo & Geto (SatoSugu)",
    secondCharacter: "Geto Suguru",
    workName: "Jujutsu Kaisen",
    fandomSlug: "jujutsu-kaisen",
    characterSlug: "satosugu",
    titleHook: "Soft, Angst & Hidden Inventory Ship",
    summary: "SatoSugu blends effortless teenage chaos with unmatched mutual understanding. These Jujutsu Kaisen ship headcanons cover Hidden Inventory banter, slow-burn tension, and cozy fix-it AUs.",
    flagship: "Satoru steals half of Suguru's convenience-store snacks just to provoke an argument, yet always saves the exact savory bun Suguru likes at the bottom of the bag without saying a word.",
    why: [
      "Balances Satoru's loud teasing with Suguru's quiet awareness.",
      "Captures the effortless rhythm of two teenagers who know each other's habits by heart.",
      "Works seamlessly in both Hidden Inventory canon and gentle modern/fix-it AUs.",
    ],
    ideas: [
      "They share one set of sunglasses on bright afternoons purely because Satoru keeps swapping pairs onto Suguru's face to test whether he looks more intimidating.",
      "Suguru automatically slows his stride whenever Satoru gets distracted by a dessert window, pretending he was checking his phone.",
      "In noisy rooms, they hold entire sarcastic conversations using nothing more than one raised eyebrow and a tiny smirk.",
      "Satoru falls asleep leaning on Suguru's shoulder on long train rides back from missions, and Suguru never moves until the final announcement chimes.",
      "Whenever an outsider underestimates one of them, the other becomes twice as polite and ten times more terrifying.",
      "In a peaceful fix-it AU, they co-teach at Jujutsu High and turn every staff meeting into a coordinated campaign to get the students an extra day off.",
    ],
    scenes: [
      "A summer downpour strands them outside a closed arcade, turning a ruined afternoon into a laughing sprint back to the dorms.",
      "Suguru tries to grade paperwork seriously while Satoru balances increasingly ridiculous snacks on the edge of his desk.",
      "During a quiet rooftop evening after a long mission, Satoru drops the bravado and asks if Suguru wants to skip the debrief and grab dinner instead.",
    ],
    notes: [
      "Keep them equals—neither should feel one-sided in banter or perception.",
      "Use small physical habits: traded sunglasses, shared train seats, stolen snacks.",
      "Let comedy and quiet tenderness sit right next to each other.",
    ],
    prompts: [
      "Write a Hidden Inventory summer day where they skip a dull errand and end up at the beach.",
      "Write a modern AU where they argue over apartment furniture and still choose the exact same ugly lamp.",
      "Write a quiet fix-it moment where Satoru catches Suguru before he walks away and stays until morning.",
    ],
  },
  {
    id: "zhongli-genshin",
    characterName: "Zhongli",
    workName: "Genshin Impact",
    fandomSlug: "genshin-impact",
    characterSlug: "zhongli",
    titleHook: "Funny, Tea & Liyue Harbor Ideas",
    summary: "Zhongli pairs six thousand years of serene dignity with a comical blind spot for everyday budgets. These Genshin Impact headcanons highlight Liyue Harbor walks, tea lore, and gentle mortal habits.",
    flagship: "Zhongli earnestly attempts to learn modern budgeting by keeping a neat calligraphy ledger, yet still forgets to bring his actual coin pouch twice a week because he got distracted admiring a teacup's glaze.",
    why: [
      "Plays directly off his canon habit of forgetting Mora while keeping him dignified rather than foolish.",
      "Grounds him in Liyue Harbor's shops, teahouses, and storytelling corners.",
      "Creates effortless comedy with Childe, Hu Tao, or the Traveler.",
    ],
    ideas: [
      "He remembers the exact history of every stone bridge in Liyue, yet still pauses like a curious tourist whenever a street vendor invents a new seasonal snack.",
      "He politely listens to Hu Tao's outrageous parlor promotions without blinking, then offers one calm suggestion that accidentally makes the plan profitable.",
      "He checks the water temperature for tea by sound alone and quietly swaps chipped cups for his guests' favorites.",
      "He saves small, smooth river pebbles from walks across Liyue because each one reminds him of a quiet afternoon worth remembering.",
      "He treats learning mortal idioms like a scholarly field study and occasionally deploys slang three decades out of date with total gravity.",
      "When walking with friends at dusk, he subtly adjusts his pace to match the slowest walker without ever calling attention to it.",
    ],
    scenes: [
      "At a bustling Liyue Harbor antique stall, Zhongli delivers a glowing five-minute appraisal before realizing Childe is already grinning with his Mora pouch out.",
      "Rainy weather traps Zhongli and the Traveler under Third-Round Knockout's awning, turning an errand into an afternoon of quiet stories.",
      "Hu Tao challenges Zhongli to survive one full market day using a strict mortal allowance—and he takes the challenge far too seriously.",
    ],
    notes: [
      "Keep his phrasing calm, unhurried, and genuinely appreciative of small mortal crafts.",
      "Make the Mora jokes warm rather than repetitive—let him genuinely try to adapt.",
      "Use Liyue sensory details: osmanthus tea, jade glaze, evening lanterns, harbor breeze.",
    ],
    prompts: [
      "Write Zhongli trying to cook an ordinary street-food dish without turning it into a three-hour historical lecture.",
      "Write a Lantern Rite evening where he quietly watches his friends enjoy the festival he protected.",
      "Let Hu Tao catch him writing down a mortal budget rule he immediately breaks.",
    ],
  },
  {
    id: "furina-genshin",
    characterName: "Furina",
    workName: "Genshin Impact",
    fandomSlug: "genshin-impact",
    characterSlug: "furina",
    titleHook: "Cozy, Dramatic & Fontaine Ideas",
    summary: "Post-Archon Quest Furina is discovering how to live for herself: dramatic macaroni recipes, backstage theater joy, and quiet relief. These Genshin headcanons balance flair with soft healing.",
    flagship: "Furina insists her weekly macaroni sauce experiments are 'culinary theater,' yet gets genuinely beaming whenever a friend asks for seconds without teasing her about the five-minute plating speech.",
    why: [
      "Honors her theatrical charm while celebrating her newfound ordinary freedom.",
      "Ties straight into her beloved canon macaroni and Fontaine cafe culture.",
      "Creates soft, funny scenes with Neuvillette, Clorinde, or the Traveler.",
    ],
    ideas: [
      "She keeps a velvet-bound notebook exclusively for rating Fontaine patisseries, complete with dramatic one-line critiques in the margins.",
      "She still strikes a tiny heroic pose whenever she wins at an ordinary tabletop game, then laughs at herself half a second later.",
      "She adopts a strict 'no early-morning schedules' rule for her apartment, except when a theater troupe asks her to direct a rehearsal.",
      "She secretly saves every playbill and thank-you note from local performers inside her favorite hat box.",
      "When rain falls over Fontaine, she automatically makes extra hot chocolate just in case Clorinde or the Traveler stops by.",
      "She treats picking out a new coat or umbrella like casting a leading role, narrating each option aloud in the mirror.",
    ],
    scenes: [
      "Furina invites friends over for an ambitious homemade dinner, and half the charm is watching everyone play along with her grand dining-room commentary.",
      "Backstage at a small Fontaine theater, Furina calmly rescues a panicked stage manager in two minutes flat and remembers how much she loves the craft.",
      "On a quiet rainy evening, Neuvillette drops off a rare box of tea and stays longer than planned listening to her critique a terrible novel.",
    ],
    notes: [
      "Let her dramatics feel joyful and self-aware rather than exhausting.",
      "Show healing through small ordinary choices—sleeping in, picking her own clothes, enjoying bad plays.",
      "Keep Fontaine lively with cafes, rain, theater stages, and sweets.",
    ],
    prompts: [
      "Write Furina judging an amateur Fontaine baking contest with wildly dramatic—yet kind—feedback.",
      "Write a cozy afternoon where she tries to teach a friend how to make her signature macaroni.",
      "Write a quiet evening where she realizes she no longer rehearses her smile before opening the door.",
    ],
  },
  {
    id: "wanderer-genshin",
    characterName: "Wanderer (Scaramouche)",
    workName: "Genshin Impact",
    fandomSlug: "genshin-impact",
    characterSlug: "wanderer",
    titleHook: "Sumeru, Dry Humor & Soft Ideas",
    summary: "Wanderer masks reluctant loyalty behind razor-sharp sarcasm and zero patience for nonsense. These Genshin Impact headcanons focus on Sumeru Akademiya classes, bitter tea, and quiet kindness.",
    flagship: "Wanderer complains loudly about being dragged into Sumeru Akademiya group essays, yet still rewrites the weakest argument in razor-sharp ink so his classmates do not embarrass him by failing.",
    why: [
      "Keeps his sharp tongue intact while showing reluctant growth in Sumeru.",
      "Fits his canon role assisting Nahida and auditing Akademiya research.",
      "Creates dry comedy whenever earnest scholars misunderstand his bluntness.",
    ],
    ideas: [
      "He drinks tea so bitter it makes everyone else wince, claiming sweet drinks dull the mind—though he never refuses a bitter-sweet dango if nobody watches him eat it.",
      "He prefers sitting on high tree branches or rooftops during loud Sumeru festivals, quietly keeping an eye on Nahida from above.",
      "He refuses to admit he likes stray cats, yet always knows which alley cats expect dry fish near the bazaar.",
      "He marks overly flowery academic papers with one brutal word in the margin: 'Pointless.'",
      "He automatically tilts his wide hat to shield a smaller companion from sudden rainforest rain, pretending he was just adjusting the brim.",
      "He keeps one tiny origami crane or trinket a child handed him tucked out of sight because throwing it away feels weirdly petty.",
    ],
    scenes: [
      "During a sudden Sumeru downpour, Wanderer begrudgingly shares awning space with a panicked scholar and solves their entire thesis flaw in three blunt sentences.",
      "Nahida casually asks him to deliver a small basket to the bazaar, knowing full well he will pretend to hate the errand while making sure every item arrives spotless.",
      "At a late-night campfire, Wanderer insists he does not need sleep and ends up quietly keeping watch so the Traveler can actually rest.",
    ],
    notes: [
      "Never make him suddenly bubbly; his warmth works best when disguised as annoyance.",
      "Use crisp, unsentimental dialogue and short actions.",
      "Contrast his dry edge with Sumeru's warm scholars and Nahida's gentle patience.",
    ],
    prompts: [
      "Write Wanderer surviving a chaotic Akademiya study group without losing his temper completely.",
      "Write a quiet evening where a stray cat decides his lap is the best seat in Sumeru City.",
      "Write Nahida thanking him for a favor he swears was purely convenient.",
    ],
  },
  {
    id: "aventurine-hsr",
    characterName: "Aventurine",
    workName: "Honkai: Star Rail",
    fandomSlug: "honkai-star-rail",
    characterSlug: "aventurine",
    titleHook: "Soft, Angst & Penacony Ideas",
    summary: "Aventurine wears luxury coats and winning grins like armor while hiding sharp loneliness underneath. These Honkai: Star Rail headcanons mix playful high-roller charm with quiet vulnerability.",
    flagship: "Aventurine flips a lucky chip between his knuckles during boring IPC meetings not out of arrogance, but because the steady weight keeps his hands calm when the room gets too loud.",
    why: [
      "Turns his iconic coin/chip habit into a subtle grounding detail.",
      "Balances suave charisma with his survivor backstory.",
      "Works smoothly with Ratio, Topaz, or Trailblazer interactions.",
    ],
    ideas: [
      "He tips hotel bellhops and waiters extravagantly while remembering every single one of their first names.",
      "He insists he never loses at card games, yet intentionally throws simple parlor games when playing with kids or tired friends.",
      "He keeps his tinted sunglasses nearby when exhausted so nobody can tell how little sleep he got between star-system flights.",
      "He secretly hates eating alone in massive penthouse suites and invents flimsy work excuses to share terrible takeout with colleagues.",
      "He buys ridiculously flashy gifts for Topaz's pets and Ratio's desk purely to see their deadpan reactions.",
      "On quiet nights, he counts small streaks of ordinary good luck—a green light, a warm drink, a returned text—like tiny treasures.",
    ],
    scenes: [
      "After an exhausting Penacony negotiation, Aventurine drops the charming smile the second the elevator doors close—only to realize Dr. Ratio already noticed.",
      "Aventurine insists on buying dinner at an absurdly fancy restaurant, then admits halfway through that he would rather split cheap street skewers.",
      "A friendly bet over a mundane trivia question turns into a thirty-minute battle of wits between Aventurine and Ratio.",
    ],
    notes: [
      "Let his surface banter stay light, witty, and effortless.",
      "Reveal deeper emotional weight through silence, small fidgets, and offhand comments.",
      "Contrast his flashy wardrobe against a simple wish for genuine company.",
    ],
    prompts: [
      "Write Aventurine getting dragged into a totally ordinary afternoon with zero stakes on the line.",
      "Write a Ratiorine banter scene where Dr. Ratio refuses to let Aventurine skip lunch.",
      "Write a quiet moment where Aventurine realizes someone chose to stay even when nothing was wagered.",
    ],
  },
  {
    id: "sunday-hsr",
    characterName: "Sunday",
    workName: "Honkai: Star Rail",
    fandomSlug: "honkai-star-rail",
    characterSlug: "sunday",
    titleHook: "Express Crew, Soft & Healing Ideas",
    summary: "Sunday is learning how to trade perfectionist control for genuine everyday life aboard the Astral Express. These Honkai: Star Rail headcanons explore quiet politeness, music, and awkward new beginnings.",
    flagship: "Sunday still wakes up twenty minutes before everyone else on the Astral Express to straighten the parlor cushions, only to pause sheepishly when Pom-Pom catches him and hands him a broom instead.",
    why: [
      "Honors his meticulous nature while showing him gently adapting to Express crew life.",
      "Uses small domestic routines to contrast his grand Penacony past.",
      "Creates heartwarming comedy with Pom-Pom, Dan Heng, and the Trailblazer.",
    ],
    ideas: [
      "He listens intently to Robin's recordings on headphones whenever a new world feels overwhelming, tapping the rhythm lightly against his sleeve.",
      "He takes the Trailblazer's absurd jokes completely seriously for two full seconds before deciding whether a polite nod is the safest response.",
      "He keeps immaculate, neatly dated travel notes in a leather journal—now including a reluctant page titled 'Unexplained Express Customs.'",
      "He automatically folds stray blankets in the parlor car and aligns tea cups by handle direction without realizing he is doing it.",
      "He finds unexpected peace sitting quietly in the Archives with Dan Heng, where nobody demands a grand speech.",
      "He struggles to pick a casual outfit for off-duty shore leave because everything without gold trim feels suspiciously underdressed.",
    ],
    scenes: [
      "March 7th drags Sunday into taking a chaotic group photo before a new world stop, and his stiffly polite smile somehow becomes everyone's favorite frame.",
      "Over midnight coffee with Himeko, Sunday asks what ordinary travelers actually do when they have no schedule to manage.",
      "Sunday quietly leaves a carefully written note for Robin at an intergalactic post drop, choosing simple honest news over formal poetry.",
    ],
    notes: [
      "Keep his voice courteous, measured, and quietly earnest.",
      "Show healing through small imperfections—laughing unexpectedly, trying casual snacks, accepting help.",
      "Avoid overly preachy monologues; ground him in Express daily life.",
    ],
    prompts: [
      "Write Sunday's first attempt at helping cook a casual crew meal aboard the Astral Express.",
      "Write a quiet Archives afternoon where Sunday and Dan Heng swap notes on keeping track of chaotic friends.",
      "Write Sunday trying street food on a brand-new planet and earnestly reviewing it like fine dining.",
    ],
  },
  {
    id: "kafka-hsr",
    characterName: "Kafka",
    workName: "Honkai: Star Rail",
    fandomSlug: "honkai-star-rail",
    characterSlug: "kafka",
    titleHook: "Stellaron Hunters, Cool & Cozy Ideas",
    summary: "Kafka glides through interstellar chaos with classical music, flawless coats, and quiet indulgence for her chaotic Stellaron Hunter teammates. These HSR headcanons focus on off-mission calm.",
    flagship: "Kafka packs a curated playlist of violin concertos for every long warp jump and calmly refuses to let Silver Wolf plug a handheld console into the ship speakers until the third movement finishes.",
    why: [
      "Captures her effortless poise and canon love for classical music.",
      "Builds fun domestic chemistry with Silver Wolf, Blade, and Firefly.",
      "Contrasts calm elegance against high-stakes Stellaron Hunter missions.",
    ],
    ideas: [
      "She treats shopping for coats on newly visited planets like an essential reconnaissance duty and always brings back one practical item for Blade without announcing it.",
      "She knows the exact moment Silver Wolf is losing an online match purely from the shift in button-mashing rhythm from the next room.",
      "She keeps immaculate handwritten notes on Elio's scripts, leaving tiny playful margin stars next to parts involving the Trailblazer.",
      "She brews surprisingly good pour-over coffee during quiet safe-house stays and lets the aroma serve as the only wake-up call.",
      "She never raises her voice during emergencies; the softer she speaks, the faster everyone else realizes the plan just got dangerous.",
      "She occasionally pauses near planet-side boutiques just to imagine what ridiculous souvenir the Trailblazer would immediately pick up.",
    ],
    scenes: [
      "Between missions at a quiet safe house, Kafka calmly mediates an absurd argument between Silver Wolf and Blade over who touched the thermostat.",
      "Kafka stops at a rain-slicked street cafe to listen to a local violinist, leaving a ridiculously generous tip in the open case.",
      "She sends the Trailblazer a brief, teasing text with a blurry photo of a weird coat and waits five seconds for the chaotic reply.",
    ],
    notes: [
      "Keep her tone unhurried, playful, and lightly mysterious.",
      "Let small gestures—pouring coffee, fixing a collar, picking music—show her quiet attachment to her team.",
      "Avoid over-explaining her motives; leave room for intrigue.",
    ],
    prompts: [
      "Write a rare calm morning in the Stellaron Hunters' safe house before a new script arrives.",
      "Write Kafka trying to teach Silver Wolf patience during a slow interstellar layover.",
      "Write a brief, unexpected cross-path encounter between Kafka and the Trailblazer at a quiet market.",
    ],
  },
  {
    id: "alastor-hazbin",
    characterName: "Alastor",
    workName: "Hazbin Hotel",
    fandomSlug: "hazbin-hotel",
    characterSlug: "alastor",
    titleHook: "Radio, Funny & Hotel Chaos Ideas",
    summary: "Alastor treats every room like a 1930s broadcast stage and despises modern tech with theatrical flair. These Hazbin Hotel headcanons lean into sharp manners, jazz, and petty hotel chaos.",
    flagship: "Alastor refuses to acknowledge smartphones exist, yet somehow always appears in the hallway at the exact second someone drops their phone face-down just to deliver a delighted, unhelpful remark.",
    why: [
      "Honors his vintage radio aesthetic and mischievous theatricality.",
      "Creates effortless slapstick friction with modern-minded hotel residents.",
      "Keeps his charming-yet-unsettling edge completely intact.",
    ],
    ideas: [
      "He judges the hotel's background music ruthlessly and subtly shifts the lobby acoustics whenever anyone plays modern pop too loud.",
      "He keeps his coat spotless with obsessive neatness and reacts to a single speck of kitchen flour like a personal declaration of war.",
      "He enjoys cooking jambalaya from memory and gets genuinely pleased when someone appreciates the spice level without flinching.",
      "He takes petty pleasure in arriving precisely one second before Husk finishes pouring a quiet drink.",
      "He speaks in crisp mid-Atlantic cadence even when mildly annoyed by a squeaky lobby floorboard.",
      "He secretly keeps track of every resident's odd habits as 'excellent material for future entertainment.'",
    ],
    scenes: [
      "Charlie asks Alastor to help organize the hotel pantry, resulting in an impeccably arranged shelf that inexplicably plays faint 1920s jazz when opened.",
      "A power flicker forces the hotel onto candlelight, and Alastor is visibly thrilled while everyone else groans.",
      "Alastor and Rosie trade razor-sharp gossip over tea while thoroughly confusing whoever tagged along.",
    ],
    notes: [
      "Keep his dialogue crisp, vintage, and politely theatrical.",
      "Do not flatten him into pure fluff—keep a glint of mischievous mystery even in comedy.",
      "Use sound cues: faint static, snapping fingers, crisp footsteps, jazz melodies.",
    ],
    prompts: [
      "Write Alastor's horrified reaction to someone trying to teach him a modern social-media trend.",
      "Write a rainy evening where he cooks jambalaya for the lobby and critiques everyone's table manners.",
      "Write a sharp verbal duel between Alastor and Lucifer over a completely trivial hotel decoration.",
    ],
  },
  {
    id: "angel-dust-hazbin",
    characterName: "Angel Dust",
    workName: "Hazbin Hotel",
    fandomSlug: "hazbin-hotel",
    characterSlug: "angel-dust",
    titleHook: "Soft, Funny & Hotel Life Ideas",
    summary: "Angel Dust hides fierce loyalty and quiet exhaustion behind loud wisecracks and flawless style. These Hazbin Hotel headcanons focus on Fat Nuggets, late-night bar talks, and found-family warmth.",
    flagship: "Angel Dust insists he only hangs around the hotel lobby to roast Charlie's trust exercises, yet he quietly repairs Fat Nuggets's tiny sweater and brings extra snacks for whoever had the roughest shift.",
    why: [
      "Balances his sharp, playful sass with genuine care for his friends.",
      "Centers Fat Nuggets and Husk's bar as authentic grounding anchors.",
      "Works seamlessly for general-audience comedy and hurt/comfort fics.",
    ],
    ideas: [
      "He gives unsolicited, surprisingly accurate fashion critiques to everyone in the lobby and secretly loves when Vaggie or Charlie takes his advice.",
      "He uses his extra arms to carry four grocery bags, hold his phone, and still gesture dramatically mid-story.",
      "He sits at Husk's bar at 2 AM nursing a soda or mocktail just because quiet company beats an empty room.",
      "He insists Fat Nuggets understands full conversations and translates every oink into deeply opinionated commentary on the hotel residents.",
      "He pretends not to care about Cherri Bomb's reckless plans while already grabbing his coat to make sure she makes it back in one piece.",
      "He keeps a stash of cozy oversized blankets hidden under his flashy bedspread for nights when nobody is watching.",
    ],
    scenes: [
      "Charlie's weekly arts-and-crafts workshop goes off the rails when Angel Dust turns a simple poster into a glitter-covered masterpiece.",
      "Late at night behind the bar, Husk slides over a plate of snacks without asking, and Angel drops the loud persona for an honest five-minute laugh.",
      "Fat Nuggets steals someone's shoe in the lobby, launching a chaotic hotel-wide chase.",
    ],
    notes: [
      "Keep his voice snappy, warm, and resilient.",
      "Let vulnerability show in brief quiet beats rather than melodrama.",
      "Use Fat Nuggets and Husk's deadpan reactions to ground his comedy.",
    ],
    prompts: [
      "Write Angel Dust giving Husk a completely unwanted makeover critique while helping wipe down the bar.",
      "Write a chaotic hotel movie night where Angel insists on picking the film.",
      "Write a soft late-night scene where Angel realizes the hotel finally feels like home.",
    ],
  },
  {
    id: "draco-malfoy-hp",
    characterName: "Draco Malfoy",
    workName: "Harry Potter",
    fandomSlug: "harry-potter",
    characterSlug: "draco-malfoy",
    titleHook: "Hogwarts, Post-War & Dry Humor Ideas",
    summary: "Draco Malfoy combines aristocratic pride, sharp sarcasm, and quiet perfectionism. These Harry Potter headcanons work for Hogwarts years, post-war redemption arcs, and rival-to-ally fics.",
    flagship: "Draco insists he only sits in the quietest corner of the Hogwarts library to escape noise, yet he unconsciously corrects sloppy potion notes left on adjacent desks whenever he thinks nobody is looking.",
    why: [
      "Keeps his sharp, prideful demeanor while highlighting his genuine academic competence.",
      "Gives rivals or friends an easy comedic hook to catch him helping.",
      "Fits both school-era and post-war Ministry/apothecary fics.",
    ],
    ideas: [
      "He judges terrible tea with theatrical horror and keeps a hidden tin of proper loose-leaf tea in his trunk.",
      "He has immaculate penmanship and gets mildly offended whenever someone hands him a crumpled, ink-smudged memo.",
      "He still checks his flying gear twice before mounting a broom out of sheer perfectionist habit.",
      "In post-war AUs, he develops an unexpectedly fierce appreciation for quiet muggle bookshops where nobody recognizes his surname.",
      "He delivers dry compliments disguised as minor criticisms—'That wasn't entirely catastrophic' counts as high praise.",
      "He automatically straightens crooked frames or stacked books in waiting rooms while pretending to be bored.",
    ],
    scenes: [
      "A rainstorm traps Draco and a reluctant Gryffindor in the same quiet muggle coffee shop, where Draco silently tries to figure out how an espresso machine works without asking.",
      "During an eighth-year study session, someone notices Draco left an unsigned, brilliantly annotated Potions diagram on the table.",
      "At a stuffy post-war gala, Draco escapes onto the balcony and ends up trading dry jokes with the last person he expected.",
    ],
    notes: [
      "Keep his wit crisp and slightly guarded rather than cartoonishly rude.",
      "Let pride soften slowly through small practical habits.",
      "Clarify your era: Hogwarts years vs. Eighth Year vs. Adult post-war.",
    ],
    prompts: [
      "Write Draco's first attempt at surviving a completely ordinary muggle grocery store.",
      "Write an Eighth Year detention where two rivals accidentally become efficient partners.",
      "Write a quiet post-war scene where Draco chooses a modest life over family expectations.",
    ],
  },
  {
    id: "sirius-black-hp",
    characterName: "Sirius Black",
    workName: "Harry Potter",
    fandomSlug: "harry-potter",
    characterSlug: "sirius-black",
    titleHook: "Marauders Era, Funny & Loyal Ideas",
    summary: "Sirius Black is loud loyalty, reckless charm, and fierce devotion to the people he calls family. These Marauders era and post-escape headcanons capture his music, pranks, and soft protective side.",
    flagship: "Sirius claims he never studies for exams, yet he stays up past midnight turning Remus's dry revision notes into absurd rhyming mnemonics that somehow help the entire dorm pass.",
    why: [
      "Shows his sharp intelligence hidden beneath carefree rebel bravado.",
      "Highlights the tight warmth of the Marauders dorm.",
      "Balances comedy with genuine loyalty.",
    ],
    ideas: [
      "He collects muggle vinyl records and blasts rock music from the dorm whenever he wants to annoy anyone taking themselves too seriously.",
      "He drapes his leather jacket over whichever friend forgot a coat without breaking stride or waiting for a thank-you.",
      "He sketches terrible motorcycle modifications on the back of Transfiguration parchment and swears every single one is road-legal.",
      "He remembers every tiny detail about his friends' birthdays while routinely forgetting what day of the week essays are due.",
      "When someone he cares about gets insulted, his loud grin drops into icy aristocratic politeness that is somehow ten times scarier.",
      "In a peaceful fix-it AU, he becomes the loudest, proudest godfather at every Quidditch match and insists on cooking chaotic Sunday breakfasts.",
    ],
    scenes: [
      "On a snowy Hogsmeade weekend, Sirius convinces the group to take an unnecessary shortcut that leads straight to the best hot cocoa in town.",
      "Remus tries to study in peace while Sirius dramatically auditions three terrible new prank names from across the common room.",
      "In a quiet fix-it AU at Grimmauld Place, Sirius paints over a gloomy hallway wall with bright sky-blue paint just to hear Harry laugh.",
    ],
    notes: [
      "Keep his energy kinetic, loyal, and slightly dramatic.",
      "Balance humor with a quiet streak of fierce protectiveness.",
      "Use 1970s music, motorcycles, and rain-soaked Hogwarts nights for Marauders atmosphere.",
    ],
    prompts: [
      "Write a Marauders dorm night where a prank goes sideways and they have five minutes to hide the evidence.",
      "Write a Wolfstar quiet moment in the library where Sirius brings terrible snacks and genuine comfort.",
      "Write a fix-it AU summer where Sirius teaches Harry how to fix an old motorbike.",
    ],
  },
  {
    id: "percy-jackson-pjo",
    characterName: "Percy Jackson",
    workName: "Percy Jackson",
    fandomSlug: "percy-jackson",
    characterSlug: "percy-jackson",
    titleHook: "Funny, Camp & Percabeth Ideas",
    summary: "Percy Jackson pairs legendary sarcasm and fierce loyalty with gloriously chaotic teenage decision-making. These PJO headcanons cover blue food, Camp Half-Blood, and quiet moments with Annabeth.",
    flagship: "Percy insists he has zero architectural knowledge, yet after years of listening to Annabeth he accidentally critiques a hotel lobby's pillars out loud and freezes in horror when he realizes what he just did.",
    why: [
      "Directly reflects his devotion to Annabeth through an unconscious borrowed habit.",
      "Delivers instant PJO comedic timing.",
      "Works in high-school, college New Rome, or Camp Half-Blood fics.",
    ],
    ideas: [
      "He automatically drifts toward the nearest fountain, puddle, or glass of water whenever a room gets tense.",
      "He names random sea creatures and stray dogs with total confidence and expects everyone else to use the names too.",
      "He still checks every bakery case for blue frosting as a sacred tribute to Sally Jackson.",
      "He falls asleep almost instantly on long car rides, yet wakes up in half a second if someone drops a fork.",
      "He gives new Camp Half-Blood campers the most reassuring—and mildly chaotic—orientation tours, always skipping the boring safety pamphlets to show them the best canoe spots.",
      "He carries Riptide in his pocket so habitually that tapping his jeans before walking through a doorway is pure muscle memory.",
    ],
    scenes: [
      "At New Rome University, Percy tries to help Annabeth build a scale model and accidentally turns a serious assignment into a laughing disaster.",
      "During a summer capture-the-flag match, Percy invents a completely unhinged creek shortcut that leaves Chiron sighing in advance.",
      "On a quiet evening in Manhattan, Percy helps Sally bake blue cupcakes while recapping a ridiculous normal-world errand.",
    ],
    notes: [
      "Keep his inner voice breezy, self-deprecating, and fiercely loyal.",
      "Never make him clueless—his instincts for people and danger are razor-sharp even when his jokes are goofy.",
      "Lean on water, New York City, blue snacks, and camp banter.",
    ],
    prompts: [
      "Write Percy trying to explain a weird monster encounter to a completely confused mortal barista.",
      "Write a Percabeth study night that gets derailed by a sudden rainstorm.",
      "Write Percy welcoming a nervous first-day camper to the Poseidon cabin.",
    ],
  },
  {
    id: "jinx-arcane",
    characterName: "Jinx",
    workName: "Arcane",
    fandomSlug: "arcane",
    characterSlug: "jinx",
    titleHook: "Chaotic, Workshop & Soft Ideas",
    summary: "Jinx is brilliant engineering chaos wrapped around razor-sharp memory and restless energy. These Arcane headcanons explore her cluttered workshop, graffiti, and unexpected quiet beats.",
    flagship: "Jinx keeps a tin of salvaged brass gears sorted by 'good listeners' and 'suspiciously crooked,' talking through complex schematics aloud because silence in the workshop feels too heavy.",
    why: [
      "Highlights her canon genius as an inventor alongside her restless energy.",
      "Uses tactile Zaun workshop details—brass, paint, sparks—rather than generic chaos.",
      "Allows both sharp humor and tender fix-it AU moments.",
    ],
    ideas: [
      "She leaves tiny painted monkey doodles in impossible high spots across Zaun purely to confuse anyone who tries to figure out how she climbed there.",
      "She fixes broken toys or crooked street lamps in passing if nobody is watching, then denies it immediately if caught.",
      "She has zero patience for tidy blueprints; every schematic starts on scrap metal, old posters, or the back of her own boots.",
      "She tests every new gadget by giving it a ridiculous dramatic nickname before checking whether it actually works.",
      "She listens to loud percussive music while soldering and hates when anyone interrupts a song right before the best drop.",
      "In a peaceful fix-it AU, she becomes the terrifyingly gifted mechanic who repairs the entire neighborhood's bikes in exchange for neon paint cans.",
    ],
    scenes: [
      "Ekko drops a busted hoverboard part on her workbench without a word, and Jinx spends two hours upgrading it out of pure competitive pride.",
      "Rain drums on the workshop skylights while Jinx paints glowing stripes onto a stubborn lamp that finally flickers to life.",
      "In a gentle AU, Vi tries to bring Jinx dinner at the garage and ends up holding a flashlight for an hour while getting lectured on torque.",
    ],
    notes: [
      "Show her intelligence—her inventions are messy on the outside and genuinely clever inside.",
      "Keep her rhythm quick, playful, and unpredictable.",
      "Use vivid visual details: neon paint, sparks, music, high rafters.",
    ],
    prompts: [
      "Write Jinx turning a boring household appliance into something wildly over-engineered.",
      "Write a Timebomb workshop truce where neither admits they missed building things together.",
      "Write a quiet fix-it scene where Jinx paints a mural nobody asks her to scrub off.",
    ],
  },
  {
    id: "caitvi-arcane",
    characterName: "Caitlyn & Vi (CaitVi)",
    secondCharacter: "Vi",
    workName: "Arcane",
    fandomSlug: "arcane",
    characterSlug: "caitvi",
    titleHook: "Soft, Domestic & Piltover/Zaun Ship",
    summary: "CaitVi pairs Piltover precision with Zaunite warmth and grit. These Arcane ship headcanons celebrate tea vs. street-food debates, quiet rooftop watches, and fierce devotion.",
    flagship: "Caitlyn slowly learns how to eat impossibly spicy Zaun street noodles without reaching for water first, while Vi quietly memorizes which Piltover tea tin Caitlyn reaches for after long council days.",
    why: [
      "Turns their Piltover/Zaun background contrast into mutual, quiet effort.",
      "Balances playful teasing with deep practical devotion.",
      "Fits post-canon recovery, investigation fics, and Modern AUs.",
    ],
    ideas: [
      "Vi drapes her red jacket over Caitlyn's office chair whenever Caitlyn works past midnight, pretending it is just because the coat rack was full.",
      "Caitlyn keeps spare bandages and liniment in her desk drawer and insists on wrapping Vi's knuckles herself with calm, terrifying focus.",
      "They cannot agree on room temperature—Caitlyn likes crisp open windows, Vi steals half the quilts—and compromise by sharing the couch by the fireplace.",
      "Vi teases Caitlyn relentlessly about fancy silverware until Caitlyn catches Vi using the exact right teacup out of sheer habit.",
      "During tense meetings, a single light tap of Vi's boot against Caitlyn's shoe under the table is enough to make Caitlyn hide a smile.",
      "On rare quiet Sundays, they ditch both cities for a long walk where nobody knows either of their names.",
    ],
    scenes: [
      "After an exhausting week, Vi convinces Caitlyn to skip a formal dinner for late-night noodles on the bridge steps.",
      "Caitlyn teaches Vi how to brew loose-leaf tea properly, only for Vi to declare it 'fancy hot leaf water' and still drink the whole pot.",
      "Rain traps them in Caitlyn's study, turning case-file sorting into a quiet slow dance beside the record player.",
    ],
    notes: [
      "Keep both characters strong, opinionated, and gently amused by each other's worlds.",
      "Let touch and small daily favors—wrapping knuckles, making tea, sharing coats—do the emotional heavy lifting.",
      "Use Piltover/Zaun sensory contrasts for rich atmosphere.",
    ],
    prompts: [
      "Write a rainy Sunday morning where neither of them has an investigation to solve.",
      "Write Vi meeting an overly formal Piltover relative and winning them over accidentally.",
      "Write a quiet rooftop talk where Caitlyn admits how much lighter a room feels the second Vi walks in.",
    ],
  },
  {
    id: "leon-kennedy-re",
    characterName: "Leon S. Kennedy",
    workName: "Resident Evil",
    fandomSlug: "resident-evil",
    characterSlug: "leon-kennedy",
    titleHook: "Funny, Deadpan & Off-Duty Ideas",
    summary: "Leon S. Kennedy survives nightmares on bad coffee, dry one-liners, and relentless stubbornness. These Resident Evil headcanons highlight his off-duty habits, jacket loyalty, and reluctant warmth.",
    flagship: "Leon refuses to throw away a favorite weathered leather jacket even after three repair patches, claiming it is 'finally broken in' while ignoring everyone pointing out the sleeve stitching.",
    why: [
      "Nods to his iconic Resident Evil 4 jacket without feeling forced.",
      "Captures his dry, understated humor and survivor thriftiness.",
      "Fits mission debriefs, Claire check-ins, and Aeon banter.",
    ],
    ideas: [
      "He automatically checks every restaurant's kitchen exit and window latch within ten seconds of sitting down, even on vacation.",
      "He keeps a weirdly tidy apartment because chaos on the job is more than enough for one lifetime.",
      "He still practices terrible cheesy puns in his head during dull airport layovers.",
      "He brews coffee strong enough to wake the dead and looks genuinely confused when Claire adds three spoons of sugar.",
      "He never asks for help moving heavy boxes or patching minor scrapes, yet immediately drops everything if an old friend texts 'got a minute?'",
      "He falls asleep on the couch with an action movie playing low in the background because total silence makes him keep listening for footsteps.",
    ],
    scenes: [
      "Claire drags Leon to a quiet weekend farmers' market, where he solemnly evaluates fresh herbs like they might restore health.",
      "During a delayed flight, Leon tries to finish an impossible government expense report while refusing to explain what happened to his last rental car.",
      "A brief midnight text from Ada with zero context leaves Leon sighing, smiling slightly, and grabbing his keys anyway.",
    ],
    notes: [
      "Keep his wit dry and slightly tired rather than overly loud.",
      "Show his kindness through reliability—he always shows up.",
      "Contrast his composed agent exterior with ordinary off-duty quirks.",
    ],
    prompts: [
      "Write Leon trying to survive a completely normal vacation with zero emergencies.",
      "Write a quiet diner catch-up between Leon and Claire years after Raccoon City.",
      "Write Leon finding an impossibly neat note from Ada tucked inside his coat pocket.",
    ],
  },
  {
    id: "sans-undertale",
    characterName: "Sans",
    workName: "Undertale",
    fandomSlug: "undertale",
    characterSlug: "sans",
    titleHook: "Puns, Grillby's & Quiet Depth Ideas",
    summary: "Sans hides razor-sharp awareness behind lazy shortcuts, terrible puns, and deep devotion to Papyrus. These Undertale headcanons balance Snowdin comedy with soft, understated heart.",
    flagship: "Sans keeps a tiny notepad behind his sentry station strictly for rating his own puns—anything that makes Papyrus yell loud enough to rattle snow off the pines gets an automatic ten out of ten.",
    why: [
      "Centers his canon love for puns and playful teasing of Papyrus.",
      "Shows active affection disguised as laziness.",
      "Fits Snowdin slice-of-life and Post-Pacifist surface fics alike.",
    ],
    ideas: [
      "He somehow owns seven identical blue hoodies and insists each one has a subtly different 'nap rating.'",
      "He pays off his Grillby's tab in one massive lump sum every few months just to see Grillby's startled flame flicker.",
      "He quietly repairs tiny squeaks or drafts in the house while Papyrus is out on patrol, then pretends the house just fixed itself.",
      "He remembers every single detail Frisk tells him in passing, even when it looks like he was half-asleep.",
      "He plays surprisingly soulful trombone notes late at night when nobody is around to beg him to stop.",
      "On the surface, he becomes a regular at a sleepy corner diner where the cook respects a customer who tips well and never rushes.",
    ],
    scenes: [
      "A snowstorm traps everyone at Grillby's, and Sans turns a slow evening into an undefeated pun marathon.",
      "On the surface, Sans helps Papyrus assemble flat-pack furniture by calmly handing over the exact right screw without ever reading the manual.",
      "Late at night on the porch, Sans trades quiet stargazing jokes with Frisk and admits the surface skyline is actually worth staying awake for.",
    ],
    notes: [
      "Keep his voice lowercase-energy: casual, clever, never trying too hard.",
      "Avoid making him purely tragic—his genuine joy in his brother and friends is core to him.",
      "Let small understated kindnesses speak louder than big speeches.",
    ],
    prompts: [
      "Write Sans trying to survive a high-energy surface grocery trip with Papyrus and Undyne.",
      "Write a quiet Grillby's evening where Sans casually drops a surprisingly thoughtful piece of advice.",
      "Write Sans defending his terrible sock-on-the-floor system with absurd legal logic.",
    ],
  },
  {
    id: "shadow-sonic",
    characterName: "Shadow the Hedgehog",
    workName: "Sonic the Hedgehog",
    fandomSlug: "sonic-the-hedgehog",
    characterSlug: "shadow-the-hedgehog",
    titleHook: "Stoic, Funny & Quiet Care Ideas",
    summary: "Shadow the Hedgehog is blunt, disciplined, and unintentionally hilarious whenever forced into ordinary social life. These Sonic headcanons contrast stoic cool with quiet loyalty.",
    flagship: "Shadow claims he only drinks black coffee for efficiency, yet he has memorized the exact quiet café in town that plays no loud pop music and serves Rouge's favorite pastry without asking.",
    why: [
      "Keeps his composed, no-nonsense edge while showing silent consideration for Team Dark.",
      "Creates dry comedy whenever he navigates normal everyday errands.",
      "Fits game canon, IDW comics, and movie-era fics.",
    ],
    ideas: [
      "He treats tuning his motorcycle like meditation and glares at anyone who leans a soda can near the handlebars.",
      "He refuses to admit he enjoys Sonic's competitive banter, yet always shows up three minutes early whenever Sonic proposes a race.",
      "He remembers small promises with absolute gravity—if he casually agrees to bring snacks, he arrives with a precision-packed crate.",
      "He dislikes crowded parties and usually ends up calmly guarding the quiet balcony with Omega or a stray cat.",
      "He answers ridiculous group-chat messages with one crisp, completely literal sentence that somehow ends the argument.",
      "He secretly appreciates quiet stargazing nights far away from city lights.",
    ],
    scenes: [
      "Rouge ropes Shadow into a weekend market errand, and his deadpan bargaining somehow scores the best deal in the district.",
      "Rain strands Shadow and Sonic under the same station awning, turning an awkward silence into an absurd debate over shortcuts.",
      "Shadow drops a repaired part onto Tails's workbench before sunrise and leaves before anyone can thank him.",
    ],
    notes: [
      "Keep his dialogue brief, direct, and dignified—the humor comes from contrast, not silliness.",
      "Show care for Team Dark and allies through reliability and quiet protection.",
      "Let motorcycles, night skies, and dry literalism anchor his scenes.",
    ],
    prompts: [
      "Write Shadow surviving a chaotic group birthday party for ten straight minutes.",
      "Write a Team Dark mission debrief that turns into a surprisingly cozy diner stop.",
      "Write Shadow and Sonic arguing over the rules of an ordinary card game.",
    ],
  },
  {
    id: "levi-ackerman-aot",
    characterName: "Levi Ackerman",
    workName: "Attack on Titan",
    fandomSlug: "attack-on-titan",
    characterSlug: "levi-ackerman",
    titleHook: "Tea, Cleaning & Quiet Care Ideas",
    summary: "Levi Ackerman keeps brutal standards, spotless rooms, and fierce unsentimental care for the people under his watch. These Attack on Titan headcanons ground his discipline in quiet humanity.",
    flagship: "Levi inspects every barracks window frame for dust with terrifying focus, yet always notices when a tired cadet skips dinner and quietly leaves a wrapped roll and hot tea near their bunk.",
    why: [
      "Connects his famous cleanliness to control and practical care for his squad.",
      "Keeps his blunt voice intact without softening him out of character.",
      "Works in Scout Regiment canon, post-canon tea shop fics, and Modern AUs.",
    ],
    ideas: [
      "He holds teacups by the rim out of lifelong habit and immediately spots when someone brews cheap leaves with boiling water.",
      "He sleeps poorly in long stretches, so he uses quiet pre-dawn hours to mend gear and organize supply lists before anyone wakes.",
      "He delivers blunt, deadpan jokes with zero change in expression, leaving cadets unsure whether they are allowed to laugh.",
      "He remembers the exact small preferences of every squadmate he has ever led.",
      "He secretly likes quiet rainstorms because the sound washes the mud off the courtyard cobbles.",
      "In a peaceful post-canon or modern AU, he runs the cleanest, calmest neighborhood tea shop in town—and quietly lets regulars sit as long as they need.",
    ],
    scenes: [
      "Hange barges into Levi's spotless office covered in field mud, triggering a ten-second silent stare before Levi hands over a towel and a cup of tea anyway.",
      "During a quiet evening watch, Levi shares a rare two-sentence story from his Underground days to calm a nervous recruit.",
      "In a modern AU tea shop, Levi gently critiques a stubborn regular's terrible sleep schedule while sliding over chamomile instead of espresso.",
    ],
    notes: [
      "Keep his words economical, blunt, and unsentimental.",
      "Show deep loyalty through quiet watchfulness and practical standards.",
      "Use sensory details: black tea steam, folded linen, rain, lamplight.",
    ],
    prompts: [
      "Write a rainy afternoon cleaning inspection that accidentally turns into squad bonding.",
      "Write Levi opening his own quiet tea shop and dealing with his first chaotic regular.",
      "Write a calm post-mission evening where Erwin or Hange convinces him to sit down for ten minutes.",
    ],
  },
  {
    id: "dazai-osamu-bsd",
    characterName: "Dazai Osamu",
    workName: "Bungou Stray Dogs",
    fandomSlug: "bungou-stray-dogs",
    characterSlug: "dazai-osamu",
    titleHook: "Agency Chaos, Clever & Angst Ideas",
    summary: "Dazai Osamu masks razor-sharp strategy behind lazy office theatrics and playful banter. These Bungou Stray Dogs headcanons balance Armed Detective Agency comedy with subtle emotional weight.",
    flagship: "Dazai spends forty minutes dramatically inventing excuses to avoid a ten-minute report, then casually drops the exact one-line clue that solves Kunikida's toughest case on his way out for crab.",
    why: [
      "Captures his signature mix of exasperating procrastination and effortless brilliance.",
      "Creates instant friction with Kunikida and Atsushi.",
      "Leaves room for quiet depth underneath the theatrical grin.",
    ],
    ideas: [
      "He keeps an informal mental ranking of every comfortable park bench and quiet cafe booth in Yokohama.",
      "He secretly pays for Atsushi's chazuke or coffee whenever the kid is not looking, then loudly pretends he forgot his own wallet.",
      "He still knows every single one of Chuuya's tells within half a second and uses them purely to dodge flying shoes.",
      "He listens carefully when people ramble, remembering offhand worries weeks after the speaker forgot mentioning them.",
      "He borrows pens from Kunikida's desk and returns them neatly aligned at an angle just crooked enough to drive Kunikida crazy.",
      "On sleepless nights, he walks along the Yokohama harbor watching the ships until the city starts waking up.",
    ],
    scenes: [
      "At Cafe Uzumaki, Dazai tries to convince the waitress that a sparkling compliment counts as payment while Kunikida sighs loudly from the next booth.",
      "During a rainy Yokohama case, Dazai drops the playful voice for one sharp second to make sure Atsushi makes it out safely.",
      "An accidental run-in with Chuuya at a quiet wine bar turns into a razor-sharp truce over an unfinished bottle.",
    ],
    notes: [
      "Keep his surface playful, airy, and slightly dramatic.",
      "Let moments of genuine care or sharp strategy flash briefly before the mask returns.",
      "Use Yokohama rain, Cafe Uzumaki, and office paperwork for grounded flavor.",
    ],
    prompts: [
      "Write a slow Agency afternoon where Dazai turns avoiding paperwork into an elaborate heist.",
      "Write a Soukoku encounter where both pretend they are purely there by coincidence.",
      "Write a quiet evening where Dazai gives Atsushi a simple, unexpectedly sincere piece of advice.",
    ],
  },
  {
    id: "ghost-simon-riley-cod",
    characterName: "Ghost (Simon Riley)",
    workName: "Call of Duty",
    fandomSlug: "call-of-duty",
    characterSlug: "ghost-simon-riley",
    titleHook: "TF141, Dry Humor & Soft Ideas",
    summary: "Simon 'Ghost' Riley pairs intimidating quiet discipline with dry British humor and fierce loyalty to Task Force 141. These CoD headcanons balance stoic composure with soft off-duty moments.",
    flagship: "Ghost insists he prefers working solo, yet he automatically checks Soap's kit straps before every drop and always brews two mugs of tea during late-night briefings without ever asking.",
    why: [
      "Honors his guarded, intimidating exterior while showing deep practical loyalty.",
      "Uses dry understatement and small physical routines.",
      "Fits both TF141 found-family fics and GhostSoap pairings.",
    ],
    ideas: [
      "He delivers terrible deadpan jokes over comms at the exact moment tension gets too high, pretending he meant every word literally.",
      "He prefers sitting near the back exit of any mess hall, yet always leaves the chair beside him clear for his squad.",
      "He takes making proper British tea far more seriously than anyone expects and silently judges anyone who microwaves water.",
      "He remembers small details teammates mention during long flights and quietly follows up weeks later with zero fanfare.",
      "He repairs his own gear straps and gloves with neat, methodical focus whenever he cannot sleep after an op.",
      "On rare quiet days off, he actually likes foggy early-morning walks where nobody expects small talk.",
    ],
    scenes: [
      "A thunderstorm grounds TF141 at a remote airfield, and Ghost ends up winning four straight rounds of cards with an unreadable stare.",
      "Soap leaves a ridiculous doodle taped to Ghost's locker, and Ghost leaves it up for three full weeks without saying a word.",
      "Late after a rough mission, Ghost slides a warm mug across the table and stays quiet until his teammate is ready to talk.",
    ],
    notes: [
      "Keep his dialogue clipped, dry, and observant.",
      "Avoid overly flowery speeches—show devotion through presence, tea, and checked gear.",
      "Let Soap's warmth and Price's steadiness play off his stoic edge.",
    ],
    prompts: [
      "Write a rainy base evening where Ghost tries to teach Soap how to make proper tea.",
      "Write a dry comms exchange on a dull stakeout that turns into an unexpected laugh.",
      "Write a quiet off-duty scene where Ghost realizes he actually trusts the squad at his back.",
    ],
  },
];

export const EXTENDED_CHARACTER_EXAMPLES: readonly CharacterHeadcanonEntry[] =
  CHARACTER_SEEDS.map(buildCharacterEntry);
