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
  fit?: "cover" | "contain";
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
        src: "/images/beyond-code/ski-club/ski-trips.jpg",
        alt: "Mac Ski and Snowboard Club members gathered at Sunshine Village",
        caption: "Organized more than 10 ski trips across Canada, bringing over 250 people along for the adventure 🏔️",
      },
      {
        id: "ski-team",
        src: "/images/beyond-code/ski-club/team.jpg",
        alt: "Mac Ski and Snowboard Club executive team gathered with handmade club signs",
        caption: "Led an executive team of more than eight people who helped turn ambitious trip ideas into real experiences 🎿",
      },
      {
        id: "ski-sponsors",
        src: "/images/beyond-code/ski-club/sponsors-combined.jpg",
        alt: "Mac Ski and Snowboard Club sponsorship moments with Insomnia Cookies and Red Bull",
        caption: "We were lucky to have support from Insomnia Cookies, Nickel Brook Brewing Co., Black Fly Beverage Company, Diamant Skiing LLC, and Red Bull 😍",
      },
      {
        id: "ski-social-events",
        src: "/images/beyond-code/ski-club/social-events.jpg",
        alt: "Mac Ski and Snowboard Club members gathered at a barbecue",
        caption: "MSSC wasn’t limited to the slopes. Our socials ranged from BBQs and trivia nights to skating days and bar crawls 🌭",
      },
      {
        id: "ski-skican-leafs",
        src: "/images/beyond-code/ski-club/skican-leafs.jpg",
        alt: "Mac Ski and Snowboard Club members attending a Toronto Maple Leafs game with Skican",
        caption: "Working with Skican LTD came with some pretty great perks, like front row seats to Leafs games 🏒",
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
        caption: "Represented the Faculty of Science during Welcome Week in 2024 and 2025 ✨",
      },
      {
        id: "science-welcome-week-outdoors",
        src: "/images/beyond-code/student-rep/welcome-week-outdoors.jpg",
        alt: "Faculty of Science representatives participating in an outdoor Welcome Week event",
        caption: "Helped first-year students move into residence and feel at home on campus 🏠",
      },
      {
        id: "science-welcome-week-rounds",
        src: "/images/beyond-code/student-rep/welcome-week-rounds-clean.jpg",
        alt: "Three Faculty of Science representatives meeting first-year students during Welcome Week",
        caption: "Met incoming students and shared some Faculty of Science spirit 🧬",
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
