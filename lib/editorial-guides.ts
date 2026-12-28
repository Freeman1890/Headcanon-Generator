import type { WritingGuide } from "./guides";

export const EDITORIAL_WRITING_GUIDES: WritingGuide[] = [
  {
    slug: "how-to-avoid-ooc-in-fanfiction",
    title: "How to Keep Headcanons In-Character: Avoiding OOC Mistakes",
    description:
      "Learn practical techniques to prevent out-of-character (OOC) reactions when turning a headcanon into fanfiction dialogue, internal thought, or a quiet scene.",
    intro:
      "Most readers forgive a new habit or an alternate setting as long as the character still makes recognizable choices under pressure. Avoiding OOC writing comes down to preserving how a character protects themselves, handles conflict, and speaks when surprised.",
    published: "2026-12-28",
    updated: "2026-12-28",
    diagram: {
      src: "/images/headcanon-workflow-diagram.svg",
      alt: "Four-step headcanon workflow diagram showing how to anchor an idea in source behavior before drafting a scene.",
      caption: "Anchoring a new habit in source behavior prevents out-of-character drift during drafting.",
    },
    sections: [
      {
        title: "Why a good headcanon turns OOC in a scene",
        paragraphs: [
          "A headcanon rarely feels out of character on its own. The drift usually happens three sentences later when the writer wants the scene to resolve quickly and makes a guarded character deliver a neat emotional speech.",
          "Another common cause is borrowing popular fanon traits without checking the source work. If a fandom jokes that a calm strategist panics over small errands, repeating that joke inside a serious chapter can make the character feel like a parody of themselves.",
        ],
        items: [
          "Turning a private coping habit into a sudden public confession",
          "Replacing a character's usual deflection tactic with therapy-speak",
          "Letting a soft domestic setting erase long-standing distrust or pride",
          "Giving every character in a room the same polite cadence and humor",
        ],
      },
      {
        title: "The three anchors of character voice",
        paragraphs: [
          "Before expanding a prompt, write down three brief observations from the original story: what the character notices first in a room, what they do when cornered, and what they refuse to admit aloud. Keep those three anchors beside your draft.",
          "Even in a relaxed slice-of-life headcanon, those instincts still operate at lower volume. A vigilante buying groceries still checks exits out of habit; a proud scholar helping a friend still frames the favor as practical efficiency.",
        ],
        table: {
          caption: "Comparing OOC shortcuts against in-character revisions",
          columns: ["Scene moment", "Common OOC shortcut", "In-character revision"],
          rows: [
            [
              "Caught doing a quiet favor",
              "Smiles warmly and admits they care deeply about everyone on the team.",
              "Changes the subject to an unrelated errand and leaves before thanks arrive.",
            ],
            [
              "Receiving an unexpected gift",
              "Tears up immediately and gives a long speech about feeling unworthy.",
              "Checks the wrapping for a catch, sets it carefully aside, and keeps it for months.",
            ],
            [
              "Disagreeing with a close ally",
              "Agrees right away to preserve a fluff mood with zero friction.",
              "Holds their ground on the method while quietly protecting the ally's goal.",
            ],
          ],
        },
      },
      {
        title: "Run the blank-name dialogue check",
        paragraphs: [
          "Copy your short draft into a scratch note and delete every character name and fandom term. Read the lines aloud. If two characters sound interchangeable, tighten their sentence length, word choice, and physical habits.",
          "Characters who avoid vulnerability tend to speak in shorter clauses and pivot toward objects or schedules. Characters who deflect with charm tend to over-explain trivial details while skipping the real question.",
        ],
        steps: [
          "Highlight the single line where the character feels least recognizable.",
          "Ask what they would do with their hands instead of explaining their feelings.",
          "Trim any sentence that summarizes an emotion the action already shows.",
          "Check whether the other person in the scene reacts to that evasion rather than ignoring it.",
        ],
      },
      {
        title: "When stretching character boundaries actually works",
        paragraphs: [
          "In-character does not mean frozen in place. Characters can soften, lose their temper, or ask for help when the scene earns the shift through time, exhaustion, or a specific turning point.",
          "If your headcanon takes place years after canon or inside a different timeline, signal that change early with one concrete detail so readers understand why the character's habits have evolved.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a fluff headcanon make a serious character OOC?",
        a: "No, as long as their warmth matches their personality. A stoic character can still share a warm moment through practical care, dry humor, or quiet loyalty instead of sudden sentimentality.",
      },
      {
        q: "How do I balance fanon jokes with canon personality?",
        a: "Decide your story's tone up front. Light comedy can lean into exaggerated quirks, while character studies work better when you verify key reactions against the source material.",
      },
      {
        q: "What if an adaptation changes a character's voice?",
        a: "Pick one primary version of the character for your scene and stay consistent with that baseline so readers know which timeline you are writing from.",
      },
    ],
    relatedLinks: [
      { href: "/guides/how-to-write-a-character-headcanon", label: "3 worked character headcanon examples" },
      { href: "/guides/headcanon-vs-canon", label: "Headcanon vs. canon explained" },
      { href: "/headcanon-template", label: "Track source facts in the worksheet" },
      { href: "/#generator", label: "Try the headcanon generator" },
    ],
  },
  {
    slug: "slow-burn-relationship-headcanons",
    title: "Slow-Burn Relationship Headcanons: Building Tension Through Habits",
    description:
      "Use everyday gestures, unspoken routines, and delayed recognition to craft slow-burn ship and pairing headcanons that feel earned across multiple scenes.",
    intro:
      "Strong slow-burn headcanons avoid rushing to a confession. Instead, they track the small, repeated habits two characters build long before either person names what those habits mean.",
    published: "2026-12-28",
    updated: "2026-12-28",
    sections: [
      {
        title: "Why repetition beats big romantic gestures",
        paragraphs: [
          "A single dramatic rescue can happen between strangers. A habit repeated every Tuesday for six months proves sustained attention. Readers feel slow-burn tension when they can see a pattern the characters themselves are still pretending is ordinary.",
          "Start with a mundane task both characters share: commuting, cooking late dinners, sorting gear, or covering shifts. Add one small adjustment one character makes solely for the other.",
        ],
      },
      {
        title: "Four stages of a slow-burn headcanon",
        paragraphs: [
          "One useful trick is to treat a relationship headcanon as a small ladder rather than a single static fact. Watch how the exact same action changes weight as trust grows.",
        ],
        table: {
          caption: "Tracking one shared habit across four slow-burn stages",
          columns: ["Stage", "Shared habit", "Emotional subtext"],
          rows: [
            [
              "1. Practical tolerance",
              "Leaves a spare coat on the chair because an unprepared partner slows the job down.",
              "Care is disguised completely as efficiency.",
            ],
            [
              "2. Unspoken expectation",
              "Buys the coat in a warmer fabric without mentioning the upgrade.",
              "Attention becomes deliberate, though still unnamed.",
            ],
            [
              "3. Outside notice",
              "A third friend asks whose coat it is and neither person corrects the assumption.",
              "Both realize other people can already read the routine.",
            ],
            [
              "4. Quiet acknowledgment",
              "Hands the coat over early and waits until the other fastens the collar.",
              "The excuse drops away without needing a grand monologue.",
            ],
          ],
        },
      },
      {
        title: "Give both characters a reason to hesitate",
        paragraphs: [
          "Slow burn stalls when the delay feels arbitrary. Give each character a credible reason to keep the boundary in place: professional distance, fear of ruining a reliable friendship, old rivalry habits, or misreading the other person's calm tone as indifference.",
          "When both people have active priorities outside the romance, every brief pause between missions or workdays carries natural weight.",
        ],
        items: [
          "One character thinks practical favors are normal; the other thinks favors mean obligation.",
          "Both remember the same past conversation differently and assume the other moved on.",
          "A shared obligation forces them into close quarters while forbidding open distraction.",
          "Each waits for a clear sign while overlooking the smaller signs they already give.",
        ],
      },
      {
        title: "Turn a slow-burn habit into a scene prompt",
        paragraphs: [
          "Break the routine once. Have the person who usually brings coffee forget their wallet, or have the person who always walks on the outside of the sidewalk hesitate when an old acquaintance passes by. Breaking a reliable pattern forces both characters to notice how much they counted on it.",
        ],
        steps: [
          "Name the routine both characters perform without discussing it.",
          "Choose a small interruption that stops the routine halfway through.",
          "Write each character's unspoken assumption about why the pause happened.",
          "End on one tiny adjustment that moves the relationship half a step closer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can slow-burn headcanons work for rivals or enemies-to-lovers?",
        a: "Yes. With rivals, the early habit usually begins as competitiveness or grudging respect, such as memorizing an opponent's weak spots and later using that knowledge to cover for them.",
      },
      {
        q: "How do I keep slow burn from feeling repetitive?",
        a: "Change the stakes or the witness each time the habit appears. Repeating the exact same beat with a small new consequence shows progress instead of stalling.",
      },
    ],
    relatedLinks: [
      { href: "/relationship-headcanon-generator", label: "Relationship headcanon generator" },
      { href: "/guides/relationship-headcanon-ideas", label: "Compare friends, romance, and rivals" },
      { href: "/ship-headcanon-generator", label: "Ship headcanon generator" },
      { href: "/fluff-headcanon-generator", label: "Fluff headcanon generator" },
    ],
  },
  {
    slug: "oc-backstory-template-and-examples",
    title: "OC Backstory Guide: Turning Small Details Into a Coherent Past",
    description:
      "Build grounded original character (OC) backstories from everyday habits, unresolved choices, and world constraints instead of listing disconnected facts.",
    intro:
      "Long biography sheets often collect facts that never show up in a scene. A stronger OC backstory starts with two or three visible habits in the present and traces each one back to a concrete experience.",
    published: "2026-12-28",
    updated: "2026-12-28",
    sections: [
      {
        title: "Work backward from present behavior",
        paragraphs: [
          "Readers meet your OC in the present tense before they ever hear about their childhood. Pick one habit the character repeats today, then ask what earlier environment made that habit useful.",
          "An OC who counts exits in a restaurant, haggles reflexively over small prices, or keeps emergency stitches in a jacket lining immediately implies a lived history without requiring three pages of exposition.",
        ],
      },
      {
        title: "A six-part OC backstory framework",
        paragraphs: [
          "Instead of filling fifty trivia blanks, answer six linked questions. Every answer should affect how the character makes decisions today.",
        ],
        table: {
          caption: "Six-part OC backstory framework with a worked original example",
          columns: ["Backstory layer", "Guiding question", "Worked example (Tavi, harbor courier)"],
          rows: [
            [
              "Starting world",
              "What daily rule shaped their early years?",
              "Grew up in a tidal port where missing a ferry meant losing a week of cargo pay.",
            ],
            [
              "Practical skill",
              "What did they learn out of necessity?",
              "Can read tide tables and repair soaked rope knots in the dark.",
            ],
            [
              "Turning choice",
              "What decision changed their direction?",
              "Took an unlicensed parcel inland to pay a family repair debt.",
            ],
            [
              "Unresolved cost",
              "What consequence still follows them?",
              "Still avoids the harbor clerk who covered their absence without asking questions.",
            ],
            [
              "Present habit",
              "What small quirk shows this past today?",
              "Checks every clock twice and refuses to sign receipts without reading the margin.",
            ],
            [
              "Blind spot",
              "Where does their old lesson fail now?",
              "Treats every generous offer as a hidden debt, pushing away honest allies.",
            ],
          ],
        },
      },
      {
        title: "Avoid the overloaded tragedy trap",
        paragraphs: [
          "Stacking five unrelated catastrophes onto one OC tends to flatten every event because none of them has room to breathe. One specific loss, mistake, or uprooting explored thoroughly feels far more human than a long catalog of disasters.",
          "Balance heavy history with ordinary anchors: a food they still miss, an old teacher whose phrase they repeat, or a minor skill they take quiet pride in.",
        ],
        items: [
          "Keep at least one mundane memory that has nothing to do with conflict.",
          "Leave two details intentionally undecided until a roleplay or chapter needs them.",
          "Give the OC a living connection, rival, or former mentor who remembers them differently.",
        ],
      },
      {
        title: "Test the backstory in one ordinary scene",
        paragraphs: [
          "Put your OC into a low-stakes situation such as splitting a meal check, borrowing a tool, or waiting out a storm with a stranger. Notice which backstory layer naturally shapes their reaction. If none of your notes change how they act, trim the filler and sharpen the turning choice.",
        ],
      },
    ],
    faqs: [
      {
        q: "How detailed should an OC backstory be before I start writing?",
        a: "Six to ten clear sentences is plenty to start. Writing real scenes will reveal which historical details matter and which ones can stay in the background.",
      },
      {
        q: "How do I fit an OC into an existing fandom without breaking canon?",
        a: "Place your OC in an adjacent role, neighborhood, or timeline gap that the original story leaves open, and let canon events ripple into their life rather than rewriting the main plot.",
      },
    ],
    relatedLinks: [
      { href: "/oc-headcanon-generator", label: "OC headcanon generator" },
      { href: "/oc-backstory-generator", label: "OC backstory generator" },
      { href: "/oc-questions-generator", label: "OC questions generator" },
      { href: "/guides/how-to-create-an-oc-headcanon", label: "Fill a six-field OC worksheet" },
    ],
  },
  {
    slug: "found-family-headcanon-guide",
    title: "Found Family Headcanons: Writing Group Dynamics Without Clutter",
    description:
      "Learn how to write three-to-five character found family headcanons where every member has a distinct role, friction point, and quiet way of showing loyalty.",
    intro:
      "Group headcanons fall flat when every character plays the same supportive role. Memorable found family dynamics work because mismatched personalities clash over small habits while showing up when it counts.",
    published: "2026-12-28",
    updated: "2026-12-28",
    sections: [
      {
        title: "Assign distinct group roles before writing",
        paragraphs: [
          "In a cast of three or four characters, give each person a different job during an ordinary problem such as a broken stove, a lost map, or a late-night return. When roles contrast, the group feels alive in three sentences.",
          "Avoid locking anyone into a one-word meme label. Instead of calling someone the 'chaos gremlin,' describe what they actually do when a plan goes wrong: improvising a detour, distracting a guard, or raiding the pantry at midnight.",
        ],
        table: {
          caption: "Balancing a four-character found family scene around one small crisis",
          columns: ["Role in the moment", "Visible action", "Natural friction"],
          rows: [
            [
              "The planner",
              "Writes a backup schedule and checks who packed spare batteries.",
              "Hates admitting when an improvised shortcut works better.",
            ],
            [
              "The peacemaker",
              "Puts a kettle on and steers two arguing teammates into separate tasks.",
              "Absorbs everyone else's stress until they snap over something tiny.",
            ],
            [
              "The instigator",
              "Tests a risky shortcut first so nobody else has to go in blind.",
              "Underestimates how much the others worry when they vanish.",
            ],
            [
              "The reluctant anchor",
              "Claims they are only staying temporarily while already memorizing everyone's routines.",
              "Gets defensive the moment someone calls the group a family.",
            ],
          ],
        },
      },
      {
        title: "Build group rituals around shared spaces",
        paragraphs: [
          "Found families form through repeated logistics: a communal table, a battered vehicle, a hallway coat rack, or a shared grocery list where everyone uses different handwriting. Anchoring a headcanon to a physical space lets multiple characters leave traces without crowding the dialogue.",
          "Small recurring arguments, like who owns the cracked mug or who keeps leaving boots by the doorway, carry warmth precisely because they imply the group expects to still live together next month.",
        ],
      },
      {
        title: "Keep small disagreements alive",
        paragraphs: [
          "Affection feels sharper next to mild irritation. Let two characters bicker over music volume or cooking shortcuts right before they back each other up against an outsider. Contrast keeps domestic group headcanons grounded and readable.",
        ],
        items: [
          "Limit each short headcanon to two active speakers plus one silent observer.",
          "Show care through action rather than having everyone hug at the end of every beat.",
          "Let pairings within the group have private jokes the rest of the cast does not share.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many characters fit cleanly in one headcanon?",
        a: "Two to four characters is the sweet spot. With more than four, split the cast into smaller sub-pairs interacting around the same event so every character still gets a distinct beat.",
      },
      {
        q: "How do I show a reluctant character bonding with a group?",
        a: "Have them adopt one tiny group habit first, such as buying an extra snack someone else likes or leaving a light on, while still denying that anything has changed.",
      },
    ],
    relatedLinks: [
      { href: "/multiple-character-headcanon-generator", label: "Multiple character headcanon generator" },
      { href: "/random-headcanon-generator", label: "Random 1-4 character generator" },
      { href: "/incorrect-quotes-generator", label: "Incorrect quotes generator" },
      { href: "/guides/relationship-headcanon-ideas", label: "Relationship headcanon ideas" },
    ],
  },
  {
    slug: "au-worldbuilding-for-character-headcanons",
    title: "Alternate Universe (AU) Headcanons: Keeping Characters Recognizable",
    description:
      "Translate a character's core motives, flaws, and relationships into a new Alternate Universe (AU) setting without losing what makes them familiar.",
    intro:
      "A great Alternate Universe headcanon changes the scenery while keeping the character's underlying engine intact. Whether you move a fantasy cast into a modern bakery or place everyday characters aboard a deep-space station, their core choices should still ring true.",
    published: "2026-12-28",
    updated: "2026-12-28",
    sections: [
      {
        title: "Translate motives, not just outfits",
        paragraphs: [
          "Dropping a character into a coffee shop or university AU only sticks when their new job recreates the same pressures they face in canon. A fiercely protective knight does not become passive in a modern setting; they become the night-shift manager who walks coworkers to the bus stop and argues with unfair suppliers.",
          "Write down two core drives from the original story, then ask what everyday role in your AU puts those drives under similar strain.",
        ],
        table: {
          caption: "Translating canon dynamics into believable AU equivalents",
          columns: ["Canon dynamic", "Core tension to keep", "Grounded AU equivalent"],
          rows: [
            [
              "Rival swordfighters",
              "Mutual respect hidden behind scorekeeping and stubborn pride.",
              "Competing pastry chefs sharing one cramped prep kitchen before a city festival.",
            ],
            [
              "Reluctant royalty and bodyguard",
              "Duty versus personal choice under public scrutiny.",
              "A touring musician and their practical road manager dodging press after shows.",
            ],
            [
              "Found-family mercenaries",
              "Loyalty forged by scarce resources and outside distrust.",
              "A small salvage crew keeping an aging freighter flying on tight margins.",
            ],
          ],
        },
      },
      {
        title: "Pick three setting rules that create instant scenes",
        paragraphs: [
          "You do not need a fifty-page world bible to write an AU headcanon. Choose three concrete rules about the new world: what costs money or time, what everyone complains about, and what counts as breaking etiquette.",
          "Those three details immediately supply props, errands, and interruptions for your character prompts so the AU feels lived-in instead of painted on.",
        ],
        steps: [
          "State the AU premise in one clear sentence.",
          "Choose one canon relationship tension you want to preserve unchanged.",
          "Replace magical or plot-specific objects with an everyday tool from the new setting.",
          "Drop both characters into a routine workday that goes slightly off script.",
        ],
      },
      {
        title: "Keep small nods subtle",
        paragraphs: [
          "Easter eggs work best when they fit the new setting naturally. A canon weapon can become a favorite worn kitchen knife or a battered fountain pen; a canon faction rivalry can become competing neighborhood bookshops. Subtle echoes reward longtime fans without confusing the scene.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is an AU still considered a headcanon?",
        a: "Yes, writers frequently brainstorm AU headcanons to explore how characters would behave in a different setting before committing to a full story. Labeling it clearly as an AU helps readers set expectations.",
      },
      {
        q: "How do I choose the right AU for a specific ship or character?",
        a: "Pick an AU that gives your characters a natural reason to cross paths repeatedly, such as shared workplaces, neighboring apartments, or competing teams.",
      },
    ],
    relatedLinks: [
      { href: "/au-prompt-generator", label: "AU prompt generator" },
      { href: "/scenario-headcanon-generator", label: "Scenario headcanon generator" },
      { href: "/fanfiction-plot-generator", label: "Fanfiction plot generator" },
      { href: "/guides/headcanon-vs-canon", label: "Compare canon, fanon, and AU" },
    ],
  },
  {
    slug: "turning-a-headcanon-into-a-scene",
    title: "How to Turn a One-Line Headcanon Into a Complete Fanfiction Scene",
    description:
      "A step-by-step drafting method for expanding a short character or ship headcanon prompt into a 500 to 1,500 word scene with pacing, dialogue, and a clean ending.",
    intro:
      "Generating a strong prompt takes ten seconds; turning that single sentence into a real scene is where many drafts stall. A five-beat structure helps you move from a static character quirk to a complete moment with a beginning, a turn, and a landing.",
    published: "2026-12-28",
    updated: "2026-12-28",
    diagram: {
      src: "/images/headcanon-workflow-diagram.svg",
      alt: "Four-step diagram showing how a small character habit becomes an interrupted moment and a finished scene.",
      caption: "Every short headcanon becomes a scene once a witness or obstacle interrupts the habit.",
    },
    sections: [
      {
        title: "Why static prompts stall on page one",
        paragraphs: [
          "A prompt like 'Character A secretly fixes broken items for friends' describes a repeated pattern, not a specific afternoon. If you start writing summaries of how they always do this, the draft reads like an encyclopedia entry instead of fiction.",
          "To start a scene, zoom in on one specific evening where the habit goes slightly wrong, gets noticed early, or costs more time than expected.",
        ],
      },
      {
        title: "The five-beat expansion blueprint",
        paragraphs: [
          "Take any one-line headcanon from a generator or worksheet and map it onto these five short beats before drafting paragraphs.",
        ],
        table: {
          caption: "Expanding a one-line prompt into a five-beat scene",
          columns: ["Scene beat", "Job in the story", "Example (repairing a teammate's cracked mug)"],
          rows: [
            [
              "1. The ordinary setup",
              "Establish time, place, and the character's routine in two sentences.",
              "Midnight in the empty kitchen; rain tapping the window while everyone else sleeps.",
            ],
            [
              "2. The hidden habit",
              "Show the character performing the headcanon detail through physical action.",
              "Carefully clamping a chipped ceramic handle with glue from a pocket repair tin.",
            ],
            [
              "3. The interruption",
              "Bring in a witness or small complication that breaks privacy.",
              "The mug's owner walks in barefoot looking for water and spots the clamp.",
            ],
            [
              "4. The deflection and push",
              "Let dialogue carry tension without spelling out every feeling.",
              "The fixer blames a cluttered counter; the owner notices the matching glue on two other mugs.",
            ],
            [
              "5. The quiet landing",
              "End on a changed gesture instead of a neat moral summary.",
              "The owner pours two glasses of water and sets one beside the repair tin without teasing.",
            ],
          ],
        },
      },
      {
        title: "Trim exposition and trust the object",
        paragraphs: [
          "When revising your scene, look for paragraphs where you explain why the character cares. Often a single physical detail, such as wiping glue off their thumb or pushing a warm mug across the table, already communicates the whole motive.",
          "End the scene one beat earlier than your first instinct. Stopping right after a concrete gesture or short reply leaves the emotional echo intact.",
        ],
        steps: [
          "Cut any opening paragraph that recaps the character's entire backstory.",
          "Keep the camera anchored on one physical object shared by both characters.",
          "Read the dialogue aloud to catch lines that sound like explanations written for the reader.",
          "Stop as soon as the small dynamic shifts by one notch.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a scene based on one headcanon be?",
        a: "Most single-headcanon scenes land cleanly between 400 and 1,200 words. If it grows much longer, check whether you are introducing a second conflict that belongs in its own chapter.",
      },
      {
        q: "Can I combine two generated headcanons in one scene?",
        a: "Yes, especially when one headcanon provides the setting or habit and the second supplies the interruption or relationship tension.",
      },
    ],
    relatedLinks: [
      { href: "/scenario-headcanon-generator", label: "Scenario headcanon generator" },
      { href: "/writing-prompt-generator", label: "Writing prompt generator" },
      { href: "/guides/how-to-write-a-character-headcanon", label: "3 worked character examples" },
      { href: "/#generator", label: "Generate a fresh headcanon" },
    ],
  },
];
