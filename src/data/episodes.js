
const DURATIONS = [
  "1:12", "1:35", "1:48", "2:05", "1:27",
  "1:55", "2:10", "1:40", "1:22"
];

const FREE_EPISODES = 3;

export const EPISODES = [
  {
    id: "trailer",
    number: 0,
    title: "Trailer",
    duration: "0:09",
    locked: false,
    thumbnail: "https://picsum.photos/seed/hp-trailer/320/180",
    videoUrl: "/videos/sample.mp4",
  },

  ...Array.from({ length: 45 }, (_, i) => ({
    id: `ep-${i + 1}`,
    number: i + 1,
    title: `Episode ${i + 1}`,
    duration: DURATIONS[i % DURATIONS.length],
    locked: i + 1 > FREE_EPISODES,
    thumbnail: `https://picsum.photos/seed/hp-${i + 1}/320/180`,

    videoUrl:
      i + 1 === 1
        ? "/videos/episode-1.mp4"
        : "/videos/sample.mp4",
  })),
];
