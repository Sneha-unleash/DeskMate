export const BOOKING_URL = 'https://cal.com/sneha-3h4xss/20min-intro-call';

export const BUSINESS_NAME = 'Darline';
export const FOUNDER_NAME = 'Sneha Bhave';
export const FOUNDER_FIRST_NAME = 'Sneha';
export const CITY = 'Jeddah';
export const CLIENT_TYPE = 'Hotels and serviced apartments';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'What changes', href: '#what-changes' },
  { label: 'Sample builds', href: '#sample-builds' },
  { label: 'Your numbers', href: '#calculator' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Questions', href: '#questions' },
];

export interface ChatMessage {
  sender: 'guest' | 'assistant';
  text: string;
  time: string;
}

export interface HeroChatTab {
  id: string;
  label: string;
  guestLabel: string;
  messages: ChatMessage[];
}

export const HERO_CHAT_TABS: HeroChatTab[] = [
  {
    id: 'night-answers',
    label: 'Night answers',
    guestLabel: 'Website guest · Al Rawdah stay',
    messages: [
      {
        sender: 'guest',
        text: 'Hi, do you have a two-bedroom apartment open this Thursday for three nights?',
        time: '23:14',
      },
      {
        sender: 'assistant',
        text: 'Yes, we have two-bedroom serviced apartments open from Thursday for three nights. Would you like parking and late check-in included?',
        time: '23:14',
      },
      {
        sender: 'guest',
        text: 'Yes please, we land after midnight.',
        time: '23:15',
      },
      {
        sender: 'assistant',
        text: 'Late arrival is fine. Our desk holds keys for midnight check-in when we log your request now.',
        time: '23:15',
      },
    ],
  },
  {
    id: 'booking-request',
    label: 'Booking request',
    guestLabel: 'Direct inquiry · WhatsApp',
    messages: [
      {
        sender: 'guest',
        text: 'Can I book that two-bedroom unit directly with you instead of the booking app?',
        time: '23:16',
      },
      {
        sender: 'assistant',
        text: 'Of course. Share your full name, mobile number, and check-in date and I will send your direct booking request straight to our team.',
        time: '23:16',
      },
      {
        sender: 'guest',
        text: 'Tariq Al Harbi, arrival Thursday, check-out Sunday.',
        time: '23:17',
      },
      {
        sender: 'assistant',
        text: 'Thank you, Tariq. Your booking request is logged and our team will confirm it directly with you.',
        time: '23:17',
      },
    ],
  },
  {
    id: 'owner-check',
    label: 'Owner check',
    guestLabel: 'Guest policy check · Lobby desk',
    messages: [
      {
        sender: 'guest',
        text: 'Does the apartment have a full kitchen and underground parking?',
        time: '00:22',
      },
      {
        sender: 'assistant',
        text: 'Yes, every two-bedroom suite includes a full kitchen, washer, and one covered parking spot.',
        time: '00:22',
      },
      {
        sender: 'guest',
        text: 'Great, please hold one for my family visit.',
        time: '00:23',
      },
      {
        sender: 'assistant',
        text: 'Done. Your stay request and parking note are ready for our front desk first thing.',
        time: '00:23',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE: string[] = [
  'Night Room Answers',
  'Direct Booking Requests',
  'Owner-Checked Replies',
  'The Night Booking Fix',
];

export const MARQUEE_ROW_TWO: string[] = [
  'For hotels and serviced apartments',
  'Jeddah',
  'Runs on your WhatsApp',
];

export interface ChangeCardItem {
  id: string;
  icon: 'moon' | 'calendar' | 'shield';
  heading: string;
  body: string;
}

export const WHAT_CHANGES_CARDS: ChangeCardItem[] = [
  {
    id: 'answers',
    icon: 'moon',
    heading: 'You stop losing late-night guests to booking sites',
    body: 'When a guest visits your website at night with room questions, they get clear answers right away instead of leaving for an outside booking app.',
  },
  {
    id: 'requests',
    icon: 'calendar',
    heading: 'Your front desk wakes up to clear booking requests',
    body: 'Instead of scattered missed messages, your team gets the guest name, dates, unit choice, and contact details ready to confirm.',
  },
  {
    id: 'control',
    icon: 'shield',
    heading: 'You check every answer before it goes live',
    body: 'You answer a few straightforward questions about your rooms once, review how the assistant replies, and we handle the rest.',
  },
];

export interface SampleBuildItem {
  id: string;
  title: string;
  whatYouGet: string;
  whatChanges: string;
  imageSrc: string;
  imageAlt: string;
  notificationTitle: string;
  notificationBody: string;
}

export const SAMPLE_BUILDS: SampleBuildItem[] = [
  {
    id: 'build-answers',
    title: 'Night room answers on your website',
    whatYouGet:
      'A website assistant trained on your exact room types, parking rules, family policies, and check-in hours.',
    whatChanges:
      'Guests get immediate answers when your desk is closed, so they stay on your site instead of searching a booking platform.',
    imageSrc: '/work-1.jpg',
    imageAlt:
      'A receptionist smiling at a smartphone behind a travertine front desk inside a Jeddah serviced apartment lobby.',
    notificationTitle: 'Night reply sent',
    notificationBody: '2-bedroom suite and midnight check-in details answered.',
  },
  {
    id: 'build-requests',
    title: 'Direct booking request capture',
    whatYouGet:
      'A guided chat flow that asks for arrival date, length of stay, guest count, and phone number, then sends the request to your WhatsApp.',
    whatChanges:
      'Your property captures direct inquiries you used to miss overnight, without adding extra work to your day.',
    imageSrc: '/work-2.jpg',
    imageAlt:
      'A hospitality business owner standing in a sunlit Jeddah lobby lounge glancing at a smartphone between guest arrivals.',
    notificationTitle: 'New direct request',
    notificationBody: '3 nights · Family suite · Ready for front desk confirmation.',
  },
  {
    id: 'build-handoff',
    title: 'One-time setup checked by you',
    whatYouGet:
      'A short setup interview where you share your house rules once, preview every reply, and approve it before guests see it.',
    whatChanges:
      'You keep your hospitality voice and accuracy intact while we handle the build and technical connection.',
    imageSrc: '/work-3.jpg',
    imageAlt:
      'A smiling guest rolling a suitcase out of a bright Jeddah serviced apartment lobby with a phone in hand.',
    notificationTitle: 'Approved for guests',
    notificationBody: 'Room notes and arrival instructions verified by your team.',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  body: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Book your free audit call',
    body: 'Pick a time on our calendar. We look at how night guests currently reach your property and where inquiries drop off.',
  },
  {
    number: '02',
    title: 'Get your plan',
    body: 'You answer a few simple questions about your rooms and policies once. We map out your Night Booking Fix and clear pricing.',
  },
  {
    number: '03',
    title: 'We set it up on your WhatsApp',
    body: 'You check the replies before anything goes live, and we connect the assistant to your site and WhatsApp.',
  },
];

export const AUDIT_CALL_TAKEAWAYS: { title: string; body: string }[] = [
  {
    title: 'Where you lose guests today',
    body: 'A clear look at the night questions and booking steps pushing visitors toward third-party platforms.',
  },
  {
    title: 'What to automate first',
    body: 'The exact room answers and booking request flow that fit your property and front desk.',
  },
  {
    title: 'A clear price for your business',
    body: 'Straightforward pricing tailored to your rooms and setup, with nothing hidden.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who',
    question: 'Who is this for?',
    answer:
      'Darline works with hotels and serviced apartments in Jeddah that want guests to book directly instead of leaving for booking sites at night.',
  },
  {
    id: 'cost',
    question: 'What does it cost?',
    answer:
      'It depends on your business. You get a plan and a clear price on the free audit call.',
  },
  {
    id: 'setup',
    question: 'What do you set up?',
    answer:
      'We set up the Night Booking Fix: a website and WhatsApp assistant that answers your guests’ room questions at night and collects direct booking requests for your front desk.',
  },
  {
    id: 'start',
    question: 'How do you start?',
    answer:
      'Book your free audit call first. After you decide to move forward, you answer a few questions once, check every reply before it goes live, and we handle the rest.',
  },
];
