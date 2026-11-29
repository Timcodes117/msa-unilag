/*
 * Decorative campus photography. These are stock images, not MSA photos.
 * Swap for approved gallery media once it arrives.
 */
export const photos = {
  hero: {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80",
    alt: "Students collaborating at a table",
  },
  heroVideo: {
    src: "/ssstik.io_1793893176210.mp4",
    poster: "/campus/senate-house.jpg",
  },
  campus: {
    src: "/campus/senate-house.jpg",
    alt: "Senate House, University of Lagos",
  },
  gate: {
    src: "/campus/unilag-gate.jpg",
    alt: "Main gate, University of Lagos",
  },
  study: {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    alt: "Students studying together",
  },
  lecture: {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80",
    alt: "Audience at a faculty event",
  },
  graduate: {
    src: "https://images.unsplash.com/photo-1523580846011-d3a5ad111378?auto=format&fit=crop&w=1600&q=80",
    alt: "Graduates celebrating",
  },
  library: {
    src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80",
    alt: "Library shelves",
  },
  notebook: {
    src: "https://images.unsplash.com/photo-1456513080080-7e3f0fd1f1d5?auto=format&fit=crop&w=1600&q=80",
    alt: "Open notebook on a desk",
  },
  walk: {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
    alt: "Students walking on campus",
  },
  partnership: {
    src: "/news/iddera-partnership.jpg",
    alt: "MSA partnership announcement with Iddera",
  },
  welcomeBack: {
    src: "/news/welcome-back-to-campus.jpg",
    alt: "MSA welcome back to campus graphic",
  },
  presidentMemo: {
    src: "/news/president-welcome-memo.png",
    alt: "Welcome memo from MSA President Alimi Temitope",
  },
  championsLeague: {
    src: "/news/msa-champions-league.jpg",
    alt: "MSA Champions League — date to be announced",
  },
  trophy: {
    src: "/trophy.png",
    alt: "Champions League trophy",
  },
  aboutHero: {
    src: "/excos/AU2A1359.JPG",
    alt: "The MSA executive council",
    position: "50% 8%",
    mobile: {
      src: "/excos/AU2A1379.JPG",
      position: "50% 52%",
    },
  },
} as const;

export const galleryPhotos = [
  photos.study,
  photos.lecture,
  photos.library,
  photos.graduate,
  photos.walk,
  photos.notebook,
];
