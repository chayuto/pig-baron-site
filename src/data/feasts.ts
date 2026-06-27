/* The 7 catering feasts. One template (/feasts/[slug]) renders any of these.
   Transcribed verbatim from the design's FEASTS map. `img` is a local image
   key resolved through lib/images (img()). */

export interface FeastInclude {
  name: string;
  desc: string;
}
export interface FeastStyle {
  name: string;
  desc: string;
}
export interface FeastPrice {
  guests: string;
  price: string;
}
export interface Feast {
  slug: string;
  name: string;
  tag: string;
  img: string;
  tagline: string;
  includesHeading?: string;
  includes?: FeastInclude[];
  styles?: FeastStyle[];
  prices?: FeastPrice[] | null;
  note?: string;
  universal: boolean;
}

export const FEASTS: Record<string, Feast> = {
  'roman-feast': {
    slug: 'roman-feast',
    name: 'Roman Feast',
    tag: 'Italian feast',
    img: 'pbroast3',
    tagline:
      'Our whole pig stuffed with garlic, rosemary and fennel, rubbed with sea salt and herbs for a rich, golden crackling.',
    includesHeading: "An emperor's spread.",
    universal: true,
    includes: [
      {
        name: 'Whole pig on the spit',
        desc: 'Stuffed with garlic, rosemary & fennel; sea-salt crackling.',
      },
      { name: 'Rustic potato', desc: 'Roasted with rosemary and garlic.' },
      {
        name: 'Caprese salad',
        desc: 'Diced tomato, mozzarella and fresh basil, extra virgin olive oil.',
      },
      {
        name: 'Penne pomodoro salad',
        desc: 'Oven-dried tomato, basil and cracked pepper, through ricotta.',
      },
      { name: 'Grissini wrapped in Parma ham', desc: '' },
      { name: 'Focaccia', desc: '' },
    ],
    prices: [
      { guests: '25 guests', price: '$1950' },
      { guests: '50 guests', price: '$3050' },
      { guests: '100 guests', price: '$4250' },
    ],
  },
  onassis: {
    slug: 'onassis',
    name: 'The Onassis',
    tag: 'Greek feast',
    img: 'lamb-roll',
    tagline:
      'No dish says Greece more than lamb. A whole spit lamb rubbed with sea salt, nutmeg and oregano, with lemon potatoes, a mezze platter and traditional salads.',
    includesHeading: 'A Mediterranean table.',
    universal: true,
    includes: [
      { name: 'Whole lamb on the spit', desc: 'Rubbed with sea salt, nutmeg and oregano.' },
      { name: 'Roasted lemon potatoes', desc: 'Golden, with lemon.' },
      {
        name: 'Greek salad',
        desc: 'Tomato, cucumber, capsicum, red onion, feta and black olives, olive oil, lemon and oregano.',
      },
      {
        name: 'Watermelon salad',
        desc: 'Watermelon, baby spinach, feta, currants, mint and extra virgin olive oil.',
      },
      { name: 'Mezze platter', desc: 'Dips, dolmades, haloumi and mixed olives.' },
      { name: 'Pita bread', desc: 'Warm, for the mezze.' },
    ],
    prices: [
      { guests: '25 guests', price: '$2050' },
      { guests: '50 guests', price: '$3150' },
      { guests: '100 guests', price: '$4350' },
    ],
  },
  'southern-cross': {
    slug: 'southern-cross',
    name: 'Southern Cross',
    tag: 'Aussie feast',
    img: 'pbclassic',
    tagline:
      'Your three favourite Sunday roasts, all on ONE spit. A crowd-pleaser of popular Aussie favourites to please every taste bud.',
    includesHeading: 'Three roasts, one spit.',
    universal: true,
    includes: [
      {
        name: 'Beef, lamb & pork on the spit',
        desc: 'The full Sunday-roast trio, carved on-site.',
      },
      {
        name: 'Classic coleslaw',
        desc: 'Shredded red and green cabbage, grated carrot, mayonnaise.',
      },
      { name: 'Caesar salad', desc: 'Crispy bacon, parmesan, egg and croutons through cos.' },
      { name: 'Gravy, apple sauce & mint jelly', desc: 'One for each roast.' },
      { name: 'Bread rolls & butter', desc: '' },
    ],
    prices: [
      { guests: '25 guests', price: '$1950' },
      { guests: '50 guests', price: '$2450' },
      { guests: '100 guests', price: '$3250' },
    ],
  },
  'market-experience': {
    slug: 'market-experience',
    name: 'Market Experience',
    tag: 'Street feast',
    img: 'pbmarketstall',
    tagline:
      "Experience the Baron's famous rolls in your own backyard. A trio of slow-cooked meats, designed so your guests can enjoy multiple styles of our rolls - great for large functions and corporate events.",
    includesHeading: 'Famous rolls, a trio of meats.',
    universal: false,
    includes: [
      {
        name: 'Whole pig or pulled pork & crackling rolls',
        desc: 'The Classic - apple & pear chutney · The Saigon - pickled carrot, lettuce, cucumber, coriander & chilli sauce · The Baron - coleslaw & Pig Baron BBQ sauce.',
      },
      {
        name: 'Texas beef brisket rolls',
        desc: 'Texas - coleslaw, cheddar & Pig Baron BBQ sauce · Cowboy - pickled onion rings, chipotle aioli, jalapeños & cheddar.',
      },
      {
        name: 'Slow-cooked lamb rolls',
        desc: 'Hercules - tzatziki, lettuce, tomato & onion · Lambo - rocket, red capsicum & harissa aioli.',
      },
    ],
    prices: null,
    note: 'Gravy, mint sauce and mint jelly are available with this package. Minimum 40 guests. We also offer a whole-pig market experience with additional fillings - contact us for a quote.',
  },
  wedding: {
    slug: 'wedding',
    name: 'The Wedding',
    tag: 'Wedding catering',
    img: 'wedding',
    tagline:
      'Casual or formal, the Baron is a wonderful way to feed your guests on the big day - perfect for parks, country venues, surf clubs and beyond.',
    universal: true,
    styles: [
      {
        name: 'Banquet buffet',
        desc: 'Salads are set up buffet-style for guests to serve themselves, while all meats and hot sides are carved and served straight from the spit by our chefs.',
      },
      {
        name: 'Market experience',
        desc: 'A more casual affair - guests select a roll from our menu, prepared to order. Ideal for a standing event with a drink in hand.',
      },
      {
        name: 'Table service',
        desc: 'A sit-down option on long tables, where meats, hot sides and salads arrive on sharing platters to pass along like one big family.',
      },
    ],
    prices: null,
  },
  diy: {
    slug: 'diy',
    name: 'DIY Spit Hire',
    tag: 'DIY spit hire',
    img: 'pbroast2',
    tagline:
      'Hire our spits with a whole pig or lamb and be your own chef - no cooking skills required.',
    includesHeading: 'How it works.',
    universal: false,
    includes: [
      {
        name: 'Tell us your numbers',
        desc: 'We supply the right size animal - a 15kg pig feeds ~25, 20kg ~35, 25kg ~45; an 18–20kg lamb feeds ~35.',
      },
      {
        name: 'We prepare & deliver',
        desc: 'Preparation of the animal, delivery and set-up are all included.',
      },
      {
        name: 'We start the cook',
        desc: 'We bring the spit up to temperature and get it turning before we leave you to it.',
      },
      {
        name: 'Pick-up the next day',
        desc: 'We collect the spit the following day - no clean-up stress.',
      },
      {
        name: 'Gas, not charcoal',
        desc: 'Fully enclosed stainless-steel gas spits: easy to use and clean, usable in any weather - even during a total fire ban. Roasting trays catch the juices; carve into them for full flavour.',
      },
    ],
    prices: [
      { guests: '15kg pig', price: '$830' },
      { guests: '20kg pig', price: '$880' },
      { guests: '25kg pig', price: '$990' },
      { guests: '18–20kg lamb', price: '$800' },
    ],
    note: 'Delivery within 20km of Drummoyne - free up to 5km, then $30 (to 10km), $50 (to 15km) or $70 (to 20km). A refundable $150 cleaning deposit applies per spit, returned when it comes back clean.',
  },
  'tailor-your-own': {
    slug: 'tailor-your-own',
    name: 'Tailor Your Own',
    tag: 'Build your own',
    img: 'lerishes',
    tagline:
      "Build a feast that's entirely yours - start with a whole pig or lamb and shape the rest around your event.",
    includesHeading: 'Your menu, your way.',
    universal: true,
    includes: [
      {
        name: 'Start with the spit',
        desc: 'A whole pig, whole lamb, brisket or rolled pork to anchor the table.',
      },
      {
        name: 'Add signature salads',
        desc: 'Any from our sixteen, made fresh with real ingredients.',
      },
      {
        name: 'Choose your sides',
        desc: 'Rosemary or lemon potato, focaccia, flat bread and more.',
      },
      {
        name: 'Finish with canapés & sauces',
        desc: 'Tartlets, arancini and our homemade chutneys and relishes.',
      },
    ],
    prices: null,
    note: "Mix and match anything from the full menu - we'll happily guide you on quantities so no one leaves hungry, and no one pays for food they don't need.",
  },
};

export const FEAST_ORDER = [
  'roman-feast',
  'onassis',
  'southern-cross',
  'market-experience',
  'wedding',
  'diy',
  'tailor-your-own',
];
