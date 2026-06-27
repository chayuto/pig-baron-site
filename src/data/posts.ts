/* Blog. POSTS = full article bodies (/blog/[slug]); BLOG_INDEX = the listing
   cards on /blog. Both transcribed verbatim from the design logic classes.
   Note: a couple of category labels differ between the index card and the
   article header in the originals — preserved as-authored. */

export interface PostPoint {
  h: string;
  text: string;
}
export interface Post {
  slug: string;
  title: string;
  cat: string;
  date: string;
  thumb: string;
  lede: string;
  intro: string[];
  points: PostPoint[];
  outro: string[];
}

export const POSTS: Record<string, Post> = {
  '10-golden-rules': {
    slug: '10-golden-rules',
    title: '10 golden rules when choosing your catering company',
    cat: 'Event planning',
    date: '9 March',
    thumb: 'pbroast3',
    lede: "Good catering is part flavour, part trust. You're handing someone the centrepiece of your event — so before you book, run them past these ten golden rules.",
    intro: [
      "A great caterer makes the day feel effortless. A poor one becomes the thing everyone remembers for the wrong reasons. Here's how to tell them apart.",
    ],
    points: [
      {
        h: 'Taste it where you can',
        text: "Markets, tasting nights, a sample on request — get the food in your mouth before it's on your guests' plates.",
      },
      {
        h: 'Insist on cooking on-site',
        text: "Food cooked and carved in front of your guests beats trays reheated in a back kitchen, every time. It's fresher, and it's theatre.",
      },
      {
        h: "Get 'what's included' in writing",
        text: "Rolls, plates, cutlery, napkins, sauces, leftover trays, staff — know exactly what's in the price so there are no surprises.",
      },
      {
        h: 'Ask about dietaries early',
        text: 'A good caterer will happily build vegetarian and allergy-aware options around your guest list. Raise it up front.',
      },
      {
        h: 'Read real reviews',
        text: 'Look for words from real events like yours — not just star ratings. Repeat customers are the strongest signal of all.',
      },
      {
        h: 'Match quantities to your headcount',
        text: 'Too little is embarrassing; too much is money down the drain. The right caterer guides you to the sweet spot.',
      },
      {
        h: 'Understand deposits & cancellation',
        text: 'Know the deposit, the balance, and the notice period before you commit. Clear terms are a sign of a clear operator.',
      },
      {
        h: "Know who's on the ground",
        text: 'Find out how many staff and chefs actually attend, and who runs the show on the day.',
      },
      {
        h: 'Check power, space & access',
        text: 'Sort the practical stuff — electricity, room to set up, weather cover — well before the event, not on the morning of.',
      },
      {
        h: 'Trust the people, not just the menu',
        text: 'Menus look similar on paper. Book the team that answers quickly, listens, and clearly gives a damn.',
      },
    ],
    outro: [
      "Tick most of these and you're in safe hands. Want to put us to the test? Come find a roll at the markets, or send us your event details for a quote.",
    ],
  },
  '7-mistakes-hosting': {
    slug: '7-mistakes-hosting',
    title: '7 mistakes to avoid when hosting at home',
    cat: 'Tips',
    date: '9 September',
    thumb: 'lerishes',
    lede: "Hosting at home should be a joy, not a juggling act. Dodge these seven common slip-ups and you'll actually get to enjoy your own party.",
    intro: [],
    points: [
      {
        h: 'Under-catering',
        text: "Guests remember running out of food. Cater for hearty appetites and plan for the friend who brings a plus-one you didn't expect.",
      },
      {
        h: 'Doing all the cooking yourself',
        text: "If you're chained to the kitchen, you're not hosting — you're catering. Outsource the centrepiece and be a guest at your own do.",
      },
      {
        h: 'Forgetting dietary needs',
        text: "One or two thoughtful options means nobody's left picking at bread rolls. Ask when you invite, not on the day.",
      },
      {
        h: 'No weather plan',
        text: 'If any part of the day is outdoors, have a wet-weather option ready. Australian skies are not to be trusted.',
      },
      {
        h: 'Skimping on flow',
        text: 'Cluster food, drinks and seating so people move and mingle instead of bottlenecking in the kitchen.',
      },
      {
        h: 'Starting the food too late',
        text: "Hungry guests get restless. Have something to graze on early, and time the mains so nobody's waiting on an empty stomach.",
      },
      {
        h: 'Not planning the clean-up',
        text: 'Leftover trays, a bin plan and a couple of helping hands turn a dreaded aftermath into a ten-minute job.',
      },
    ],
    outro: [
      'The simplest fix for most of these? Let someone else turn the spit while you pour the drinks and take the credit.',
    ],
  },
  'top-5-snoop': {
    slug: 'top-5-snoop',
    title: 'Top 5 places house guests snoop',
    cat: 'Lifestyle',
    date: '15 September',
    thumb: 'pbbrekky',
    lede: "Be honest — when you visit someone's home, your eyes wander. So do your guests'. Here are the five spots that get a sneaky look (and how to keep them busy instead).",
    intro: [],
    points: [
      {
        h: 'The bathroom cabinet',
        text: 'The classic. That little mirrored door is almost impossible to resist. Tuck the personal bits away before people arrive.',
      },
      {
        h: 'The fridge',
        text: '“Just grabbing a water” is rarely just grabbing a water. A tidy fridge tells a flattering story.',
      },
      {
        h: 'The bookshelf',
        text: 'Guests read your shelves like a personality test. Lean in — a good cookbook or two never hurt anyone.',
      },
      {
        h: 'Behind closed doors',
        text: "A shut bedroom door is catnip. If it's closed, assume someone will peek.",
      },
      {
        h: 'The junk drawer',
        text: "Everyone has one, and everyone's curious about yours. No judgement here.",
      },
    ],
    outro: [
      "The best distraction from a curious guest is a full plate and a good roll. Keep them grazing and they'll never make it to the bathroom cabinet.",
    ],
  },
  'loyalty-card': {
    slug: 'loyalty-card',
    title: '3 reasons to get your Pig Baron loyalty card',
    cat: 'News',
    date: '1 October',
    thumb: 'brekky-roll',
    lede: "Our market regulars are the heart of the stall. The Pig Baron loyalty card is our small way of saying thanks — here's why it's worth keeping in your wallet.",
    intro: [],
    points: [
      {
        h: 'Every roll counts',
        text: "Collect a stamp each visit and work your way towards one on the house. Breakfast tastes even better when it's free.",
      },
      {
        h: 'First to know',
        text: 'Card holders are first to hear about market dates, new menu items and the occasional special before anyone else.',
      },
      {
        h: 'A thank-you for regulars',
        text: "It's our way of looking after the people who keep coming back, Sunday after Sunday.",
      },
    ],
    outro: [
      "Ask for your card next time you're at the stall, and don't forget to get it stamped. See you at the markets.",
    ],
  },
  'pre-logies': {
    slug: 'pre-logies',
    title: "Pig Baron caters Australia's 2016 Pre-Logies!",
    cat: 'News',
    date: '13 May',
    thumb: 'pbclassic',
    lede: "The Baron took the spit to the big smoke — we were thrilled to cater the celebrations in the lead-up to Australian television's night of nights, the 2016 Logie Awards.",
    intro: [
      'Whole-roast catering, golden crackling and a stall buzzing with guests — it was exactly the kind of event we love: a crowd, a celebration, and food cooked and carved right there in front of everyone.',
      "From the first plate to the last, our chefs kept the spit turning and the rolls coming. There's nothing quite like watching a room full of people light up over slow-roasted pork — VIPs included.",
    ],
    points: [],
    outro: [
      "Planning something memorable of your own? Whether it's a red-carpet do or a backyard birthday, we'll bring the same spit, the same crackling and the same theatre. Get in touch for a quote.",
    ],
  },
};

export const POST_ORDER = [
  '10-golden-rules',
  '7-mistakes-hosting',
  'top-5-snoop',
  'loyalty-card',
  'pre-logies',
];

/* The /blog listing — featured hero + grid. Teasers/dates/categories here are
   the index-card copy from the design (intentionally distinct from the article
   headers). Images use the carousel proxy at w=900. */
export interface BlogCard {
  slug: string;
  cat: string;
  date: string;
  title: string;
  teaser: string;
  thumb: string;
}

export const BLOG_FEATURED: BlogCard = {
  slug: 'pre-logies',
  cat: 'News',
  date: 'May 13',
  title: "Pig Baron caters Australia's 2016 Pre-Logies!",
  teaser:
    "The Baron fired up the spit for one of Australian television's biggest nights — whole-roast catering for the Pre-Logies celebrations.",
  thumb: 'pbclassic',
};

export const BLOG_CARDS: BlogCard[] = [
  {
    slug: '10-golden-rules',
    cat: 'Tips',
    date: 'Mar 9',
    title: '10 golden rules when choosing your catering company',
    teaser: "What to look for — and what to avoid — when you're deciding who'll feed your guests.",
    thumb: 'pbroast3',
  },
  {
    slug: 'loyalty-card',
    cat: 'News',
    date: 'Oct 1',
    title: '3 reasons to get your Pig Baron loyalty card',
    teaser: 'A few good reasons to keep a Pig Baron loyalty card in your back pocket.',
    thumb: 'brekky-roll',
  },
  {
    slug: 'top-5-snoop',
    cat: 'Lifestyle',
    date: 'Sep 15',
    title: 'Top 5 places house guests snoop',
    teaser: "A light-hearted look at the spots your guests can't resist a sneaky peek at.",
    thumb: 'pbbrekky',
  },
  {
    slug: '7-mistakes-hosting',
    cat: 'Tips',
    date: 'Sep 9',
    title: '7 mistakes to avoid when hosting at home',
    teaser: 'The hosting slip-ups worth dodging before your next big gathering.',
    thumb: 'lerishes',
  },
];
