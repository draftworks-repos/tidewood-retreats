export const SITE_CONFIG = {
  brandName: 'Tidewood Retreats',
  shortBrand: 'Tidewood',
  tagline: 'Eight quiet places shaped by tide, forest, ridge, and desert.',
  phoneDisplay: '+91 22 4890 6120',
  phoneHref: 'tel:+912248906120',
  whatsappNumber: '919820461200',
  email: 'reservations@tidewoodretreats.in',
  emailHref: 'mailto:reservations@tidewoodretreats.in',
  officeAddress: '14 Rope Walk Lane, Kala Ghoda, Mumbai 400001',
  hours: 'Daily, 8:00 AM to 10:00 PM IST',
  web3FormsEndpoint: 'https://api.web3forms.com/submit',
  /**
   * Replace with your live Web3Forms access key from https://web3forms.com.
   * Forms validate and POST directly to Web3Forms and only show success when
   * the API responds with { success: true }.
   */
  web3FormsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'REPLACE_WITH_WEB3FORMS_ACCESS_KEY',
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'Journal', href: '/about' },
  ],
} as const;
