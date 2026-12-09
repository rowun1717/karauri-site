"use strict";

// 曲データ
const setlistSongs = [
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
    ]
  },

  {
    id: "LAST_TAKE",
    title: "LAST_TAKE",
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "bangchan"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "hyunjin"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "han"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "in"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ]
  },

  {
    id: "mic-brush",
    title: "MIC & BRUSH",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/MIC_&_BRUSH.html",
    image: "images/song/MIC_BRUSH.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "hyunjin"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "seungmin"
    ]
  },

  {
    id: "baby",
    title: "BABY",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/BABY.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "bangchan"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "han"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "changbin"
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
    karaoke: ["JOYSOUND", "DAM"],
    category: "solo",
    duration: null,
    members: [
      "felix"
    ]
  },

  {
    id: "this-that",
    title: "THIS & THAT",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "after-you",
    title: "After You",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "farming",
    title: "FARMING",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "i-do",
    title: "I DO",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "way-out",
    title: "Way Out",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "back-then",
    title: "Back Then",
    album: "THIS & THAT",
    type: "Original Song",
    date: null,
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
    ]
  },

  {
    id: "run-it",
    title: "RUN IT",
    album: "RUN IT",
    type: null,
    date: null,
    release: "2026.06.24",
    url: "song/RUN IT.html",
    image: "images/song/RUN IT.jpg",
    karaoke: ["JOYSOUND"],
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
    ]
  },

  {
    id: "stay",
    title: "STAY",
    album: "STAY",
    type: null,
    date: null,
    release: "2026.07.09",
    url: "songs/STAY.html",
    image: "images/albums/STAY.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "endless-sun",
    title: "Endless Sun",
    album: "Endless Sun",
    type: null,
    date: null,
    release: "2026.03.13",
    url: "song/Endless_Sun.html",
    image: "images/song/Endless sun.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "back-to-life",
    title: "back to life",
    album: "back to life",
    type: null,
    date: null,
    release: "2026.06.29",
    url: "song/back to life.html",
    image: "images/albums/back to life.jpg",
    karaoke: ["JOYSOUND"],
    category: "solo",
    duration: 192,
    members: []
  },

  {
    id: "do-it",
    title: "Do It",
    album: "Do It",
    type: null,
    date: null,
    release: "2025.11.21",
    url: "song/Do It.html",
    image: "images/song/Do It.jpg",
    karaoke: ["JOYSOUND"],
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
    ]
  },

  {
    id: "divine",
    title: "DIVINE",
    album: "Do It",
    type: null,
    date: null,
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
    ]
  },

  {
    id: "holiday",
    title: "Holiday",
    album: "Do It",
    type: null,
    date: null,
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
    ]
  },

  {
    id: "photobook",
    title: "Photobook",
    album: "Do It",
    type: null,
    date: null,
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
    ]
  },

  {
    id: "BLEEP",
    title: "BLEEP",
    album: "KARMA",
    type: null,
    date: null,
    release: "2025.08.22",
    url: "song/BLEEP.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "CEREMONY",
    title: "CEREMONY",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/CEREMONY.html",
    image: "images/song/CEREMONY.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "CREED",
    title: "CREED",
    album: "KARMA",
    type: null,
    date: null,
    release: "2025.08.22",
    url: "song/CREED.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "InMyHead",
    title: "In My Head",
    album: "KARMA",
    type: null,
    date: null,
    release: "2025.08.22",
    url: "song/InMyHead.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "half-time",
    title: "Half Time",
    album: "KARMA",
    type: null,
    date: null,
    release: "2025.08.22",
    url: "song/Half_Time.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "Phoenix",
    title: "Phoenix",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.29",
    release: null,
    url: "song/Phoenix.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "ghost",
    title: "Ghost",
    album: "KARMA",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.08.22",
    url: "song/ghost.html",
    image: "images/albums/KARMA.png",
    karaoke: ["JOYSOUND", "DAM"],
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
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

    // ===== Hollow =====

  {
    id: "hollow",
    title: "Hollow",
    album: "Hollow",
    type: "Original Song",
    date: "2026.12.09",
    release: "2025.06.18",
    url: "song/Hollow.html",
    image: "images/albums/Hollow.jpg",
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
    ]
  },

  {
    id: "parade",
    title: "Parade",
    album: "Hollow",
    type: "Original Song",
    date: "2026.12.09",
    release: "2025.06.18",
    url: "song/Parade.html",
    image: "images/song/Hollow_HAN.jpg",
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
    ]
  },

  {
    id: "never-alone",
    title: "Never Alone",
    album: "Hollow",
    type: "Original Song",
    date: "2026.12.09",
    release: "2025.06.18",
    url: "song/Never_Alone.html",
    image: "images/song/Hollow_FL.jpg",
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
    ]
  },

  {
    id: "just-a-little",
    title: "just a little",
    album: "Hollow",
    type: "Original Song",
    date: "2026.12.09",
    release: "2025.06.18",
    url: "song/just_a_little.html",
    image: "images/song/Hollow_SM.jpg",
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
    ]
  },

  {
    id: "fate",
    title: "宿命(FATE)",
    album: "Hollow",
    type: "Original Song",
    date: "2026.12.09",
    release: "2025.06.18",
    url: "song/FATE.html",
    image: "images/song/Hollow_IN.jpg",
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
    ]
  },

  {
    id: "CHK-CHK-BOOM",
    title: "CHK CHK BOOM",
    album: "ATE",
    type: null,
    date: null,
    release: "2024.07.19",
    url: "song/CHK-CHK-BOOM.html",
    image: "images/song/CHK-CHK-BOOM.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "jjam",
    title: "JJAM",
    album: "ATE",
    type: null,
    date: null,
    release: "2024.07.19",
    url: "song/JJAM.html",
    image: "images/song/JJAM.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "i-like-it",
    title: "I Like It",
    album: "ATE",
    type: null,
    date: null,
    release: "2024.07.19",
    url: "song/I Like It.html",
    image: "images/song/I Like It.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "Stray-Kids",
    title: "Stray Kids",
    album: "ATE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.19",
    url: "song/Stray-Kids.html",
    image: "images/albums/ATE.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "case-143",
    title: "CASE 143",
    album: "MAXIDENT",
    type: null,
    date: null,
    release: "2022.10.07",
    url: "song/CASE 143.html",
    image: "images/song/CASE143.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "group",
    duration: 192,
    members: [
      "bangchan",
      "leeknow",
      "changbin",
      "hyunjin",
      "han",
      "felix",
      "seungmin",
      "in"
    ]
  },

  {
    id: "maniac",
    title: "MANIAC",
    album: "ODDINARY",
    type: null,
    date: null,
    release: "2022.03.18",
    url: "song/MANIAC.html",
    image: "images/song/MANIAC.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "hall-of-fame",
    title: "Hall of fame",
    album: "5-STAR",
    type: null,
    date: null,
    release: "2023.06.02",
    url: "song/Hall of fame.html",
    image: "images/albums/5-STAR.jpg",
    karaoke: ["JOYSOUND"],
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
    ]
  },

  {
    id: "Hellevator",
    title: "Hellevator",
    album: "SKZ2020",
    type: null,
    date: null,
    release: "2018.01.12",
    url: "song/HELLEVATOR.html",
    image: "images/song/HELLEVATOR.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "District-9",
    title: "District 9",
    album: "SKZ2020",
    type: null,
    date: null,
    release: "2018.03.26",
    url: "song/District9.html",
    image: "images/albums/SKZ2020.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "Side-Effects",
    title: "Side Effects",
    album: "Clé 2 : Yellow Wood",
    type: null,
    date: null,
    release: "2019.06.19",
    url: "song/SideEffects.html",
    image: "images/albums/YellowWood.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "DoubleKnot",
    title: "Double Knot",
    album: "Clé : LEVANTER",
    type: null,
    date: null,
    release: "2019.12.11",
    url: "song/Double Knot.html",
    image: "images/albums/Double Knot.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "BackDoor",
    title: "Back Door",
    album: "IN LIFE",
    type: null,
    date: null,
    release: "2020.09.14",
    url: "song/BackDoor.html",
    image: "images/albums/IN LIFE.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "God'sMenu",
    title: "God's Menu",
    album: "GO LIVE",
    type: null,
    date: null,
    release: "2020.06.17",
    url: "song/God'sMenu.html",
    image: "images/song/God's Menu.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "SLASH",
    title: "SLASH",
    album: "SLASH",
    type: null,
    date: null,
    release: "2024.07.23",
    url: "song/SLASH.html",
    image: "images/song/SLASH.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "Thunderous",
    title: "Thunderous",
    album: "NOEASY",
    type: null,
    date: null,
    release: "2021.08.23",
    url: "song/Thunderous.html",
    image: "images/song/Thunderous.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "BLINDSPOT",
    title: "BLIND SPOT",
    album: "樂-STAR",
    type: null,
    date: null,
    release: "2023.11.10",
    url: "song/BLINDSPOT.html",
    image: "images/song/BLINDSPOT.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "LALALALA",
    title: "LALALALA",
    album: "樂-STAR",
    type: "Original Song",
    date: "2026.08.26",
    release: "2023.11.10",
    url: "song/LALALALA.html",
    image: "images/song/LALALALA.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "S-Class",
    title: "S-Class",
    album: "5-STAR",
    type: "Original Song",
    date: "2026.08.26",
    release: "2023.06.02",
    url: "song/S-Class.html",
    image: "images/song/S-Class.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "Social-Path",
    title: "Social Path",
    album: "ROCK-STAR",
    type: null,
    date: "2026.08.26",
    release: null,
    url: "song/Social-Path.html",
    image: "images/albums/Social-Path.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "TOPLINE",
    title: "TOPLINE",
    album: "5-STAR",
    type: null,
    date: "2026.08.26",
    release: null,
    url: "song/TOPLINE.html",
    image: "images/albums/5-STAR.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "MIROH",
    title: "MIROH",
    album: "Clé 1 : MIROH",
    type: null,
    date: "2026.08.29",
    release: null,
    url: "song/MIROH.html",
    image: "images/albums/Cle 1 MIROH.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "StarLost",
    title: "Star Lost",
    album: "NOEASY",
    type: "Original Song",
    date: "2026.09.06",
    release: null,
    url: "song/StarLost.html",
    image: "images/albums/NOEASY.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  },

  {
    id: "battle-ground",
    title: "Battle Ground",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2023.02.22",
    url: "song/Battle Ground.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND", "DAM"],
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
    ]
  }
];
