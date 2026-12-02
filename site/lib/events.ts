// Event data shape follows PRD.md → Event data. Stage 5 swaps this file for Supabase; screens must not change.
export type Category = "Academic" | "Sports" | "Cultural" | "Career" | "Welfare" | "Other";

export type Event = {
  id: string;
  title: string;
  society: string;
  category: Category;
  date: string; // YYYY-MM-DD, Malaysia time
  startTime: string; // HH:MM
  endTime?: string;
  venue: string;
  description: string;
  poster?: string; // path in /public; undefined = no poster (caption-only submission)
  registration?: string; // form link, or undefined = no registration
  fee?: string;
  status: "Pending" | "Approved" | "Rejected" | "Cancelled";
  rejectionReason?: string;
  // Set when an approved event's date is changed; shown as "Moved from <date>".
  rescheduledFrom?: string;
  submittedBy: string;
  submittedAt: string;
};

export const CATEGORY_STYLES: Record<Category, { text: string; bg: string }> = {
  Academic: { text: "#24508F", bg: "#E2EBF8" },
  Sports: { text: "#1F6B40", bg: "#E1F3E8" },
  Cultural: { text: "#62379A", bg: "#EFE6FA" },
  Career: { text: "#8A4B00", bg: "#FCEFD9" },
  Welfare: { text: "#0B6670", bg: "#DDF2F3" },
  Other: { text: "#4A5468", bg: "#EDF0F4" },
};

// Placeholder poster colours (poster backdrop only; real posters arrive at stage 9)
export const POSTER_COLOURS: Record<Category, string> = {
  Academic: "#24508F",
  Sports: "#1F6B40",
  Cultural: "#62379A",
  Career: "#8A4B00",
  Welfare: "#0B6670",
  Other: "#4A5468",
};

// Dates chosen around Dec 2026 so the board shows upcoming events when demoed.
export const EVENTS: Event[] = [
  {
    id: "blood-donation",
    title: "Blood Donation Drive",
    society: "Student Association",
    category: "Welfare",
    date: "2026-12-03",
    startTime: "11:00",
    endTime: "15:00",
    venue: "Main Atrium",
    description:
      "Give blood, save lives. Walk in any time between 11am and 3pm. Eat and drink well beforehand, and bring your student ID. Nurses from Penang Hospital will be on site.",
    fee: "Free",
    status: "Approved",
    submittedBy: "sa@numed.edu.my",
    submittedAt: "2026-11-28T09:00:00+08:00",
  },
  {
    id: "biomed-career-talk",
    title: "Careers in Biomedical Research",
    society: "Biomedical Science Society",
    category: "Career",
    date: "2026-12-03",
    startTime: "14:00",
    endTime: "16:00",
    venue: "Lecture Theatre 1",
    description:
      "Alumni working in research labs and pharma share their paths after NUMed. Q&A and refreshments provided. Bring your questions about postgrad applications.",
    registration: "https://forms.gle/example-biomed-careers",
    fee: "Free",
    status: "Approved",
    submittedBy: "biomed@numed.edu.my",
    submittedAt: "2026-11-27T14:30:00+08:00",
  },
  {
    id: "friday-futsal",
    title: "Friday Futsal Night",
    society: "Sports Club",
    category: "Sports",
    date: "2026-12-04",
    startTime: "17:30",
    endTime: "19:30",
    venue: "Sports Hall",
    description:
      "Casual 5-a-side futsal, all skill levels welcome. Bring indoor shoes and a water bottle. Teams are picked on the spot.",
    fee: "RM 5",
    status: "Approved",
    submittedBy: "sports@numed.edu.my",
    submittedAt: "2026-11-26T20:00:00+08:00",
  },
  {
    id: "charity-bazaar",
    title: "Charity Christmas Bazaar",
    society: "Welfare Society",
    category: "Welfare",
    date: "2026-12-05",
    startTime: "10:00",
    endTime: "16:00",
    venue: "Main Atrium",
    description:
      "Stalls selling baked goods, crafts and second-hand books. All proceeds go to a local children's home. Come browse, even just for a while.",
    fee: "Free entry",
    status: "Approved",
    submittedBy: "welfare@numed.edu.my",
    submittedAt: "2026-11-25T12:00:00+08:00",
  },
  {
    id: "cultural-night",
    title: "Cultural Night: Lights of December",
    society: "Cultural Society",
    category: "Cultural",
    date: "2026-12-11",
    startTime: "19:00",
    endTime: "21:30",
    venue: "Auditorium",
    description:
      "An evening of performances celebrating the festive season: dances, songs and a skit from our very own students. Free seating, doors open 6:30pm.",
    registration: "https://forms.gle/example-cultural-night",
    fee: "Free",
    status: "Approved",
    submittedBy: "cultural@numed.edu.my",
    submittedAt: "2026-11-24T18:45:00+08:00",
  },
  {
    id: "study-skills",
    title: "Exam Study Skills Workshop",
    society: "Student Association",
    category: "Academic",
    date: "2026-12-09",
    startTime: "13:00",
    endTime: "14:30",
    venue: "Seminar Room 2",
    description:
      "Practical revision techniques for January exams: spaced repetition, past-paper strategy and managing stress. Run by senior students who've been through it.",
    registration: "https://forms.gle/example-study-skills",
    fee: "Free",
    status: "Approved",
    submittedBy: "sa@numed.edu.my",
    submittedAt: "2026-11-23T10:00:00+08:00",
  },
  {
    id: "badminton-social",
    title: "Badminton Social Session",
    society: "Sports Club",
    category: "Sports",
    date: "2026-12-12",
    startTime: "18:00",
    endTime: "20:00",
    venue: "Sports Hall",
    description:
      "Ladder-style doubles, rackets available to borrow. RM5 covers court fees and shuttles. Sign up with a partner or solo and we'll pair you up.",
    fee: "RM 5",
    status: "Approved",
    submittedBy: "sports@numed.edu.my",
    submittedAt: "2026-11-22T09:30:00+08:00",
  },
  {
    id: "mooting-intro",
    title: "Introduction to Mooting",
    society: "Law Society",
    category: "Academic",
    date: "2026-12-16",
    startTime: "17:00",
    endTime: "18:30",
    venue: "Lecture Theatre 2",
    description:
      "Ever thought about advocacy? Senior mooters demo a mock argument and explain how inter-university mooting competitions work. No experience needed.",
    fee: "Free",
    status: "Approved",
    submittedBy: "law@numed.edu.my",
    submittedAt: "2026-11-21T16:00:00+08:00",
  },
];
