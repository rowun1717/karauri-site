"use strict";

// ライブセトリデータ
const liveSetlists = [
  {
    id: "runit-seoul-day1",
    tourId: "seoul-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.07.25",
    year: 2026,
    venue: "KSPO DOME",
    city: "SEOUL",
    country: "korea",
    countryLabel: "KOREA",
    note: "KSPO DOME公演1日目のセットリストです。",
    songs: [
      {
        title: "VCR",
        type: "vcr"
      },
      {
        title: "Hall Of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I Am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "Ment"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God's Menu",
        type: "vcr"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "Slash",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "ment"
      },
      {
        title: "In My Head",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "vcr"
      },
      {
        title: "BLEEP",
        type: "main"
      },
      {
        title: "Do It",
        type: "main"
      },
      {
        title: "LALALALA",
        type: "main"
      },
      {
        title: "CEREMONY",
        type: "ment"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "ment"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "ment"
      },
      {
        title: "TOPLINE",
        type: "encore"
      },
      {
        title: "Star Lost",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-seoul-day2",
    tourId: "seoul-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.07.26",
    year: 2026,
    venue: "KSPO DOME",
    city: "SEOUL",
    country: "korea",
    countryLabel: "KOREA",
    note: "KSPO DOME公演2日目のセットリストです。",
    songs: [
      {
        title: "VCR",
        type: "vcr"
      },
      {
        title: "Hall Of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I Am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "Ment"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God’s Menu",
        type: "vcr"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "Slash",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "ment"
      },
      {
        title: "In My Head",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "vcr"
      },
      {
        title: "BLEEP",
        type: "main"
      },
      {
        title: "Do It",
        type: "main"
      },
      {
        title: "LALALALA",
        type: "main"
      },
      {
        title: "CEREMONY",
        type: "ment"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "ment"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "ment"
      },
      {
        title: "DO IT",
        type: "encore"
      },
      {
        title: "Side Effects",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-seoul-day3",
    tourId: "seoul-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 3",
    type: "LIVE",
    date: "2026.07.29",
    year: 2026,
    venue: "KSPO DOME",
    city: "SEOUL",
    country: "korea",
    countryLabel: "KOREA",
    note: "KSPO DOME公演3日目のセットリストです。",
    songs: [
      {
        title: "VCR",
        type: "vcr"
      },
      {
        title: "Hall Of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I Am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "Ment"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God’s Menu",
        type: "vcr"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "Slash",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "ment"
      },
      {
        title: "In My Head",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "vcr"
      },
      {
        title: "BLEEP",
        type: "main"
      },
      {
        title: "Do It",
        type: "main"
      },
      {
        title: "LALALALA",
        type: "main"
      },
      {
        title: "CEREMONY",
        type: "ment"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "ment"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "ment"
      },
      {
        title: "TA",
        type: "encore"
      },
      {
        title: "Haven",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-seoul-day4",
    tourId: "seoul-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 4",
    type: "LIVE",
    date: "2026.08.01",
    year: 2026,
    venue: "KSPO DOME",
    city: "SEOUL",
    country: "korea",
    countryLabel: "KOREA",
    note: "KSPO DOME公演4日目のセットリストです。",
    songs: [
      {
        title: "VCR",
        type: "vcr"
      },
      {
        title: "Hall Of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I Am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "Ment"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God’s Menu",
        type: "vcr"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "Slash",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "ment"
      },
      {
        title: "In My Head",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "vcr"
      },
      {
        title: "BLEEP",
        type: "main"
      },
      {
        title: "Do It",
        type: "main"
      },
      {
        title: "LALALALA",
        type: "main"
      },
      {
        title: "CEREMONY",
        type: "ment"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "ment"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "ment"
      },
      {
        title: "I Like It",
        type: "encore"
      },
      {
        title: "0801",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-seoul-day5",
    tourId: "seoul-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 5",
    type: "LIVE",
    date: "2026.08.02",
    year: 2026,
    venue: "KSPO DOME",
    city: "SEOUL",
    country: "korea",
    countryLabel: "KOREA",
    note: "KSPO DOME公演5日目のセットリストです。",
    songs: [
      {
        title: "VCR",
        type: "vcr"
      },
      {
        title: "Hall Of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I Am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "Ment"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God’s Menu",
        type: "vcr"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "Slash",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "ment"
      },
      {
        title: "In My Head",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "vcr"
      },
      {
        title: "BLEEP",
        type: "main"
      },
      {
        title: "Do It",
        type: "main"
      },
      {
        title: "LALALALA",
        type: "main"
      },
      {
        title: "CEREMONY",
        type: "ment"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "ment"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "ment"
      },
      {
        title: "Side Effects",
        type: "encore"
      },
      {
        title: "Haveb",
        type: "encore"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Boxer",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-tokyo-day1",
    tourId: "tokyou-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.08.29",
    year: 2026,
    venue: "MUFGスタジアム",
    city: "TOKYO",
    country: "japan",
    countryLabel: "JAPAN",
    note: "MUFGスタジアム公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "After You",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "TOPLINE",
        type: "encore"
      },
      {
        title: "Star Lost",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-tokyo-day2",
    tourId: "tokyou-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.08.30",
    year: 2026,
    venue: "MUFGスタジアム",
    city: "TOKYO",
    country: "japan",
    countryLabel: "JAPAN",
    note: "MUFGスタジアム公演2日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "宿命",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Side Effects",
        version: "Remix.",
        type: "encore"
      },
      {
        title: "Haven",
        type: "encore"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Boxer",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-nagoya-day1",
    tourId: "nagoya-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.09.05",
    year: 2026,
    venue: "バンテリンドーム ナゴヤ",
    city: "NAGOYA",
    country: "japan",
    countryLabel: "JAPAN",
    note: "バンテリンドーム ナゴヤ公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "ALL IN",
        type: "encore"
      },
      {
        title: "FAM",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-nagoya-day2",
    tourId: "nagoya-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.09.06",
    year: 2026,
    venue: "バンテリンドーム ナゴヤ",
    city: "NAGOYA",
    country: "japan",
    countryLabel: "JAPAN",
    note: "バンテリンドーム ナゴヤ公演2日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "宿命",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Side Effects",
        version: "Remix",
        type: "encore"
      },
      {
        title: "Haven",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-osaka-day1",
    tourId: "osaka-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.09.19",
    year: 2026,
    venue: "京セラドーム大阪",
    city: "OSAKA",
    country: "japan",
    countryLabel: "JAPAN",
    note: "京セラドーム大阪 公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "My Pace",
        type: "encore"
      },
      {
        title: "FAM",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-osaka-day2",
    tourId: "osaka-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.09.20",
    year: 2026,
    venue: "京セラドーム大阪",
    city: "OSAKA",
    country: "japan",
    countryLabel: "JAPAN",
    note: "京セラドーム大阪 公演2日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "remix",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "宿命",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Side Effects",
        type: "encore"
      },
      {
        title: "Star Lost",
        type: "encore"
      },
      {
        title: "Haven",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-mexico-day1",
    tourId: "mexico-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.09.25",
    year: 2026,
    venue: "Estadio GNP Seguros",
    city: "MEXICO",
    country: "mexico",
    countryLabel: "MEXICO",
    note: "Estadio GNP Seguros 公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        version: "Extended outro",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Charmer",
        type: "encore"
      },
      {
        title: "FAM",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-mexico-day2",
    tourId: "mexico-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.09.26",
    year: 2026,
    venue: "Estadio GNP Seguros",
    city: "MEXICO",
    country: "mexico",
    countryLabel: "MEXICO",
    note: "Estadio GNP Seguros 公演2日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        version: "Extended outro",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Charmer",
        type: "encore"
      },
      {
        title: "FAM",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-fukuoka-day1",
    tourId: "fukuoka-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.10.24",
    year: 2026,
    venue: "みずほPayPayドーム福岡",
    city: "FUKUOKA",
    country: "japan",
    countryLabel: "JAPAN",
    note: "みずほPayPayドーム福岡 公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "God's Menu",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        version: "Extended outro",
        type: "main"
      },
      {
        title: "THIS & THAT",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Charmer",
        type: "encore"
      },
      {
        title: "FAM",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-tokyo2-day1",
    tourId: "tokyo2-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 1",
    type: "LIVE",
    date: "2026.11.06",
    year: 2026,
    venue: "東京ドーム",
    city: "TOKYO",
    country: "japan",
    countryLabel: "JAPAN",
    note: "東京ドーム 公演1日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God's Menu",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "Lonely Night",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "SUIATSU",
        version: "Band ver.",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "TOPLINE",
        type: "encore"
      },
      {
        title: "I Like It",
        type: "encore"
      }
    ]
  },
  {
    id: "runit-tokyo2-day2",
    tourId: "tokyo2-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 2",
    type: "LIVE",
    date: "2026.11.07",
    year: 2026,
    venue: "東京ドーム",
    city: "TOKYO",
    country: "japan",
    countryLabel: "JAPAN",
    note: "東京ドーム 公演2日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God's Menu",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "Lonely Night",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "SUIATSU",
        version: "Band ver.",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Charmer",
        type: "W encore"
      },
      {
        title: "Chk Chk Boom",
        version: "Festival ver.",
        type: "W encore"
      }
    ]
  },
  {
    id: "runit-tokyo2-day3",
    tourId: "tokyo2-runit",
    tour: "Stray Kids World Tour 〈RUN IT〉",
    day: "DAY 3",
    type: "LIVE",
    date: "2026.11.08",
    year: 2026,
    venue: "東京ドーム",
    city: "TOKYO",
    country: "japan",
    countryLabel: "JAPAN",
    note: "東京ドーム 公演3日目のセットリストです。",
    songs: [
      {
        title: "Hall of Fame",
        type: "main"
      },
      {
        title: "Hellevator",
        type: "main"
      },
      {
        title: "District 9",
        type: "main"
      },
      {
        title: "Miroh + Levanter + I am You Medley",
        type: "main"
      },
      {
        title: "Side Effects",
        type: "main"
      },
      {
        title: "Double Knot",
        type: "main"
      },
      {
        title: "Back Door",
        type: "main"
      },
      {
        title: "MANIAC",
        type: "main"
      },
      {
        title: "God's Menu",
        type: "main"
      },
      {
        title: "CREED",
        type: "main"
      },
      {
        title: "SLASH",
        type: "main"
      },
      {
        title: "DIVINE",
        type: "main"
      },
      {
        title: "Thunderous",
        type: "main"
      },
      {
        title: "just a little",
        type: "main"
      },
      {
        title: "Lonely Night",
        type: "main"
      },
      {
        title: "I Do",
        type: "main"
      },
      {
        title: "Blind Spot",
        type: "main"
      },
      {
        title: "SUIATSU",
        version: "Band ver.",
        type: "main"
      },
      {
        title: "Do It",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "LALALALA",
        version: "Festival ver.",
        type: "main"
      },
      {
        title: "CEREMONY",
        version: "Hip Hip ver.",
        type: "main"
      },
      {
        title: "Chk Chk Boom",
        version: "Japanese ver.",
        type: "main"
      },
      {
        title: "S-Class",
        type: "main"
      },
      {
        title: "RUN IT",
        type: "encore"
      },
      {
        title: "Stray Kids",
        type: "encore"
      },
      {
        title: "Phoenix",
        type: "encore"
      },
      {
        title: "CASE 143",
        version: "Japanese ver.",
        type: "encore"
      },
      {
        title: "FATE",
        type: "encore"
      },
      {
        title: "Social Path",
        type: "encore"
      },
      {
        title: "MIROH",
        type: "encore"
      },
      {
        title: "Christmas EveL",
        version: "Festival ver.",
        type: "W encore"
      },
      {
        title: "FAM",
        type: "W encore"
      }
    ]
  }
];
