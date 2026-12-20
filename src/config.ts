/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — personal details and switches live here.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  firstName: 'Shubham',
  lastName: 'Jha',
  name: 'Shubham Jha',
  role: 'Senior Full Stack Developer',
  headline: 'Senior Full Stack Developer & Dev Lead',
  description:
    'Senior Full Stack Developer with 7+ years building fast, secure, accessible high-traffic web platforms with Angular, .NET Core, microservices and GraphQL.',
  location: 'Gurgaon, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',

  email: 'shubham98jha@gmail.com',
  /** Shown publicly only if filled in. Leave '' to keep your number off the web (recommended). */
  phone: '',
  linkedin: 'https://linkedin.com/in/shubhamjha008',
  github: '',

  /** Path or URL to a downloadable CV, e.g. '/Shubham_Jha_CV.pdf' (put the file in /public). '' hides the button. */
  resumeUrl: '',

  /** Shows the "open to opportunities" badge. */
  openToWork: true,

  /**
   * Name client companies (e.g. the airline) in Experience and Work.
   * false = described generically ("airline client"). Check your employment/NDA terms before setting true.
   */
  showClientNames: false,

  /** Web3Forms access key for the contact form — free at https://web3forms.com (sent to the email you register). */
  web3formsKey: '5a15c908-f29e-4936-8ec4-60864885fbbb',
};

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const link = (path = '') => base + path.replace(/^\//, '');
