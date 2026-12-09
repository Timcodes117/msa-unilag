/* Fixed site imagery. Every file is MSA's own and lives in /public. */
export const photos = {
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
  pastQuestions: {
    src: "/FuturisticPastQuestionsStudy.png",
    alt: "Past questions study illustration",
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
