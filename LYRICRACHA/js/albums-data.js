"use strict";

// アルバム情報のみ。収録曲は SONG_CATALOG から生成。
const ALBUMS_DATA = [
  {
    title: "SKZ-REPLAY 2026 Pt.2",
    year: 2026,
    release: "2026.12.17",
    type: "Original Album",
    image: "images/albums/SKZ-REPLAY2.jpg",
    url: "albums/SKZ-REPLAY2.html",
    available: true,
    totalTracks: 21,
    id: "skz-replay-2026-pt-2"
  },
  {
    title: "SUIATSU",
    year: 2026,
    release: "2026.11.25",
    type: "Original Album",
    image: "images/albums/SUIATSU.jpg",
    url: "albums/SUIATSU.html",
    available: true,
    totalTracks: 7,
    id: "suiatsu"
  },
  {
    title: "THIS & THAT",
    year: 2026,
    release: "2026.08.07",
    type: "Original Album",
    image: "images/albums/THISTHAT.jpg",
    url: "albums/THISTHAT.html",
    available: true,
    totalTracks: 8,
    id: "this-that"
  },
  {
    title: "SKZ-REPLAY 2026 Pt.1",
    year: 2026,
    release: "2026.08.01",
    type: "Original Album",
    image: "images/albums/SKZ-REPLAY1.jpg",
    url: "albums/SKZ-REPLAY1.html",
    available: true,
    totalTracks: 17,
    id: "skz-replay-2026-pt-1"
  },
  {
    title: "RUN IT",
    year: 2026,
    release: "2026.06.24",
    type: "Original Album",
    image: "images/albums/RUN IT.jpg",
    url: "albums/RUN-IT.html",
    available: true,
    totalTracks: 1,
    id: "run-it"
  },
  {
    title: "Endless Sun",
    year: 2026,
    release: "2026.03.13",
    type: "Original Album",
    image: "images/albums/Endless Sun.jpg",
    url: "albums/Endless-Sun.html",
    available: true,
    totalTracks: 1,
    id: "endless-sun"
  },
  {
    title: "STAY",
    year: 2026,
    release: "2026.03.25",
    type: "Original Album",
    image: "images/albums/STAY.jpg",
    url: "albums/STAY.html",
    available: true,
    totalTracks: 1,
    id: "stay"
  },
  {
    title: "Do It(Remixes)",
    year: 2025,
    release: "2025.11.24",
    type: "Album",
    image: "images/albums/Do It(Remixes).jpg",
    url: "",
    available: false,
    totalTracks: 6,
    id: "do-it-remixes"
  },
  {
    title: "Do It",
    year: 2025,
    release: "2025.11.21",
    type: "Album",
    image: "images/albums/album-Do It.jpg",
    url: "albums/Do It.html",
    available: true,
    totalTracks: 5,
    id: "do-it"
  },
  {
    title: "KARMA",
    year: 2025,
    release: "2025.08.22",
    type: "Studio Album",
    image: "images/albums/KARMA.png",
    url: "albums/KARMA.html",
    available: true,
    totalTracks: 11,
    id: "karma"
  },
  {
    title: "Hollow",
    year: 2025,
    release: "2025.06.18",
    type: "Japanese Mini Album",
    image: "images/albums/Hollow.jpg",
    url: "albums/Hollow.html",
    available: true,
    totalTracks: 5,
    id: "hollow"
  },
  {
    title: "Mixtape : dominATE",
    year: 2025,
    release: "2025.03.21",
    type: "Mixtape",
    image: "images/albums/Mixtape dominATE.jpg",
    url: "albums/Mixtape-dominATE.html",
    available: true,
    totalTracks: 5,
    id: "mixtape-dominate"
  },
  {
    title: "合 (HOP)",
    year: 2024,
    release: "2024.12.13",
    type: "SKZHOP HIPTAPE",
    image: "images/albums/HOP.jpg",
    url: "",
    available: false,
    totalTracks: 12,
    id: "hop"
  },
  {
    title: "GIANT",
    year: 2024,
    release: "2024.11.13",
    type: "Japanese Album",
    image: "images/albums/GIANT.jpg",
    url: "",
    available: false,
    totalTracks: 10,
    id: "giant"
  },
  {
    title: "ATE",
    year: 2024,
    release: "2024.07.19",
    type: "Mini Album",
    image: "images/albums/ATE.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "ate"
  },
  {
    title: "樂-STAR",
    year: 2023,
    release: "2023.11.10",
    type: "Mini Album",
    image: "images/albums/ROCK-STAR.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "rock-star",
    aliases: [
      "ROCK-STAR"
    ]
  },
  {
    title: "★★★★★ (5-STAR)",
    year: 2023,
    release: "2023.06.02",
    type: "Studio Album",
    image: "images/albums/5-STAR.jpg",
    url: "albums/5-STAR.html",
    available: true,
    totalTracks: 12,
    id: "5-star",
    aliases: [
      "5-STAR"
    ]
  },
  {
    title: "THE SOUND",
    year: 2023,
    release: "2023.02.22",
    type: "Studio Album",
    image: "images/albums/THE SOUND.jpg",
    url: "",
    available: false,
    totalTracks: 10,
    id: "the-sound"
  },
  {
    title: "SKZ-REPLAY",
    year: 2022,
    release: "2022.12.21",
    type: "Studio Album",
    image: "images/albums/SKZ-REPLAY.jpg",
    url: "",
    available: false,
    totalTracks: 25,
    id: "skz-replay"
  },
  {
    title: "MAXIDENT",
    year: 2022,
    release: "2022.10.07",
    type: "Mini Album",
    image: "images/albums/MAXIDENT.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "maxident"
  },
  {
    title: "ODDINARY",
    year: 2022,
    release: "2022.03.18",
    type: "Mini Album",
    image: "images/albums/ODDINARY.jpg",
    url: "",
    available: false,
    totalTracks: 7,
    id: "oddinary"
  },
  {
    title: "SKZ2021",
    year: 2021,
    release: "2021.12.23",
    type: "Special Album",
    image: "images/albums/SKZ2021.jpg",
    url: "",
    available: false,
    totalTracks: 14,
    id: "skz2021"
  },
  {
    title: "Christmas EveL",
    year: 2021,
    release: "2021.11.29",
    type: "Special Album",
    image: "images/albums/Christmas EveL.jpg",
    url: "",
    available: false,
    totalTracks: 4,
    id: "christmas-evel"
  },
  {
    title: "NOEASY",
    year: 2021,
    release: "2021.08.23",
    type: "Studio Album",
    image: "images/albums/NOEASY.jpg",
    url: "",
    available: false,
    totalTracks: 14,
    id: "noeasy"
  },
  {
    title: "IN LIFE",
    year: 2020,
    release: "2020.09.14",
    type: "Repackage Album",
    image: "images/albums/IN LIFE.jpg",
    url: "",
    available: false,
    totalTracks: 17,
    id: "in-life"
  },
  {
    title: "GO LIVE",
    year: 2020,
    release: "2020.06.17",
    type: "Studio Album",
    image: "images/albums/GO LIVE.jpg",
    url: "",
    available: false,
    totalTracks: 14,
    id: "go-live"
  },
  {
    title: "Clé : LEVANTER",
    year: 2019,
    release: "2019.12.09",
    type: "Mini Album",
    image: "images/albums/Cle LEVANTER.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "cl-levanter"
  },
  {
    title: "Clé 2 : Yellow Wood",
    year: 2019,
    release: "2019.06.19",
    type: "Special Album",
    image: "images/albums/Cle 2 Yellow Wood.jpg",
    url: "",
    available: false,
    totalTracks: 7,
    id: "cl-2-yellow-wood"
  },
  {
    title: "Clé 1 : MIROH",
    year: 2019,
    release: "2019.03.25",
    type: "Mini Album",
    image: "images/albums/Cle 1 MIROH.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "cl-1-miroh"
  },
  {
    title: "I am YOU",
    year: 2018,
    release: "2018.10.22",
    type: "Mini Album",
    image: "images/albums/I am YOU.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "i-am-you"
  },
  {
    title: "I am WHO",
    year: 2018,
    release: "2018.08.06",
    type: "Mini Album",
    image: "images/albums/I am WHO.jpg",
    url: "",
    available: false,
    totalTracks: 8,
    id: "i-am-who"
  },
  {
    title: "I am NOT",
    year: 2018,
    release: "2018.03.26",
    type: "Mini Album",
    image: "images/albums/I am NOT.jpg",
    url: "",
    available: false,
    totalTracks: 7,
    id: "i-am-not"
  }
];

function getAlbumTracks(album) {
  return SONG_CATALOG.flatMap(song => {
    const entries = (song.albumTracks || []).filter(entry => entry.albumId === album.id);
    if (!entries.length && [album.title, ...(album.aliases || [])].includes(song.album)) entries.push({track: song.track});
    return entries.map(entry => ({ title: entry.displayTitle || song.title, type: entry.type || 'original', tags: entry.tags || [song.type], artist: entry.artist || song.artist || 'Stray Kids', track: entry.track, song }));
  }).sort((a,b) => (a.track ?? Infinity) - (b.track ?? Infinity));
}
function getAlbumSongs(album) { return getAlbumTracks(album).map(entry => entry.song).filter(song => Boolean(song.url)); }
function getAlbumCatalog() {
  return ALBUMS_DATA.map(album => ({ ...album, totalTracks: Math.max(album.totalTracks || 0, getAlbumTracks(album).length), registeredTracks: getAlbumSongs(album).length })).sort((a,b) => b.release.localeCompare(a.release));
}
