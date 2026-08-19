// Central image library — real photography for every section
// ===== PRODUCT IMAGES =====
export const productImages = {
  // ERP AI Prescription
  rxPrescription: 'https://images.pexels.com/photos/5206922/pexels-photo-5206922.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  rxDashboard: 'https://images.pexels.com/photos/6253568/pexels-photo-6253568.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // Kidomon
  kidomon: 'https://images.pexels.com/photos/5665500/pexels-photo-5665500.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  kidomonTablet: 'https://images.pexels.com/photos/8506374/pexels-photo-8506374.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // Castorika
  castorika: 'https://images.pexels.com/photos/5047091/pexels-photo-5047091.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  castorikaPhone: 'https://images.pexels.com/photos/6940874/pexels-photo-6940874.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // Manufacturing ERP
  mfgERP: 'https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  mfgDashboard: 'https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // Vtechsecure
  vtechsecure: 'https://images.pexels.com/photos/5380618/pexels-photo-5380618.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  vtechsecure2: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // eCommerce
  ecommerce: 'https://images.pexels.com/photos/6214474/pexels-photo-6214474.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  ecommerce2: 'https://images.pexels.com/photos/32831065/pexels-photo-32831065.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  // Pharmacy Management
  pharmaMgmt: 'https://images.pexels.com/photos/5452300/pexels-photo-5452300.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
  pharmaScheduling: 'https://images.pexels.com/photos/4266931/pexels-photo-4266931.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=627',
};

const px = (id: number, w = 1200, h = 627) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const images = {
  // Healthcare & medical
  heroDoctor: px(5206922),
  doctorTablet: px(5452300),
  doctorPatient: px(4266931),
  doctorConsult: px(4266938),
  doctorSmiling: px(19957220),
  doctorScrubs: px(4266942),

  // Pharma lab
  labScientist: px(8851605),
  petriPills: px(8539078),
  labMonitor: px(9574516),
  microscope: px(8940356),
  labWhiteboard: px(8539059),
  pipette: px(3912481),

  // Business / consulting
  consultingTeam: px(20752572),
  womenMeeting: px(7222304),
  businessmenDocs: px(8124222),
  officeTeam: px(7654609),
  businessWomen: px(7433860),

  // AI / robotics
  robotHand: px(8386369),
  robotWhite: px(8294663),
  robotNetwork: px(8386440),
  robotDark: px(8294606),
  robotMechanical: px(8294612),
  robotClose: px(8294620),

  // eCommerce
  amazonPackage: px(16158539),
  onlineShopping: px(32831065),
  shoppingBags: px(6969967),
  ecomLaptop: px(6214474),
  unboxing: px(27200518),
  courier: px(6169864),

  // IT / data
  dataCenterWoman: px(1181335),
  serverRack: px(17489156),
  serverRoom: px(1181320),
  serverError: px(17489158),
  serverIlluminated: px(17489160),

  // Startup
  startupTeam: px(7413861),
  startupLaptop: px(7180909),
  startupWomen: px(35730223),
  startupBreak: px(6805161),
  startupStrategy: px(5257204),
};

// Square avatar images for testimonials
const av = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&fit=crop&w=400&h=400`;

export const avatars = {
  drChen: av(7717254),
  marcus: av(7752822),
  drWatson: av(5649997),
  james: av(7752811),
};
