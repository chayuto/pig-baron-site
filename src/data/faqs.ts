/* 12 FAQ Q&As - transcribed verbatim from the design. First item open by default. */

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Do you supply spits for hire?',
    a: 'Yes - we deliver our spit with either a whole pig or lamb, set it up and start the cooking for you, then collect the spit when you’re done. Simple. Our DIY spit hire is available within roughly a 20km radius of Drummoyne - to check your distance, search “distance from Drummoyne to [your suburb]” on Google.',
  },
  {
    q: 'What is the minimum number of guests?',
    a: 'For a package, a minimum of 25 guests. For a whole pig only, a minimum of 30. This is a guide - exceptions can be made depending on your order, so get in touch to discuss your needs.',
  },
  {
    q: 'How many guests will a whole pig feed?',
    a: "Our pigs range from 15kg to 40kg. A 15kg pig feeds about 25 people, a 25kg pig about 50, a 30kg pig about 60, and a 35kg pig about 70. You can order more than one - for 80 guests, for example, we'd suggest two 20kg pigs.",
  },
  {
    q: 'How much food should I order?',
    a: "Our menu shows roughly how many guests each platter serves. We'll happily guide you if it looks like you're under- or over-ordering - no one should leave hungry, and you shouldn't pay for food you don't need.",
  },
  {
    q: 'Do you provide vegetarian options?',
    a: "The menu isn't designed specifically for vegetarians, but our range of canapés, tartlets, finger food, breads, potatoes and salads tends to leave veg guests more than satisfied. We're also glad to design dedicated vegetarian options for your party - just ask.",
  },
  {
    q: 'Will there be a chef on-site to carve and serve?',
    a: 'With our catering option, our chefs are on-site to monitor the entire cooking process, carve the meat and assist with serving your guests. That on-site theatre is half the fun.',
  },
  {
    q: 'Do you supply catering staff?',
    a: "The number of catering staff depends on the size of your event and menu. If you'd like waitstaff to serve drinks, there are companies that specialise in waitstaff hire and we're happy to recommend going through them.",
  },
  {
    q: 'Do you provide catering supplies?',
    a: 'We supply high-quality biodegradable plates, cutlery, napkins and foil trays for leftovers with all packages, plus service platters and utensils. We no longer supply chinaware or glasses due to breakage, but can recommend party-supply companies we’ve used.',
  },
  {
    q: 'What facilities or equipment do I need to provide?',
    a: 'All we need is access to electricity. No power - say, a beach party? We can offer specific packages instead. We set up tables for prep, presentation and service, and may pitch a marquee for shelter depending on weather and space. If you have room, we can prep menu items in your kitchen too.',
  },
  {
    q: 'When do I need to confirm final guest numbers?',
    a: "Give us a rough estimate when booking; confirmation of final numbers isn't required until one week before your event. That window lets us make any last-minute adjustments.",
  },
  {
    q: 'What are your payment options?',
    a: "Payment by EFT, cheque or cash. A 25% deposit secures your booking. Final payment by cash or cheque is due on the day, or by EFT 24 hours beforehand. Cancellations require 7 days' written notice; deposits aren't refunded for cancellations after that.",
  },
  {
    q: 'What information do you need from me?',
    a: 'For an initial enquiry it helps to know your event date, location (suburb), type of event and an estimate of guest numbers. Once you decide to book, we email a booking form outlining all details, your confirmed menu and an itemised cost breakdown. We secure the booking once you’ve reviewed it and paid the deposit.',
  },
];
