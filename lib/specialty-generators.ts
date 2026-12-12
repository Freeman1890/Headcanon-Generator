export interface SpecialtyPromptItem {
  id: string;
  category: string;
  label?: string;
  template: string;
}

export interface SpecialtyGeneratorConfig {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  castMode: 1 | 2;
  eyebrow: string;
  intro: string;
  categories: readonly { id: string; label: string }[];
  prompts: readonly SpecialtyPromptItem[];
  guideSections: readonly { title: string; body: string }[];
  faqs: readonly { q: string; a: string }[];
  aiMode: "character" | "relationship" | "oc";
  aiRelationshipKind?: "any" | "friendship" | "romance" | "rivals";
  aiTone?: "any" | "fluff";
  relatedPaths: readonly { href: string; label: string }[];
}

function makePrompts(
  prefix: string,
  rows: readonly [string, string, string?][]
): SpecialtyPromptItem[] {
  return rows.map(([category, template, label], index) => ({
    id: `${prefix}-${index + 1}`,
    category,
    template,
    ...(label ? { label } : {}),
  }));
}

export const SPECIALTY_GENERATORS: readonly SpecialtyGeneratorConfig[] = [
  {
    slug: "ship-headcanon-generator",
    path: "/ship-headcanon-generator",
    title: "Ship Headcanon Generator",
    metaTitle: "Free Ship Headcanon Generator for OTPs & Fanfiction (No Login)",
    metaDescription:
      "Roll free ship headcanons for any pairing or OTP. Enter two character names, pick soft, chaotic, or slow-burn categories, copy text, or save a PNG share card.",
    badge: "SHIP HEADCANON",
    castMode: 2,
    eyebrow: "Free ship & OTP generator · No login required",
    intro:
      "Enter any two characters, pick a ship vibe, and draw instant pairing headcanons for fanfiction, roleplay, or fandom edits. Every prompt works for canon ships, rarepairs, and OC pairings.",
    categories: [
      { id: "soft", label: "Soft & Domestic" },
      { id: "slowburn", label: "Slow Burn" },
      { id: "chaotic", label: "Chaotic & Funny" },
    ],
    prompts: makePrompts("ship", [
      ["soft", "{1} always checks whether {2} remembered to eat before asking how the mission or workday went, then casually slides half their own meal across the table."],
      ["soft", "{1} falls asleep on the couch during movies, and {2} has mastered the exact angle to slide a pillow under {1}'s head without waking them."],
      ["soft", "{1} keeps a spare hair tie, chapstick, or charger in their pocket exclusively because {2} forgets theirs three times a week."],
      ["soft", "{1} unconsciously leans closer whenever {2} starts explaining a niche interest, even if {1} barely understands half the vocabulary."],
      ["soft", "{1} warms cold hands on {2}'s mug before handing it over, pretending it is a quality check."],
      ["soft", "{2} saves every messy doodle or margin note {1} leaves behind in a single shoebox nobody else is allowed to open."],
      ["slowburn", "{1} and {2} have an entire shared routine on Tuesday evenings that everyone else assumes is a date, except neither of them has ever called it one."],
      ["slowburn", "{1} defends {2} in a room full of people with suspiciously specific detail, then insists afterward that it was purely a matter of principle."],
      ["slowburn", "{1} borrows {2}'s jacket during a sudden downpour and realizes halfway home that they have zero intention of giving it back quickly."],
      ["slowburn", "Whenever {2} gets complimented by a stranger, {1} abruptly becomes intensely focused on adjusting a collar or fixing a strap that was not crooked."],
      ["slowburn", "{1} remembers the exact song playing the first time {2} laughed genuinely around them, and freezes whenever it plays in a shop."],
      ["slowburn", "{1} and {2} sit shoulder to shoulder on a train with three empty rows around them and pretend it is only because the heater works better there."],
      ["chaotic", "{1} starts a ridiculous bet in a grocery store aisle, and {2} immediately doubles the stakes just to prove a point."],
      ["chaotic", "{1} claims they are banned from cooking together after one smoke-alarm incident, while {2} insists the alarm was overly sensitive."],
      ["chaotic", "{1} and {2} communicate across crowded rooms using eyebrow raises that everyone else misreads as an imminent fight."],
      ["chaotic", "{1} impulsively adopts the ugliest mug in a thrift shop, and {2} quietly buys a matching saucer a week later."],
      ["chaotic", "{1} refuses to ask for directions out of pride while {2} silently drops a pin on the map and times how long it takes {1} to admit they are lost."],
      ["chaotic", "{1} hides snacks on the highest shelf, only to catch {2} standing on a chair with a broomstick to knock them down."],
    ]),
    guideSections: [
      {
        title: "What makes a ship headcanon feel true to the pairing",
        body: "Strong ship headcanons grow out of contrast. Instead of making both characters act equally sentimental, let one show care through practical habits while the other responds with teasing, stubbornness, or quiet attention. When you can swap the two names and the scene feels different, the dynamic is working.",
      },
      {
        title: "Turn one ship prompt into a fic or TikTok slideshow",
        body: "Pick one prompt, add a specific object from your fandom, and end on a small line of dialogue. You can export any generated card as a 4:5 PNG image directly from this page to share on Tumblr, Pinterest, or fandom slideshows, or jump into the AI generator when you want five canon-specific ideas anchored to a custom scene.",
      },
    ],
    faqs: [
      { q: "Is this ship headcanon generator free without signing in?", a: "Yes. You can roll unlimited ship headcanons, switch categories, copy text, and download PNG cards directly in your browser with no account required." },
      { q: "Does it work for rarepairs, anime ships, and OC couples?", a: "Yes. Enter any two names from anime, games, books, TV shows, or original fiction. Optional fandom context is woven into the result card." },
      { q: "Can I get canon-specific AI headcanons for my ship?", a: "Yes. Click Generate 5 Custom AI Ideas to prefill the main AI generator in Relationship mode with your two character names and fandom." },
    ],
    aiMode: "relationship",
    aiRelationshipKind: "romance",
    relatedPaths: [
      { href: "/relationship-headcanon-generator", label: "Relationship Headcanon Generator" },
      { href: "/couple-headcanon-generator", label: "Couple Headcanon Generator" },
      { href: "/otp-prompt-generator", label: "OTP Prompt Generator" },
      { href: "/ship-dynamics-generator", label: "Ship Dynamics Generator" },
      { href: "/fluff-headcanon-generator", label: "Fluff Headcanon Generator" },
    ],
  },
  {
    slug: "couple-headcanon-generator",
    path: "/couple-headcanon-generator",
    title: "Couple Headcanon Generator",
    metaTitle: "Free Couple Headcanon Generator: Cute, Cozy & Funny Ideas",
    metaDescription:
      "Generate free couple headcanons for established pairs, newly dating characters, and OC couples. Explore domestic routines, dates, and playful habits instantly.",
    badge: "COUPLE HEADCANON",
    castMode: 2,
    eyebrow: "Free couple & domestic generator · No login required",
    intro:
      "Build lived-in domestic habits, date-night quirks, and playful couple arguments for any pair. Ideal for established-relationship fanfiction, cozy roleplay, and OC couple sheets.",
    categories: [
      { id: "domestic", label: "Domestic Life" },
      { id: "dates", label: "Date Nights" },
      { id: "playful", label: "Playful Teasing" },
    ],
    prompts: makePrompts("couple", [
      ["domestic", "{1} sets five morning alarms five minutes apart, while {2} wakes up on the first ring and turns the other four off in peaceful revenge."],
      ["domestic", "{1} organizes the bookshelf by color and {2} reorganizes it by author whenever {1} leaves town for more than two days."],
      ["domestic", "{1} always steals the blanket by 2 AM, so {2} started keeping a decoy throw blanket tucked at the foot of the bed."],
      ["domestic", "{1} narrates what they are cooking like a professional chef while {2} sits on the counter stealing ingredients before they hit the pan."],
      ["domestic", "{1} leaves sticky notes on the fridge with overly polite reminders, and {2} replies exclusively in tiny stick-figure drawings."],
      ["domestic", "Grocery trips with {1} and {2} always take twice as long because {1} reads every label and {2} sneaks one weird seasonal snack into the cart."],
      ["dates", "{1} plans an elaborate evening down to the minute, yet their favorite part always ends up being the unplanned late-night walk home with {2}."],
      ["dates", "{1} and {2} rate terrible movies on a strict ten-point scale and fiercely debate whether bad dialogue counts as bonus points."],
      ["dates", "{1} pretends not to care about arcade prizes until {2} fails twice at the claw machine, at which point {1} spends way too much winning the crooked plush."],
      ["dates", "Rain ruins their outdoor plan, so {1} and {2} turn the living room floor into an indoor picnic with takeout boxes and mismatched candles."],
      ["dates", "{1} always tries to order something different at their favorite cafe just so {2} can taste-test both dishes."],
      ["dates", "{2} secretly takes blurry candids of {1} looking excited about mundane things on every trip they take together."],
      ["playful", "{1} insists on carrying all the heavy bags in one trip to look impressive, and {2} walks slowly behind opening every door with exaggerated ceremony."],
      ["playful", "{1} and {2} have a strict rule against spoiling shows for each other, which {1} tests daily with dramatic, misleading hints."],
      ["playful", "{1} wears {2}'s oversized hoodie around the house and acts completely baffled when {2} asks where it disappeared to."],
      ["playful", "{1} exaggerates minor inconveniences just to make {2} laugh, and {2} always plays along like a serious courtroom judge."],
      ["playful", "{1} tries to win board games through diplomacy while {2} plays like a ruthless tycoon and refuses to apologize."],
      ["playful", "Whenever {1} wins a tiny argument, {2} dramatically demands a formal written apology signed on a napkin."],
    ]),
    guideSections: [
      {
        title: "Writing established couples without losing tension",
        body: "Established couples stay interesting when their routines reveal small friction: different sleep schedules, opposite packing habits, or competing ideas of a relaxing weekend. Ordinary compromises make affection feel earned and specific rather than sugary.",
      },
      {
        title: "Use couple headcanons as chapter warmups",
        body: "Drop a two-sentence domestic habit between heavy plot chapters to remind readers why the characters fight to stay together. Save your favorites or export PNG cards directly for OC moodboards and fandom posts.",
      },
    ],
    faqs: [
      { q: "How is a couple headcanon different from a slow-burn ship prompt?", a: "Couple headcanons focus on pairs who are already comfortable together: shared apartments, road trips, daily habits, and playful routines rather than the moment they first confess." },
      { q: "Can I use this for original character (OC) couples?", a: "Yes. Leave the fandom field blank or enter your own story setting to generate instant couple dynamics for OCs." },
      { q: "Is there any limit on free rolls?", a: "No. Roll as many combinations as you want for free without signing in." },
    ],
    aiMode: "relationship",
    aiRelationshipKind: "romance",
    aiTone: "fluff",
    relatedPaths: [
      { href: "/ship-headcanon-generator", label: "Ship Headcanon Generator" },
      { href: "/relationship-headcanon-generator", label: "Relationship Headcanon Generator" },
      { href: "/fluff-headcanon-generator", label: "Fluff Headcanon Generator" },
      { href: "/otp-prompt-generator", label: "OTP Prompt Generator" },
    ],
  },
  {
    slug: "otp-prompt-generator",
    path: "/otp-prompt-generator",
    title: "OTP Prompt Generator",
    metaTitle: "Free OTP Prompt Generator for Ships, Fluff & Angst Scenes",
    metaDescription:
      "Draw free OTP writing prompts for your favorite pairing. Choose fluff, angst, hurt/comfort, or comedy prompts with custom names and instant PNG card export.",
    badge: "OTP PROMPT",
    castMode: 2,
    eyebrow: "Free OTP scene & fic prompt generator · No login",
    intro:
      "Break writer's block for your One True Pairing. Enter two character names and draw scene-ready OTP prompts across fluff, hurt/comfort, and tension without creating an account.",
    categories: [
      { id: "fluff", label: "Fluff & Comfort" },
      { id: "hurtcomfort", label: "Hurt / Comfort" },
      { id: "tension", label: "High Tension" },
    ],
    prompts: makePrompts("otp", [
      ["fluff", "{1} gets caught in a sudden storm without an umbrella and knocks on {2}'s door looking miserable, only for {2} to already have a dry towel waiting."],
      ["fluff", "{1} tries to teach {2} a hobby they have done for years and realizes halfway through that {2} is purposefully messing up just to stay close."],
      ["fluff", "{1} and {2} accidentally buy each other almost identical gifts after spending two weeks swearing they had not planned anything."],
      ["fluff", "{1} falls asleep leaning against {2} on a late train, and {2} lets their actual stop pass rather than wake them up."],
      ["fluff", "{1} hums while cleaning up after a long evening, unaware that {2} is leaning in the doorway memorizing the tune."],
      ["fluff", "A power outage forces {1} and {2} to finish dinner by flashlight, turning an ordinary Tuesday into a memory neither forgets."],
      ["hurtcomfort", "{1} insists the scrape on their hand is nothing until {2} silently pulls out a first-aid kit and refuses to let them leave the chair."],
      ["hurtcomfort", "After a nightmare, {1} goes to the kitchen for water at 3 AM and finds {2} already awake, quietly putting the kettle on for two."],
      ["hurtcomfort", "{1} tries to hide how badly a failure hit them, and {2} sits beside them without offering cheap advice until {1} is ready to speak."],
      ["hurtcomfort", "{2} notices {1}'s hands shaking after a close call and casually asks {1} to hold a warm mug just to ground them."],
      ["hurtcomfort", "{1} finally admits they are exhausted, and {2} takes over the watch without making a speech about it."],
      ["hurtcomfort", "{1} expects {2} to be furious after a reckless rescue; instead {2} just checks their pulse twice and leans their forehead against {1}'s shoulder."],
      ["tension", "{1} and {2} are forced to share one tiny hiding spot while waiting for danger to pass, close enough to hear every held breath."],
      ["tension", "{1} catches {2} packing a bag before dawn without saying goodbye and blocks the doorway with a single quiet question."],
      ["tension", "A truth spell or high-stakes bet forces {1} to answer one honest question, and {2} immediately regrets asking what they really think."],
      ["tension", "{1} has to pretend to be strangers with {2} at a formal gathering, except neither of them is convincing when someone else flirts with {2}."],
      ["tension", "{1} discovers a secret {2} kept to protect them and has to decide whether to stay angry or be grateful."],
      ["tension", "Only one seat remains on the last transport out of town, and {1} and {2} spend precious seconds arguing over who stays behind."],
    ]),
    guideSections: [
      {
        title: "How to pick the right OTP prompt for a one-shot",
        body: "The best one-shot prompts start five minutes before the emotional turn. Drop your characters directly into the rain, the quiet kitchen, or the crowded room instead of summarizing how they got there, and let one concrete action carry the subtext.",
      },
      {
        title: "Scale from a single prompt to a full fic outline",
        body: "Once an OTP prompt clicks, ask two follow-up questions: what is each character afraid to say aloud, and what small interruption forces their hand? If you want five tailored outlines built around your fandom, try our Fanfiction Plot Generator or main AI Headcanon Generator.",
      },
    ],
    faqs: [
      { q: "What does OTP mean in fanfiction?", a: "OTP stands for One True Pairing: a writer or reader's favorite fictional ship, whether romantic, slow-burn, or deeply devoted." },
      { q: "Can I use these OTP prompts for platonic duos or friendships?", a: "Yes. Almost every comfort, storm, and high-tension prompt adapts cleanly to found-family duos, siblings, or best friends." },
      { q: "Are these prompts free to use in AO3, Wattpad, or Tumblr fics?", a: "Yes. Every prompt on this page is an original writing starter you can adapt, rewrite, and publish freely in your own stories." },
    ],
    aiMode: "relationship",
    aiRelationshipKind: "romance",
    relatedPaths: [
      { href: "/ship-headcanon-generator", label: "Ship Headcanon Generator" },
      { href: "/ship-dynamics-generator", label: "Ship Dynamics Generator" },
      { href: "/au-prompt-generator", label: "AU Prompt Generator" },
      { href: "/angst-headcanon-generator", label: "Angst Headcanon Generator" },
      { href: "/fanfiction-plot-generator", label: "Fanfiction Plot Generator" },
    ],
  },
  {
    slug: "ship-dynamics-generator",
    path: "/ship-dynamics-generator",
    title: "Ship Dynamics Generator",
    metaTitle: "Free Ship Dynamics Generator: Tropes & Pair Chemistry",
    metaDescription:
      "Roll free ship dynamics and relationship tropes for two characters or OCs. Discover grumpy x sunshine, rivals, and chaotic pair chemistry with scene starters.",
    badge: "SHIP DYNAMIC",
    castMode: 2,
    eyebrow: "Free relationship trope & chemistry generator · No login",
    intro:
      "Need instant chemistry for a ship, duo, or OC pairing? Roll classic and fresh ship dynamics paired with concrete scene hooks showing how the two personalities clash and click.",
    categories: [
      { id: "classic", label: "Classic Contrasts" },
      { id: "chaotic", label: "Chaotic Duos" },
      { id: "devoted", label: "Quiet Devotion" },
    ],
    prompts: makePrompts("dynamic", [
      ["classic", "{1} is the meticulous planner with color-coded backups; {2} improvises through sheer luck and somehow makes {1}'s plan work twice as well.", "Planner x Improviser"],
      ["classic", "{1} looks intimidating to strangers and soft only around {2}; {2} looks harmless to everyone until someone threatens {1}.", "Scary-Soft x Polite-Fierce"],
      ["classic", "{1} claims to hate noise and crowds, yet patiently listens to {2} talk for an hour without checking the clock once.", "Grumpy x Sunshine"],
      ["classic", "{1} fell first and tried to hide it behind sarcasm; {2} fell harder and became completely obvious the moment they realized.", "Fell First x Fell Harder"],
      ["classic", "{1} collects every stray problem in town while {2} sighs loudly and pulls out the supplies to help solve it anyway.", "Idealist x Pragmatist"],
      ["classic", "{1} always knows the exact rulebook; {2} knows every loophole and delights in citing them back to {1}.", "Rule-Keeper x Loophole-Finder"],
      ["chaotic", "{1} starts wild plans with zero exit strategy, and {2} is the only person reckless enough to jump in and smart enough to get them both out.", "Spark x Getaway Driver"],
      ["chaotic", "{1} and {2} share one functional brain cell during emergencies, and neither can agree whose turn it is to hold it.", "Mutual Chaos"],
      ["chaotic", "{1} lies effortlessly to everyone except {2}, who sees through them in two seconds flat and calls them out with a raised eyebrow.", "Smooth Talker x Human Lie Detector"],
      ["chaotic", "{1} insists they are mortal enemies; {2} treats their rivalry like an elaborate competitive courtship.", "Serious Rival x Playful Rival"],
      ["chaotic", "{1} overthinks a two-word text for forty minutes while {2} sent it while half-asleep eating cereal.", "Overthinker x Zero-Filter"],
      ["chaotic", "{1} is dramatic about minor papercuts and calm during disasters; {2} is the exact reverse.", "Inverted Panic Levels"],
      ["devoted", "{1} never says emotional things aloud, so {2} learned to read every repaired coat, saved seat, and warm drink as a love letter.", "Acts of Service x Quiet Observer"],
      ["devoted", "{1} thinks they are hard to love; {2} treats learning {1}'s small preferences like the easiest task in the world.", "Guarded x Patient"],
      ["devoted", "{1} remembers every story {2} tells in passing and quietly brings up the details months later when {2} feels overlooked.", "Talker x Collector of Details"],
      ["devoted", "{1} and {2} grew up on opposite sides of the same world and still choose to meet in the quiet middle.", "Worlds Apart x Shared Ground"],
      ["devoted", "{1} takes care of everyone else first; {2} is the only one stubborn enough to insist {1} sit down and rest.", "Caretaker x Caretaker's Keeper"],
      ["devoted", "{1} and {2} rarely agree on tactics, yet never hesitate for a split second to trust each other with their backs.", "Opposite Methods x Total Trust"],
    ]),
    guideSections: [
      {
        title: "Why dynamics matter more than labels",
        body: "Labels like 'grumpy x sunshine' are a shorthand, not a whole script. The spark comes from what each character notices, tolerates, or challenges in the other during an everyday problem. Always test a dynamic by putting both characters in a mundane errand or a tight deadline.",
      },
      {
        title: "Pair dynamics with OC development",
        body: "Rolling a ship dynamic is one of the fastest ways to sharpen an original character who feels flat. Giving an OC a Foil, Rival, or Caretaker immediately reveals habits and flaws you would not notice in a solo bio.",
      },
    ],
    faqs: [
      { q: "What is a ship dynamic?", a: "A ship dynamic describes the recurring personality contrast or emotional pattern between two characters, such as grumpy x sunshine, planner x improviser, or quiet devotion." },
      { q: "Can I use ship dynamics for friendships or siblings?", a: "Yes. Contrasts like Rule-Keeper x Loophole-Finder or Planner x Improviser work just as well for best friends, found family, and D&D party duos." },
      { q: "Can I save the dynamic as an image?", a: "Yes. Click Save PNG Card on any result to download a crisp 4:5 shareable card for Tumblr, Pinterest, or TikTok." },
    ],
    aiMode: "relationship",
    aiRelationshipKind: "any",
    relatedPaths: [
      { href: "/ship-headcanon-generator", label: "Ship Headcanon Generator" },
      { href: "/otp-prompt-generator", label: "OTP Prompt Generator" },
      { href: "/random-trope-generator", label: "Random Trope Generator" },
      { href: "/relationship-headcanon-generator", label: "Relationship Headcanon Generator" },
    ],
  },
  {
    slug: "fluff-headcanon-generator",
    path: "/fluff-headcanon-generator",
    title: "Fluff Headcanon Generator",
    metaTitle: "Free Fluff Headcanon Generator: Warm & Soft Scene Ideas",
    metaDescription:
      "Generate free fluff headcanons for characters, ships, and OCs. Roll cozy, wholesome, low-stakes everyday moments for fanfiction and roleplay with zero login.",
    badge: "FLUFF HEADCANON",
    castMode: 1,
    eyebrow: "Free wholesome & cozy headcanon generator · No login",
    intro:
      "Need soft, low-stakes warmth after a heavy arc? Enter any character or OC and roll wholesome fluff headcanons centered on quiet kindness, cozy habits, and comfort routines.",
    categories: [
      { id: "cozy", label: "Cozy Routines" },
      { id: "kindness", label: "Quiet Kindness" },
      { id: "wholesome", label: "Wholesome Quirks" },
    ],
    prompts: makePrompts("fluff", [
      ["cozy", "{1} keeps a dedicated blanket draped over the back of one chair and gets quietly delighted whenever a visitor reaches for it without asking."],
      ["cozy", "On rainy afternoons, {1} opens the window just one inch so they can hear the rain while staying wrapped in a warm sweater."],
      ["cozy", "{1} has a favorite chipped mug they refuse to replace because the handle fits their fingers better than any matching set."],
      ["cozy", "{1} always bakes or cooks slightly too much on weekends so they have an excuse to drop leftovers off for people they care about."],
      ["cozy", "{1} falls asleep fastest when someone else is quietly reading, typing, or talking softly in the next room."],
      ["cozy", "{1} keeps a small jar of pressed leaves, ticket stubs, and good-day souvenirs on the windowsill where morning light hits it."],
      ["kindness", "{1} remembers how everyone in their circle takes their coffee or tea and never makes a big deal out of getting it right."],
      ["kindness", "{1} quietly loosens tight jar lids before putting them back in the pantry after noticing a friend struggling with one."],
      ["kindness", "{1} keeps spare warm socks and umbrellas near the entryway purely so guests never have to go home cold."],
      ["kindness", "{1} sends a quick 'made it home safe?' message even when the trip was only ten minutes down the road."],
      ["kindness", "{1} saves the ripest piece of fruit or the corner brownie without announcing it, just sliding the plate over mid-conversation."],
      ["kindness", "{1} claps loudest at small victories that nobody else realized were hard to win."],
      ["wholesome", "{1} greets neighborhood cats and dogs by full, invented formal titles and checks whether they remember them the next week."],
      ["wholesome", "{1} gets unexpectedly competitive over harmless board games, then immediately helps the loser shuffle the cards for a rematch."],
      ["wholesome", "{1} tries to sing quietly while doing chores and instantly switches to humming the second anyone walks past the door."],
      ["wholesome", "{1} saves silly compliments people gave them years ago and still smiles when they remember the exact wording."],
      ["wholesome", "{1} buys plants that look slightly sad at the store because they are convinced the plant just needs a fairer chance."],
      ["wholesome", "{1} lights up when teaching someone a small skill they love, slowing down eagerly at every question."],
    ]),
    guideSections: [
      {
        title: "Keep fluff grounded instead of overly sweet",
        body: "The most memorable fluff headcanons use tiny, believable actions: opening a window for rain, loosening a jar lid, or saving a chipped mug. Grounded details let even serious or stoic characters feel warm without breaking their voice.",
      },
      {
        title: "Combine fluff with a fandom setting",
        body: "Add your character's fandom above to label the card, or head into the AI generator with Tone set to Fluff when you want five canon-aware warm scenes tailored to your exact cast.",
      },
    ],
    faqs: [
      { q: "What is a fluff headcanon?", a: "Fluff refers to warm, cozy, low-stakes fanfiction or character ideas focused on comfort, gentle humor, and affection without heavy tragedy or drama." },
      { q: "Can I use fluff headcanons for tough or serious characters?", a: "Yes. Showing a serious character's quiet kindness through practical habits is one of the most popular ways to write in-character fluff." },
      { q: "Is this tool free with no account?", a: "Yes. Roll unlimited fluff headcanons, copy text, or download PNG share cards right away." },
    ],
    aiMode: "character",
    aiTone: "fluff",
    relatedPaths: [
      { href: "/angst-headcanon-generator", label: "Angst Headcanon Generator" },
      { href: "/couple-headcanon-generator", label: "Couple Headcanon Generator" },
      { href: "/ship-headcanon-generator", label: "Ship Headcanon Generator" },
      { href: "/random-headcanon-generator", label: "Random Headcanon Generator" },
    ],
  },
  {
    slug: "angst-headcanon-generator",
    path: "/angst-headcanon-generator",
    title: "Angst Headcanon Generator",
    metaTitle: "Free Angst Headcanon Generator: Hurt/Comfort & Tension",
    metaDescription:
      "Roll free angst headcanons for emotional fanfiction, OCs, and dramatic character studies. Explore unspoken grief, loyalty pressure, and quiet vulnerability.",
    badge: "ANGST HEADCANON",
    castMode: 1,
    eyebrow: "Free angst & emotional tension generator · No login",
    intro:
      "Explore quiet emotional weight, unspoken regret, and high-stakes loyalty without melodrama. Enter any character or OC to roll grounded angst headcanons for dramatic chapters and hurt/comfort fics.",
    categories: [
      { id: "unspoken", label: "Unspoken Weight" },
      { id: "trust", label: "Trust & Distance" },
      { id: "aftermath", label: "Quiet Aftermath" },
    ],
    prompts: makePrompts("angst", [
      ["unspoken", "{1} still reaches for a second cup out of muscle memory before remembering the person who used to sit across the table is gone."],
      ["unspoken", "{1} keeps an unsent letter folded inside a book they no longer open, because throwing it away feels too final and sending it feels too late."],
      ["unspoken", "{1} jokes loudest in the exact rooms where they feel most replaceable."],
      ["unspoken", "{1} memorizes every exit and sightline upon entering a peaceful room, even years after the danger ended."],
      ["unspoken", "{1} apologizes for small inconveniences with terrifying fluency, yet cannot bring themselves to ask for help when something truly hurts."],
      ["unspoken", "{1} keeps a promise made to someone who no longer remembers asking for it."],
      ["trust", "{1} always packs light enough to leave in five minutes, even in a place they swore was finally home."],
      ["trust", "{1} flinches more at unexpected gentleness than at hostility, because hostility has rules they already know how to survive."],
      ["trust", "{1} watches everyone else's reactions before deciding whether it is safe to show how tired they actually are."],
      ["trust", "{1} lets people believe a harsher rumor about them because correcting it would require explaining a vulnerability they refuse to share."],
      ["trust", "{1} counts favors like debts and gets restless whenever someone gives them kindness they cannot immediately repay."],
      ["trust", "{1} rehearses what they will say if their closest ally finally walks away, just so the silence will not catch them off guard."],
      ["aftermath", "{1} cleans up after a crisis with steady hands, and only starts shaking once the room is empty and the kettle clicks off."],
      ["aftermath", "{1} avoids a perfectly ordinary song, street, or smell because it pulls them straight back to a day they survived by luck."],
      ["aftermath", "{1} repairs an old scar, torn coat, or cracked keepsake themselves because letting anyone else touch it feels like handing over proof they broke."],
      ["aftermath", "{1} stays awake long after everyone else is safe, convinced that letting their guard down is what invites the next loss."],
      ["aftermath", "{1} has a hard time recognizing their own younger self in old photographs, as if that version belonged to a gentler timeline."],
      ["aftermath", "When asked if they are alright, {1} answers 'always' so automatically that only someone who truly knows them catches the half-second pause."],
    ]),
    guideSections: [
      {
        title: "Writing resonant angst without overwriting",
        body: "Quiet restraint hits harder than long speeches. Show the character's burden through an automatic habit: packing too light, setting out an extra cup by mistake, or staying calm until the door shuts. Let the reader connect the emotional dots.",
      },
      {
        title: "Balance angst with a comfort beat",
        body: "Many fanfiction readers love angst most when another character finally notices the quiet habit. Pair any prompt above with a second character from our OTP Prompt Generator to build a complete hurt/comfort scene.",
      },
    ],
    faqs: [
      { q: "Is this angst generator suitable for general-audience fanfiction?", a: "Yes. Every prompt focuses on emotional tension, loyalty, memory, and vulnerability without graphic violence or explicit content." },
      { q: "Can I use these prompts for villain or anti-hero headcanons?", a: "Yes. Unspoken regret, guarded trust, and survival habits are especially strong for complex villains, rivals, and morally gray OCs." },
      { q: "Does it require credits or login?", a: "No. This browser tool is completely free and unlimited." },
    ],
    aiMode: "character",
    relatedPaths: [
      { href: "/fluff-headcanon-generator", label: "Fluff Headcanon Generator" },
      { href: "/otp-prompt-generator", label: "OTP Prompt Generator" },
      { href: "/oc-backstory-generator", label: "OC Backstory Generator" },
      { href: "/scenario-headcanon-generator", label: "Scenario Headcanon Generator" },
    ],
  },
  {
    slug: "au-prompt-generator",
    path: "/au-prompt-generator",
    title: "AU Prompt Generator",
    metaTitle: "Free AU Prompt Generator: Coffee Shop, Soulmate & More",
    metaDescription:
      "Generate free Alternate Universe (AU) prompts for fanfiction and ships. Roll Coffee Shop AU, Soulmate AU, Royalty AU, and Fantasy AU ideas with custom names.",
    badge: "AU PROMPT",
    castMode: 2,
    eyebrow: "Free Alternate Universe prompt generator · No login",
    intro:
      "Drop your favorite characters or OCs into a brand-new world. Roll instant Alternate Universe (AU) premises across Coffee Shop, Soulmate, Royalty, and Modern/Fantasy setups.",
    categories: [
      { id: "coffeeshop", label: "Coffee Shop & Cozy" },
      { id: "soulmate", label: "Soulmate & Magic" },
      { id: "royalty", label: "Royalty & Fantasy" },
    ],
    prompts: makePrompts("au", [
      ["coffeeshop", "Coffee Shop AU: {1} runs the quiet late-night bakery across from the hospital or studio where {2} works, and starts saving one warm pastry every shift before they ever trade names."],
      ["coffeeshop", "Bookshop & Florist AU: {1}'s secondhand bookshop shares a leaky alleyway with {2}'s flower stall, leading to an escalating war of polite notes taped to the back door."],
      ["coffeeshop", "Coffee Shop AU: {1} invents absurdly complicated drink orders just to see if barista {2} will finally break character, until {2} names the drink after {1} on the chalkboard."],
      ["coffeeshop", "Neighbors AU: {1} and {2} live in adjacent apartments with thin walls and start communicating through shared playlists and hallway favors before meeting face-to-face."],
      ["coffeeshop", "Late-Night Radio AU: {1} hosts a sleepy midnight radio show and {2} is the regular caller who always requests songs for weirdly specific emergencies."],
      ["coffeeshop", "Library AU: {1} keeps finding margin debates written in pencil inside rare library books and leaves replies until they finally catch {2} checking out the next volume."],
      ["soulmate", "Soulmate AU: Whatever {1} doodles on their wrist appears on {2}'s skin, which becomes awkward the day {1} writes an angry grocery list during a formal meeting."],
      ["soulmate", "Soulmate Timer AU: {1}'s countdown clock hits zero in the middle of a crowded train station, right as {2} trips and spills coffee over both of their shoes."],
      ["soulmate", "Red String AU: {1} can see everyone's glowing threads except their own, until {2} accidentally tugs on an invisible line connecting their sleeves."],
      ["soulmate", "Shared Dream AU: {1} and {2} keep meeting in the same recurring dream cafe, convinced the other is imaginary until they recognize the same scar in real life."],
      ["soulmate", "First Words AU: The first sentence {2} is destined to say to {1} sounds like an insult, so {1} spends years braced for an enemy instead of a partner."],
      ["soulmate", "Echo AU: Whenever {1} gets nervous, {2} hears a faint tune in the distance, and finally tracks the melody across town during a festival."],
      ["royalty", "Royalty & Guard AU: {1} is the heir who keeps sneaking out of the palace to see how the city actually lives, and {2} is the exhausted guard who always catches them at the exact same gate."],
      ["royalty", "Rival Kingdoms AU: {1} and {2} are sent as diplomatic hostages to keep a fragile truce, only to discover they are the only two people in court telling the truth."],
      ["royalty", "Monster Hunter AU: {1} tracks a rumored curse through the mountain border and finds {2} quietly running a sanctuary for the creatures everyone fears."],
      ["royalty", "Skyship Crew AU: {1} is a grounded navigator with a stolen map and {2} is the captain who agrees to fly the forbidden route for half the treasure and all the credit."],
      ["royalty", "Magic Academy AU: {1} and {2} are paired as lab partners after an accident binds their spells together for a full semester."],
      ["royalty", "Time-Loop AU: {1} has relived the same royal banquet fourteen times trying to stop a disaster, and on loop fifteen {2} calmly asks why {1} already knows what the orchestra will play next."],
    ]),
    guideSections: [
      {
        title: "Keep character voices intact inside an AU",
        body: "The charm of an Alternate Universe is seeing familiar personalities solve totally new problems. Even if you move a swordsman into a coffee shop or a student into a royal court, keep their core pride, stubbornness, or loyalty recognizable.",
      },
      {
        title: "Pick one AU rule and test its limits",
        body: "For Soulmate or Fantasy AUs, avoid burying chapter one in lore. Show the rule breaking or causing a funny inconvenience in the very first scene so both characters immediately have to react.",
      },
    ],
    faqs: [
      { q: "What is an AU in fanfiction?", a: "AU stands for Alternate Universe: placing existing characters into a different setting or premise (like a Coffee Shop, Soulmate world, or Fantasy kingdom) while keeping their core personalities." },
      { q: "Can I use these AU prompts for original characters?", a: "Yes. Enter any two OC names to generate instant story premises for original romance, fantasy, or slice-of-life fiction." },
      { q: "Can I expand an AU prompt into a full plot outline?", a: "Yes. Copy any AU prompt into our Fanfiction Plot Generator or AI Headcanon Generator's Scene field for five custom story beats." },
    ],
    aiMode: "relationship",
    aiRelationshipKind: "romance",
    relatedPaths: [
      { href: "/otp-prompt-generator", label: "OTP Prompt Generator" },
      { href: "/ship-headcanon-generator", label: "Ship Headcanon Generator" },
      { href: "/random-trope-generator", label: "Random Trope Generator" },
      { href: "/fanfiction-plot-generator", label: "Fanfiction Plot Generator" },
    ],
  },
  {
    slug: "texting-headcanon-generator",
    path: "/texting-headcanon-generator",
    title: "Texting Headcanon Generator",
    metaTitle: "Free Texting Headcanon Generator: Character Phone Habits",
    metaDescription:
      "Generate free texting headcanons for characters, ships, and OCs. Roll hilarious phone habits, punctuation quirks, emoji styles, and 3 AM chat chaos for TikTok & fics.",
    badge: "TEXTING HEADCANON",
    castMode: 1,
    eyebrow: "Free modern AU & phone-habit generator · No login",
    intro:
      "How does your character text? All lowercase chaos, formal punctuation, voice notes, or leaving everyone on read? Roll instant texting headcanons ideal for social-media AUs, group-chat fics, and TikTok edits.",
    categories: [
      { id: "style", label: "Typing & Punctuation" },
      { id: "groupchat", label: "Group Chat Chaos" },
      { id: "latenight", label: "3 AM & Habits" },
    ],
    prompts: makePrompts("texting", [
      ["style", "{1} types every single text with formal capitalization, complete sentences, and a period at the end, making even 'On my way.' feel like a legal warning."],
      ["style", "{1} splits one thought into nine consecutive two-word texts so your phone buzzes like an incoming emergency just to ask what is for dinner."],
      ["style", "{1} refuses to use modern slang correctly on purpose and replies to dramatic news with a single thumbs-up emoji."],
      ["style", "{1} writes three-paragraph thoughtful replies in their head, forgets to hit send, and wonders two days later why nobody answered."],
      ["style", "{1} sends four-minute voice notes instead of typing whenever they are walking, complete with background wind noise and sudden side quests."],
      ["style", "{1} leaves typos completely uncorrected unless the typo accidentally makes them sound polite."],
      ["groupchat", "{1} stays completely silent in the group chat for two weeks, then drops one devastatingly accurate meme and vanishes again."],
      ["groupchat", "{1} changes everyone's nickname in the group chat at midnight and denies all involvement the next morning."],
      ["groupchat", "{1} uses the group chat exclusively to ask 'did anyone lock the door' and never reacts to anyone else's messages."],
      ["groupchat", "{1} replies to a three-hour argument by quoting the very first message with a single question mark."],
      ["groupchat", "{1} sends blurry photos of stray animals or weird signs with zero caption and expects immediate praise."],
      ["groupchat", "{1} starts a poll for where to eat, votes last, and somehow overrides the winning option anyway."],
      ["latenight", "{1} keeps their phone permanently at 7% battery and treats finding a charger like an extreme sport."],
      ["latenight", "{1} sends bizarre 2:47 AM existential questions to the one friend they know is still awake, then acts completely normal at breakfast."],
      ["latenight", "{1} has 84 unread notifications from everyone else, yet replies to their favorite person in under twelve seconds."],
      ["latenight", "{1} screenshots embarrassing texts from friends and stores them in a dedicated folder labeled 'Evidence.'"],
      ["latenight", "{1} types, deletes, and retypes a simple message for six solid minutes while the three typing dots slowly drive the other person insane."],
      ["latenight", "{1} accidentally calls people when trying to clear notifications and insists 'since you picked up, listen to this' instead of admitting it was a pocket dial."],
    ]),
    guideSections: [
      {
        title: "Why texting headcanons go viral in fandoms",
        body: "Phone habits translate a character's personality into instant modern comedy. A stoic warrior sending single-period replies or a chaotic genius spamming nine messages in a row immediately sparks debates in TikTok comments and Tumblr reblogs.",
      },
      {
        title: "Turn phone habits into a social-media AU",
        body: "Use two contrasting texting styles together to kick off a Modern AU chapter or Incorrect Quotes exchange. Click Save PNG Card on any roll to create ready-to-post fandom graphics.",
      },
    ],
    faqs: [
      { q: "Can I use texting headcanons for fantasy or historical characters?", a: "Yes. Putting fantasy, anime, or historical characters into a Modern AU group chat is one of the funniest ways to test their canon voices." },
      { q: "How do I export a card for TikTok or Tumblr?", a: "Click Save PNG Card under any generated headcanon to download a high-resolution 4:5 card with your character and fandom name." },
      { q: "Is this texting headcanon generator free?", a: "Yes. Unlimited rolls and PNG downloads are completely free with no sign-in." },
    ],
    aiMode: "character",
    relatedPaths: [
      { href: "/incorrect-quotes-generator", label: "Incorrect Quotes Generator" },
      { href: "/au-prompt-generator", label: "AU Prompt Generator" },
      { href: "/fluff-headcanon-generator", label: "Fluff Headcanon Generator" },
      { href: "/random-headcanon-generator", label: "Random Headcanon Generator" },
    ],
  },
  {
    slug: "oc-backstory-generator",
    path: "/oc-backstory-generator",
    title: "OC Backstory Generator",
    metaTitle: "Free OC Backstory Generator: Hooks, Secrets & Flaws",
    metaDescription:
      "Generate free OC backstory hooks, turning points, secrets, and character flaws for original fiction, comics, and roleplay. Instant browser rolls with no login.",
    badge: "OC BACKSTORY",
    castMode: 1,
    eyebrow: "Free original character backstory generator · No login",
    intro:
      "Skip generic tragic-orphan clichés. Enter your original character's name and roll concrete backstory hooks, turning points, and unfinished debts that immediately drive story scenes.",
    categories: [
      { id: "turning", label: "Turning Points" },
      { id: "secrets", label: "Secrets & Debts" },
      { id: "flaws", label: "Habits & Flaws" },
    ],
    prompts: makePrompts("ocbackstory", [
      ["turning", "{1} originally trained for an ordinary, respectable trade until one unfair accusation forced them to leave town with only the tools they could carry."],
      ["turning", "{1} inherited a failing shop, ship, or estate from a distant relative they met only once, along with a ledger full of mysterious favors owed."],
      ["turning", "{1} took the blame for a mistake made by someone they admired, only to realize years later that the other person never intended to return the loyalty."],
      ["turning", "{1} survived a disaster everyone else remembers as a tragedy, except {1} knows one crucial detail about what really started it."],
      ["turning", "{1} walked away from a prestigious guild or academy one week before graduation and still refuses to tell anyone what they saw in the archives."],
      ["turning", "{1} spent three years working as a courier across disputed borders, learning how to read people long before learning how to trust them."],
      ["secrets", "{1} uses a slightly altered surname in public because their real family name still opens the wrong doors and attracts the wrong creditors."],
      ["secrets", "{1} sends a fixed portion of every paycheck to an address in another city, and nobody in their current circle knows who lives there."],
      ["secrets", "{1} carries a key to a locker or vault they promised never to open unless a specific person fails to return."],
      ["secrets", "{1} once made a small bargain to save someone's life and has been quietly waiting for the other side to collect."],
      ["secrets", "{1} is fluent in a regional dialect or code they claim not to recognize, using the illusion of ignorance to overhear careless conversations."],
      ["secrets", "{1} keeps a forged credential or old badge hidden in their boot lining from a life they swore they left behind."],
      ["flaws", "{1} fixes other people's crises with fierce competence so they never have to sit still long enough to deal with their own."],
      ["flaws", "{1} holds grudges over minor betrayals for years, yet forgives dangerous enemies far too easily if they show genuine honesty."],
      ["flaws", "{1} believes that asking for help means giving someone leverage, so they routinely take on twice the work they can safely carry."],
      ["flaws", "{1} remembers every mistake they have ever made in sharp detail and dismisses their own achievements as luck."],
      ["flaws", "{1} gets overly protective of mundane objects because losing small things reminds them of losing bigger ones."],
      ["flaws", "{1} is brilliant at planning an escape route, which makes staying in one peaceful place feel strangely terrifying."],
    ]),
    guideSections: [
      {
        title: "Build an OC backstory that creates future scenes",
        body: "A great OC backstory is not a history textbook; it is a fuse waiting to be lit. Pick one unfinished debt, one person who still remembers your OC's old name, or one habit formed by a past turning point so the history keeps interrupting the present plot.",
      },
      {
        title: "Pair your backstory hook with OC Questions",
        body: "Once you roll a backstory hook that clicks, take it over to our free OC Questions Generator or Headcanon Template worksheet to flesh out your character's daily routine and contradictions.",
      },
    ],
    faqs: [
      { q: "Is this OC backstory generator free without an account?", a: "Yes. Roll unlimited OC backstory hooks, secrets, and flaws in your browser with no login or credits required." },
      { q: "Does it work for fantasy, sci-fi, and modern OCs?", a: "Yes. Every prompt is written to fit multiple genres so you can drop in your own city, guild, magic system, or modern workplace." },
      { q: "Can I get custom AI-written details for my OC?", a: "Yes. Click Generate 5 Custom AI Ideas to pass your OC name and setting directly into the main generator's Original Character mode." },
    ],
    aiMode: "oc",
    relatedPaths: [
      { href: "/oc-questions-generator", label: "OC Questions Generator" },
      { href: "/oc-headcanon-generator", label: "OC Headcanon Generator" },
      { href: "/headcanon-template", label: "Headcanon & OC Worksheet" },
      { href: "/dnd-headcanon-generator", label: "D&D Character Headcanon Generator" },
    ],
  },
  {
    slug: "dnd-headcanon-generator",
    path: "/dnd-headcanon-generator",
    title: "D&D Character Headcanon Generator",
    metaTitle: "Free D&D Character Headcanon Generator & Roleplay Quirks",
    metaDescription:
      "Roll free D&D and TTRPG character headcanons, campfire habits, party dynamics, and roleplay quirks for Dungeons & Dragons, Baldur's Gate 3, and Pathfinder.",
    badge: "D&D HEADCANON",
    castMode: 1,
    eyebrow: "Free D&D & TTRPG roleplay generator · No login",
    intro:
      "Give your Dungeons & Dragons, Pathfinder, or Baldur's Gate 3 character memorable life between combat encounters. Roll instant campfire habits, loot superstitions, and party-bonding quirks.",
    categories: [
      { id: "campfire", label: "Campfire & Rest" },
      { id: "party", label: "Party Dynamics" },
      { id: "loot", label: "Gear & Superstitions" },
    ],
    prompts: makePrompts("dnd", [
      ["campfire", "{1} always volunteers for the coldest night watch, claiming they barely sleep anyway, and uses the quiet hours to mend everyone else's frayed straps."],
      ["campfire", "{1} carries a tiny tin of precious spices in their pack and silently judges tavern stews while still eating every drop."],
      ["campfire", "{1} keeps a weathered travel journal that is 20% dungeon maps and 80% petty complaints about local innkeepers."],
      ["campfire", "{1} carves small wooden figures during short rests and quietly leaves them on fence posts whenever the party breaks camp."],
      ["campfire", "{1} refuses to sleep with their boots unlaced inside any tavern that smells too clean."],
      ["campfire", "{1} tells wildly exaggerated campfire stories about their hometown, leaving the rest of the party guessing which half is actually true."],
      ["party", "{1} tracks exactly how many times each party member has saved their life and insists on paying the tavern tab whenever the count feels uneven."],
      ["party", "{1} swears they do not like the party's loud troublemaker, yet is always the first person standing beside them when negotiations turn ugly."],
      ["party", "{1} secretly carries an extra healing potion specifically labeled in their mind for the ally most likely to charge in without checking for traps."],
      ["party", "{1} remembers every ally's favorite campfire meal and quietly bargains for the ingredients in every market town."],
      ["party", "{1} lets the party think they never listen during strategy talks, then executes the one detail everyone else forgot."],
      ["party", "{1} collects tiny regional souvenirs from every quest to mail home, even if they are not sure who will still be there to receive them."],
      ["loot", "{1} has a completely irrational ritual before opening locked chests and genuinely believes skipping it caused their worst roll last month."],
      ["loot", "{1} refuses to sell their very first battered weapon or spell focus, no matter how many enchanted upgrades they find."],
      ["loot", "{1} checks every tavern ceiling for loose beams and every merchant's scale for hidden weights out of pure habit."],
      ["loot", "{1} names their pack, mount, or favorite piece of gear after a rival just to amuse themselves on long marches."],
      ["loot", "{1} hoards oddly specific mundane items—chalk, twine, spare buttons—and looks smug for an entire session whenever one actually solves a puzzle."],
      ["loot", "{1} negotiates fiercely over two silver pieces at a market stall, then casually tips a struggling bard ten gold when nobody is watching."],
    ]),
    guideSections: [
      {
        title: "Make Session 1 roleplay effortless",
        body: "Backstories often stay hidden for ten sessions, but a campfire quirk shows up on night one. Pick one small habit—like hoarding twine, taking the cold watch, or carrying a spice tin—so your party mates immediately have something fun to react to.",
      },
      {
        title: "Great for BG3 Tavs, Durge runs, and tabletop parties",
        body: "Enter your character's name and campaign setting (like Forgotten Realms, Baldur's Gate 3, or your homebrew world) to roll tailored roleplay hooks and download PNG cards for your Discord server.",
      },
    ],
    faqs: [
      { q: "Does this work for Baldur's Gate 3 (BG3) and Pathfinder characters?", a: "Yes. Every prompt fits D&D 5e, Pathfinder, Baldur's Gate 3 Tav/Origin characters, and homebrew tabletop fantasy campaigns." },
      { q: "Can DMs use this for quick NPC quirks?", a: "Yes. Roll one quirk before introducing a tavern keeper, rival adventurer, or quest giver to make any NPC instantly memorable." },
      { q: "Is the D&D headcanon generator free?", a: "Yes. Unlimited browser rolls, copy, and PNG card exports require no account or credits." },
    ],
    aiMode: "oc",
    relatedPaths: [
      { href: "/oc-backstory-generator", label: "OC Backstory Generator" },
      { href: "/oc-questions-generator", label: "OC Questions Generator" },
      { href: "/oc-headcanon-generator", label: "OC Headcanon Generator" },
      { href: "/random-headcanon-generator", label: "Random Headcanon Generator" },
    ],
  },
];

export function findSpecialtyGenerator(slug: string): SpecialtyGeneratorConfig {
  const match = SPECIALTY_GENERATORS.find((item) => item.slug === slug);
  if (!match) {
    throw new Error(`Unknown specialty generator: ${slug}`);
  }
  return match;
}
