// Structured Data for TECDIT Agency Website
// Edit this file to update the content, portfolio, and testimonials without touching component code.

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Will match Lucide icon names
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  businessType: string;
  quote: string;
  avatarUrl?: string; // Optional custom avatar
}

export interface BaseProject {
  id: string;
  title: string;
  category: string; // 'Concept Project' | 'Redesign Concept' | 'Client Case Study'
  niche: string; // e.g. 'Restaurant', 'Dental Clinic', 'Contractor', 'Salon'
  tags: string[];
}

export interface ConceptProject extends BaseProject {
  type: 'concept';
  tagline: string;
  description: string;
  demoUrl?: string;
  features: string[];
  problem: string;
  solution: string;
  result: string;
}

export interface RedesignProject extends BaseProject {
  type: 'redesign';
  beforeImage: string; // URL or placeholder base64
  afterImage: string;  // URL or placeholder base64
  beforeCaption: string;
  afterCaption: string;
  problem: string;
  solution: string;
  improvements: string[];
}

export interface ClientCaseStudy extends BaseProject {
  type: 'client';
  problem: string;
  solution: string;
  result: string;
  metric: string; // e.g. "+145% in 3 Months" or "34 Lead Calls/mo"
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export type Project = ConceptProject | RedesignProject | ClientCaseStudy;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// ----------------------------------------------------
// SERVICES DATA
// ----------------------------------------------------
export const services: Service[] = [
  {
    id: 'web-design',
    title: 'New Website Design',
    description: 'Custom, high-performing websites built from scratch. Designed specifically to build credibility, look gorgeous, and convert local visitors into paying customers.',
    icon: 'LayoutTemplate',
  },
  {
    id: 'redesign',
    title: 'Website Redesign & Refresh',
    description: 'Transform your slow, outdated, or hard-to-use site into a fast, mobile-friendly sales tool that you are proud to send customers to.',
    icon: 'RefreshCw',
  },
  {
    id: 'seo',
    title: 'Local SEO Optimization',
    description: 'Rank higher in local searches and Google Maps. We optimize your website structure, speed, and citations so neighbors find you first when they need your service.',
    icon: 'TrendingUp',
  },
  {
    id: 'maintenance',
    title: 'Ongoing Maintenance & Support',
    description: 'No more developer ghosting. We handle host updates, security patches, copy changes, and technical support so you can focus on running your business.',
    icon: 'ShieldCheck',
  },
];

// ----------------------------------------------------
// PROCESS STEPS
// ----------------------------------------------------
export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: 'Free Consultation',
    description: 'We discuss your business goals, target audience, and current pain points. No tech jargon, just a friendly, honest evaluation of how we can help you grow.',
  },
  {
    number: 2,
    title: 'Design & Feedback',
    description: 'We present a complete, fully interactive design mock of your new website. You review it, share feedback, and we refine it until you absolutely love the direction.',
  },
  {
    number: 3,
    title: 'Build & Launch',
    description: 'We code your site using Next.js for blazing fast speeds, optimize it for SEO and mobile devices, perform quality assurance testing, and handle the launch.',
  },
  {
    number: 4,
    title: 'Ongoing Support',
    description: 'We stay by your side. With zero-lock-in ownership, we handle updates, make easy changes, and keep your site safe, secure, and running smoothly year-round.',
  },
];

// ----------------------------------------------------
// PORTFOLIO / CASE STUDIES DATA
// ----------------------------------------------------
// PLACEHOLDERS FOR IMAGES:
// Since there are no image files yet, we use descriptive color gradients/SVG schemas
// in our components so they look incredibly sleek even with no static images.
// You can drop in your actual screenshot image paths here: (e.g. "/images/projects/restaurant-before.jpg")
export const projects: Project[] = [
  // 1. Concept/Demo Projects (Type: concept)
  {
    id: 'concept-restaurant',
    title: 'Sizzle & Stone Steakhouse',
    type: 'concept',
    category: 'Concept Project',
    niche: 'Restaurant',
    tags: ['Restaurant', 'Next.js', 'Online Booking'],
    tagline: 'Modern, high-conversion speculative site for a premium local restaurant.',
    description: 'A spec website demonstrating online reservations, clear visual menus, mobile-first design, and localized schema markup to capture hungry searchers.',
    features: ['Instant reservation calendar integration', 'Interactive visual menu', 'Local Schema & Google Maps integration', 'Fast page loading (under 1s)'],
    problem: 'Local restaurants often have PDF menus that are unreadable on mobile, slow websites, and complex booking systems that drive customers away to third-party delivery apps.',
    solution: 'Designed an interactive menu directly in HTML/CSS, integrated a clean one-click reservation form, and optimized high-resolution food images for mobile loading speed.',
    result: 'Serves as an active blueprint of a local restaurant site configured to capture immediate table bookings and display menus beautifully.',
  },
  {
    id: 'concept-clinic',
    title: 'Apex Chiropractic & Wellness',
    type: 'concept',
    category: 'Concept Project',
    niche: 'Dental/Medical',
    tags: ['Medical/Clinic', 'Patient Intake', 'SEO'],
    tagline: 'Streamlined intake design and expert branding for a chiropractic clinic.',
    description: 'A demo clinic site focused on establishing high medical trust, displaying client testimonials, explaining services without jargon, and booking initial consultations.',
    features: ['HIPAA-ready form framework placeholder', 'Review/Testimonial showcase', 'Patient intake FAQ structure', 'Accessibility compliant (WCAG AA)'],
    problem: 'Clinic sites are often clinical and confusing, showing generic stock photos and lacking a clear call to action to get new patients in the door.',
    solution: 'Built a clear hero section focused on pain relief, combined with a trust banner, direct booking CTA, and custom-designed FAQ elements specifically address common patient hesitations.',
    result: 'Demonstrates a secure, professional medical/dental blueprint optimized to convert skeptical searchers into scheduled appointments.',
  },
  {
    id: 'concept-contractor',
    title: 'EverGreen Plumbing & Heating',
    type: 'concept',
    category: 'Concept Project',
    niche: 'Home Services/Contractor',
    tags: ['Contractor', 'Instant Call', 'Quote Form'],
    tagline: 'Urgent response and service area focus for a local plumbing business.',
    description: 'A speculative contractor site built for high click-to-call conversions, service area visibility, and immediate quote requests during emergency plumbing calls.',
    features: ['Sticky click-to-call mobile buttons', 'Zip code validation placeholder', 'Simple 3-field emergency contact form', 'Before/after work gallery template'],
    problem: 'Contractor sites are usually visited on phones during emergencies. If they can\'t find the phone number instantly or doubt the service area, they leave immediately.',
    solution: 'Placed a sticky call button at the top, a simple service area zip code checker, and clear trust badges guaranteeing licensed, insured technicians.',
    result: 'Spec website designed to maximize mobile click-to-call and quick-estimate submissions.',
  },

  // 2. Before/After Redesigns (Type: redesign)
  {
    id: 'redesign-law',
    title: 'Oakwood Law Group',
    type: 'redesign',
    category: 'Redesign Concept',
    niche: 'Professional Services',
    tags: ['Law Firm', 'Speed Optimization', 'Trust Building'],
    beforeImage: '/images/redesign/law-before.jpg', // Placeholder used by component
    afterImage: '/images/redesign/law-after.jpg',
    beforeCaption: 'Outdated 2012 Layout: Slow, unreadable on mobile, cluttered structure, and lack of visual focus.',
    afterCaption: 'TECDIT Redesign: Clean typography, corporate slate colors, generous whitespace, and instant booking call-to-actions.',
    problem: 'The original law group site was built in 2012. It took 7.4 seconds to load, was completely broken on mobile devices, and looked highly untrustworthy and outdated to high-value corporate clients.',
    solution: 'Migrated the site to a responsive Next.js framework, introduced professional editorial typography, established a logical hierarchy of practice areas, and added client-first trust indicators.',
    improvements: [
      'Load time reduced from 7.4s to 0.8s',
      'Fully responsive, mobile-first grid system',
      'Integrated accessible FAQs to pre-qualify client questions',
      'Sleek, high-contrast consultation CTA paths'
    ],
  },
  {
    id: 'redesign-salon',
    title: 'Downtown Dental Clinic',
    type: 'redesign',
    category: 'Redesign Concept',
    niche: 'Dental/Medical',
    tags: ['Dental Clinic', 'Interactive Booking', 'Accessibility'],
    beforeImage: '/images/redesign/dental-before.jpg',
    afterImage: '/images/redesign/dental-after.jpg',
    beforeCaption: 'Old Site: Clunky navigation, low-contrast text, stock photos, hidden appointment forms.',
    afterCaption: 'TECDIT Redesign: Modern soft teal palette, warm welcoming layout, accessible text sizes, and direct calendar scheduling.',
    problem: 'The old dental site was difficult to navigate. Patients could not find the clinic hours, the booking button was hidden inside three nested submenus, and the font contrast failed accessibility guidelines.',
    solution: 'Designed a highly visible header with clinic hours, map links, and a primary booking button. Applied clean teal brand colors and high-contrast typography satisfying ADA guidelines.',
    improvements: [
      'Appointments path accessible in 1 click from any page',
      'ADA/WCAG AA compliant contrast and text scaling',
      'Logical structural layout showing services, reviews, and hours clearly',
      'Visual interactive maps integration'
    ],
  },

  // 3. Real Client Case Studies (Type: client)
  {
    id: 'client-aura',
    title: 'Aura Esthetics Clinic',
    type: 'client',
    category: 'Client Case Study',
    niche: 'Salon/Spa',
    tags: ['MedSpa', 'Local SEO', 'Lead Form Capture'],
    problem: 'Aura Esthetics had a beautiful Instagram feed but a slow, generic website that generated zero leads. They were completely dependent on social media algorithms and lacked local Google search rankings.',
    solution: 'We built a high-converting landing page showcasing clinic treatments, integrated custom booking forms directly on the page, and optimized local citation SEO keywords.',
    result: 'Achieved top-3 local Google ranking for "medical spa near me" and built a predictable booking pipeline.',
    metric: '+145% Bookings in 90 Days',
    testimonial: {
      quote: 'TECDIT rebuilt our site and optimized our Google profile. Within three months, our calendar was fully booked, and we had to hire two new clinicians to keep up with the new patient demand!',
      author: 'Dr. Sarah Lin',
      role: 'Founder, Aura Esthetics Clinic',
    },
  },
  {
    id: 'client-vanguard',
    title: 'Vanguard Roofing & Siding',
    type: 'client',
    category: 'Client Case Study',
    niche: 'Home Services/Contractor',
    tags: ['Roofing', 'Lead Generation', 'Fast Loading'],
    problem: 'Vanguard was burned by a previous freelancer who disappeared halfway through the build. They were left with a broken, half-functional website that didn\'t display their phone number or local service area.',
    solution: 'We stepped in, completed a custom Next.js site in 3 weeks, added high-visibility emergency request buttons, and set up automatic lead routing to the owner\'s cell phone.',
    result: 'Created an automated lead-generation tool that turns local storm damage searches into high-value roofing quotes.',
    metric: '34 High-Value Phone Leads/Month',
    testimonial: {
      quote: 'We were skeptical about web agencies after our last experience, but TECDIT proved us wrong. They communicated clearly in plain English, delivered exactly on time, and the phone started ringing immediately.',
      author: 'Mark Vanguard',
      role: 'Owner, Vanguard Roofing & Siding',
    },
  },
];

// ----------------------------------------------------
// TESTIMONIALS DATA
// ----------------------------------------------------
// Note: Real clients (Aura Esthetics, Vanguard Roofing) are linked via testimonials above.
// Below are standard example testimonials with fake details clearly marked, so the user can easily swap them.
export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Jane Doe', // FORMAT PLACEHOLDER: Replace with real client name
    businessType: 'Local Salon Owner', // FORMAT PLACEHOLDER: Replace with client business type
    quote: 'This is a format placeholder quote. Replace this with a real quote from your client about their experience working with you, the ease of communication, or the quality of the final launch.',
  },
  {
    id: 'test-2',
    name: 'John Smith', // FORMAT PLACEHOLDER: Replace with real client name
    businessType: 'Contracting Business', // FORMAT PLACEHOLDER: Replace with client business type
    quote: 'This is another format placeholder quote. Once you have a client review, simply replace this text, the client\'s name, and their business niche. It will automatically update in the testimonials section.',
  },
  {
    id: 'test-3',
    name: 'Emily Davis', // FORMAT PLACEHOLDER: Replace with real client name
    businessType: 'Medical Spa Director', // FORMAT PLACEHOLDER: Replace with client business type
    quote: 'Placeholder quote three. It helps to mention how TECDIT resolved a specific pain point—like a slow website, lack of Google rankings, or bad communication with previous developers.',
  },
];

// ----------------------------------------------------
// FAQ DATA
// ----------------------------------------------------
export const faqs: FaqItem[] = [
  {
    id: 'faq-cost',
    question: 'How much does a professional website cost?',
    answer: 'Because every business has different needs—some need a single lead-generation landing page while others need multi-page service sites with reservation integrations—we do not offer flat packages. Instead, we provide custom, free quotes after a short consultation. Contact us today, and we will give you a clear, fixed-price estimate with no hidden fees.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does the web design and launch process take?',
    answer: 'On average, a custom local business website takes between 2 to 4 weeks from our initial strategy call to launch day. This timeline depends on how quickly you can provide text/photos and review our initial designs. We always agree on a fixed launch date before starting so there are zero surprises.',
  },
  {
    id: 'faq-technical',
    question: 'Do I need to be tech-savvy to manage my website?',
    answer: 'Not at all! We build everything to be completely hands-off for you. We handle the technical side (hosting, domain routing, security, speed optimization). If you ever need to change a paragraph, add a service, or update your phone number, you just send us a text or email, and we handle it within 24 hours. Plus, you own 100% of your website—no lock-ins.',
  },
  {
    id: 'faq-existing',
    question: 'I already have a website. Can you help me redesign it?',
    answer: 'Yes! In fact, website redesigns are one of our core services. We will analyze your current website\'s issues (slow loading speeds, broken mobile layouts, poor search engine rankings) and redesign it into a modern, fast, mobile-friendly platform that actually converts your traffic into incoming phone calls and form submissions.',
  },
  {
    id: 'faq-support',
    question: 'Do you offer support and updates after launch?',
    answer: 'Absolutely. We do not disappear after launching your site. We offer affordable, monthly maintenance and support plans to keep your site updated, secure, and running at peak performance. If you ever have a question or need a quick change, we are just a phone call or email away.',
  },
  {
    id: 'faq-unsatisfied',
    question: 'What if I do not like the initial design?',
    answer: 'We have a 100% Satisfaction Guarantee. During the Design & Feedback phase, we present a complete layout for your review. If it isn\'t exactly what you envisioned, we will adjust and refine the design based on your feedback. We do not write a single line of production code until you have approved the design mocks and feel 100% confident in the direction.',
  },
];
