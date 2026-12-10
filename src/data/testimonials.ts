export interface Testimonial {
  id: string;
  name: string;
  tagline: string;
  course: string;
  shortText: string;
  fullText: string;
  photoFile: string | null; // filename in /public/images/photos/
  featured: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ajay-thakur',
    name: 'Ajay Thakur',
    tagline: 'Air India Pilot',
    course: 'Commercial Pilot (CPL)',
    shortText:
      'Since my childhood, I have been fascinated by aircraft. The sight of pilots walking confidently in their uniforms used to fill me with awe and a burning desire: one day, that will be me. Today, I’m proud to say that dream is my reality.',
    fullText:
      'Since my childhood, I have been fascinated by aircraft and always felt a magnetic pull toward airports. The sight of pilots walking confidently in their uniforms used to fill me with awe and a burning desire: one day, that will be me. Today, I’m proud to say that dream is my reality.\n\nNone of this would have been possible without the unwavering support of my family, who believed in me even on the days I doubted myself. My journey truly took shape when I joined Future Wings Aviation Academy, where my childhood dream of flying finally began to take flight, quite literally.\n\nIt was here that I had the privilege of being guided by Rohit Kadyan, whose mentorship changed everything for me. His depth of knowledge, patience, and experience of aviation pushed me to become not just a better pilot, but a better aviation professional overall.\n\nAfter completing my CPL, I went on to complete my type rating on the A320, and today I have the honor of flying for Air India.',
    photoFile: 'ajay-thakur.jpeg',
    featured: true,
  },
  {
    id: 'vivaan-singh',
    name: 'Vivaan Singh',
    tagline: 'Cleared 3 DGCA papers in first attempt',
    course: 'CPL Ground School',
    shortText:
      'Future Wings Aviation Academy has truly transformed my aviation journey and I couldn’t be happier with my decision to enroll. I recently appeared for my Meteorology, Regulations, and Navigation exams and managed to clear all three in my very first attempt. Rohit Kadyan’s teaching style is something else entirely.',
    fullText:
      'Future Wings Aviation Academy has truly transformed my aviation journey and I couldn’t be happier with my decision to enroll. I recently appeared for my Meteorology, Regulations, and Navigation exams and managed to clear all three in my very first attempt. Rohit Kadyan’s teaching style is something else entirely. His notes are incredibly well-structured and his way of breaking down complex concepts makes everything so much easier to grasp.',
    photoFile: null,
    featured: false,
  },
  {
    id: 'priyanshi-verma',
    name: 'Priyanshi Verma',
    tagline: 'CPL Student',
    course: 'CPL Ground School',
    shortText:
      'Future Wings Aviation Academy is the finest place to embark the CPL journey. The instructors bring real-world experience into the classroom, breaking down complex concepts into clear, practical lessons that are easy to grasp and retain.',
    fullText:
      'Future Wings Aviation Academy is the finest place to embark the CPL journey. The instructors bring real-world experience into the classroom, breaking down complex concepts into clear, practical lessons that are easy to grasp and retain. The batch sizes are intentionally kept small, so each student receives the focused, individual attention they deserve.',
    photoFile: null,
    featured: false,
  },
  {
    id: 'aarav-sharma',
    name: 'Aarav Sharma',
    tagline: 'Online Batch Student',
    course: 'CPL Ground School',
    shortText:
      'I am currently a student of the Online batch of Future Wings Aviation Academy, and honestly, the learning experience here has been really good. Our instructors are well-versed and teach us through some great aviation books, but what I really enjoy is that they don’t just read from the books.',
    fullText:
      'I am currently a student of the Online batch of Future Wings Aviation Academy, and honestly, the learning experience here has been really good. Our instructors are well-versed and teach us through some great aviation books like Oxford, Wing Commander RK Bali, IC Joshi, and Keith and Williams. But what I really enjoy is that they don’t just read from the books. They bring in real aviation stories and situations from actual experiences, which makes the lessons a lot more interesting and easy to follow.',
    photoFile: null,
    featured: false,
  },
  {
    id: 'ananya-kapoor',
    name: 'Ananya Kapoor',
    tagline: 'CPL Student',
    course: 'CPL Ground School',
    shortText:
      'What truly set Future Wings Aviation Academy apart from other academies, for me, was how effortlessly they broke down complex subjects into clear, digestible lessons. The course material was current, well-structured, and delivered through an interactive teaching style.',
    fullText:
      'What truly set Future Wings Aviation Academy apart from other academies, for me, was how effortlessly they broke down complex subjects (airspace regulations, meteorology, navigation, and aviation law) into clear, digestible lessons. The course material was current, well-structured, and delivered through an interactive teaching style that kept every class engaging and focused.',
    photoFile: null,
    featured: false,
  },
  {
    id: 'adiya-mehra',
    name: 'Adiya Mehra',
    tagline: 'CPL and Cadet Prep Student',
    course: 'CPL Ground School',
    shortText:
      'The ground classes at Future Wings Aviation Academy are genuinely exceptional. They go well beyond standard pilot theory. The faculty also guide students through CADET program preparation and break down complex exam patterns in a way that’s clear and easy to grasp.',
    fullText:
      'The ground classes at Future Wings Aviation Academy are genuinely exceptional. They go well beyond standard pilot theory. The faculty also guide students through CADET program preparation and break down complex exam patterns in a way that’s clear and easy to grasp. The combination of GD and PDP sessions is exceptional.',
    photoFile: null,
    featured: false,
  },
  {
    id: 'kavya-joshi',
    name: 'Kavya Joshi',
    tagline: 'Student, Dehradun',
    course: 'Aviation Training',
    shortText:
      'Future Wings Aviation Academy Dehradun has truly been an amazing place for learning and personal growth. From the very beginning, the trainers and staff created such a friendly and motivating environment that I instantly felt comfortable here.',
    fullText:
      'Future Wings Aviation Academy Dehradun has truly been an amazing place for learning and personal growth. From the very beginning, the trainers and staff created such a friendly and motivating environment that I instantly felt comfortable here. The simulator training sessions are one of the best parts of the academy.',
    photoFile: null,
    featured: false,
  },
];

export const FEATURED_TESTIMONIAL = TESTIMONIALS.find((t) => t.featured)!;
export const CAROUSEL_TESTIMONIALS = TESTIMONIALS.filter((t) => !t.featured);
