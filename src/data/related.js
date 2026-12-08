// sample "More like this" titles
const item = (id, title, plays) => ({
  id, title, plays,
  poster: `https://picsum.photos/seed/kuku-${id}/300/430`,
});

export const RELATED = [
  item("fake-marriage", "Fake Marriage on Diwali", "840.8K"),
  item("maharani", "Maharani - The Substitute Bride", "724.5K"),
  item("rented-husband", "Rented Husband", "3.4M"),
  item("silent-officer", "The Silent Officer", "1.2M"),
  item("second-chance", "Second Chance Love", "512.3K"),
  item("sky-highway", "Sky Highway", "2.1M"),
];
