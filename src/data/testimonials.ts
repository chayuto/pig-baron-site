/* 10 real guest testimonials — transcribed verbatim from the design. */

export interface Testimonial {
  name: string;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Dian Paruit', text: 'The food was incredible and the experience was fantastic.' },
  {
    name: 'Kathy Harcus',
    text: 'Thank you for your amazing feast and true professionalism on Saturday night. The food was absolutely delicious, faultless and abundant.',
  },
  {
    name: 'Louise Alves',
    text: "The food was fantastic — we received lots of great comments from guests. I hope we get to work together again; in the meantime I'll be looking out for your market stalls.",
  },
  {
    name: 'Jas & Nick',
    text: 'Thank you all so much for really making a GREAT night for us. Everyone LOVED the pork! See you at our next shindig.',
  },
  {
    name: 'Railea & Theo',
    text: "The pig was cooked to perfection and the salads beautifully presented — particular mention to the apple & cucumber salad, the relishes, and the wonderful fig with the cheese platter (would love the recipe!). We've had the pleasure of the leftovers too.",
  },
  {
    name: 'Rick & Amanda',
    text: 'I have never tasted arancini balls quite like the ones you made! Absolutely delicious and I desperately need more. Everyone is still saying what a smash hit all of your food was.',
  },
  {
    name: 'Marie Leahy',
    text: 'The rolls were sensational and everyone raved about your food. Thank you for making my 40th a memorable and enjoyable event.',
  },
  {
    name: 'Jasmine Clements',
    text: 'Everyone was happy with the food and had a great time. They all raved about the crackling!',
  },
  {
    name: 'Sue Cooper',
    text: "The pork was absolutely incredible. There were a lot of happy and well-fed party-goers! Thanks for making it all so easy too — we'll be recommending you to all our friends and clients.",
  },
  {
    name: 'Julie',
    text: 'My whole experience from start to finish was exceptional. The food was absolutely delicious and plentiful — so many positive comments from guests on how beautiful it was, and how brilliant you were at creating this buffet extravaganza.',
  },
];

/* The home page shows a shorter 6-quote subset (some quotes trimmed). */
export const HOME_TESTIMONIALS: Testimonial[] = [
  { name: 'Dian Paruit', text: 'The food was incredible and the experience was fantastic.' },
  {
    name: 'Kathy Harcus',
    text: 'Thank you for your amazing feast and true professionalism. The food was absolutely delicious, faultless and abundant.',
  },
  {
    name: 'Jas & Nick',
    text: 'Everyone LOVED the pork! Thank you for really making a GREAT night for us. See you at our next shindig.',
  },
  {
    name: 'Jasmine Clements',
    text: 'Everyone was happy with the food and had a great time. They all raved about the crackling!',
  },
  {
    name: 'Sue Cooper',
    text: 'The pork was absolutely incredible. A lot of happy, well-fed party goers — and you made it all so easy.',
  },
  {
    name: 'Julie',
    text: 'My whole experience from start to finish was exceptional. Delicious, plentiful, a buffet extravaganza.',
  },
];
