import { shop } from '@/lib/shop-config'

export const contactPage = {
  title: 'Let’s talk about',
  accent: 'your phone.',
  description: 'Need a repair, looking for an accessory or ready to change phones? Tell us what you need or arrange a visit to A-Plus.',
}

export const questions = [
  ['When is the shop open?', 'Our regular hours are ' + shop.hours + ' every day, including Sundays and public holidays.'],
  ['Can I visit outside regular hours?', 'Yes, by arrangement. Request a callback or call ahead to agree on a time before travelling.'],
  ['Do I need an appointment?', 'You can drop in during regular hours. For a specific repair or part, check with us before travelling.'],
  ['How do I get a repair quote?', 'Select Phone repair and include your model and the problem. Diagnosis is free. We’ll confirm the price before starting work.'],
  ['Can I check product availability?', 'Choose Product availability and include the item, model and preferred colour. Please wait for confirmation before visiting.'],
  ['How do I request a call?', 'Choose Request a call, enter your name and phone number and pick a convenient time. We’ll use those details to call you back.'],
] as const
