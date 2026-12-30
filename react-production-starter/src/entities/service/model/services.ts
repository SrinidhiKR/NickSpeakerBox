export type Service = {
  /** Used in the URL, e.g. /services/the-doctors-content */
  id: string
  title: string
  description: string
  /** Optional picture shown at the top of the card, from /public. */
  image?: string
  /** Longer explanation shown on the service's detail page, one entry per paragraph. */
  details: string[]
}

export const services: Service[] = [
  {
    id: 'the-doctors-content',
    title: "The Doctor's Content",
    description:
      'Helpful articles, videos and posts that share your medical knowledge in plain language.',
    image: '/images/DoctorsContent.png',
    details: [
      'We help you turn your medical expertise into content people actually want to read, watch and share. Every piece is written in plain language, so patients and colleagues can follow it without losing accuracy.',
      'Our process covers topic planning, scripting or writing, careful editing and a simple publishing calendar, so your audience hears from you consistently.',
    ],
  },
  {
    id: 'the-doctors-identity',
    title: "The Doctor's Identity",
    description:
      'A consistent name, look and tone that make the doctor instantly recognisable.',
    image: '/images/DoctorIdentity.png',
    details: [
      'We define the name, visual style, tone of voice and profile details that make you recognisable everywhere you appear online.',
      'The result is one clear identity across your website, social profiles and video channels, so visitors always know they are in the right place.',
    ],
  },
  {
    id: 'the-doctors-visibility',
    title: "The Doctor's Visibility",
    description:
      'Getting your voice seen by the right audience on the platforms they already use.',
    details: [
      'We find out where your audience spends their time and put your voice in front of them there, using search, social platforms and partner channels.',
      'We track what reaches people and what leads them to take action, then adjust so your visibility keeps growing.',
    ],
  },
  {
    id: 'the-doctors-authority',
    title: "The Doctor's Authority",
    description:
      'Showcasing your credentials, expertise and trusted reviews to build credibility.',
    image: '/images/DoctorsAuthorityShield.png',
    details: [
      'We present your qualifications, experience and clinical focus in a way that earns trust, including credentials, publications, testimonials and reviews.',
      'The aim is to make your credibility clear at the moment a patient or referrer first looks you up.',
    ],
  },
  {
    id: 'the-doctors-growth',
    title: "The Doctor's Growth",
    description:
      'Turning an engaged audience into a steady following and lasting opportunities.',
    image: '/images/DoctorsGrowthTeamIllustration.png',
    details: [
      'We turn an engaged audience into a steady following, with sensible goals, regular reporting and a plan for each stage of growth.',
      'Growth also brings new opportunities, such as speaking, collaborations and patient enquiries, and we help you prepare for and manage them.',
    ],
  },
  {
    id: 'the-doctors-experience',
    title: "The Doctor's Experience",
    description:
      'Making every visit to your site, profile or channel easy, warm and useful.',
    image: '/images/DoctorsExperience.png',
    details: [
      'We make every visit to your site, profile or channel easy, warm and useful, from the first click to the enquiry or booking.',
      'This covers page layout, clear calls to action, fast loading and accessible design, so everyone can use what you offer.',
    ],
  },
]

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id)
}
