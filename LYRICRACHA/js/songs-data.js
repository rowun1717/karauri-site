"use strict";

// 全楽曲データ（未制作曲は url: ""）
const SONG_CATALOG = [


  // ===== SKZ-REPLAY 2026 Pt.2 =====
  {
    id: "skz-replay-2026-pt-2-track-01",
    title: "Irreplaceable",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "song/Irreplaceable.html",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["bangchan", "leeknow", "changbin", "hyunjin", "han", "felix", "seungmin", "in"],
    track: 1,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 1,
        type: "title",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-02",
    title: "Christmas Love (Korean Version)",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "song/Christmas_Love.html?ver=kr",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["bangchan", "leeknow", "changbin", "hyunjin", "han", "felix", "seungmin", "in"],
    track: 2,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 2,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-03",
    title: "VOLCANO",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "song/VOLCANO.html",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["han"],
    track: 3,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 3,
        type: "original",
        tags: ["Original Song"],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-04",
    title: "비바람",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 4,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 4,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-05",
    title: "Hold On",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["seungmin"],
    track: 5,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 5,
        type: "original",
        tags: ["Original Song"],
        artist: "SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-06",
    title: "Contradicting",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["hyunjin"],
    track: 6,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 6,
        type: "original",
        tags: ["Original Song"],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-07",
    title: "Miserable (You & Me)",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["han"],
    track: 7,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 7,
        type: "original",
        tags: ["Original Song"],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-08",
    title: "Want so BAD",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["leeknow", "han"],
    track: 8,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 8,
        type: "unit",
        tags: ["Original Song"],
        artist: "LEE KNOW & HAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-09",
    title: "미제",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 9,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 9,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-10",
    title: "Black Hole",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 10,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 10,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-11",
    title: "Eternity",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["bangchan"],
    track: 11,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 11,
        type: "original",
        tags: ["Original Song"],
        artist: "BANGCHAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-12",
    title: "13",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["han"],
    track: 12,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 12,
        type: "original",
        tags: ["Original Song"],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-13",
    title: "long for you",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["hyunjin"],
    track: 13,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 13,
        type: "original",
        tags: ["Original Song"],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-14",
    title: "hey you",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["hyunjin"],
    track: 14,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 14,
        type: "original",
        tags: ["Original Song"],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-15",
    title: "1, 2, 3, 4, 5 (Feat. 배이 of NMIXX)",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["han"],
    track: 15,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 15,
        type: "original",
        tags: ["Original Song"],
        artist: "HAN /Stray Kids (Feat. BAE of NMIXX)"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-16",
    title: "산소호흡기",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["han", "seungmin"],
    track: 16,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 16,
        type: "unit",
        tags: ["Original Song"],
        artist: "HAN & SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-17",
    title: "Maybe",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["han"],
    track: 17,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 17,
        type: "original",
        tags: ["Original Song"],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-18",
    title: "사랑이니까",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 18,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 18,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-19",
    title: "낙서장 (Quill Pen)",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "solo",
    duration: null,
    members: ["hyunjin"],
    track: 19,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 19,
        type: "original",
        tags: ["Original Song"],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-20",
    title: "PARTY’S NOT OVER",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Original Song",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["bangchan", "leeknow", "changbin", "hyunjin", "han", "felix", "seungmin", "in"],
    track: 20,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 20,
        type: "original",
        tags: ["Original Song"],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "skz-replay-2026-pt-2-track-21",
    title: "부작용 (Festival Version)",
    album: "SKZ-REPLAY 2026 Pt.2",
    type: "Festival Version",
    date: null,
    release: "2026.12.17",
    url: "",
    image: "images/albums/SKZ-REPLAY2.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: ["bangchan", "leeknow", "changbin", "hyunjin", "han", "felix", "seungmin", "in"],
    track: 21,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-2",
        track: 21,
        type: "original",
        tags: ["Festival Version"],
        artist: "Stray Kids"
      }
    ]
  },



  // ===== SUIATSU =====
  {
    id: "suiatsu",
    title: "SUIATSU",
    album: "SUIATSU",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.11.25",
    url: "song/SUIATSU.html",
    image: "images/song/SUIATSU_BC.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "TEMPLE",
    title: "TEMPLE",
    album: "SUIATSU",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.11.25",
    url: "song/TEMPLE.html",
    image: "images/song/SUIATSU_LK.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 2,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "Lonely_Night",
    title: "Lonely Night",
    album: "SUIATSU",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.11.25",
    url: "song/Lonely_Night.html",
    image: "images/song/SUIATSU_CB.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 3,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "LAST_TAKE",
    title: "LAST TAKE",
    album: "SUIATSU",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.11.25",
    url: "song/LAST_TAKE.html",
    image: "images/song/SUIATSU_HJ.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 4,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

    // ===== SUIATSU =====
  {
    id: "suiatsu-track-5",
    title: "Christmas Love (Party Version)",
    album: "SUIATSU",
    type: "Original Song",
    date: null,
    release: "2026.11.25",
    url: "",
    image: "images/albums/SUIATSU.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 5,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 5,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "suiatsu-track-6",
    title: "SUIATSU (Deep Version)",
    album: "SUIATSU",
    type: "Original Song",
    date: null,
    release: "2026.11.25",
    url: "",
    image: "images/albums/SUIATSU.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 6,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 6,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "suiatsu-track-7",
    title: "SUIATSU (Boost Version)",
    album: "SUIATSU",
    type: "Original Song",
    date: null,
    release: "2026.11.25",
    url: "",
    image: "images/albums/SUIATSU.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 7,
    albumTracks: [
      {
        albumId: "suiatsu",
        track: 7,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },


  // ===== SKZ-REPLAY 2026 Pt.1 =====
  {
    id: "battle-ground",
    title: "Battle Ground",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2023.02.22",
    url: "song/Battle_Ground.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 1,
        displayTitle: "Battle Ground(Korean Version)",
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "roman-empire",
    title: "Roman Empire",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.11.03",
    url: "song/Roman_Empire.html",
    image: "images/song/Roman_Empire.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "bangchan"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 2,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "BANGCHAN /Stray Kids"
      }
    ]
  },
  {
    id: "lover",
    title: "LOVER",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.03.20",
    url: "song/LOVER.html",
    image: "images/song/LOVER.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "hyunjin"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 3,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "raining-stars",
    title: "Raining Stars",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.12.27",
    url: "song/raining stars.html",
    image: "images/song/raining_stars.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "han"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 4,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "the-little-things",
    title: "The Little Things",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.03.07",
    url: "song/The_Little_Things.html",
    image: "images/song/The Little Things.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 5,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "I.N /Stray Kids"
      }
    ]
  },
  {
    id: "goodbye",
    title: "Goodbye",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.07.06",
    url: "song/Goodbye.html",
    image: "images/song/GOODBYE.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ],
    track: 6,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 6,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "still-here",
    title: "Still Here",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.01.28",
    url: "song/still here.html",
    image: "images/song/Still_Here.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ],
    track: 7,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 7,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "into-the-current",
    title: "Into the Current",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/into_the_Current.html",
    image: "images/song/Into_The_Current.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ],
    track: 8,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 8,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "mic-brush",
    title: "MIC & BRUSH",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/MIC_BRUSH.html",
    image: "images/song/MIC_BRUSH.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "hyunjin"
    ],
    track: 9,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 9,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "HYUNJIN /Stray Kids"
      }
    ]
  },
  {
    id: "perfume",
    title: "PERFUME",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/PERFUME.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ],
    track: 10,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 10,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "SEUNGMIN /Stray Kids"
      }
    ]
  },
  {
    id: "baby",
    title: "BABY",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/Baby.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "bangchan"
    ],
    track: 11,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 11,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "BANGCHAN /Stray Kids"
      }
    ]
  },
  {
    id: "dont-say",
    title: "Don’t Say",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/Dont_Say.html",
    image: "images/song/Don't_Say.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "han"
    ],
    track: 12,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 12,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "HAN /Stray Kids"
      }
    ]
  },
  {
    id: "my-name",
    title: "My Name",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/My_Name.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "changbin"
    ],
    track: 13,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 13,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "CHANGBIN /Stray Kids"
      }
    ]
  },
  {
    id: "rev-it-up",
    title: "REV IT UP",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/REV_IT_UP.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "solo",
    duration: null,
    members: [
      "felix"
    ],
    track: 14,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 14,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "FELIX /Stray Kids"
      }
    ]
  },

  // ===== THIS & THAT =====
  {
    id: "this-that",
    title: "THIS & THAT",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/THIS&THAT.html",
    image: "images/song/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "this-that",
        track: 2,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "after-you",
    title: "After You",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/AfterYou.html",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "this-that",
        track: 3,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "farming",
    title: "FARMING",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/FARMING.html",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "this-that",
        track: 4,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "i-do",
    title: "I DO",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/IDO.html",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "this-that",
        track: 5,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "way-out",
    title: "Way Out",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/WayOut.html",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 6,
    albumTracks: [
      {
        albumId: "this-that",
        track: 6,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "back-then",
    title: "Back Then",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/BackThen.html",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 7,
    albumTracks: [
      {
        albumId: "this-that",
        track: 7,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== Endless Sun =====
  {
    id: "endless-sun",
    title: "Endless Sun",
    album: "Endless Sun",
    type: "Original Song",
    date: "2026.07.10",
    release: "2026.03.13",
    url: "song/Endless_Sun.html",
    image: "images/song/Endless sun.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 198,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "endless-sun",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== RUN IT =====
  {
    id: "run-it",
    title: "RUN IT",
    album: "RUN IT",
    type: "Original Song",
    date: "2026.06.24",
    release: "2026.06.24",
    url: "song/RUN IT.html",
    image: "images/song/RUN IT.jpg",
    karaoke: [
      "JOYSOUND"
    ],
    category: "group",
    duration: 186,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "this-that",
        track: 1,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      },
      {
        albumId: "run-it",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== STAY =====
  {
    id: "stay",
    title: "STAY",
    album: "STAY",
    type: "Original Song",
    date: "2026.07.09",
    release: "2026.03.25",
    url: "song/STAY.html",
    image: "images/albums/STAY.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 201,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 17,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      },
      {
        albumId: "stay",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== back to life =====
  {
    id: "back-to-life",
    title: "back to life",
    album: "back to life",
    type: "Solo Song",
    date: "2026.06.29",
    release: "2026.06.11",
    url: "song/backtolife.html",
    image: "images/albums/back to life.jpg",
    karaoke: [
      "JOYSOUND"
    ],
    category: "solo",
    duration: 192,
    members: [
      "han"
    ],
    track: null
  },

  // ===== ATE =====
  {
    id: "jjam",
    title: "JJAM",
    album: "ATE",
    type: "Original Song",
    date: "2026.07.26",
    release: "2024.07.19",
    url: "song/JJAM.html",
    image: "images/song/JJAM.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 185,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "ate",
        track: null
      }
    ]
  },
  {
    id: "i-like-it",
    title: "I Like It",
    album: "ATE",
    type: "Original Song",
    date: "2026.06.29",
    release: "2024.07.19",
    url: "song/I Like It.html",
    image: "images/song/I Like It.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 168,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 7,
    albumTracks: [
      {
        albumId: "ate",
        track: 7
      }
    ]
  },
  {
    id: "CHK-CHK-BOOM",
    title: "CHK CHK BOOM",
    album: "ATE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.19",
    url: "song/CHK-CHK-BOOM.html",
    image: "images/song/CHK-CHK-BOOM.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 189,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "ate",
        track: null
      }
    ]
  },
  {
    id: "Stray-Kids",
    title: "Stray Kids",
    album: "ATE",
    type: "Original Song",
    date: "2026.08.29",
    release: "2024.07.19",
    url: "song/Stray-Kids.html",
    image: "images/albums/ATE.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "ate",
        track: null
      }
    ]
  },

  // ===== ODDINARY =====
  {
    id: "maniac",
    title: "MANIAC",
    album: "ODDINARY",
    type: "Original Song",
    date: "2026.06.12",
    release: "2022.03.18",
    url: "song/MANIAC.html",
    image: "images/song/MANIAC.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 182,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "oddinary",
        track: null
      }
    ]
  },

  // ===== Do It =====
  {
    id: "do-it",
    title: "Do It",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/DoIt.html",
    image: "images/song/Do It.jpg",
    karaoke: [
      "JOYSOUND"
    ],
    category: "group",
    duration: 184,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "do-it",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "divine",
    title: "DIVINE",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/DIVINE.html",
    image: "images/song/DIVINE.jpg",
    karaoke: [],
    category: "group",
    duration: 195,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "do-it",
        track: 2,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "holiday",
    title: "Holiday",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/Holiday.html",
    image: "images/albums/album-Do It.jpg",
    karaoke: [],
    category: "group",
    duration: 203,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "do-it",
        track: 3,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "photobook",
    title: "Photobook",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/Photobook.html",
    image: "images/albums/album-Do It.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "do-it",
        track: 4,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  {
    id: "do-it-track-5",
    title: "Do It(Festival Version)",
    album: "Do It",
    type: "Original Song",
    date: null,
    release: "2025.11.21",
    url: "",
    image: "images/albums/album-Do It.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 5,
    albumTracks: [
      {
        albumId: "do-it",
        track: 5,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== KARMA =====
  {
    id: "BLEEP",
    title: "BLEEP",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.29",
    release: "2025.08.22",
    url: "song/BLEEP.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "karma",
        track: 1,
        type: "bside",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "CEREMONY",
    title: "CEREMONY",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.29",
    release: "2025.08.22",
    url: "song/CEREMONY.html",
    image: "images/song/CEREMONY.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "karma",
        track: 2,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "CREED",
    title: "CREED",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/CREED.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 189,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "karma",
        track: 3,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "MESS",
    title: "MESS",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/MESS.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "karma",
        track: 4,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "InMyHead",
    title: "In My Head",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/InMyHead.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 149,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "karma",
        track: 5,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "half-time",
    title: "Half Time",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/Half_Time.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 149,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 6,
    albumTracks: [
      {
        albumId: "karma",
        track: 6,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "Phoenix",
    title: "Phoenix",
    album: "KARMA",
    type: "Original Song",
    date: "2026.09.06",
    release: "2025.08.22",
    url: "song/Phoenix.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 7,
    albumTracks: [
      {
        albumId: "karma",
        track: 7,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "ghost",
    title: "Ghost",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/Ghost.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 8,
    albumTracks: [
      {
        albumId: "karma",
        track: 8,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "0801",
    title: "0801",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/0801.html",
    image: "images/albums/KARMA.png",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 9,
    albumTracks: [
      {
        albumId: "karma",
        track: 9,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== Hollow =====
  {
    id: "hollow",
    title: "Hollow",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.06.11",
    url: "song/Hollow.html",
    image: "images/albums/Hollow.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "hollow",
        track: 1,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "just-a-little",
    title: "just a little",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/just_a_little.html",
    image: "images/song/Hollow_SM.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 4,
    albumTracks: [
      {
        albumId: "hollow",
        track: 4,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "parade",
    title: "Parade",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/Parade.html",
    image: "images/song/Hollow_HAN.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "hollow",
        track: 2,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "never-alone",
    title: "Never Alone",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/Never_Alone.html",
    image: "images/song/Hollow_FL.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 3,
    albumTracks: [
      {
        albumId: "hollow",
        track: 3,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "fate",
    title: "宿命",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/FATE.html",
    image: "images/song/Hollow_IN.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "hollow",
        track: 5,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== Mixtape : dominATE =====
  {
    id: "GIANT_KR",
    title: "GIANT(Korean Ver.)",
    album: "Mixtape : dominATE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/GIANT.html?ver=kr",
    image: "images/albums/Mixtape dominATE.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: null,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "hollow",
        track: 5,
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },


  // ===== SLASH =====
  {
    id: "SLASH",
    title: "SLASH",
    album: "SLASH",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/SLASH.html",
    image: "images/song/SLASH.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 189,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null
  },

  // ===== 樂-STAR =====
  {
    id: "LALALALA",
    title: "LALALALA（樂）",
    album: "樂-STAR",
    type: "Original Song",
    date: "2026.08.29",
    release: "2023.11.10",
    url: "song/LALALALA.html",
    image: "images/song/LALALALA.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "rock-star",
        track: null
      }
    ]
  },
  {
    id: "BLINDSPOT",
    title: "BLIND SPOT",
    album: "樂-STAR",
    type: "Original Song",
    date: "2026.08.26",
    release: "2023.11.10",
    url: "song/BLINDSPOT.html",
    image: "images/song/BLINDSPOT.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 149,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "rock-star",
        track: null
      }
    ]
  },

  // ===== ROCK-STAR =====
  {
    id: "Social-Path",
    title: "Social Path",
    album: "ROCK-STAR",
    type: "Original Song",
    date: "2026.08.29",
    release: "2025.08.22",
    url: "song/Social-Path.html",
    image: "images/albums/Social-Path.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "rock-star",
        track: null
      }
    ]
  },

  // ===== 5-STAR =====
  {
    id: "hall-of-fame",
    title: "Hall of fame",
    album: "5-STAR",
    type: "Original Song",
    date: "2026.08.25",
    release: "2023.06.02",
    url: "song/Hall of fame.html",
    image: "images/albums/5-STAR.jpg",
    karaoke: [
      "JOYSOUND"
    ],
    category: "group",
    duration: 172,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 1,
    albumTracks: [
      {
        albumId: "5-star",
        track: 1,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "S-Class",
    title: "S-Class",
    album: "5-STAR",
    type: "Original Song",
    date: "2026.08.29",
    release: "2023.06.02",
    url: "song/S-Class.html",
    image: "images/song/S-Class.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 2,
    albumTracks: [
      {
        albumId: "5-star",
        track: 2,
        type: "title",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "TOPLINE",
    title: "TOPLINE",
    album: "5-STAR",
    type: "Original Song",
    date: "2026.08.29",
    release: "2023.06.02",
    url: "song/TOPLINE.html",
    image: "images/albums/5-STAR.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: 5,
    albumTracks: [
      {
        albumId: "5-star",
        track: 5,
        displayTitle: "TOPLINE feat. Tiger JK",
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== NOEASY =====
  {
    id: "Thunderous",
    title: "Thunderous",
    album: "NOEASY",
    type: "Original Song",
    date: "2026.08.26",
    release: "2021.08.23",
    url: "song/Thunderous.html",
    image: "images/song/Thunderous.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 178,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "noeasy",
        track: null
      }
    ]
  },
  {
    id: "StarLost",
    title: "Star Lost",
    album: "NOEASY",
    type: "Original Song",
    date: "2026.09.06",
    release: "2021.08.23",
    url: "song/StarLost.html",
    image: "images/albums/NOEASY.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "noeasy",
        track: null
      }
    ]
  },

  // ===== IN LIFE =====
  {
    id: "BackDoor",
    title: "Back Door",
    album: "IN LIFE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2020.09.14",
    url: "song/BackDoor.html",
    image: "images/song/Back Door.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 189,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "in-life",
        track: null
      }
    ]
  },

  // ===== GO LIVE =====
  {
    id: "God'sMenu",
    title: "God's Menu",
    album: "GO LIVE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2020.06.17",
    url: "song/God'sMenu.html",
    image: "images/song/God's Menu.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 189,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "go-live",
        track: null
      }
    ]
  },

  // ===== Clé : LEVANTER =====
  {
    id: "DoubleKnot",
    title: "Double Knot",
    album: "Clé : LEVANTER",
    type: "Original Song",
    date: "2026.08.26",
    release: "2019.12.11",
    url: "song/Double Knot.html",
    image: "images/albums/Double Knot.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 213,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "cl-levanter",
        track: null
      }
    ]
  },

  // ===== Clé 2 : Yellow Wood =====
  {
    id: "Side-Effects",
    title: "Side Effects",
    album: "Clé 2 : Yellow Wood",
    type: "Original Song",
    date: "2026.08.25",
    release: "2019.06.19",
    url: "song/SideEffects.html",
    image: "images/albums/YellowWood.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 213,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "cl-2-yellow-wood",
        track: null
      }
    ]
  },

  // ===== Clé 1 : MIROH =====
  {
    id: "MIROH",
    title: "MIROH",
    album: "Clé 1 : MIROH",
    type: "Original Song",
    date: "2026.08.29",
    release: "2019.03.25",
    url: "song/MIROH.html",
    image: "images/albums/Cle 1 MIROH.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 161,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "cl-1-miroh",
        track: null
      }
    ]
  },

  // ===== SKZ2020 =====
  {
    id: "Hellevator",
    title: "Hellevator",
    album: "SKZ2020",
    type: "Original Song",
    date: "2026.08.25",
    release: "2018.01.12",
    url: "song/HELLEVATOR.html",
    image: "images/song/HELLEVATOR.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 240,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null
  },
  {
    id: "District-9",
    title: "District 9",
    album: "SKZ2020",
    type: "Original Song",
    date: "2026.08.24",
    release: "2018.08.26",
    url: "song/District9.html",
    image: "images/albums/SKZ2020.jpg",
    karaoke: [
      "JOYSOUND",
      "DAM"
    ],
    category: "group",
    duration: 213,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ],
    track: null
  },

  // ===== TBD =====
  {
    id: "happiness",
    title: "행복 뭐 별거 없네요 (Happiness)",
    album: "TBD",
    type: "Solo Song",
    date: null,
    release: null,
    url: "song/Happiness.html",
    image: "images/albums/IN_HAPPINESS.png",
    karaoke: [],
    category: "solo",
    duration: null,
    members: [
      "in"
    ],
    track: null
  },
  {
    id: "hug-me",
    title: "안아줄게요 (Hug Me)",
    album: "TBD",
    type: "Solo Song",
    date: null,
    release: null,
    url: "song/Hug_Me.html",
    image: "images/albums/HUG_ME.png",
    karaoke: [],
    category: "solo",
    duration: null,
    members: [
      "in"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 16,
        displayTitle: "HUG ME(LIVE)",
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "I.N /Stray Kids"
      }
    ]
  },
  {
    id: "limbo-lee-know-live-creed",
    title: "나지막이 (Limbo)",
    album: "TBD",
    type: "Solo Song",
    date: null,
    release: null,
    url: "song/LIMBO_Lee_Know_Live_CREED.html",
    image: "images/albums/LIMBO.png",
    karaoke: [],
    category: "solo",
    duration: null,
    members: [
      "leeknow"
    ],
    track: null,
    albumTracks: [
      {
        albumId: "skz-replay-2026-pt-1",
        track: 15,
        displayTitle: "LIMBO(LIVE)",
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "LEE KNOW /Stray Kids"
      }
    ]
  },


  // ===== THIS & THAT =====
  {
    id: "this-that-track-8",
    title: "This & That (Festival Version)",
    album: "THIS & THAT",
    type: "Festival Version",
    date: null,
    release: "2026.08.07",
    url: "",
    image: "images/albums/THISTHAT.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 8,
    albumTracks: [
      {
        albumId: "this-that",
        track: 8,
        type: "bside",
        tags: [
          "Festival Version"
        ],
        artist: "Stray Kids"
      }
    ]
  },


  // ===== KARMA =====
  {
    id: "karma-track-10",
    title: "CEREMONY(Festival Version)",
    album: "KARMA",
    type: "Original Song",
    date: null,
    release: "2025.08.22",
    url: "",
    image: "images/albums/KARMA.png",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 10,
    albumTracks: [
      {
        albumId: "karma",
        track: 10,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "karma-track-11",
    title: "CEREMONY(English Version)",
    album: "KARMA",
    type: "Original Song",
    date: null,
    release: "2025.08.22",
    url: "",
    image: "images/albums/KARMA.png",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 11,
    albumTracks: [
      {
        albumId: "karma",
        track: 11,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },

  // ===== ★★★★★ (5-STAR) =====
  {
    id: "5-star-track-3",
    title: "ITEM",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 3,
    albumTracks: [
      {
        albumId: "5-star",
        track: 3,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-4",
    title: "Super Bowl",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 4,
    albumTracks: [
      {
        albumId: "5-star",
        track: 4,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-6",
    title: "DLC",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 6,
    albumTracks: [
      {
        albumId: "5-star",
        track: 6,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-7",
    title: "GET LIT",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 7,
    albumTracks: [
      {
        albumId: "5-star",
        track: 7,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-8",
    title: "Collision",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 8,
    albumTracks: [
      {
        albumId: "5-star",
        track: 8,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-9",
    title: "FNF",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 9,
    albumTracks: [
      {
        albumId: "5-star",
        track: 9,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-10",
    title: "Youtiful",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 10,
    albumTracks: [
      {
        albumId: "5-star",
        track: 10,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-11",
    title: "THE SOUND (Korean Ver.)",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 11,
    albumTracks: [
      {
        albumId: "5-star",
        track: 11,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
  {
    id: "5-star-track-12",
    title: "Mixtape : Time Out",
    album: "★★★★★ (5-STAR)",
    type: "Original Song",
    date: null,
    release: "2023.06.02",
    url: "",
    image: "images/albums/5-STAR.jpg",
    karaoke: [],
    category: "group",
    duration: null,
    members: [],
    track: 12,
    albumTracks: [
      {
        albumId: "5-star",
        track: 12,
        type: "original",
        tags: [
          "Original Song"
        ],
        artist: "Stray Kids"
      }
    ]
  },
];

// 既存のホーム・検索・セトリは制作済み曲だけを参照
const SONGS_DATA = SONG_CATALOG.filter(song => Boolean(song.url));


// SKZ-REPLAY Pt.1は、ホームでアルバム配信日・収録順にまとめる。
for (const song of SONG_CATALOG) {
  const replayTrack = song.albumTracks?.find(
    (entry) => entry.albumId === "skz-replay-2026-pt-1"
  );

  if (!replayTrack) continue;

  if (song.release && song.release !== "2026.08.01") {
    song.originalRelease = song.release;
  }

  song.release = "2026.08.01";
  song.track = replayTrack.track;

  if (song.album === "TBD") {
    song.album = "SKZ-REPLAY 2026 Pt.1";
  }
}