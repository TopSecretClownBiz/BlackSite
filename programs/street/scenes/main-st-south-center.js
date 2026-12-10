// SCENE FILE: Main St South Center.
// Boxes are [x, y, width, height] on the 320x200 picture. You can edit names and "say" lines.
// Keep each text on one line, between one pair of quote marks.

window.SCENES = window.SCENES || {};

window.SCENES["main-st-south-center"] = {
  name: "Main St South Center",
  art: "main-st-south-center.png",
  palette: ["#14101a","#3d2159","#8a45b8","#1f3a8a","#3b6fd8","#8ec5f0","#1f6b45","#2e9e6a","#a8d65a","#f7d23a","#f08a2c","#d63a2f","#84492c","#e0b98a","#fff1d0","#8f8a99"],

  // Things you can click
  clickable: [
  ],

  // Things that glow. "ellipse" = a pool of lamplight, "poly" = any-angle shape (a list of points), the rest are rectangles.
  glow: [
    {"id":1,"name":"Toy Store sign light 1","box":[-2,60,39,52],"shape":"ellipse"},
    {"id":2,"name":"Toy Store sign light 2","box":[28,66,39,52],"shape":"ellipse"},
    {"id":3,"name":"Barber Shop sign light 1","box":[63,82,43,34],"shape":"ellipse"},
    {"id":4,"name":"Video Store sign light 1","box":[214,80,46,28],"shape":"ellipse"},
    {"id":5,"name":"Barber pole","box":[65,105,9,32]},
    {"id":6,"name":"Cafe Sign","box":[258,69,61,40],"shape":"poly","points":[[318,69],[318,95],[258,108],[258,93]]}
  ],

  // Lamps and other props (not clickable)
  props: [
    {
      "name": "Toy Store sign lamp 1",
      "box": [
        11,
        64,
        13,
        9
      ],
      "sprite": {
        "emit": "Y",
        "emitWhen": "lit",
        "legend": {
          "K": "#14101a",
          "G": "#2e9e6a",
          "L": "#a8d65a",
          "Y": "#f7d23a"
        },
        "rows": [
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
      "name": "Toy Store sign lamp 2",
      "box": [
        41,
        68,
        13,
        9
      ],
      "sprite": {
        "emit": "Y",
        "emitWhen": "lit",
        "legend": {
          "K": "#14101a",
          "G": "#2e9e6a",
          "L": "#a8d65a",
          "Y": "#f7d23a"
        },
        "rows": [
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
      "name": "Barber Shop sign lamp 1",
      "box": [
        78,
        82,
        13,
        9
      ],
      "sprite": {
        "emit": "Y",
        "emitWhen": "lit",
        "legend": {
          "K": "#14101a",
          "G": "#2e9e6a",
          "L": "#a8d65a",
          "Y": "#f7d23a"
        },
        "rows": [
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
      "name": "Video Store sign lamp 1",
      "box": [
        230,
        78,
        13,
        9
      ],
      "sprite": {
        "emit": "Y",
        "emitWhen": "lit",
        "legend": {
          "K": "#14101a",
          "G": "#2e9e6a",
          "L": "#a8d65a",
          "Y": "#f7d23a"
        },
        "rows": [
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
window.SCENES["main-st-south-center"].artData = "data:image/png;base64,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";
