export interface LeadershipExperience {
  title: string;
  role: string;
  photos: MemoryPhoto[];
}

export interface MemoryPhoto {
  id: string;
  src?: string;
  mediaType?: "image" | "video";
  alt: string;
  caption?: string;
  position?: "top" | "centre" | "bottom";
  rotation?: number;
  size?: "small" | "medium" | "large" | "wide";
}

export const leadershipExperiences: LeadershipExperience[] = [
  {
    title: "Mac Ski and Snowboard\u00a0Club",
    role: "President",
    photos: [
      {
        id: "ski-trips",
        alt: "Mac Ski and Snowboard Club trip photograph to come",
        caption: "More than ten ski trips across Canada brought together over 250 attendees, with travel, accommodations, and partnerships coordinated with Skican Ltd and Merit Travel.",
      },
      {
        id: "ski-executive-team",
        alt: "Mac Ski and Snowboard Club executive team photograph to come",
        caption: "Our executive team of more than eight members, supported by sponsors including Red Bull, Insomnia Cookies, Nickel Brook Brewing Co., Black Fly Beverage Company, and Diamant Skiing LLC.",
      },
      {
        id: "ski-planning",
        alt: "Mac Ski and Snowboard Club planning photograph to come",
        caption: "Behind every trip: budgeting, expense tracking, and financial reporting that helped keep the club's operations sustainable.",
      },
    ],
  },
  {
    title: "McMaster Faculty of Science",
    role: "Student representative",
    photos: [
      {
        id: "science-welcome-week-green",
        src: "/images/beyond-code/student-rep/welcome-week-green.jpg",
        alt: "Faculty of Science representatives celebrating outdoors as green powder fills the air",
        caption: "Represented the Faculty of Science for Welcome Week 2024 and 2025",
      },
      {
        id: "science-welcome-week-outdoors",
        src: "/images/beyond-code/student-rep/welcome-week-outdoors.jpg",
        alt: "Faculty of Science representatives participating in an outdoor Welcome Week event",
        caption: "Moving first year students in to residence 🏠",
      },
      {
        id: "science-welcome-week-rounds",
        src: "/images/beyond-code/student-rep/welcome-week-rounds-clean.jpg",
        alt: "Three Faculty of Science representatives meeting first-year students during Welcome Week",
        caption: "Walking around, meeting first years, and spreading some Faculty of Science spirit 🧬",
        position: "bottom",
      },
      {
        id: "science-welcome-week-energy",
        src: "/images/beyond-code/student-rep/mac-sci-energy.mp4",
        mediaType: "video",
        alt: "Mac Sci representatives bringing energy to Welcome Week",
        caption: "Mac Sci brings the energy!",
      },
      {
        id: "science-welcome-week-group",
        src: "/images/beyond-code/student-rep/welcome-week-group.jpg",
        alt: "A large group of Faculty of Science representatives gathered in a lecture hall during Welcome Week",
        caption: "All of the science reps who make Welcome Week possible 💚",
      },
    ],
  },
];

// Replace these placeholders with personal images. Layout properties keep the
// scrapbook composition stable without requiring component edits.
export const outdoorMemories: MemoryPhoto[] = [
  { id: "outdoor-1", alt: "Outdoor memory placeholder", caption: "Caption to add", rotation: -3, size: "large" },
  { id: "outdoor-2", alt: "Outdoor memory placeholder", rotation: 2, size: "medium" },
  { id: "outdoor-3", alt: "Outdoor memory placeholder", caption: "Caption to add", rotation: -1, size: "wide" },
  { id: "outdoor-4", alt: "Outdoor memory placeholder", rotation: 4, size: "small" },
  { id: "outdoor-5", alt: "Outdoor memory placeholder", caption: "Caption to add", rotation: -2, size: "medium" },
  { id: "outdoor-6", alt: "Outdoor memory placeholder", rotation: 1, size: "large" },
];
