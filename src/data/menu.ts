/* Full catering menu — transcribed verbatim from Menu's logic class.
   Prices subject to GST. */

export const ROASTS = [
  'Whole pig',
  'Whole lamb',
  'Smokey beef brisket',
  'Rolled pork roast',
  'Pulled pork',
  'Pair of whole lamb legs',
];

export interface Sauce {
  name: string;
  note: string;
}
export const SAUCES: Sauce[] = [
  { name: 'Apple & pear chutney', note: '' },
  { name: 'Spiced apple sauce', note: 'complimentary with pork' },
  { name: 'Tomato relish', note: '' },
  { name: 'Gravy', note: 'complimentary with lamb / pork' },
  { name: 'Mint sauce / mint jelly', note: 'complimentary with lamb' },
  { name: 'Horseradish', note: 'complimentary with beef' },
  { name: 'Pig Baron BBQ sauce', note: '' },
  { name: 'Tzatziki', note: '' },
];

export interface PricedItem {
  name: string;
  note?: string;
  price: string;
}
export const POTATOES: PricedItem[] = [
  { name: 'Rosemary potato', price: '$85' },
  { name: 'Lemon potato', price: '$95' },
];
export const BREAD: PricedItem[] = [
  { name: 'Dinner roll', note: 'complimentary with whole lamb or pig', price: '—' },
  { name: 'Focaccia', note: '', price: '$20/slab' },
  { name: 'White flat bread', note: '6 pcs', price: '$5' },
];

export interface Salad {
  name: string;
  desc: string;
  price: string;
}
export const SALADS: Salad[] = [
  {
    name: 'Caesar',
    desc: 'Crispy bacon, parmesan, hardboiled egg and croutons layered through cos lettuce and Caesar dressing.',
    price: '$135',
  },
  {
    name: 'Greek',
    desc: 'Tomato, cucumber, capsicum, red onion, feta and black olives, olive oil, lemon and oregano.',
    price: '$135',
  },
  {
    name: 'Waldorf',
    desc: 'Diced apple, celery, grapes and walnut in mayonnaise, between lettuce leaves.',
    price: '$135',
  },
  {
    name: 'Classic Coleslaw',
    desc: 'Shredded red and green cabbage with grated carrot, dressed in mayonnaise.',
    price: '$98',
  },
  {
    name: 'Green Slaw',
    desc: 'Shredded green cabbage, fennel, green apple and jalapeño mayonnaise.',
    price: '$120',
  },
  {
    name: 'Caprese',
    desc: 'Diced tomato, mozzarella and fresh basil, extra virgin olive oil.',
    price: '$142',
  },
  {
    name: 'Pumpkin Feta',
    desc: 'Roasted butternut, feta, rocket, cranberries and olive oil.',
    price: '$130',
  },
  {
    name: 'Wombok',
    desc: 'Chinese cabbage, bok choy, bean sprouts, crispy noodles, cashews, soy dressing.',
    price: '$123',
  },
  {
    name: 'Watermelon',
    desc: 'Watermelon, baby spinach, feta, currants, mint and olive oil.',
    price: '$123',
  },
  {
    name: 'Penne Pomodoro',
    desc: 'Penne with oven-dried tomato, basil, olive oil and pepper, through ricotta.',
    price: '$125',
  },
  {
    name: 'Burrito Rice',
    desc: 'Brown rice, black beans, sweet corn, carrot, avocado and chimichurri.',
    price: '$128',
  },
  {
    name: 'Orechiette Pesto',
    desc: 'Orechiette with basil pesto, broccolini, peas, olive oil, through ricotta.',
    price: '$128',
  },
  {
    name: "Sultan's Chickpea",
    desc: 'Spiced chickpea, dried tomato, cucumber, radish, mint, coriander and sumac.',
    price: '$135',
  },
  {
    name: 'Red Kidney',
    desc: 'Red kidney beans, capsicum, sweet corn, cherry tomato, chipotle vinaigrette.',
    price: '$128',
  },
  {
    name: 'Chorizoni',
    desc: 'Chorizo, peas and risoni, olive oil, parsley and lemon zest, through ricotta.',
    price: '$138',
  },
  {
    name: 'Moroccan Cauliflower',
    desc: 'Cauliflower couscous, Moroccan spice, chickpeas, red quinoa, almonds, sultanas.',
    price: '$128',
  },
];

export const TARTLETS = [
  'Smoked chicken & goats cheese mousse',
  'Smoked salmon, capers, dill & cucumber',
  'Avocado, Tabasco & sweet corn salsa',
  'Blue cheese mousse with quince paste',
  'Chicken liver pâté, green peppercorn & cornichon',
  'Honey roasted pumpkin, sage & feta',
];
