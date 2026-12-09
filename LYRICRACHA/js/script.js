"use strict";


/* ========================================
   曲データ
======================================== */

const songs = [

  // ===== SUIATSU =====
  {
    id: "SUIATSU",
    title: "SUIATSU",
    album: "SUIATSU",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.11.25",
    url: "song/SUIATSU.html",
    image: "images/song/SUIATSU_BC.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== THIS & THAT =====
  {
    title: "THIS & THAT",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/THIS&THAT.html",
    image: "images/song/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "After You",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/AfterYou.html",
    image: "images/albums/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "FARMING",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/FARMING.html",
    image: "images/albums/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "I DO",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/IDO.html",
    image: "images/albums/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "Way Out",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/WayOut.html",
    image: "images/albums/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "Back Then",
    album: "THIS & THAT",
    type: "Original Song",
    date: "2026.08.07",
    release: "2026.08.07",
    url: "song/BackThen.html",
    image: "images/albums/THISTHAT.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== SKZ-REPLAY 2026 Pt.1 =====
  {
    id: "Roman Empire",
    title: "Roman Empire",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.11.03",
    url: "song/Roman_Empire.html",
    image: "images/song/Roman_Empire.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Bang Chan",
    ]
  },

  {
    id: "LOVER",
    title: "LOVER",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.03.20",
    url: "song/LOVER.html",
    image: "images/song/LOVER.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Hyunjin"
    ]
  },

  {
    id: "Raining Stars",
    title: "Raining Stars",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.12.27",
    url: "song/raining stars.html",
    image: "images/song/raining_stars.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "HAN"
    ]
  },

  {
    id: "The Little Things",
    title: "The Little Things",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.03.07",
    url: "song/The_Little_Things.html",
    image: "images/song/The Little Things.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "I.N",
    ]
  },

  {
    id: "Goodbye",
    title: "Goodbye",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2025.07.06",
    url: "song/Goodbye.html",
    image: "images/song/GOODBYE.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Seungmin"
    ]
  },

  {
    id: "Still Here",
    title: "Still Here",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.01.28",
    url: "song/still here.html",
    image: "images/song/Still_Here.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Seungmin"
    ]
  },

  {
    id: "Into the Current",
    title: "Into the Current",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/into_the_Current.html",
    image: "images/song/Into_The_Current.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Seungmin"
    ]
  },

  {
    id: "MIC & BRUSH",
    title: "MIC & BRUSH",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/MIC_&_BRUSH.html",
    image: "images/song/MIC_BRUSH.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "HYUNJIN"
    ]
  },

  {
    id: "PERFUME",
    title: "PERFUME",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.05.02",
    url: "song/PERFUME.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Seungmin"
    ]
  },

  {
    id: "BABY",
    title: "BABY",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/BABY.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "BANG CHAN"
    ]
  },

  {
    id: "Don’t Say",
    title: "Don’t Say",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/Dont_Say.html",
    image: "images/song/Don't_Say.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "HAN"
    ]
  },

  {
    id: "My Name",
    title: "My Name",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/My_Name.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "CHANGBIN"
    ]
  },

  {
    id: "REV IT UP",
    title: "REV IT UP",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2026.08.01",
    url: "song/REV_IT_UP.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "FELIX"
    ]
  },

  {
    id: "Battle Ground",
    title: "Battle Ground",
    album: "SKZ-REPLAY 2026 Pt.1",
    type: "Original Song",
    date: "2026.11.10",
    release: "2023.02.22",
    url: "song/Battle Ground.html",
    image: "images/albums/SKZ-REPLAY1.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== RUN IT =====
  {
    title: "RUN IT",
    album: "RUN IT",
    type: "Original Song",
    date: "2026.06.24",
    release: "2026.06.24",
    url: "song/RUN IT.html",
    image: "images/song/RUN IT.jpg",
    karaoke: ["JOYSOUND"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== back to life =====
  {
    title: "back to life",
    album: "back to life",
    type: "Solo Song",
    date: "2026.06.29",
    release: "2026.06.11",
    url: "song/backtolife.html",
    image: "images/albums/back to life.jpg",
    karaoke: ["JOYSOUND"],
    category: "unit",
    members: [
      "HAN",
      "ハン"
    ]
  },

  // ===== STAY =====
  {
    title: "STAY",
    album: "STAY",
    type: "Original Song",
    date: "2026.07.09",
    release: "2026.03.25",
    url: "song/STAY.html",
    image: "images/albums/STAY.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== Endless Sun =====
  {
    title: "Endless Sun",
    album: "Endless Sun",
    type: "Original Song",
    date: "2026.07.10",
    release: "2026.03.13",
    url: "song/Endless_Sun.html",
    image: "images/song/Endless sun.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== Do It =====
  {
    title: "Do It",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/DoIt.html",
    image: "images/song/Do It.jpg",
    karaoke: ["JOYSOUND"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "DIVINE",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/DIVINE.html",
    image: "images/song/DIVINE.jpg",
    karaoke: [],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "Holiday",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/Holiday.html",
    image: "images/albums/album-Do It.jpg",
    karaoke: [],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "Photobook",
    album: "Do It",
    type: "Original Song",
    date: "2026.07.10",
    release: "2025.11.21",
    url: "song/Photobook.html",
    image: "images/albums/album-Do It.jpg",
    karaoke: [],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== Hollow =====
  {
    id: "Hollow",
    title: "Hollow",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2025.06.11",
    url: "song/Hollow.html",
    image: "images/albums/Hollow.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    id: "Parade",
    title: "Parade",
    album: "Parade",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/Parade.html",
    image: "images/song/Hollow_HAN.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    id: "Never_Alone",
    title: "Never Alone",
    album: "Parade",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/Never_Alone.html",
    image: "images/song/Hollow_FL.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    id: "just_a_little",
    title: "just a little",
    album: "Hollow",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/just_a_little.html",
    image: "images/song/Hollow_SM.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    id: "FATE",
    title: "宿命",
    album: "FATE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.23",
    url: "song/FATE.html",
    image: "images/song/Hollow_IN.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== ATE =====
  {
    id: "CHK-CHK-BOOM",
    title: "CHK CHK BOOM",
    album: "ATE",
    type: "Original Song",
    date: "2026.08.26",
    release: "2024.07.19",
    url: "song/CHK-CHK-BOOM.html",
    image: "images/song/CHK-CHK-BOOM.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "JJAM",
    album: "ATE",
    type: "Original Song",
    date: "2026.07.26",
    release: "2024.07.19",
    url: "song/JJAM.html",
    image: "images/song/JJAM.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "I Like It",
    album: "ATE",
    type: "Original Song",
    date: "2026.06.29",
    release: "2024.07.19",
    url: "song/I Like It.html",
    image: "images/song/I Like It.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
    ]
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== ROCK-STAR =====
  {
    id: "Social-Path",
    title: "Social Path",
    album: "Social Path",
    album: "ROCK-STAR",
    type: "Original Song",
    date: "2026.08.29",
    release: "2025.08.22",
    url: "song/Social-Path.html",
    image: "images/albums/Social-Path.jpg",
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
      "LISA"
    ]
  },

  // ===== 5-STAR =====
  {
    title: "Hall of fame",
    album: "5-STAR",
    type: "Original Song",
    date: "2026.08.25",
    release: "2023.06.02",
    url: "song/Hall of fame.html",
    image: "images/albums/5-STAR.jpg",
    karaoke: ["JOYSOUND"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
    ]
  },

  // ===== ODDINARY =====
  {
    title: "MANIAC",
    album: "ODDINARY",
    type: "Original Song",
    date: "2026.06.12",
    release: "2022.03.18",
    url: "song/MANIAC.html",
    image: "images/song/MANIAC.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  // ===== Clé 2 : Yellow Wood =====
  {
    id: "Side Effects",
    title: "Side Effects",
    album: "Clé 2 : Yellow Wood",
    type: "Original Song",
    date: "2026.08.25",
    release: "2019.06.19",
    url: "song/SideEffects.html",
    image: "images/albums/YellowWood.jpg",
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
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
    category: "latest",
    karaoke: ["JOYSOUND","DAM"],
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N",
    ]
  },

  // ===== SKZ2020 =====
  {
    title: "Hellevator",
    album: "Mixtape",
    album: "SKZ2020",
    type: "Original Song",
    date: "2026.08.25",
    release: "2018.01.12",
    url: "song/HELLEVATOR.html",
    image: "images/song/HELLEVATOR.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

  {
    title: "District 9",
    album: "I am NOT",
    album: "SKZ2020",
    type: "Original Song",
    date: "2026.08.24",
    release: "2018.08.26",
    url: "song/District9.html",
    image: "images/albums/SKZ2020.jpg",
    karaoke: ["JOYSOUND","DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  },

/* ========================================
  {
    title: "",
    album: "MAXIDENT",
    type: "Original Song",
    date: "2026.06.12",
    release: "2022.10.07",
    url: "song/CASE143.html",
    image: "images/song/CASE143.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  }

  {
    title: "CASE 143",
    album: "MAXIDENT",
    type: "Original Song",
    date: "2026.06.12",
    release: "2022.10.07",
    url: "song/CASE143.html",
    image: "images/song/CASE143.jpg",
    karaoke: ["JOYSOUND", "DAM"],
    category: "latest",
    members: [
      "Bang Chan",
      "Lee Know",
      "Changbin",
      "Hyunjin",
      "HAN",
      "Felix",
      "Seungmin",
      "I.N"
    ]
  }
======================================== */
];
    


/* ========================================
   アルバムデータ
======================================== */

const albums = [
  {
    title: "SUIATSU",
    year: "2026",
    image: "images/albums/SUIATSU.jpg",
    url: "albums/SUIATSU.html",
    available: true
  },

  {
    title: "THIS & THAT",
    year: "2026",
    image: "images/albums/THISTHAT.jpg",
    url: "albums/THISTHAT.html",
    available: true
  },

  {
    title: "SKZ-REPLAY 2026 Pt.1",
    year: "2026",
    image: "images/albums/SKZ-REPLAY1.jpg",
    url: "albums/SKZ-REPLAY1.html",
    available: true
  },

  {
    title: "RUN IT",
    year: "2026",
    image: "images/albums/RUN IT.jpg",
    url: "albums/RUN-IT.html",
    available: true
  },

  {
    title: "STAY",
    year: "2026",
    image: "images/albums/STAY.jpg",
    url: "albums/STAY.html",
    available: true
  },

  {
    title: "Endless Sun",
    year: "2026",
    image: "images/albums/Endless Sun.jpg",
    url: "albums/Endless-Sun.html",
    available: true
  },

  {
    title: "Do It (Remixes)",
    year: "2025",
    image: "images/albums/Do It(Remixes).jpg",
    url: "",
    available: false
  },

  {
    title: "Do It",
    year: "2025",
    image: "images/albums/album-Do It.jpg",
    url: "albums/Do It.html",
    available: true
  },

  {
    title: "KARMA",
    year: "2025",
    image: "images/albums/KARMA.png",
    url: "albums/KARMA.html",
    available: true
  },

  {
    title: "Hollow",
    year: "2025",
    image: "images/albums/Hollow.jpg",
    url: "albums/Hollow.html",
    available: true
  },

  {
    title: "Mixtape : dominATE",
    year: "2025",
    image: "images/albums/Mixtape dominATE.jpg",
    url: "",
    available: false
  },

  {
    title: "合 (HOP)",
    year: "2024",
    image: "images/albums/HOP.jpg",
    url: "",
    available: false
  },

  {
    title: "GIANT",
    year: "2024",
    image: "images/albums/GIANT.jpg",
    url: "",
    available: false
  },

  {
    title: "ATE",
    year: "2024",
    image: "images/albums/ATE.jpg",
    url: "",
    available: false
  },

  {
    title: "樂-STAR",
    year: "2023",
    image: "images/albums/ROCK-STAR.jpg",
    url: "",
    available: false
  },

  {
    title: "★★★★★ (5-STAR)",
    year: "2023",
    image: "images/albums/5-STAR.jpg",
    url: "albums/5-STAR.html",
    available: true
  },

  {
    title: "THE SOUND",
    year: "2023",
    image: "images/albums/THE SOUND.jpg",
    url: "",
    available: false
  },

  {
    title: "SKZ-REPLAY",
    year: "2022",
    image: "images/albums/SKZ-REPLAY.jpg",
    url: "",
    available: false
  },

  {
    title: "MAXIDENT",
    year: "2022",
    image: "images/albums/MAXIDENT.jpg",
    url: "",
    available: false
  },

  {
    title: "ODDINARY",
    year: "2022",
    image: "images/albums/ODDINARY.jpg",
    url: "",
    available: false
  },

  {
    title: "SKZ2021",
    year: "2021",
    image: "images/albums/SKZ2021.jpg",
    url: "",
    available: false
  },

  {
    title: "Christmas EveL",
    year: "2021",
    image: "images/albums/Christmas EveL.jpg",
    url: "",
    available: false
  },

  {
    title: "NOEASY",
    year: "2021",
    image: "images/albums/NOEASY.jpg",
    url: "",
    available: false
  },

  {
    title: "IN LIFE",
    year: "2020",
    image: "images/albums/IN LIFE.jpg",
    url: "",
    available: false
  },

  {
    title: "GO LIVE",
    year: "2020",
    image: "images/albums/GO LIVE.jpg",
    url: "",
    available: false
  },

  {
    title: "Clé : LEVANTER",
    year: "2019",
    image: "images/albums/Cle LEVANTER.jpg",
    url: "",
    available: false
  },

  {
    title: "Clé 2 : Yellow Wood",
    year: "2019",
    image: "images/albums/Clé2Yellow Wood.jpg",
    url: "",
    available: false
  },

  {
    title: "Clé 1 : MIROH",
    year: "2019",
    image: "images/albums/Cle 1 MIROH.jpg",
    url: "",
    available: false
  },

  {
    title: "I am YOU",
    year: "2018",
    image: "images/albums/I am YOU.jpg",
    url: "",
    available: false
  },

  {
    title: "I am WHO",
    year: "2018",
    image: "images/albums/I am WHO.jpg",
    url: "",
    available: false
  },

  {
    title: "I am NOT",
    year: "2018",
    image: "images/albums/I am NOT.jpg",
    url: "",
    available: false
  }
];

/* ========================================
   DOM取得
======================================== */

const menuButton =
  document.getElementById("menuButton");

const globalNav =
  document.getElementById("globalNav");

const songGrid =
  document.getElementById("songGrid");

const songSearch =
  document.getElementById("songSearch");

const filterButtons =
  document.querySelectorAll(
    ".filter-button"
  );

const resultCount =
  document.getElementById("resultCount");

const noResults =
  document.getElementById("noResults");

const albumRail =
  document.getElementById("albumRail");

const pointerGlow =
  document.getElementById("pointerGlow");

const pageTop =
  document.getElementById("pageTop");


/* ========================================
   起動画面
======================================== */

/* ========================================
   メニュー
======================================== */

function setupMenu() {
  const currentMenuButton =
    document.getElementById(
      "menuButton"
    );

  /*
    globalNavとaboutNavの
    どちらのIDにも対応
  */
  const currentGlobalNav =
    document.querySelector(
      "#globalNav, #aboutNav"
    );


  if (
    !currentMenuButton ||
    !currentGlobalNav
  ) {
    console.error(
      "メニュー要素が見つかりません",
      {
        menuButton:
          currentMenuButton,

        globalNav:
          currentGlobalNav
      }
    );

    return;
  }


  function closeMenu() {
    currentGlobalNav.classList.remove(
      "is-open"
    );

    currentMenuButton.classList.remove(
      "is-active"
    );

    currentMenuButton.setAttribute(
      "aria-expanded",
      "false"
    );

    document.body.classList.remove(
      "menu-open"
    );
  }


  function openOrCloseMenu(event) {
    event.preventDefault();
    event.stopPropagation();

    const isOpen =
      currentGlobalNav.classList.toggle(
        "is-open"
      );

    currentMenuButton.classList.toggle(
      "is-active",
      isOpen
    );

    currentMenuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    document.body.classList.toggle(
      "menu-open",
      isOpen
    );
  }


  currentMenuButton.addEventListener(
    "click",
    openOrCloseMenu
  );


  /*
    スマホのタップにも対応
  */
  currentMenuButton.addEventListener(
    "touchend",
    (event) => {
      /*
        clickも続けて発生する端末では
        click側だけを使用する
      */
      event.stopPropagation();
    },
    {
      passive: true
    }
  );


  currentGlobalNav
    .querySelectorAll("a")
    .forEach((link) => {
      link.addEventListener(
        "click",
        closeMenu
      );
    });


  document.addEventListener(
    "click",
    (event) => {
      const clickedMenu =
        currentGlobalNav.contains(
          event.target
        );

      const clickedButton =
        currentMenuButton.contains(
          event.target
        );

      if (
        !clickedMenu &&
        !clickedButton &&
        currentGlobalNav.classList.contains(
          "is-open"
        )
      ) {
        closeMenu();
      }
    }
  );


  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    }
  );
}

/* ========================================
   日付処理
======================================== */

function dateToNumber(dateText) {
  return Number(
    String(dateText ?? "")
      .replace(/\D/g, "")
  );
}


/* 曲のリリース日が新しい順 */
function getSortedSongs() {
  return [...songs].sort((a, b) => {
    const releaseDifference =
      dateToNumber(b.release) -
      dateToNumber(a.release);

    if (releaseDifference !== 0) {
      return releaseDifference;
    }

    const trackA =
      Number(a.track ?? 999);

    const trackB =
      Number(b.track ?? 999);

    return trackA - trackB;
  });
}


/* サイトへの投稿日が新しい順 */
function getSongsByUpdateDate() {
  return [...songs].sort((a, b) => {
    return (
      dateToNumber(b.date) -
      dateToNumber(a.date)
    );
  });
}


/* ========================================
   統計表示
======================================== */

function setTextContent(id, value) {
  const element =
    document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}


function updateStatistics() {
  const songsByUpdateDate =
    getSongsByUpdateDate();

  const latestDate =
    songsByUpdateDate[0]?.date ?? "----";

  setTextContent(
    "heroSongCount",
    String(songs.length).padStart(3, "0")
  );

  setTextContent(
    "totalSongCount",
    String(songs.length).padStart(2, "0")
  );

  setTextContent(
    "totalAlbumCount",
    String(albums.length).padStart(2, "0")
  );

  setTextContent(
    "lastUpdateDate",
    latestDate
  );
}


/* ========================================
   HTML安全化
======================================== */

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


/* ========================================
   タグ生成
======================================== */

function createTags(song) {
  const tags = [
    `<span class="data-tag">
      ${escapeHtml(song.type)}
    </span>`,

    `<span class="data-tag">
      ${escapeHtml(song.album)}
    </span>`
  ];

  const karaoke =
    Array.isArray(song.karaoke)
      ? song.karaoke
      : [];

  karaoke.forEach((service) => {
    tags.push(
      `<span class="data-tag karaoke">
        ${escapeHtml(service)}
      </span>`
    );
  });

  return tags.join("");
}


/* ========================================
   曲カード
======================================== */

function renderSongs(songList) {
  if (!songGrid) {
    return;
  }

  songGrid.innerHTML = "";

  /*
    この関数では並べ替えない。
    受け取った順番のままカードを作る。
  */

  if (resultCount) {
    resultCount.textContent =
      `${String(songList.length).padStart(
        2,
        "0"
      )} FILES`;
  }

  if (noResults) {
    noResults.hidden =
      songList.length !== 0;
  }

  songList.forEach((song, index) => {
    const card =
      document.createElement("a");

    card.className = "song-card";
    card.href = song.url;

    card.innerHTML = `
      <img
        class="song-image"
        src="${escapeHtml(song.image)}"
        alt="${escapeHtml(song.title)}"
        loading="lazy"
      >

      <div class="song-content">

        <span class="song-file-number">
          FILE-${String(index + 1).padStart(
            3,
            "0"
          )}
        </span>

        <div class="song-tags">
          ${createTags(song)}
        </div>

        <h3 class="song-title">
          ${escapeHtml(song.title)}
        </h3>

        <p class="song-meta">
          RELEASED /
          ${escapeHtml(song.release)}
        </p>

        <span class="song-open">
          OPEN FILE
          <span>→</span>
        </span>

      </div>
    `;

    songGrid.appendChild(card);
  });
}


/* ========================================
   検索・フィルター
======================================== */

let activeFilter = "all";


function normalizeText(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKC")
    .trim();
}


/* 配列をランダムに並べ替える */
function shuffleSongs(songList) {
  const shuffled = [...songList];

  for (
    let i = shuffled.length - 1;
    i > 0;
    i--
  ) {
    const randomIndex =
      Math.floor(
        Math.random() * (i + 1)
      );

    [
      shuffled[i],
      shuffled[randomIndex]
    ] = [
      shuffled[randomIndex],
      shuffled[i]
    ];
  }

  return shuffled;
}


/* 曲を検索・絞り込み */
function filterSongs() {
  const keyword =
    normalizeText(
      songSearch?.value ?? ""
    );

  /*
    ALLの基本順は、投稿日ではなく
    曲のリリース日が新しい順。
  */
  let filtered =
    getSortedSongs().filter((song) => {
      const members =
        Array.isArray(song.members)
          ? song.members
          : [];

      const karaoke =
        Array.isArray(song.karaoke)
          ? song.karaoke
          : [];

      const searchableText =
        normalizeText([
          song.title,
          song.album,
          song.type,
          song.category,
          song.date,
          song.release,
          ...members,
          ...karaoke
        ].join(" "));

      const matchesKeyword =
        searchableText.includes(keyword);

      if (!matchesKeyword) {
        return false;
      }

      /*
        ALLとRANDOMは
        すべての曲が対象。
      */
      if (
        activeFilter === "all" ||
        activeFilter === "random"
      ) {
        return true;
      }

      /*
        JOYSOUND対応曲。
      */
      if (
        activeFilter === "joysound"
      ) {
        return karaoke.some(
          (service) => {
            return (
              normalizeText(service) ===
              "joysound"
            );
          }
        );
      }

      /*
        DAM対応曲。
      */
      if (activeFilter === "dam") {
        return karaoke.some(
          (service) => {
            return (
              normalizeText(service) ===
              "dam"
            );
          }
        );
      }

      /*
        ユニット・ソロ曲。
      */
      if (activeFilter === "unit") {
        const category =
          normalizeText(song.category);

        const type =
          normalizeText(song.type);

        return (
          category === "unit" ||
          type.includes("unit") ||
          type.includes("solo")
        );
      }

      return true;
    });

  /*
    RANDOMを押した場合だけ、
    リリース日順をシャッフルする。
  */
  if (activeFilter === "random") {
    filtered =
      shuffleSongs(filtered);
  }

  renderSongs(filtered);
}


/* 検索欄 */
songSearch?.addEventListener(
  "input",
  filterSongs
);


/* フィルターボタン */
filterButtons.forEach((button) => {
  button.addEventListener(
    "click",
    () => {
      filterButtons.forEach((item) => {
        item.classList.remove(
          "active"
        );
      });

      button.classList.add(
        "active"
      );

      activeFilter =
        button.dataset.filter ?? "all";

      filterSongs();
    }
  );
});


/* ========================================
   最新曲スライダー
======================================== */

/*
  リリース日の新しい曲から
  最大6曲を表示する。
*/
const latestSongs =
  getSortedSongs().slice(0, 6);

let latestIndex = 0;

const latestCard =
  document.getElementById(
    "latestCard"
  );

const latestImage =
  document.getElementById(
    "latestImage"
  );

const latestTitle =
  document.getElementById(
    "latestTitle"
  );

const latestAlbum =
  document.getElementById(
    "latestAlbum"
  );

const latestDate =
  document.getElementById(
    "latestDate"
  );

const latestTags =
  document.getElementById(
    "latestTags"
  );

const latestLink =
  document.getElementById(
    "latestLink"
  );

const latestCurrent =
  document.getElementById(
    "latestCurrent"
  );

const latestTotal =
  document.getElementById(
    "latestTotal"
  );

const latestFileNumber =
  document.getElementById(
    "latestFileNumber"
  );

const latestPrev =
  document.getElementById(
    "latestPrev"
  );

const latestNext =
  document.getElementById(
    "latestNext"
  );


function updateLatestCard() {
  if (
    latestSongs.length === 0 ||
    !latestCard
  ) {
    return;
  }

  const song =
    latestSongs[latestIndex];

  latestCard.classList.add(
    "is-switching"
  );

  window.setTimeout(() => {
    if (latestImage) {
      latestImage.src =
        song.image;

      latestImage.alt =
        song.title;
    }

    if (latestTitle) {
      latestTitle.textContent =
        song.title;
    }

    if (latestAlbum) {
      latestAlbum.textContent =
        song.album;
    }

    /*
      投稿日ではなく
      曲のリリース日を表示する。
    */
    if (latestDate) {
      latestDate.textContent =
        song.release;
    }

    if (latestTags) {
      latestTags.innerHTML =
        createTags(song);
    }

    if (latestLink) {
      latestLink.href =
        song.url;
    }

    if (latestCurrent) {
      latestCurrent.textContent =
        String(latestIndex + 1)
          .padStart(2, "0");
    }

    if (latestTotal) {
      latestTotal.textContent =
        String(latestSongs.length)
          .padStart(2, "0");
    }

    if (latestFileNumber) {
      latestFileNumber.textContent =
        `FILE NO. ${
          String(latestIndex + 1)
            .padStart(3, "0")
        }`;
    }

    latestCard.classList.remove(
      "is-switching"
    );
  }, 280);
}


latestPrev?.addEventListener(
  "click",
  () => {
    if (latestSongs.length === 0) {
      return;
    }

    latestIndex =
      (
        latestIndex -
        1 +
        latestSongs.length
      ) % latestSongs.length;

    updateLatestCard();
  }
);


latestNext?.addEventListener(
  "click",
  () => {
    if (latestSongs.length === 0) {
      return;
    }

    latestIndex =
      (
        latestIndex +
        1
      ) % latestSongs.length;

    updateLatestCard();
  }
);


/* ========================================
   アルバム
======================================== */

function renderAlbums() {
  if (!albumRail) {
    return;
  }

  albumRail.innerHTML = "";

  /*
    albums配列に書いた順番を
    そのまま最新順として表示する。
  */
  albums.forEach((album, index) => {

    /*
      availableがtrueで、
      URLも設定されている場合だけ開ける。
    */
    const isAvailable =
      album.available === true &&
      Boolean(album.url);


    /*
      完成済みはリンク、
      未完成はクリックできないarticleにする。
    */
    const card =
      document.createElement(
        isAvailable
          ? "a"
          : "article"
      );


    card.className =
      "album-card";


    /*
      完成済みの場合だけURLを設定。
    */
    if (isAvailable) {
      card.href =
        album.url;

    } else {
      card.classList.add(
        "is-coming-soon"
      );

      card.setAttribute(
        "aria-disabled",
        "true"
      );
    }


    card.innerHTML = `
      <div class="album-image-wrap">

        <span class="album-number">
          ARCHIVE-${String(
            index + 1
          ).padStart(2, "0")}
        </span>

        <img
          src="${escapeHtml(album.image)}"
          alt="${escapeHtml(album.title)}"
          loading="lazy"
        >

        ${
          isAvailable
            ? ""
            : `
              <div class="album-coming-overlay">
                <span>
                  FILE LOCKED
                </span>

                <strong>
                  COMING SOON
                </strong>
              </div>
            `
        }

      </div>


      <h3>
        ${escapeHtml(album.title)}
      </h3>


      <p>
        ${escapeHtml(album.year)}
      </p>


      <span class="album-card-status">
        ${
          isAvailable
            ? "OPEN ARCHIVE"
            : "ARCHIVE LOCKED"
        }
      </span>
    `;


    albumRail.appendChild(
      card
    );
  });
}


/* ========================================
   アルバムスライダー
======================================== */

const albumPrev =
  document.getElementById(
    "albumPrev"
  );

const albumNext =
  document.getElementById(
    "albumNext"
  );


albumPrev?.addEventListener(
  "click",
  () => {
    albumRail?.scrollBy({
      left: -300,
      behavior: "smooth"
    });
  }
);


albumNext?.addEventListener(
  "click",
  () => {
    albumRail?.scrollBy({
      left: 300,
      behavior: "smooth"
    });
  }
);

/* ========================================
   ランダム曲へ移動するボタン
======================================== */

const randomSongButton =
  document.getElementById(
    "randomSongButton"
  );


randomSongButton?.addEventListener(
  "click",
  () => {
    if (songs.length === 0) {
      return;
    }

    const randomIndex =
      Math.floor(
        Math.random() *
        songs.length
      );

    const randomSong =
      songs[randomIndex];

    window.location.href =
      randomSong.url;
  }
);


/* ========================================
   スクロール表示
======================================== */

function activateRevealAnimation() {
  const revealItems =
    document.querySelectorAll(
      ".reveal"
    );

  /*
    IntersectionObserverが
    使用できない環境では即表示する。
  */
  if (
    !(
      "IntersectionObserver" in
      window
    )
  ) {
    revealItems.forEach((item) => {
      item.classList.add(
        "is-visible"
      );
    });

    return;
  }

  const observer =
    new IntersectionObserver(
      (
        entries,
        currentObserver
      ) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add(
            "is-visible"
          );

          currentObserver.unobserve(
            entry.target
          );
        });
      },
      {
        threshold: 0.13
      }
    );

  revealItems.forEach((item) => {
    observer.observe(item);
  });
}


/* ========================================
   ポインター発光
======================================== */

window.addEventListener(
  "pointermove",
  (event) => {
    if (!pointerGlow) {
      return;
    }

    pointerGlow.style.left =
      `${event.clientX}px`;

    pointerGlow.style.top =
      `${event.clientY}px`;
  }
);


/* ========================================
   ページトップ
======================================== */

window.addEventListener(
  "scroll",
  () => {
    if (!pageTop) {
      return;
    }

    pageTop.classList.toggle(
      "is-visible",
      window.scrollY > 700
    );
  }
);


pageTop?.addEventListener(
  "click",
  () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
);


/* ========================================
   初期化
======================================== */

function init() {
  setupMenu();

  updateStatistics();
  filterSongs();
  renderAlbums();
  updateLatestCard();
  activateRevealAnimation();
}

/*
  JSが先に読み込まれても、
  HTMLの後に読み込まれても動かす
*/
if (
  document.readyState ===
  "loading"
) {
  document.addEventListener(
    "DOMContentLoaded",
    init,
    {
      once: true
    }
  );

} else {
  init();
}


/* SUIATSU EDITION: scroll-driven water current.
   The original archive/search/navigation code above is untouched.
   Scroll displacement is applied immediately, so reversing direction
   reverses the bubbles on that same frame. Idle bubbles float gently.
   At the bottom, no new bubbles spawn and all existing bubbles exit. */
(function initSuiatsuDive() {
  const layer = document.getElementById('oceanBubbles');
  if (!layer) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bubbles = [];
  const count = 38;
  let seed = 1717;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const height = () => window.innerHeight;
  const edge = 95;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const node = document.createElement('span');
    const rainbow = i % 10 === 0;
    node.className = 'ocean-bubble' + (rainbow ? ' iridescent' : '');
    const size = rainbow ? 28 + random() * 31 : 7 + random() * 26;
    node.style.width = size + 'px';
    node.style.height = size + 'px';
    node.style.left = (3 + random() * 91) + '%';
    node.style.opacity = String(.28 + random() * .4);
    fragment.appendChild(node);
    bubbles.push({node, y: random() * height(), drift: (random() - .5) * 70,
      speed: .7 + random() * .6, phase: random() * 6.28, active: true});
  }
  layer.appendChild(fragment);

  let lastScroll = window.scrollY;
  let lastFrame = 0;
  let lastMovement = 0;
  let draining = false;
  let pendingScroll = 0;
  let direction = 0;

  // Store the actual scroll displacement. Never smooth a previous direction
  // across a reversal, which caused the unnatural 'still rising' effect.
  function onScroll() {
    const next = window.scrollY;
    const delta = next - lastScroll;
    lastScroll = next;
    pendingScroll += delta;
    if (Math.abs(delta) > .1) {
      direction = Math.sign(delta);
      lastMovement = performance.now();
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  function show(b) { b.active = true; b.node.classList.remove('is-drained'); }
  function hide(b) { b.active = false; b.node.classList.add('is-drained'); }

  function tick(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, .05) : 0;
    lastFrame = time;
    const max = Math.max(0, document.documentElement.scrollHeight - height());
    const scroll = window.scrollY;
    const bottom = max > 0 && scroll >= max - 3;
    const depth = max ? Math.min(1, scroll / max) : 0;
    document.documentElement.style.setProperty('--depth', depth.toFixed(4));

    // Read current position too, to handle browser scroll restoration and
    // programmatic scrolling even if the scroll event has not fired yet.
    if (scroll !== lastScroll) {
      const delta = scroll - lastScroll;
      pendingScroll += delta;
      direction = Math.sign(delta);
      lastScroll = scroll;
      lastMovement = time;
    }
    const delta = pendingScroll;
    pendingScroll = 0;

    // Bottom is a one-way drain until the user scrolls upward again.
    // It remains active even after the scroll event stops firing.
    if (bottom && direction >= 0) draining = true;
    if (!bottom || delta < -.1) draining = false;

    if (!motion.matches) {
      for (const b of bubbles) {
        if (!b.active) {
          if (!draining) {
            // On upward scroll bubbles enter from above, not from below.
            b.y = delta < 0 ? -edge - random() * 90 : height() + random() * 100;
            show(b);
          } else continue;
        }
        if (draining) {
          // All bubbles must eventually leave the top; none respawn.
          b.y -= (135 + Math.max(0, delta) * 2) * b.speed * dt;
        } else if (Math.abs(delta) > .1) {
          // Downscroll -> up; upscroll -> down, immediately.
          b.y -= delta * 1.15 * b.speed;
        } else {
          // Resting water: gentle buoyancy, no direction inertia.
          b.y -= 13 * b.speed * dt;
        }
        if (b.y < -edge || b.y > height() + edge) {
          if (draining) { hide(b); continue; }
          // No popping: recycle outside the opposite screen edge.
          b.y = delta < -.1 ? -edge - random() * 110 : height() + edge + random() * 110;
        }
        const sway = Math.sin(time * .00045 + b.phase) * 9;
        b.node.style.transform = `translate3d(${sway + b.drift}px, ${b.y}px, 0)`;
      }
    } else {
      // Accessibility: static bubbles, no motion.
      for (const b of bubbles) {
        b.node.style.transform = `translate3d(${b.drift}px, ${b.y}px, 0)`;
      }
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => {
    lastFrame = 0;
    lastScroll = window.scrollY;
    pendingScroll = 0;
  });
  requestAnimationFrame(tick);
})();


