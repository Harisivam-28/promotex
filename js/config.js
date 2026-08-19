/* ============================================================
   promote.x — Central Business Configuration & Portfolio Data
   Edit this single file to update business details, contact info,
   social links, and portfolio items across the entire site.
   ============================================================ */

const PROMOTEX_CONFIG = {
  // --- Business Info ---
  businessName: 'promote.x',
  tagline: 'Build. Automate. Grow. with promote.x',
  description: 'We build powerful websites, smart billing software, and engaging social media and digital video content that help businesses grow online.',
  
  // --- Contact Details ---
  phone: '+91 7904717082',
  phoneRaw: '7904717082',
  whatsappNumber: '917904717082',
  email: 'promotex60@gmail.com', // Updated official contact email
  location: 'Online / Global (Operating from India)',
  domain: 'https://promotex.agency',

  // --- Social Media Placeholders (Replace with your actual profile URLs) ---
  socialLinks: {
    instagram: 'https://instagram.com/YOUR_INSTAGRAM_HANDLE',
    facebook: 'https://facebook.com/YOUR_FACEBOOK_PAGE',
    youtube: 'https://youtube.com/@YOUR_YOUTUBE_CHANNEL',
    linkedin: 'https://linkedin.com/company/YOUR_LINKEDIN_COMPANY',
    whatsapp: 'https://wa.me/917904717082'
  },

  // --- Sample Portfolio Projects ---
  portfolioProjects: [
    {
      id: 1,
      title: 'Corporate Business Website',
      category: 'Websites',
      badge: 'Sample Project',
      description: 'A responsive corporate website designed to build brand authority, present services clearly, and convert visitors into active leads.',
      image: 'assets/images/portfolio-ecommerce.png',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'SEO'],
      projectUrl: 'contact.html',
      caseStudyUrl: 'portfolio.html'
    },
    {
      id: 2,
      title: 'Modern E-Commerce Storefront',
      category: 'Websites',
      badge: 'Sample Project',
      description: 'An online store layout featuring product category filtering, mobile-first one-page checkout, and fast inventory loading.',
      image: 'assets/images/portfolio-ecommerce.png',
      technologies: ['E-Commerce', 'Payment Gateway', 'Product Catalog', 'Mobile First'],
      projectUrl: 'contact.html',
      caseStudyUrl: 'portfolio.html'
    },
    {
      id: 3,
      title: 'Automated Business Billing Software',
      category: 'Billing Software',
      badge: 'Sample Project',
      description: 'A custom invoicing software concept created to automate customer billing records, invoice generation, product cataloging, and financial reports.',
      image: 'assets/images/portfolio-saas.png',
      technologies: ['Invoicing', 'Customer Database', 'Sales Reports', 'SMB Billing'],
      projectUrl: 'contact.html',
      caseStudyUrl: 'portfolio.html'
    },
    {
      id: 4,
      title: 'Promotional Reels & Video Content',
      category: 'Social Media',
      badge: 'Sample Project',
      description: 'Short-form video assets and motion graphics designed for Instagram Reels, Facebook, and YouTube shorts to capture user attention.',
      image: 'assets/images/portfolio-mobile.png',
      technologies: ['Reels', 'Promotional Videos', 'Motion Graphics', 'Branding Content'],
      projectUrl: 'contact.html',
      caseStudyUrl: 'portfolio.html'
    }
  ]
};

// Auto-populate dynamic elements across pages if present
document.addEventListener('DOMContentLoaded', () => {
  // Update dynamic mailto links
  document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
    el.href = `mailto:${PROMOTEX_CONFIG.email}`;
    if (el.classList.contains('contact-email-text')) {
      el.textContent = PROMOTEX_CONFIG.email;
    }
  });

  // Update dynamic phone links
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.href = `tel:${PROMOTEX_CONFIG.phoneRaw}`;
    if (el.classList.contains('contact-phone-text')) {
      el.textContent = PROMOTEX_CONFIG.phone;
    }
  });
});
