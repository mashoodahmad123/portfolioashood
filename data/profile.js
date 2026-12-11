export const profile = {
  name: 'Mashood Ahamad',
  role: 'React.js Developer | Full Stack',
  location: 'Delhi, India',
  email: 'ahmad12369@gmail.com',
  linkedin: 'https://linkedin.com/in/mashood-ahmad-34962842',
  headline: 'I build the React front end and the APIs behind it, for products that take real orders.',
  summary:
    'Full stack developer working since 2009, mostly on React.js and Node.js in recent years. I built the React and Redux front ends for Vedobi, a D2C store with 4,250+ orders and ₹40–60L revenue a month, and for Shipmozo, a logistics platform covering 26,000+ pin codes. I have led small teams, run code reviews and worked directly with founders on what to build next. Open to React.js roles in Delhi NCR.',
};

export const facts = [
  ['4,250+', 'orders a month on Vedobi'],
  ['₹40–60L', 'monthly revenue handled'],
  ['26,000+', 'pin codes served by Shipmozo'],
  ['2.5 lakh+', 'customers on Vedobi'],
];

export const projects = [
  {
    name: 'Vedobi',
    kind: 'Ayurvedic D2C e-commerce',
    url: 'https://vedobi.in',
    role: 'Technical product lead, team of 5',
    points: [
      'Built the React and Redux storefront and admin: catalog, cart, checkout, order tracking, agent-led sales and an analytics dashboard.',
      'Designed the order management system with order states, reports and exports, on Node.js and Express REST APIs.',
      'Made COD and prepaid checkout more reliable with failure handling and alerts.',
    ],
    stack: 'React, Redux, Node.js, Express, MySQL, MongoDB, Redis, Nginx',
  },
  {
    name: 'Shipmozo',
    kind: 'Logistics and parcel forwarding',
    url: 'https://shipmozo.com',
    role: 'Developer at Webparex, team of 4',
    points: [
      'Built pricing, order processing and shipment tracking APIs that work across 26,000+ pin codes.',
      'Worked on the React and Redux front end against Node.js and Laravel REST APIs.',
    ],
    stack: 'React, Redux, Node.js, Laravel, MySQL',
  },
  {
    name: 'TutorScout',
    kind: 'Multi-tenant learning management system',
    url: 'https://tutorscoutsindia.demotestserver.in',
    role: 'Developer',
    points: [
      'Student, tutor, admin and super admin panels with course management, booking, live classes, escrow payments and Stripe payouts.',
    ],
    stack: 'Laravel, Livewire, Filament, PostgreSQL, Stripe, PayPal',
  },
];

export const others = [
  ['Marvy Payroll', null, 'Payroll platform'],
  ['JobVob', 'https://jobvob.com', 'Job portal for employers and candidates'],
  ['Fly My Parcel', 'https://flymyparcel.com', 'Parcel booking with live tracking and courier integrations'],
];

export const jobs = [
  { org: '6ixwebsoft Technology', title: 'Senior Full Stack Developer / Tech Lead', start: [2025, 12], end: null, points: [
    'Build and maintain web applications in Laravel, MySQL, JavaScript and Bootstrap.',
    'Built CRM modules for customer management, lead tracking, sales pipeline and reporting.',
    'Built a logistics backend for shipment tracking, bookings, order processing, invoicing and delivery status.',
    'Design and tune REST APIs for web clients and third-party integrations.' ] },
  { org: 'Bestone Healthcare Products', title: 'Senior Full Stack Developer / Tech Lead', start: [2020, 8], end: [2025, 12], points: [
    'Owned delivery of the core platforms, including Vedobi (React.js, Redux, Node.js).',
    'Led architecture, backend APIs and platform design in Laravel and Node.js, plus AI-driven features.',
    'Set technical roadmaps that balanced new features against scale and uptime.',
    'Led and mentored the development team, ran code reviews and set coding standards.' ] },
  { org: 'Limpidstones', title: 'Senior Software Developer', start: [2019, 7], end: [2020, 7], points: [
    'Owned backend modules as small products, built with Core PHP, Laravel and Yii2.',
    'Added secure authentication, REST APIs, database optimization and performance tuning.',
    'Agreed scope and priorities with stakeholders and supported releases.' ] },
  { org: 'Grabbit Media', title: 'Senior Software Developer', start: [2017, 6], end: [2019, 5], points: [
    'Built secure web platforms in PHP, Laravel and CodeIgniter.',
    'Integrated payment gateways and third-party services.',
    'Worked with marketing teams on lead-generation features.' ] },
  { org: '6ixwebsoft Technology', title: 'Senior Developer', start: [2012, 7], end: [2017, 5], points: [
    'Built and maintained PHP, Laravel and WordPress sites for multiple clients.',
    'Led API, payment gateway and CRM integrations (Limelight / Sticky.io) and workflow automation.',
    'Owned key modules, database design and security; mentored junior developers.' ] },
  { org: 'Radiant IT Solution', title: 'Software Developer', start: [2010, 8], end: [2012, 7], points: [
    'Built PHP and WordPress applications, including custom themes and plugins.',
    'Handled database optimization, security, third-party APIs and maintenance.' ] },
  { org: 'INET System', title: 'Software Developer', start: [2009, 4], end: [2010, 8], points: [
    'Built and maintained PHP web applications and supported client deliveries through deployment.' ] },
];

export const skills = [
  ['Front end', 'React.js, Next.js, Redux, JavaScript (ES6+), HTML5, CSS3, Bootstrap, jQuery'],
  ['Back end', 'Node.js, Express, REST APIs, PHP, Laravel, CodeIgniter, Yii2'],
  ['Data', 'MySQL, MongoDB, PostgreSQL, Redis, query optimization'],
  ['Integrations', 'Stripe, PayPal, SMS and WhatsApp gateways, CRM (Limelight / Sticky.io), courier APIs'],
  ['Delivery', 'Git, GitHub, CI/CD, Linux, Nginx, Apache, VPS, Jira, Agile/Scrum, code reviews'],
  ['AI tools', 'ChatGPT, Gemini, Cursor, GitHub Copilot'],
];

export const saas = [
  {
    name: 'Vedobi ERP',
    type: 'CRM and ERP',
    url: 'https://erp.vedobistore.com',
    text: 'A SaaS for running the sales side of a business from one login.',
    points: [
      'Customer records and lead tracking in one place.',
      'Sales and order handling, with inventory managed alongside.',
      'Follow-up reminders so no lead or customer gets missed.',
    ],
  },
  {
    name: 'TrackOlap',
    type: 'HRMS',
    url: 'https://trackolap.com',
    text: 'A SaaS that covers the people side of a company, from joining to payday.',
    points: [
      'Employee records and profiles.',
      'Attendance tracking.',
      'Leave requests and approvals.',
      'Payroll processing.',
    ],
  },
  {
    name: 'CRM modules at 6ixwebsoft',
    type: 'CRM',
    url: null,
    text: 'Built for clients on Laravel, MySQL, JavaScript and Bootstrap (Dec 2025 to now).',
    points: [
      'Customer management and lead tracking.',
      'Sales pipeline and reporting.',
      'Earlier work (2012 to 2017): CRM integrations with Limelight / Sticky.io and workflow automation.',
    ],
  },
  {
    name: 'TutorScout',
    type: 'Multi-tenant LMS',
    url: 'https://tutorscoutsindia.demotestserver.in',
    text: 'One platform serving many tutoring businesses, each with its own space.',
    points: [
      'Student, tutor, admin and super admin panels.',
      'Course management, booking and live online classes.',
      'Escrow payments with Stripe payouts, plus PayPal.',
    ],
  },
];



