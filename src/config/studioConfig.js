/**
 * Central configuration for Maab Tech Studio contact details, location, and social profiles.
 * Uses supplied studio details as defaults and allows overrides via Vite environment variables.
 */

const readEnv = (value, fallback = '') => {
  if (typeof value === 'string' && value.trim().length > 0) return value.trim()
  return fallback
}

const rawWhatsappDigits = readEnv(import.meta.env.VITE_WHATSAPP_NUMBER, '919883126212').replace(
  /[^\d]/g,
  ''
)
const whatsappIntl =
  rawWhatsappDigits.length === 10 ? `91${rawWhatsappDigits}` : rawWhatsappDigits

export const studioConfig = {
  brandName: 'Maab Tech Studio',
  tagline: 'Software, sharp websites & digital craft built from scratch.',
  contactEndpoint: readEnv(import.meta.env.VITE_CONTACT_ENDPOINT, ''),
  email: readEnv(import.meta.env.VITE_STUDIO_EMAIL, '01.mabhusubhani@gmail.com'),
  whatsappNumber: whatsappIntl,
  whatsappDisplay: '+91 98831 26212',
  whatsappUrl: whatsappIntl
    ? `https://wa.me/${whatsappIntl}?text=${encodeURIComponent(
        'Hello Maab Tech Studio, I would like to discuss a project.'
      )}`
    : '',
  address: readEnv(
    import.meta.env.VITE_STUDIO_ADDRESS,
    'Yelahanka, Bengaluru, 560064, Karnataka, India'
  ),
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: readEnv(
        import.meta.env.VITE_SOCIAL_INSTAGRAM,
        'https://www.instagram.com/the_mabusubhani?cnvx=NjBpYzEyNzk4MXFo'
      ),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: readEnv(
        import.meta.env.VITE_SOCIAL_LINKEDIN,
        'https://www.linkedin.com/in/d-mabusubhani-25a815371'
      ),
    },
    {
      id: 'medium',
      label: 'Medium',
      url: readEnv(import.meta.env.VITE_SOCIAL_MEDIUM, 'https://medium.com/@01.mabhusubhani'),
    },
    {
      id: 'github',
      label: 'GitHub',
      url: readEnv(import.meta.env.VITE_SOCIAL_GITHUB, 'https://github.com/Mabusubhani07'),
    },
    {
      id: 'behance',
      label: 'Behance',
      url: readEnv(import.meta.env.VITE_SOCIAL_BEHANCE, ''),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: readEnv(import.meta.env.VITE_SOCIAL_YOUTUBE, ''),
    },
  ].filter((item) => Boolean(item.url)),
}
