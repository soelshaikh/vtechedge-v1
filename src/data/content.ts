// ============ VTECHEDGE CONTENT DATA ============

export const company = {
  name: 'VTECHEDGE',
  tagline: 'Where Vision Meets Intelligence',
  founded: 2015,
  headquarters: 'Canada',
  description: 'VTechEdge is a preeminent business and IT consulting firm with a decade of expertise, dedicated to transforming visionary concepts into thriving enterprises. With a focus on pharmaceuticals, healthcare, cosmetics, skincare, haircare, and supplements, we deliver bespoke solutions that integrate strategic business consulting with cutting-edge technology.',
  about: `Founded in 2015, VTechEdge emerged with a singular vision: to simplify and enhance business operations through strategic consultation and innovative technology. Over the past decade, we have evolved from a boutique consultancy to a trusted partner for entrepreneurs, medical professionals, and enterprises across Canada and beyond. Our expertise lies in pharmaceuticals, healthcare, cosmetics, and wellness, where we have empowered countless clients to launch and scale their ventures.

Today, VTechEdge is at the forefront of the AI and automation revolution. Our proprietary AIBots streamline critical workflows, such as inventory management, patient scheduling, and production processes, enabling businesses to achieve unparalleled efficiency and cost savings.`,
  mission: `At VTechEdge, our mission is to empower businesses and entrepreneurs with innovative, technology-driven solutions that drive efficiency, compliance, and growth. We are committed to facilitating business success, enhancing operational efficiency through AI and RPA, delivering tailored IT solutions, building iconic brands, and supporting entrepreneurs and professionals through the complexities of launching and scaling their ventures.`,
  vision: `Our vision is to establish VTechEdge as the global leader in business and IT consulting, renowned for pioneering AI and automation solutions that redefine operational excellence. We aim to set industry standards, drive AI-driven transformation through AIBots, foster continuous innovation, expand global reach, and be recognized as the trusted go-to advisor for entrepreneurs, medical professionals, and enterprises seeking transformative, scalable solutions.`
};

export const navLinks = [
  { name: 'Who We Are', href: '/who-we-are' },
  { name: 'Business Solutions', href: '/business-solutions' },
  { name: 'AI Automation', href: '/ai-automation' },
  { name: 'Products', href: '/products' },
  { name: 'IT & Digital', href: '/it-digital' },
  { name: 'Healthcare', href: '/healthcare' },
  { name: 'Startups & eCom', href: '/startups-ecom' },
];

export const heroStats = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '500+', label: 'Clients Empowered' },
  { value: '40%', label: 'Avg. Efficiency Gain' },
  { value: '3', label: 'Continents Served' },
];

export const whoWeAre = {
  title: 'Who We Are',
  subtitle: 'A decade of transforming visionary concepts into thriving enterprises',
  vision: company.vision,
  mission: company.mission,
  about: company.about,
  clientStories: [
    {
      title: 'Pharmacy Chain Automation',
      description: 'A pharmacy chain struggled with manual inventory and scheduling. VTechEdge implemented AIBots to automate these processes, reducing workload by 40% and improving customer satisfaction within three months.',
      metric: '40%',
      metricLabel: 'Workload Reduction',
    },
    {
      title: 'Medical Center Launch',
      description: 'A new medical center needed compliance and branding support. We guided them through Health Canada regulations, developed a brand identity, and set up IT infrastructure, leading to a successful launch and 20% patient growth in six months.',
      metric: '20%',
      metricLabel: 'Patient Growth',
    },
    {
      title: 'Cosmetics Startup',
      description: 'A skincare startup required formulation and market entry support. VTechEdge provided end-to-end consulting, resulting in a compliant product line and $50K in sales within the first quarter.',
      metric: '$50K',
      metricLabel: 'First Quarter Sales',
    },
  ],
};

export const businessSolutions = {
  title: 'Business Solutions',
  subtitle: 'Strategic consulting tailored to your industry and growth stage',
  columns: {
    'Business Consultation': [
      'Strategic Planning & Business Strategy',
      'Compliance & Regulatory Guidance',
      'Business Registration (Canada)',
      'Market Research & Feasibility',
      'Business Strategy',
    ],
    'IT & Technology Solutions': [
      'IT Infrastructure Support',
      'Web Design & Development',
      'SEO & Digital Marketing',
      'AI & RPA Automation (AIBots)',
      'Cloud & Backup / Restore',
      'IT Procurement',
      'IT Modernization',
    ],
    'Industry-Specific Solutions': [
      'Pharmaceuticals',
      'Health & Wellness',
      'Skincare & Haircare',
      'Supplements',
      'Medical Centers',
      'Manufacturing Units',
      'Construction',
      'Enterprise Organizations',
    ],
    'Branding & Marketing': [
      'Brand Identity Development',
      'Social Media Strategy',
      'Content Creation',
      'Digital Marketing & SEO',
      'Personal Brand Development',
    ],
  },
  consultationDescription: `Strategic Planning & Business Strategy: We develop comprehensive roadmaps to guide businesses through market entry, growth, and operational optimization. Our strategies include market analysis, competitive benchmarking, and financial forecasting to ensure informed decision-making and sustainable success.

Compliance & Regulatory Guidance: Navigating the complex regulatory landscape of pharmaceuticals, healthcare, and wellness is critical. We provide expert guidance on compliance with Health Canada, FDA, and other regulatory bodies, ensuring your business meets all legal and industry standards.

Business Registration (Canada): Starting a business in Canada requires meticulous attention to legal and regulatory requirements. We assist with business registration, licensing, and compliance, streamlining the process for startups and entrepreneurs in regulated industries.`,
};

export const aiAutomation = {
  title: 'AI Automation',
  subtitle: 'Revolutionizing operations with proprietary AIBots and intelligent automation',
  services: [
    {
      icon: 'Bot',
      title: 'RPA - Robotic Process Automation',
      description: 'Automate repetitive tasks across pharmacies, clinics, and manufacturing units with intelligent bots that reduce costs and minimize errors.',
      tags: ['AIBots', 'Workflow Automation', 'Real-Time Analytics'],
    },
    {
      icon: 'Brain',
      title: 'Data & AI Platform',
      description: 'Custom AI platforms including Generative AI and Google Cloud Gen AI for predictive analytics and intelligent decision support.',
      tags: ['Generative AI', 'Google Cloud', 'Predictive Analytics'],
    },
    {
      icon: 'Cpu',
      title: 'IoT Solutions',
      description: 'Connected device ecosystems for real-time monitoring, smart inventory, and automated supply chain management.',
      tags: ['IoT Sensors', 'Smart Inventory', 'Connected Devices'],
    },
    {
      icon: 'Bot',
      title: 'Pharma Agent AI',
      description: 'Specialized AI agents for pharmaceutical operations — from drug interaction checking to automated dispensing workflows.',
      tags: ['Drug Safety', 'Dispensing Automation', 'Compliance'],
    },
    {
      icon: 'Network',
      title: 'Applications & Integrations',
      description: 'Seamless integration of AI solutions with existing systems including EHR, ERP, and pharmacy management platforms.',
      tags: ['EHR Integration', 'ERP', 'API Connectors'],
    },
    {
      icon: 'Cpu',
      title: 'Robotics',
      description: 'Physical automation solutions for manufacturing units, packaging lines, and laboratory environments.',
      tags: ['Manufacturing', 'Lab Automation', 'Packaging'],
    },
  ],
};

export const itDigital = {
  title: 'IT & Digital Services',
  subtitle: 'End-to-end technology solutions for the modern enterprise',
  services: [
    {
      title: 'Branding & Marketing',
      items: ['Brand Identity Development', 'Digital Marketing & SEO', 'Social Media & Content Creation', 'Website & App Development'],
    },
    {
      title: 'Cybersecurity',
      items: ['Threat Detection & Response', 'Compliance Security', 'Data Protection', 'Security Audits'],
    },
    {
      title: 'Cloud & Infrastructure',
      items: ['Cloud Migration', 'Digital Workspace (Flex & Google Workspace)', 'IT Modernization', 'Cloud Backup & Restore'],
    },
    {
      title: 'Hardware & Devices',
      items: ['Hardware Procurement', 'IT Infrastructure Setup', 'Device Management', 'Network Architecture'],
    },
  ],
  brandingDescription: `Brand Identity Development: We craft compelling brand identities, including logos, packaging, and storytelling, that resonate with target audiences and build brand loyalty.

Social Media Strategy: Our targeted social media campaigns engage audiences, increase brand visibility, and drive monetization, particularly for influencers and wellness brands.

Content Creation: We produce high-quality content, from blog posts to video campaigns, that captivates audiences and supports marketing objectives.`,
  itDescription: `IT Infrastructure Support: We design and implement robust, secure IT infrastructures that support business operations, including cloud connectivity, cybersecurity, and data management. Our solutions ensure scalability and resilience for enterprises of all sizes.

Web Design & Development: Our team creates user-friendly, responsive websites and applications that enhance customer experiences and drive conversions. We incorporate modern design principles and e-commerce integration to maximize impact.

SEO & Digital Marketing: We boost your online visibility through advanced SEO, PPC, and content marketing strategies, leveraging data-driven insights to drive traffic and increase sales.`,
};

export const healthcare = {
  title: 'Healthcare & Compliance',
  subtitle: 'Specialized expertise for pharma, medical, cosmetics, and wellness industries',
  categories: [
    {
      title: 'Pharmaceuticals & Health',
      icon: 'Pill',
      items: ['Product Formulation & Development', 'Testing & Certifications', 'Production & Labeling', 'Sales Channel Setup', 'Regulatory Registrations'],
      description: 'We offer end-to-end support for drug development, from formulation to regulatory compliance and market entry, ensuring adherence to Health Canada and international standards.',
    },
    {
      title: 'Medical Centers',
      icon: 'Building2',
      items: ['Licensing & Permits', 'IT Infrastructure', 'Compliance Setup', 'Operational Workflow', 'Patient Management Systems'],
      description: 'We streamline operations for medical centers and clinics with AIBots automation, IT solutions, and branding, enhancing patient care and operational efficiency.',
    },
    {
      title: 'Cosmetics & Skincare',
      icon: 'Sparkles',
      items: ['Formulation Development', 'Testing & Safety', 'Brand Identity', 'Packaging Design', 'Market Entry Strategy'],
      description: 'Our expertise in formulation, testing, and branding helps create high-quality, market-ready beauty products that resonate with consumers.',
    },
    {
      title: 'Supplements & Wellness',
      icon: 'Heart',
      items: ['Product Development', 'Compliance & Licensing', 'Quality Testing', 'Distribution Strategy', 'Brand Building'],
      description: 'We guide clients through the development and distribution of supplements, ensuring compliance and effective market strategies.',
    },
  ],
  regulatoryNote: 'Our deep understanding of Health Canada, FDA, and international regulatory frameworks ensures your products meet all compliance requirements from development through market entry.',
};

export const startupsEcom = {
  title: 'Startups & eCommerce',
  subtitle: 'From launch to scale — your complete growth partner',
  startupServices: [
    {
      title: 'Influencer & New Entrepreneur Support',
      items: ['Personal Brand Development', 'Business Startup Guidance', 'Social Media Strategy for Influencers', 'Legal & Regulatory Support'],
    },
    {
      title: 'Business Launch Services',
      items: ['Market Research & Feasibility', 'Business Strategy', 'Business Registration', 'Compliance Setup', 'Localization Services'],
    },
    {
      title: 'Marketing & PR Launch',
      items: ['Brand Identity', 'Go-To-Market Strategy', 'PR & Media Outreach', 'Digital Marketing Campaigns', 'Influencer Partnerships'],
    },
  ],
  ecommerceServices: [
    { title: 'Marketplaces', items: ['Amazon', 'Walmart', 'Marketplace Management', 'Platform Setup & Integration', 'Digital Shelf Management'] },
    { title: 'Storefront & Products', items: ['Store Design & Development', 'Product Listing & Cataloging', 'UI/UX Optimization', 'Mobile Commerce (mCommerce)', 'Multi-channel Inventory'] },
    { title: 'Distribution & Logistics', items: ['Distribution Network Design', 'Warehousing', 'Order Fulfillment', 'Shipping & Logistics', 'Last-Mile Delivery', 'Cold Chain Logistics', 'Returns & Reverse Logistics'] },
    { title: 'Sales Channels', items: ['Channel Strategy Consulting', 'Channel Optimization', 'Sales Analytics & Reporting', 'Partner Enablement', 'Wholesale Distribution', 'Dropshipping Fulfillment'] },
  ],
};

export const blog = {
  title: 'Insights & Thought Leadership',
  posts: [
    { title: 'Revolutionizing Pharmacies with AIBots Automation', category: 'AI & Automation', date: '2025' },
    { title: 'Navigating Health Canada Regulations for Startups', category: 'Compliance', date: '2025' },
    { title: 'Building a Wellness Brand in the Digital Age', category: 'Branding', date: '2025' },
  ],
};

export const contact = {
  email: 'hello@vtechedge.com',
  support: 'support@vtechedge.com',
  locations: ['Headquarters: Canada', 'Serving North America, Europe & Asia'],
};
