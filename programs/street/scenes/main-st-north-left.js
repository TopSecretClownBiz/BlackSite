// SCENE FILE: Main St North Left.
// Boxes are [x, y, width, height] on the 320x200 picture. You can edit names and "say" lines.
// Keep each text on one line, between one pair of quote marks.

window.SCENES = window.SCENES || {};

window.SCENES["main-st-north-left"] = {
  name: "Main St North Left",
  art: "main-st-north-left.png",
  palette: ["#14101a","#3d2159","#8a45b8","#1f3a8a","#3b6fd8","#8ec5f0","#1f6b45","#2e9e6a","#a8d65a","#f7d23a","#f08a2c","#d63a2f","#84492c","#e0b98a","#fff1d0","#8f8a99"],

  // Things you can click
  clickable: [

  ],

  // Things that glow. A round one ("ellipse") is a pool of lamplight; the rest are neon and lit objects.
  glow: [
    { id: 1, name: "Music Store sign light 1", box: [49,  58,  55,  46], shape: "ellipse" },
    { id: 2, name: "Music Store sign light 2", box: [91,  58,  55,  46], shape: "ellipse" },
    { id: 3, name: "Music Store sign light 3", box: [134,  58,  55,  46], shape: "ellipse" },
    { id: 4, name: "Army Surplus sign light 1", box: [200,  -3,  48,  90], shape: "ellipse" },
    { id: 5, name: "Army Surplus sign light 2", box: [236,  -3,  48,  90], shape: "ellipse" },
    { id: 6, name: "Army Surplus sign light 3", box: [273,  -3,  48,  90], shape: "ellipse" },
    { id: 7, name: "Neon guitar", box: [65,  6,  80,  56], shape: "poly", points: [[65, 9],  [65, 14],  [68, 18],  [75, 23],  [81, 22],  [102, 36],  [99, 38],  [97, 41],  [97, 47],  [101, 50],  [102, 48],  [107, 49],  [107, 50],  [111, 53],  [114, 58],  [116, 57],  [120, 60],  [131, 61],  [134, 58],  [138, 57],  [142, 52],  [144, 47],  [144, 37],  [138, 31],  [127, 27],  [121, 22],  [116, 20],  [110, 21],  [109, 27],  [88, 15],  [84, 8],  [79, 6],  [69, 6]] }
  ],

  // Lamps and other props (not clickable)
  props: [
    {
      name: "Music Store sign lamp 1",
      box: [70,  60,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    },
    {
      name: "Music Store sign lamp 2",
      box: [113,  60,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    },
    {
      name: "Music Store sign lamp 3",
      box: [156,  60,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    },
    {
      name: "Army Surplus sign lamp 1",
      box: [217,  7,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    },
    {
      name: "Army Surplus sign lamp 2",
      box: [254,  7,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    },
    {
      name: "Army Surplus sign lamp 3",
      box: [291,  7,  13,  9],
      sprite: {
        emit: "Y", emitWhen: "lit",   // the bulb (Y) only shines when the power is on after dark
        legend: {"K": "#14101a", "G": "#2e9e6a", "L": "#a8d65a", "Y": "#f7d23a"},
        rows: [
          ".....KKK.....",
          ".....KGK.....",
          "...KKKGKKK...",
          "..KGGGGGGGK..",
          ".KGLLGGGGGGK.",
          ".KGGGGGGGGGK.",
          "KKKKKKKKKKKKK",
          "..KYYYYYYYK..",
          "...KYYYYYK..."
        ]
      }
    }
  ]
};

// The picture itself, packed into text so this one file is all the viewer needs. Do not edit below this line.
window.SCENES["main-st-north-left"].artData = "data:image/png;base64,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";
