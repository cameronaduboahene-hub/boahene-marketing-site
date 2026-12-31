// All site copy lives here. Edit text, then run `node build.mjs`.

export const SITE = {
  name: "Boahene Marketing",
  url: (process.env.SITE_URL || "https://boahene-marketing.vercel.app").replace(/\/$/, ""),
  tagline: "Building digital experiences that move businesses forward.",
  email: "BoaheneMarketing@gmail.com",
  phone: "(404) 808-2023",
  phoneE164: "+14048082023",
  // Google Business Profile (resolved from the share link Cameron provided).
  gbp: "https://www.google.com/search?kgmid=/g/11zbh0hh_1",
  city: "Atlanta",
  region: "GA",
  areaServed: "United States",
  social: [
    // Add real profile URLs here; empty entries are not rendered.
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
  ],
};

const commonProcess = [
  ["Discovery", "We learn about your business, services, audience, and goals."],
  ["Design", "We create a website tailored to your brand and business objectives."],
  ["Development", "We develop and optimize your website for desktop, tablet, and mobile."],
  ["Launch", "Your website goes live, giving your business a stronger online presence."],
];
export const PROCESS = commonProcess;

// About the owner. Text is Cameron's own, from the previous Boahene Marketing site.
export const FOUNDER = {
  name: "Cameron Adu-Boahene",
  role: "Founder and lead designer",
  photo: "/assets/img/cameron-adu-boahene.webp",
  headline: "You work with the person who designs it.",
  bio: [
    "I'm Cameron Adu-Boahene. I founded Boahene Marketing in Atlanta in 2026 after years of designing websites, graphics and video.",
    "My parents came to the United States from Ghana, and watching them build a life here taught me what showing up every day looks like. I bring that to the people I build for.",
    "There is no account manager and no handoff. When you call, I answer.",
  ],
};

export const SERVICES = [
  {
    slug: "custom-website-design",
    name: "Custom Website Design",
    short: "Professional, responsive websites built to establish credibility and convert visitors into customers.",
    title: "Custom Website Design for Small Businesses",
    metaTitle: "Custom Website Design for Small Businesses | Boahene Marketing",
    metaDesc:
      "Custom, mobile-first websites for small and medium-sized businesses. Designed to build trust, rank in search and turn visitors into calls and quote requests.",
    h1: "Custom website design that turns visitors into customers",
    intro:
      "Your website is often the first conversation a customer has with your business. We design and build custom websites from a blank canvas, shaped around your services, your market and the way your customers decide to call.",
    includes: [
      ["Custom design, no templates", "Every layout is designed for your business, so you never look like the company down the street."],
      ["Mobile-first build", "Pages are designed for phones first, where most local customers find you, then scaled up for tablet and desktop."],
      ["Conversion-focused pages", "Clear calls to action, click-to-call buttons and short forms placed where visitors are ready to act."],
      ["SEO foundations", "Clean page structure, metadata, structured data and fast load times so search engines can read and rank your site."],
      ["Contact form setup", "Inquiries are delivered to your inbox, with spam protection built in."],
      ["Launch support", "We handle domain connection, go-live checks and a walkthrough of your new site."],
    ],
    body: [
      "A template can get a page online, but it rarely explains why a customer should choose you. A custom website lets us decide what each visitor sees first, which questions get answered before they call, and where the next step sits on every screen.",
      "We start with the work you want more of. If emergency service calls matter most, the phone number and booking button lead the page. If you sell larger projects, we build trust with your process, your guarantees and clear examples of your work.",
      "Everything is built to load quickly and stay easy to update, so your site keeps working long after launch day.",
    ],
    faqs: [
      ["How long does a custom website take?", "Most small business websites take a few weeks from discovery to launch. The timeline depends on the number of pages and how quickly content and feedback come together. You get a clear schedule before work starts."],
      ["Do I need to write the content myself?", "No. We can write the copy for you based on a short discovery conversation, or polish text you already have."],
      ["Will my website work on phones?", "Yes. Every page is designed mobile-first and tested on phones, tablets and desktops before launch."],
      ["Can I update the website after launch?", "Yes. We can set you up to make simple edits yourself, or handle updates for you."],
    ],
    related: ["website-redesign", "seo", "lead-generation"],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    short: "Transform outdated websites into modern, visually appealing digital experiences.",
    title: "Website Redesign Services",
    metaTitle: "Website Redesign Services for Small Businesses | Boahene Marketing",
    metaDesc:
      "Outdated website? We redesign small business websites into fast, modern, mobile-friendly sites that keep your search rankings and win more inquiries.",
    h1: "Website redesign for businesses that have outgrown their site",
    intro:
      "If your website looks dated, loads slowly or is hard to use on a phone, it is costing you calls. We redesign existing websites into modern experiences while protecting the search visibility you have already earned.",
    includes: [
      ["Site and content review", "We review what works today, what visitors struggle with and which pages already bring in traffic."],
      ["Modern, mobile-first design", "A fresh visual direction that fits your brand and works beautifully on every screen size."],
      ["Ranking protection", "Redirects from old page addresses to new ones so existing search traffic is not lost."],
      ["Speed improvements", "Optimized images, lean code and modern hosting for faster pages."],
      ["Clearer calls to action", "Simpler paths to call, book or request a quote from every page."],
      ["Content refresh", "Updated service descriptions and messaging that reflect where your business is today."],
    ],
    body: [
      "A redesign is not just a new coat of paint. We look at how people use your current site, which pages search engines already value and where visitors drop off, then rebuild around those findings.",
      "Old addresses are mapped to new ones with permanent redirects, so customers following old links and search engines both land in the right place.",
      "The result is a site that looks like the business you run today and makes it easier for customers to reach you.",
    ],
    faqs: [
      ["Will a redesign hurt my Google rankings?", "Done carelessly it can. We map every important old page to its new address with permanent redirects and keep the content search engines rely on."],
      ["Can you keep my existing domain?", "Yes. Your domain stays the same; only the website behind it changes."],
      ["Do I have to start over with my content?", "No. We reuse what works, improve what does not and fill gaps."],
      ["How do I know if my site needs a redesign?", "Common signs are a site that is hard to use on phones, loads slowly, looks dated next to competitors or rarely produces inquiries."],
    ],
    related: ["custom-website-design", "seo", "digital-marketing"],
  },
  {
    slug: "seo",
    name: "SEO & Online Visibility",
    short: "Help businesses improve their online presence and become easier for potential customers to discover.",
    title: "SEO Services for Small Businesses",
    metaTitle: "SEO Services for Small Businesses and Contractors | Boahene Marketing",
    metaDesc:
      "Search engine optimization for small businesses and home service companies: technical SEO, on-page optimization, local SEO and Google Business Profile guidance.",
    h1: "SEO that helps the right customers find your business",
    intro:
      "Most customers search before they call. We make your website easier for search engines to understand and easier for customers to choose, with technical fixes, focused service pages and local visibility work.",
    includes: [
      ["Technical SEO", "Fast pages, clean structure, sitemaps, canonical tags and structured data that search engines can read."],
      ["Keyword-focused service pages", "Dedicated pages for each service you offer, written for the phrases customers actually search."],
      ["On-page optimization", "Titles, descriptions, headings and internal links that make each page's purpose clear."],
      ["Local SEO guidance", "Help setting up and improving your Google Business Profile and consistent business listings."],
      ["Reviews strategy", "A simple process for asking happy customers for reviews, which matter for local search."],
      ["Search Console setup", "Connection to Google Search Console so you can see what people search to find you."],
    ],
    body: [
      "SEO is not a trick or a one-time switch. It is a set of steady improvements that make your business the clearest, most useful answer for the searches that matter to you.",
      "For local and home service businesses, the biggest wins usually come from dedicated service pages, a complete Google Business Profile, consistent listings and a steady flow of genuine customer reviews.",
      "Results build over time. We set realistic expectations up front and focus on the work that moves the needle for businesses your size.",
    ],
    faqs: [
      ["How long does SEO take to work?", "Search engines typically take weeks to months to reflect changes. Technical fixes help sooner; rankings for competitive phrases build over several months."],
      ["Can you guarantee first place on Google?", "No honest agency can. Anyone who guarantees a specific ranking is overpromising. We focus on the proven work that improves visibility."],
      ["What is a Google Business Profile?", "It is the free listing that shows your business on Google Maps and in local results. A complete, active profile is one of the strongest local SEO signals."],
      ["Do I need SEO if I run ads?", "Ads stop when the budget stops. SEO builds visibility that keeps working, and the two work well together."],
    ],
    related: ["custom-website-design", "lead-generation", "digital-marketing"],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    short: "Create strategic digital experiences designed to generate inquiries, calls, and qualified leads.",
    title: "Lead Generation Websites",
    metaTitle: "Lead Generation Websites for Contractors and Small Businesses | Boahene Marketing",
    metaDesc:
      "Websites and landing pages built to generate calls, quote requests and qualified leads for contractors, home service companies and small businesses.",
    h1: "Lead generation websites built to make the phone ring",
    intro:
      "Traffic only matters if it turns into conversations. We design websites and landing pages around one goal: making it simple for the right customers to call, book or request a quote.",
    includes: [
      ["Landing pages", "Focused pages for a single service or offer, ideal for ads and seasonal promotions."],
      ["Quote and booking forms", "Short, mobile-friendly forms that ask only what you need to follow up."],
      ["Click-to-call everywhere", "Tap-to-call buttons placed where mobile visitors expect them."],
      ["Trust builders", "Guarantees, licensing, process and real reviews placed next to every call to action."],
      ["Lead tracking", "Analytics that show which pages and channels bring in inquiries."],
      ["Fast follow-up", "Instant notifications so you can respond while the customer is still deciding."],
    ],
    body: [
      "People who need a contractor or service provider usually contact two or three businesses. The one that is easiest to reach, and looks the most trustworthy, often wins the job.",
      "We remove friction from every step: fewer form fields, clearer buttons, faster pages and reassurance right where a visitor hesitates.",
      "Tracking shows what is working, so you can spend more on the channels that bring in real inquiries.",
    ],
    faqs: [
      ["What is a lead generation website?", "A website designed primarily to produce inquiries, such as calls, quote requests and bookings, rather than just to share information."],
      ["Do I need separate landing pages?", "If you run ads or promote specific services, focused landing pages usually convert better than sending everyone to the homepage."],
      ["How will I know where leads come from?", "We set up analytics and form tracking so you can see which pages and sources generate inquiries."],
      ["Can you connect forms to my email or CRM?", "Yes. Inquiries can go to your inbox, and many CRMs can be connected."],
    ],
    related: ["custom-website-design", "seo", "digital-marketing"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Build a stronger online presence through strategic marketing and digital solutions.",
    title: "Digital Marketing for Small Businesses",
    metaTitle: "Digital Marketing for Small Businesses | Boahene Marketing",
    metaDesc:
      "Practical digital marketing for small and medium-sized businesses: strategy, Google Business Profile, content, email and paid ads guidance that supports your website.",
    h1: "Digital marketing that supports your website and your growth",
    intro:
      "A great website works best with steady attention around it. We help small businesses build a consistent online presence across search, maps, email and social, with a clear plan that fits your budget.",
    includes: [
      ["Marketing strategy", "A simple plan built around your services, your customers and your capacity."],
      ["Google Business Profile", "Setup, optimization and a routine for posts, photos and reviews."],
      ["Content planning", "Helpful articles and service updates that answer real customer questions."],
      ["Email marketing", "Seasonal reminders and follow-ups that bring past customers back."],
      ["Paid ads guidance", "Advice on Google Ads and Local Services Ads, and landing pages that make ad spend work harder."],
      ["Brand consistency", "Consistent name, message and visuals across every place customers find you."],
    ],
    body: [
      "Most small businesses do not need to be everywhere. They need to be consistent in the few places their customers actually look.",
      "We help you choose those channels, set up the essentials properly and build simple routines your team can keep up with.",
      "Every channel points back to a website designed to convert, so the attention you earn turns into inquiries.",
    ],
    faqs: [
      ["Which marketing channels should I start with?", "For most local and service businesses: a strong website, a complete Google Business Profile, customer reviews and email to past customers."],
      ["Do you manage social media accounts?", "We can help plan content and keep your brand consistent. We focus on the channels most likely to bring in inquiries for your business."],
      ["How much should I spend on marketing?", "It depends on your goals and market. We help you start with the essentials and add spend where it is producing results."],
      ["Can you work with my existing website?", "Yes, though if your site struggles to convert visitors, improving it first usually gives every channel a better return."],
    ],
    related: ["seo", "lead-generation", "website-redesign"],
  },
];

export const INDUSTRIES = [
  {
    slug: "landscaping-website-design",
    card: "Photo-led sites that sell the finished yard and fill your consultation calendar.",
    name: "Landscaping",
    trade: "landscaping companies",
    title: "Landscaping Website Design",
    metaTitle: "Website Design for Landscaping Companies | Boahene Marketing",
    metaDesc:
      "Website design for landscaping and lawn care companies: photo-led, mobile-first sites that showcase your projects and turn visitors into consultation requests.",
    h1: "Website design for landscaping companies",
    intro:
      "Landscaping is visual work, and your website should show it. We build photo-led websites that let homeowners picture their finished yard and make it easy to request a consultation.",
    image: null,
    graphic: "landscaping",
    needs: [
      ["Project galleries", "Organize work by patios, planting, lighting and maintenance so homeowners find what they want."],
      ["Seasonal services", "Highlight spring cleanups, mowing plans and fall services at the right time of year."],
      ["Consultation requests", "A short form that captures property type, project and timing."],
      ["Service area pages", "Pages for the towns you serve so nearby homeowners can find you."],
    ],
    faqs: [
      ["Should my landscaping website show prices?", "Ranges or starting prices for maintenance plans can help qualify leads. Design and build projects usually work better with a consultation request."],
      ["What photos work best for a landscaping site?", "Finished projects in good light, before and after pairs, and wide shots that show the whole space."],
      ["Can my website help me sell maintenance plans?", "Yes. A clear plan comparison and a simple sign-up form make recurring work easier to sell."],
    ],
  },
  {
    slug: "construction-contractor-website-design",
    card: "Credential-first sites that win bid requests from homeowners and commercial clients.",
    name: "Construction",
    trade: "construction contractors",
    title: "Construction Company Website Design",
    metaTitle: "Website Design for Construction Contractors | Boahene Marketing",
    metaDesc:
      "Website design for general contractors and construction companies: credential-forward sites that show your projects, explain your process and win bid requests.",
    h1: "Website design for construction contractors",
    intro:
      "Commercial clients and homeowners both want proof before they call a contractor. We build websites that lead with your credentials, your process and your finished projects.",
    image: null,
    graphic: "construction",
    needs: [
      ["Credentials up front", "Licensing, insurance and safety commitments visible within seconds."],
      ["Project portfolio", "Case studies by project type, with scope, timeline and photos."],
      ["Bid request forms", "Forms that capture project type, location, budget range and timeline."],
      ["Process explained", "A clear walkthrough of how you plan, build and communicate."],
    ],
    faqs: [
      ["What should a contractor website include?", "Services, project examples, credentials, your process, service area and an easy way to request a bid."],
      ["Can I separate commercial and residential work?", "Yes. Separate paths help each audience find relevant projects and information quickly."],
      ["Should I add case studies?", "Yes. Short case studies with the challenge, scope and outcome help larger clients trust you."],
    ],
  },
  {
    slug: "hvac-website-design",
    card: "Service-call sites with click-to-call, booking and emergency messaging up front.",
    name: "HVAC",
    trade: "HVAC companies",
    title: "HVAC Website Design",
    metaTitle: "HVAC Website Design for Heating and Cooling Companies | Boahene Marketing",
    metaDesc:
      "HVAC website design built for service calls: click-to-call, online booking, emergency service messaging and maintenance plan pages that convert.",
    h1: "HVAC website design built for service calls",
    intro:
      "When the heat or air goes out, customers want help fast. We build HVAC websites that put your phone number, booking and emergency service front and center on every screen.",
    image: null,
    graphic: "hvac",
    needs: [
      ["Click-to-call and booking", "Visible on every page and always one tap away on mobile."],
      ["Emergency service messaging", "Clear after-hours information for urgent repairs."],
      ["Maintenance plans", "Plan comparisons that make recurring revenue an easy yes."],
      ["Service pages", "Separate pages for AC, heating, heat pumps and indoor air quality."],
    ],
    faqs: [
      ["Do HVAC websites need online booking?", "It helps. Many customers prefer to request a time online, especially outside business hours."],
      ["How can my site help sell maintenance plans?", "A clear comparison of plans and benefits, plus a sign-up form, makes plans easy to choose."],
      ["Should I have separate pages for each service?", "Yes. Dedicated pages help customers find the right information and help search engines match you to specific searches."],
    ],
  },
  {
    slug: "painting-contractor-website-design",
    card: "Polished sites with before and after galleries that book in-home estimates.",
    name: "Painting",
    trade: "painting contractors",
    title: "Painting Contractor Website Design",
    metaTitle: "Website Design for Painting Contractors | Boahene Marketing",
    metaDesc:
      "Website design for residential and commercial painting contractors: before and after galleries, estimate requests and a polished look that reflects your craftsmanship.",
    h1: "Website design for painting contractors",
    intro:
      "Painting is about care and detail, and your website should feel the same. We build polished sites with before and after galleries and a simple way to book an estimate.",
    image: null,
    graphic: "painting",
    needs: [
      ["Before and after comparisons", "Interactive comparisons that show the difference your crew makes."],
      ["Interior and exterior paths", "Separate pages so each customer finds relevant work quickly."],
      ["Estimate requests", "Forms that capture project type, rooms or surfaces and timing."],
      ["Process and prep", "Explain the preparation that makes your work last."],
    ],
    faqs: [
      ["What should a painting company website show?", "Finished work, before and after pairs, the services you offer, your process and an easy way to request an estimate."],
      ["Can my site show color consultation services?", "Yes. A dedicated page can explain how you help customers choose colors."],
      ["Do before and after photos really help?", "Yes. They are one of the clearest ways to show quality to a homeowner deciding who to hire."],
    ],
  },
  {
    slug: "junk-removal-website-design",
    card: "Mobile-first booking flows with clear pricing guides for same-day pickups.",
    name: "Junk Removal",
    trade: "junk removal companies",
    title: "Junk Removal Website Design",
    metaTitle: "Junk Removal Website Design | Boahene Marketing",
    metaDesc:
      "Junk removal website design for fast bookings: mobile-first pages, simple pricing guides, how-it-works steps and quick quote requests.",
    h1: "Junk removal website design for fast bookings",
    intro:
      "Junk removal customers want it gone quickly and want to know the price. We build mobile-first websites with simple pricing guides and a booking flow that takes under a minute.",
    image: null,
    graphic: "truck",
    needs: [
      ["Mobile booking flow", "Book a pickup or request a quote in a few taps."],
      ["Pricing guide", "Explain how pricing works by load size so customers know what to expect."],
      ["How it works", "Three clear steps from booking to a clean space."],
      ["Photo quotes", "Let customers send a photo of their items for a faster quote."],
    ],
    faqs: [
      ["Should a junk removal website show pricing?", "Explaining how pricing works, such as by truck load, builds trust and reduces back-and-forth."],
      ["Can customers book online?", "Yes. An online booking or quote form captures jobs even when you cannot answer the phone."],
      ["What pages does a junk removal site need?", "Services, how it works, pricing guidance, service areas and a booking or quote page."],
    ],
  },
  {
    slug: "home-improvement-website-design",
    card: "Premium project showcases that attract kitchen, bath and exterior remodels.",
    name: "Home Improvement",
    trade: "home improvement and remodeling companies",
    title: "Home Improvement Website Design",
    metaTitle: "Website Design for Home Improvement and Remodeling Companies | Boahene Marketing",
    metaDesc:
      "Website design for home improvement and remodeling companies: premium project showcases, guided consultation requests and pages that attract higher-value projects.",
    h1: "Website design for home improvement and remodeling companies",
    intro:
      "Homeowners planning a kitchen, bath or exterior project are making a big decision. We build premium websites that show your craftsmanship and guide them toward a consultation.",
    image: null,
    graphic: "home",
    needs: [
      ["Project showcases", "Kitchens, baths, exteriors and additions presented like a design portfolio."],
      ["Guided consultation requests", "Questions that qualify the project before the first call."],
      ["Financing and warranty info", "Answer the questions that hold larger projects back."],
      ["Process timeline", "Show what happens from design to final walkthrough."],
    ],
    faqs: [
      ["How can my website attract bigger projects?", "Premium presentation, detailed project examples and a consultation process that signals expertise all help attract higher-value work."],
      ["Should I explain financing on my site?", "If you offer it, yes. It removes a common reason homeowners delay larger projects."],
      ["Do remodelers need separate service pages?", "Yes. Kitchens, baths and exteriors attract different searches and different questions."],
    ],
  },
];

export const HOME_FAQS = [
  ["What does Boahene Marketing do?", "We design and build websites for small and medium-sized businesses, and help them get found online through SEO, lead generation and digital marketing."],
  ["Do you work with businesses outside my area?", "Yes. We work remotely with businesses across the United States."],
  ["Which industries do you specialize in?", "We focus on home service and local businesses, including landscaping, construction, HVAC, painting, junk removal and home improvement companies, and work with other small businesses too."],
  ["How much does a website cost?", "It depends on the number of pages and features. Tell us about your project and budget, and we will send a clear proposal with no obligation."],
  ["How long does it take to build a website?", "Most small business websites take a few weeks from discovery to launch. You get a timeline before work starts."],
  ["Will my website be mobile-friendly and SEO-ready?", "Yes. Every site is designed mobile-first and built with SEO foundations, including fast loading, clean structure and structured data."],
];


// Real client websites built by Boahene Marketing. Screenshots live in src/assets/img/work/.
export const CLIENT_WORK = [
  {
    img: "icebox",
    name: "Icebox Heating & Cooling",
    industry: "HVAC",
    location: "Central Kentucky",
    url: "https://www.iceboxheatingcooling.com/",
    summary: "Residential HVAC repair, maintenance and installation site with click-to-call, free estimate requests and service areas across Central Kentucky.",
  },
  {
    img: "uwharrie",
    name: "Uwharrie Pro Builders and Renovations",
    industry: "Home Improvement",
    location: "Biscoe, NC",
    url: "https://www.uwharrieprobuilders.com/",
    summary: "Remodeling site for kitchens, baths, flooring, roofing and decks across Biscoe and Moore County, built around free estimate requests.",
  },
  {
    img: "dualm",
    name: "Dual M Concrete Services LLC",
    industry: "Concrete",
    location: "Residential and commercial",
    url: "https://www.dualmconcrete.com/",
    summary: "Concrete contractor site for driveways, patios, foundations and stamped concrete, with a clear path to a free estimate.",
  },
  {
    img: "hardhands",
    name: "Hard Hands Renovations LLC",
    industry: "Handyman",
    location: "Granite Falls, NC",
    url: "https://hardhandsrenovationsllc.com/",
    summary: "Handyman and repair site for Granite Falls and the Catawba Valley, with a tap-to-call number and quick quote requests.",
  },
  {
    img: "baxter",
    name: "Baxter Boys Junk Removal",
    industry: "Junk Removal",
    location: "Bartow County, GA",
    url: "https://www.baxterboysjunkremoval.com/",
    summary: "Junk removal and dumpster rental site with same-day availability messaging and a fast free quote path.",
  },
];

// Google reviews, copied word for word. Leave empty until real review text is added.
// Format: { name: "Reviewer name", rating: 5, date: "2026-12-01", text: "Exact review text", business: "Optional client business" }
export const REVIEWS = [];
