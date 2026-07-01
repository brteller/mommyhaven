// ============================================================================
//  MOMMY HAVEN — SITE CONTENT
//  ---------------------------------------------------------------------------
//  This is the ONE file your team edits to update the website.
//  Change the text between the quotes, add news posts, edit programs, etc.
//  After editing, save the file and redeploy (or push to GitHub).
//
//  Tips:
//   • Keep the quotes "" and commas , exactly where they are.
//   • To add a news post, copy an existing { ... } block in `news` and edit it.
//   • Images can be a full https:// link OR a file you drop in /public/images.
// ============================================================================

export const ORG = {
  name: 'Mommy Haven',
  tagline: 'Reunite. Restore. Rise.',
  city: 'Philadelphia, PA',
  email: 'contact@mommyhaven.org',
  phone: '223-223-7071',
  phoneHref: '+12232237071',
  website: 'https://mommyhaven.org',
  linkedin: 'https://www.linkedin.com',
  // Logo: drop your own file in /public/images/logo.png and use '/images/logo.png'
  logo: 'https://mommyhaven.org/images/Element18453.png',
  copyright: `© ${new Date().getFullYear()} Mommy Haven — All Rights Reserved.`,
};

// Main navigation (top of every page)
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Impact', href: '/impact' },
  { label: 'Get Involved', href: '/get-involved' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
];

// ---------------------------------------------------------------------------
//  HOME PAGE
// ---------------------------------------------------------------------------
export const HOME = {
  hero: {
    eyebrow: 'A safe place to heal & rebuild',
    title: 'Every mother deserves a path back to her family.',
    subtitle:
      'Mommy Haven is a supportive community built by women with lived experience — helping mothers rebuild their lives and reconnect with their children after hardship.',
    image: 'https://mommyhaven.org/images/Element18461.jpg',
    primaryCta: { label: 'Support a Mother', href: '/donate' },
    secondaryCta: { label: 'Explore Our Programs', href: '/programs' },
  },
  // Quick "cards" row under the hero
  quickLinks: [
    {
      title: 'Our Programs',
      body: 'Sister Circle, Mommy & Me, life-skills workshops and resource support.',
      href: '/programs',
      image: 'https://files.stablerack.com/WebFiles/379081/pexels-cottonbro-6590932.jpg',
    },
    {
      title: 'Our Story',
      body: 'Built by women who have walked this road — for the women walking it now.',
      href: '/about',
      image: 'https://files.stablerack.com/WebFiles/379081/ABOUT-MOMMY-HAVEN(2).png',
    },
    {
      title: 'Get Involved',
      body: 'Volunteer, donate, partner, or share. Every hand helps a family rise.',
      href: '/get-involved',
      image: 'https://files.stablerack.com/webfiles/379081/pexels-tahir-33996047.jpg',
    },
  ],
  mission: {
    eyebrow: 'Welcome to Mommy Haven',
    heading: 'When a mother is given the chance to rebuild, entire families are transformed.',
    paragraphs: [
      'Our mission is to provide safe, stable transitional housing and holistic support for mothers overcoming challenges such as addiction, incarceration, domestic violence, and other life-altering circumstances.',
      'We aim to be a bridge — helping women get back on their feet, regain independence, and restore their role within their families. Through our residential program and community-based initiatives like Sister Circle, we provide a safe space where mothers can heal, grow, and navigate life with guidance, resources, and support.',
    ],
    cta: { label: 'Learn More About Us', href: '/about' },
  },
  // Numbers strip — edit these as your impact grows
  stats: [
    { value: 'Built by', label: 'women with lived experience' },
    { value: 'Sister Circle', label: 'weekly peer support' },
    { value: 'Philadelphia', label: 'and surrounding communities' },
    { value: '100%', label: 'focused on family reunification' },
  ],
};

// ---------------------------------------------------------------------------
//  ABOUT PAGE
// ---------------------------------------------------------------------------
export const ABOUT = {
  hero: {
    eyebrow: 'About Us',
    title: 'A supportive, healing-centered community for mothers.',
    subtitle:
      'Built by women with lived experience, Mommy Haven serves as a bridge to stability, empowerment, and long-term success.',
    image: 'https://files.stablerack.com/WebFiles/379081/ABOUT-MOMMY-HAVEN(2).png',
  },
  intro: [
    'Mommy Haven is a supportive, healing-centered organization dedicated to helping mothers rebuild their lives and reconnect with their children after experiencing hardship such as addiction, incarceration, domestic violence, or life transitions.',
    'At Mommy Haven, we focus on creating a safe, supportive space where mothers can heal, grow, and thrive alongside their children. Through community-based programs, emotional support, and access to essential resources, we help women regain confidence, rebuild their lives, and strengthen family bonds.',
  ],
  whatWeDo: {
    heading: 'What We Do',
    items: [
      'Provide Sister Circle support groups for healing and connection',
      'Offer emotional and mental health support',
      'Create bonding opportunities through Mommy & Me activities',
      'Connect mothers to housing, employment, and community resources',
      'Build a strong, empowering community for women and families',
    ],
  },
  values: [
    { title: 'Reunite', body: 'We help mothers and children rebuild trust, connection, and healthy relationships.' },
    { title: 'Restore', body: 'We provide guidance, life skills, and resources that support long-term independence.' },
    { title: 'Rise', body: 'We build an empowering community where women lift one another forward.' },
  ],
};

// ---------------------------------------------------------------------------
//  PROGRAMS PAGE   (edit / add programs here)
// ---------------------------------------------------------------------------
export const PROGRAMS = {
  hero: {
    eyebrow: 'Our Programs',
    title: 'Programs that help mothers heal, rebuild, and reconnect.',
    subtitle:
      'Mommy Haven offers supportive programs that meet mothers where they are and walk with them toward stability.',
    image: 'https://files.stablerack.com/WebFiles/379081/pexels-edwardeyer-1170899.jpg',
  },
  list: [
    {
      name: 'Sister Circle',
      status: '',
      body: 'A safe space for women to share, heal, and grow together through guided discussions and peer support.',
    },
    {
      name: 'Residential Program',
      status: 'Coming Soon',
      body: 'Future housing support for mothers and children, with access to counseling, life skills, and stability resources.',
    },
    {
      name: 'Mommy & Me Activities',
      status: '',
      body: 'Bonding experiences that strengthen relationships between mothers and their children.',
    },
    {
      name: 'Life Skills Workshops',
      status: '',
      body: 'Workshops focused on job readiness, financial literacy, and personal growth.',
    },
    {
      name: 'Resource Support',
      status: '',
      body: 'Connections to housing, counseling, and community resources to help mothers move forward.',
    },
  ],
  closing: {
    heading: 'Our Mission in Action',
    body: 'Helping mothers reunite, restore, and rise.',
  },
};

// ---------------------------------------------------------------------------
//  IMPACT PAGE
// ---------------------------------------------------------------------------
export const IMPACT = {
  hero: {
    eyebrow: 'Our Impact',
    title: 'Supporting mothers as they heal and reclaim their families.',
    subtitle:
      'Mommy Haven supports mothers in healing, rebuilding their lives, and reconnecting with their children.',
    image: 'https://files.stablerack.com/WebFiles/379081/pexels-edwardeyer-1170899.jpg',
  },
  pillars: [
    { title: 'Empowering Mothers', body: 'We help women overcome challenges such as addiction, incarceration, domestic violence, and life transitions.' },
    { title: 'Strengthening Families', body: 'We create opportunities for mothers and children to rebuild trust, connection, and healthy relationships.' },
    { title: 'Building Stability', body: 'We provide guidance, life skills, and access to resources that support long-term independence.' },
    { title: 'Creating Community', body: 'Through programs like Sister Circle, women gain support, connection, and a safe space to grow.' },
  ],
  vision: {
    heading: 'Our Vision',
    body: 'Expanding our impact through housing, programs, and community partnerships — so that every mother in our region has a place to heal and rebuild.',
  },
};

// ---------------------------------------------------------------------------
//  GET INVOLVED PAGE
// ---------------------------------------------------------------------------
export const GET_INVOLVED = {
  hero: {
    eyebrow: 'Get Involved',
    title: 'Together, we help families reunite, restore, and rise.',
    subtitle:
      'Join us in supporting mothers as they heal, rebuild, and reconnect with their children. You can make a difference by volunteering, donating, partnering with us, or spreading the word.',
    image: 'https://files.stablerack.com/webfiles/379081/pexels-tahir-33996047.jpg',
  },
  ways: [
    { title: 'Volunteer', body: 'Give your time, skills, and compassion to support mothers and children directly.', cta: { label: 'Volunteer', href: '/volunteer' } },
    { title: 'Donate', body: 'Fund programs, resources, and a safe path to healing and stability.', cta: { label: 'Donate', href: '/donate' } },
    { title: 'Partner', body: 'Bring your organization alongside our mission to expand what we can offer.', cta: { label: 'Contact Us', href: '/contact' } },
    { title: 'Share', body: 'Spread the word and help someone who needs Mommy Haven find us.', cta: { label: 'Contact Us', href: '/contact' } },
  ],
};

// ---------------------------------------------------------------------------
//  DONATE PAGE
// ---------------------------------------------------------------------------
export const DONATE = {
  hero: {
    eyebrow: 'Give',
    title: 'Give hope. Give healing. Give a fresh start.',
    subtitle: 'Your support helps mothers rebuild their lives and reconnect with their children.',
    image: 'https://files.stablerack.com/WebFiles/379081/pexels-shkrabaanthony-7345451.jpg',
  },
  body: 'Every donation goes toward providing programs, resources, and a safe path to healing and stability. No amount is too small — every contribution makes a difference.',
  amounts: [25, 50, 100, 250, 500],
  frequencies: ['One-Time', 'Monthly', 'Yearly'],
};

// ---------------------------------------------------------------------------
//  VOLUNTEER PAGE
// ---------------------------------------------------------------------------
export const VOLUNTEER = {
  hero: {
    eyebrow: 'Volunteer',
    title: 'Be the support. Be the change. Be the hope.',
    subtitle:
      'Your time, compassion, and support can help make a meaningful difference in the lives of mothers and their children.',
    image: 'https://files.stablerack.com/WebFiles/379081/pexels-cottonbro-6590932.jpg',
  },
  body: 'Whether you’re mentoring, assisting with programs, or helping behind the scenes, every effort makes a difference.',
};

// ---------------------------------------------------------------------------
//  CONTACT PAGE
// ---------------------------------------------------------------------------
export const CONTACT = {
  hero: {
    eyebrow: 'Contact',
    title: 'We’d love to hear from you.',
    subtitle:
      'Whether you’re looking to volunteer, partner with us, support our mission, or learn more about Mommy Haven, please reach out.',
  },
  note: 'For questions about programs, future events, volunteering, partnerships, or general inquiries, please contact us and someone from our team will get back to you as soon as possible.',
};

// ---------------------------------------------------------------------------
//  NEWS  —  add a new post by copying a { ... } block to the TOP of the list.
//  `slug` becomes the web address: /news/your-slug   (letters, numbers, dashes)
//  `body` supports simple HTML: <p>, <h3>, <ul><li>, <a href="">.
// ---------------------------------------------------------------------------
export const NEWS = [
  {
    slug: 'upcoming-fundraiser-support-mommy-haven',
    title: 'Upcoming Fundraiser: Support Mommy Haven',
    date: '2026-04-30',
    author: 'Mommy Haven',
    image: 'https://files.stablerack.com/WebFiles/379081/pexels-tahir-33996047.jpg',
    excerpt:
      'We’re excited to host an upcoming fundraiser to support Mommy Haven’s mission of helping mothers heal, rebuild, and reconnect with their children.',
    body: `
      <p>We’re excited to host an upcoming fundraiser to support Mommy Haven’s mission of helping mothers heal, rebuild, and reconnect with their children.</p>
      <p>Funds raised will go toward our Sister Circle program, resources, and future housing support. Join us, support us, or share with someone who can help make a difference.</p>
      <h3>How you can help</h3>
      <ul>
        <li>Attend the event and bring a friend</li>
        <li>Make a one-time or recurring donation</li>
        <li>Share our mission with your community</li>
      </ul>
      <p>Together, we can help mothers and children <strong>reunite, restore, and rise.</strong></p>
    `,
  },
];

// ---------------------------------------------------------------------------
//  COLDSTART SEO LANDERS  (footer links)
//  ---------------------------------------------------------------------------
//  These link to programmatic, search-optimized landing pages powered by
//  ColdStart (see README). They target program types and Philadelphia-area
//  regions / halfway-home searches. The URLs below map to ColdStart category
//  and location slugs configured in your ColdStart account.
// ---------------------------------------------------------------------------
export const SEO_LANDERS = {
  programsHeading: 'Programs & Support',
  programs: [
    { label: 'Transitional Housing for Mothers', href: '/transitional-housing-for-mothers' },
    { label: 'Halfway Homes in Philadelphia', href: '/halfway-homes-philadelphia' },
    { label: 'Recovery Housing for Women', href: '/recovery-housing-for-women' },
    { label: 'Reentry Support for Mothers', href: '/reentry-support-for-mothers' },
    { label: 'Sober Living for Mothers', href: '/sober-living-for-mothers' },
  ],
  regionsHeading: 'Areas We Serve',
  regions: [
    { label: 'North Philadelphia', href: '/united-states/pennsylvania/philadelphia' },
    { label: 'West Philadelphia', href: '/united-states/pennsylvania/west-philadelphia' },
    { label: 'Kensington', href: '/united-states/pennsylvania/kensington' },
    { label: 'Germantown', href: '/united-states/pennsylvania/germantown' },
    { label: 'Delaware County, PA', href: '/united-states/pennsylvania/delaware-county' },
  ],
};

// Newsletter signup blurb (footer + pages)
export const NEWSLETTER = {
  heading: 'Sign up for the latest news and updates.',
  body: 'Get Mommy Haven stories, events, and ways to help — straight to your inbox.',
};
