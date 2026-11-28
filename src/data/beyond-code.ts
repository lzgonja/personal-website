export interface LeadershipExperience {
  title: string;
  role: string;
  photos: MemoryPhoto[];
}

export interface MemoryPhoto {
  id: string;
  src?: string;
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
    photos: [],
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
