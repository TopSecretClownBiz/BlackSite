// SCENE FILE: Main St South Left.
// Boxes are [x, y, width, height] on the 320x200 picture. You can edit names and "say" lines.
// Keep each text on one line, between one pair of quote marks.

window.SCENES = window.SCENES || {};

window.SCENES["main-st-south-left"] = {
  name: "Main St South Left",
  art: "main-st-south-left.png",
  palette: ["#14101a","#3d2159","#8a45b8","#1f3a8a","#3b6fd8","#8ec5f0","#1f6b45","#2e9e6a","#a8d65a","#f7d23a","#f08a2c","#d63a2f","#84492c","#e0b98a","#fff1d0","#8f8a99"],

  // Things you can click
  clickable: [

  ],

  // Things that glow. A round one ("ellipse") is a pool of lamplight; the rest are neon and lit objects.
  glow: [
    { id: 1, name: "Toy Store sign light 1", box: [-1,  61,  37,  31], shape: "ellipse" },
    { id: 2, name: "Toy Store sign light 2", box: [27,  61,  37,  31], shape: "ellipse" },
    { id: 3, name: "Toy Store sign light 3", box: [56,  61,  37,  31], shape: "ellipse" },
    { id: 4, name: "Barber Shop sign light 1", box: [107,  58,  42,  33], shape: "ellipse" },
    { id: 5, name: "Barber Shop sign light 2", box: [139,  58,  42,  33], shape: "ellipse" },
    { id: 6, name: "Barber Shop sign light 3", box: [171,  58,  42,  33], shape: "ellipse" },
    { id: 7, name: "Barber pole", box: [97,  92,  13,  36] }
  ],

  // Lamps and other props (not clickable)
  props: [
    {
      name: "Toy Store sign lamp 1",
      box: [11,  60,  13,  9],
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
      name: "Toy Store sign lamp 2",
      box: [40,  60,  13,  9],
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
      name: "Toy Store sign lamp 3",
      box: [69,  60,  13,  9],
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
      name: "Barber Shop sign lamp 1",
      box: [122,  57,  13,  9],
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
      name: "Barber Shop sign lamp 2",
      box: [154,  57,  13,  9],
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
      name: "Barber Shop sign lamp 3",
      box: [186,  57,  13,  9],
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
window.SCENES["main-st-south-left"].artData = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAADIBAMAAABrKiWYAAAAMFBMVEUUEBo9IVmKRbgfOoo7b9iOxfAfa0Uunmqo1lr30jrwiizWOi+ESSzguYr/8dCPipl7OCqLAAA9i0lEQVR42qW9f5wcR33n/a7u2bWkGe1Ury0bsCX1rjCXxBmppbWe5HWO8cjW5nJY2GOEfRfsC2PnwQ6YOBvymHA/gOVyJPxIgrh7kgvmwEMukAQQGiKZw5Hxjm18d1habdkTB4ii3ZaESbDRdPVqx5J3t6fuj+qemdUPwLluvVbd1b3d1d/61Pf3t1a0WnqhTLod0kZvVIzSiot6u49Y/8gN6SVxaGyuWP4rn9n5wGjbNvQ075lOrx92ixIg8oAhdWYCYBoh8/uLEiIhEetpk//GcYzrv1wFIYGOOhRlr8crP/IWPz0+cmRZAzkIztwkjDDCsB60BrQEZ2TqbiAYQ2qA2YDLkjaRuezagX/MHrjlWfDS55fmAZAABGfsf8rxPx1EpJ05cNuRPXcJLfWlmG6nZDClkWikRjSu9rvtCaBxQKlY60hrretlY/AhijQ+OwAUxMkROgrVIXpsgxkWXuEyLyXhs8B8+sCmprcpBYA7BhWlAR/jveftrTd8RjpFgw8aNICjlZQSpERKWVHdR2gXpPRzEJyRRoMB/6EZxLwXmQg0U3dbehgMplMJOCXFcdlqgwy+5x8mgi2CrcxYYqU9FZHXoyAEnXoQgRCrrueN9TvW/GcNWrSve8bX+ACdYjClpQakRtSv7lHWDmcO1BmdEjwsfwKM7a5s+aQfGaISUX9gc0cbgR4GTFi+lh/68yGjTkazFINILUFlHSSs7N9slHhDORcMbOuQSD0yQ14RSkIfIFZICwwJ5UfCdIxdbcmTg2DRSA10Tvj/bRoQGhCz+jJLGIAEUynhDOn0Uep5qeUX7xge1rOkGKV0Ip1NBkPQtied0NSPPiOctyzvhFUN7vhzjYMDg/vu5lEAxoMpQEsttURe92j2ZeMJaEku8tUZS6i500n5DzDdN2otcVVGxvr9WzvDnkZ0AGQsCp6IwfHpzBQagHI3QuiHvtdx7rl/HI0UEqfTQYqOLmqkvvnSv0VqgpNAXsuM9lKDtLvuYRB3GT8SOcJgMUOl/0P7LQiDZknC2gA6AKISIAntQ9dGSOCpNxt8cOTyrN42K8xmPTzKaIfQ+zThjRABfsdB6I5kzyR7brsNNLo1T/D0rY7ZaSmezWJANLosTwrQxDgCNZ0OYyfUEozBG5HGUk4rmAMYqDfBlwAaI67SRCyfvtY+tu3LBd8MHxfQMbHx0lmsgTCsYMw6jWlAWfsKjF9EDWzynU2bNm3aNKIVdhZLKWVZZOQbsWSVuWKUUjBQBqlBawSetqCVQTrCS5USzmwMEAYz8Sw0tJbLnU8DtEFoTku0gWsPA8HTn6J9N5hH4ZiQ4Q5+0PgPmkNu0mVMJh1jGUz1WEvj9azgg+DEKQVnaymHljIDh6WgvY+6AgFoFM8iIGRZ6zwAechLNgD6exa/Kg95e1jxPbkDzHJDF8rbyhKkjwvp9He0kr1OVZ7NDh3tApCTLTvjjGURoCmmt8hMLgCmEtDRYKTZYoJINu6USHPZ3p2A5qrJnY+JcAQzcrJwLAKCb1bs9+wUBzd/1bwepL5KHigs3KVBG6/0DJYN0pEr+GBGwQ4SNMhcyrMSDejlrTrSEkMEHlqiIZ1XtQc2CytSGVIbMS0iCWIUOjNoeVvl4Zs0nL7KziPlbgIi5jfNVurGEUBOUy4sFCwt+iarXskHe+2WPA4yCLoUlrHwhI6jOY3jWWQm2bUSYJCA3pL++t/N1FPav07VRQgm2WrJnz3Tx68HIDGs6tBYaDQ4d5NB30ljS3bUyTCIVsrKXARagpESAz7S7wlVBE201kJrgJhCQ4v4+JXp0xb+uUICceekE/ZksQSoNEcu1cSY45TFrrIFjdtPwR+FQZmDjA9i/OMAWgBoKfo/b/iWEtIIwBB2JByXSPZVmR0NAUygJEhO2bmZymIB1INjjqQIisMLBSINeKVnVmozqXDoYXAYCVpq7div7Vi5qQGkkYDEKMsHUww2UyHIECqdU8SVTpRqMaqstSZj5ZaCQkNYUW7aVcq7ymWklPJcDFpVRkpZzijok/JBBxlcs3lsi1eVeKSMWFuMNoDAiiDvlitLXWWPID3MT9UNKf3bDas1dfox6INfD4ayYTjQOPCjMagzDMouH8yhQ/eBxH037wa2l/dFKbcxRGXg6OH0d+9XWy2fzMhhD8LsMI9GAs/60NVmQh8q+4ux/XBvFzClz+mgVlKn0h+ZzeJNoN1lQDoQzM+359vtdnu8LafmNMLTQDSn50Da9vF2uw1kHLKrSm0JKt2ToCiBTnAOBakHUqaQOHCg0dAarQmW+iio7YbWujeLLR/UOgfKZAL6BlH+BHhSzgFGoj1tysAN3AAzgBYSVHdM/KcrPXuiWZSASPlgvz5YlOZzL94roVyAfRIJauAn44PyXD74ZGo9AOh5memDACVASiDoGRRb9vVYREn22yS9j6gHkiXkGiQNeeAn44OiTxanfDDtU0WSWThSvqKtPmh/R2W6bB8GnxU9lnYhmwSsTTIw0ZZodumMD/Jj+SCZLIZgoW/cdUZeNDnJ2u7nmeB8EIZbxEg4mqh+q45+qw6gHkSwx9tTlTQg5YPB0z+GD5LyQZy+r3W1TuEg2Qqyo/v4IE3L2XQfofxnfcdBWJpehIJhRWktfmOivQfK5S4fHLggHyTlg04Xg9Lpw4tVtDSgxTZ7IFdiEGSxf4y21FOdZDi7nlFwcx8Giw/xsY/deTkcaFhZrGHJqiwdTDGg99HSpLpMVxbnQPWGWA/5CjB03EBh/Fj3YXBres9wlx/yLCdhCYQLzf7hV+2T6dEgqojWunYveheN8pTVUvIn005S6MegLggjgJNgVc0VGPST4xUwc9KQQwChJ8/BYDpN076EpvC1Ls0yC94IIFBf61EzmrDQmW9AI9JSM1AIvt/7mpmMTWshWVIBKIK0XfZR0EWJ+tvAZK4XtNePwc09CgpLQr8PdtYu1lL+3eWs0PdQRfmwlhquGcjTkCARK27oqsVSapS91NWG+igoqX61IjIzc9sMTI1wLgZBgslIOJa4dgeSE7Bo2POmxUEYA7pXIoNkHUZNUUFrqVk3Xk9JDeQtBCWgF8bNV6FSr9St8FyBQZ+vUv83dr53QGp29JFCpLJYRMOI1MHRvqafDk8CX7p3Qnx3UPZdqFfcKSlDrmCeXQuF8j6JpHAQgDKNcqPc6BkWHC5zMzTKdi5JQLRa/oIEtqptbK4Olb4SIWQk3pF8Bu/SbaW/6f7ysogxAsMwRtvPj9cvHqpQr9SBNxLBYnRFLGtvZ1XqYgDgkpjFWvTbYm1DLoh8pLtjKiSRl3LGnjVsnXgZN+5R0BmGWn1or4zwpNHTyNhzOBeDWgpjZbGWmuSJ8lUtxePA5lkhYbD22698diLmH/opKyQDd3wxigxlFgp9wtHYftDPuAxg0k+T/bP4UnwoHvzvweNW0B3Zpp3z+aDoyWIZ4ShZ39EKCP3Ubwkel98TenjnCdx3FCMtDhQWCpGW/fpA92dPlkkt+m5JJYnwrYytp+2XFmeRJFqvlMVksjianvJFZxtDWoRHzGxPfXiISJzTAUDgqAh2lQtlKVeSK9KyfwMTYfrcmzkIvgkD6S9UiHCA8I0KLZFyxcN6srgjiCWRH0qGNsSExt74yttrfQNmPvjJXmci4EBhoZEizs5FqQXmXA1Waqm7nJEcvipcBT8A6lDf4yspI25aMhjQFK6qV+qVegV4biNoRBEwIbdpTOinMsWfS0lWk7L7vtjUwt5geUZQhu6U7Sln5+k3stckyUFg9XY3cRO+DZys7I3ZNgPaS+pjoRsSEgJNzLBxjLHUnPNIErD2XZi9VZydnOg+PNJOsY+CgsbCXfTP75VYkF10CpEhw+jcSq7vBlA+osdAamNa2/V03zXmt+f/amMEwuob7ZvCG74nATpaAi+yLzn78id+M50yHT/cGGe/nIARZSjvA4rnjerK2Zxh0GBkjvZ4d2rAEILGr880fisJJRH58d4lhpDBl+PqJ1LDteXJE6OhsRaYACjWcKRYrL39patjAFMMh02PRp4+UIBII63dKDXgobnApgHPaIzI0WqRNAmm3YyjlPH+n4k9ZQU828oE9zTuFi2/FEpr8OK10OJPfhe1Q2iZqthaSyYmJ3/vxc/dK+1N8VBseWYceZHJbJKMWLLrTDnfDgCK2sriYoQJOtGmlg1nbJs5ViLYY9+5NcJsIMKwqeVpczrts8Fv3gb1X4tXgPxykJNGm9oVEowXtYPrPgmY4uyGWS3QokEBo4Xpw2DvUK8YZmHSBsf6OgQd6/BAjcrmhq4iAkIIGLix5UfejSepsEmCgI0dvpw/ErXkinHRsRb6Ra0BsVXAcxqYV9GUFRk7dlGGomVZdoL3cbyUD/ZzNdtB4xOG6ShJAiKuBbaB9S0AItg/fvXopi2v/XUj7IcNB/F3EKLDSF8H8wIjjfT8Vx4GHjdBcFoC6xFCCIRgSi40NNYIxgjsce/Hhc5zmOEjI52M+2uJNLMlFTBZ0pAazPIbLoVAFfTDr39jXQ8D+rhcBTIc7QfO4O++MkkcD/6rxTeEEpFDrdUSk+mjgl3sYqqrjps+e3jFRF5x7jDPNi37m3WoA5gMxbDMHBvy310vTgdVrxo8sV6CYSgqdrZFG/XKEdEaXnP5hKzr1LjpSHB0z/OSkwd6s1YLfoItF/uKLZHsel5dY3wXcMvPyU6qKQZPPXVsEyp4w+qv6qIEgTPM7I3JsS4fTlVsYYXhyxnrE8BamXVEltG7pvpEsRf9+A72W3XZlwWEIWyViNTM2B8QXN/49bUl495GFUD4sf7Ks8LtZEi3vHfwN4kBK0yK00EDMzSjoyiKIj03F+YO5BoabbEHRPLi2Mt+iBkb8uO4TPWlQzMLFceHV/4mMidvy3hjY0d94+vdhLX7NjrM+FA8dhxufHwMiPAyQ+9TZ952ee9LjcfQTI8Ri50F693yDBqk9spTWRBMWyVBdhGQtpEruYmbdDIVzIT+tpmKZ6ymGDndZy8c0WGgOCQIR9kSg3b90NEGMF4X1OI3X17JbVuzOuN1QupG5bEFBgog8ADvWk9QqePhVeqAh0dXlSw3FjwAp6maqvlc3FXcULKOABZp+a9k7zp9cyxQa/8+1plvRjju6IjO9XtqIHp5JVqMNqkxLjHI8jK70ttd14XDS7Dfdd3MveO6rkv3rOC6uG7KybtKmZDJZ3Z6xPj8+vry396avmj7YRBRcd6PMMP/a3Vg4/0E7o9GeLLCumRnvUDUvir10SqAhRsSN3HT+8YSN8kc0UDA029MLAbpZAw39pMjlyG90IdnxPO3ZqqdLIYIqS8raHNii2ZiT/bS7GhiT39bdjbBmdV80D8+CcAnLi00THtXAzdxswiWm074VOPrnVB+KsEll55mQz/0ZO2dI5CsfxIucRMvu5rMwBgeo7PMifvgvj2s5swEcN+ngDMT3Md92C7a4zPpdD6DF1+SObsaCKS1b1Liltykd4x1KwDtPI0SzZLruHZTSqGUUs38QZRSTZXP598Kqru5rqtQfEUpXq7VajUp77tkokaN2n2XZEfICTkh+47t0SX3SWrUqL1HbC9HaNxms9kEyuA2VbPZtBLLbSrXXkhPmzSVmPNDP/RtKDr0Qz9RPFXxIUGB+tWsfT2u/d8lce+ANS//GAa7pnbH+W1f5bGo7eWDrnOjfZ2bnFyfUTBQYxkeFwrt61DByfUpBvtwncHCTcYPHtl+IeT/9E8godZwRw2qNajWsp01osDUy+X8U32wuygEU9dtOosTt3/iWc/KNMze3t9zN/O3VH9s/2pc8J69ByoH2xQCVGCJVglxk4yAYwn0OZ4C1FjCeRS0HQFIKvsXB/vas29Ixgcu8O5KfeVRdt7//81fWijsG9jVcBM3yWYqwJvrffG7vknsAmKuD3+hH/rhqUBd6oc+JMq95vmg277eTSMzydMVH8DpONBxOk4nFTjZkW3rb09b5+p31aOBAlIH2VwNelzQLZ1c7yZu10wbS9zk5Hpx2E1W7oBrh7JSt8boeftOn3/S9l1g6uWbafSbiivh2KOgPU1y7XOfcmvmADEL/TZd32C2RqQRRrzq/pncYzvBPJKHQHWjfhkcLUfsQbAEuAniqnMf086389kR2WH/db1hnTQ2tpwpx/3HvfNzW8y3aOf3Dd5Mw11Bpusb/SRbOYkTMeeHKzvQd37uJaCDM+xvkiT1H0uwgaUViudtmI8uFIgGhCmkECRwkx7NLl3ff0bgJm5ycn0ORaD69+459FrBnmG0mCUM9GuOXhCdiZtcBLfzwLUFmHq5zJX7k+4c7k5oV2t7Zt2rlf0kLpwS8VByURqo4Lym456Q8zdJVv3Z378q/C1s3Y35xuGFQjQgyK+A4NP5bhC6B8gsSqjEsno173G36GiU7ZKze2azqIPde0cX3M/cthvzLWDfeKFrzlqYWS5o53OXgFYqQJJrB6+ihwuFuUztCaZfFQXPZGZ21BBZjMYqNUG9O4ndRAUq7XwSuNNBgsqhjumf+DWXFkZ01+mQZt5o0ims8Ux6QFFYW4OiSK8rq70wtb3QzqckbEKSxVPdJvYsFT1uE1eRVBwCbS1/hOip70JkjV7q/RBCgGbOdPMW/u5Nb9a4uxFvemY3x950h04++qb/krzpltvA3Pyx0L2NY9q9+Q+0+6Y33YoOgFzjQE40HpnKpVQqlUqUUpwnpVKpFJSCzNVWKpWSUimo5/IKpGdEccaTZm5rR3n+DGKElpDCFJ8dQc4NDwkTOX4kZ6Q7EunhlII7ylzy9vwvfXhmh/m5P17c1c7dL8qr1+7AvYehXey7f3Lj9YOLZbHvvh2Y914CsFxu50250M5bnLlNEprJCgomveBq4jaZz+fawTSxJ5h3JEKGRYQGD7xYIGIBDlERIdAiRidzXkbB6WB86H/y9yaYMf/1pweWHv340+GqW9C5t/4POPbo/z/xe5MPB5e88r/+YCoZvvGl8BKAA5VDRA1hbjvYg2Apm9CJm/TO7LmboCwFQUYSI7xYeNKARGoDFAONCU4A0tMY6eIfL2YYVPG1X6Ncn9xYmHvl83de8vpHRpY3snh8rZaa8m9Oc+O7J95x/3u9U/qVkV8YOKmAcqFMYzvYmVp+iiQL6Zcbij5Advl1gtMOIJrDhNLMWc9nhNBmRkTHiZ7VZo5YizkIzeyc1l1vNAF8/19IETQ+yMJc8J+Dd+9ibumOit54uqO5NH9HQ15ys/q5y7TTWLzk+JbgewHQGDjQYGqqUXwEoFEqBSkE25JSqVQKkr6wTKlUKpUgl7dpRMbIDgjDiM3Bky06GCgaXZQdA9J4Rku3bxbzvR05s/NPfv0uvvSlP15MygO+uHbwXUt/ngdn6/Zrr9Nl1FmpJ969d+9fvlcC7GrvolEuQPnKuoWgayF4c8NtJu4KCjYBknIj1w6mQRAK3UJLozEatPRa1nOj0J72htFCekbrpI8PBk//16+b5Z/Kw+GdweK3PvY/w/y/FPqqP/tlEJdN3RW+tnzfaqnZ8ylZX/2ZMwC5qQI0BJiChaAq2aFsdGOpfRgEN2lYCmLwn8VXkjQFx4Cnu1nR0kg2ztv4xYjuzmI1sPrsz336F3Ky8MyHJt42eLne8TWP/IuP/gNcHnxZl//HWjXwPRmV71r+9hxXKSAulGnsIG8ZYTOBZlJuQDtPk8Ttm8TlhkrntNMOshSnkBidwjDKnDU6TeUKNVGIJuzlb5ktZ1YduOypQnhWTX0iGHtRTrlRPMcp4G/GTp1tNAiCxq2ty9bKGc33AmBqIddgqnig+IgESkFAKeiyREqloJv30LA88mp6FFRySBUzT6RnMuUqULIjRcvzhIlAun4Pg+I6kS9//79PDvwP+TPlj/8mOf/sl1b/3tcQUvs/xwAf9Hl2cULk3G4Adgf5cqMsdnAzQDNx+yBo5UrPrlGupXGPgjru+cl60YtYSHQn0mgE6GSup2wc+uahmw/7fKvxDf3dJ586dOi2Vw59s/HdPRzStBvuba+d5FON5xtP3ZY8mvnwp65sNGgUi1MDOSAhSZI27faCbCdJQpJ0+7dQhyQhAUR8dBoYHVLD0ggzJ0ZaGjFiBK14pKW3aRg6UZwbNZ7GRK6/TZthq81Me9YDaUstECaVxVpqKDpGS+0ZXXQipIZL1/2O1WYa2w0IU0h19TYYEPkGZRrlTCVp59umkGV9WLUkREuRBpgxWiK0wOYrhvNFtBdKhHbpm8VRN0UpC3JE3ezDGNBE2QF8bxw4UKkXmKqgi/XCQmHBptyy87GFwgI04IBthfTaQiHDIMUWHS2NPQIDCcgWkcToSyUMRRgp3R4fPD9o/SO3fwawI7/Lkine1W/slC9g+XTtIxHnP9N1XvYFgGRkvQ4Cg8j+4Qaelw5x46J92TMB/+XXe8fpu3ZjpusFWKhoCboBZPkO1q4vLJxr95cbVFIM/qT6YBeDpz79Km3O9u9gvsVCoXEtBWsxWrCt1Id7V7IfOYLZV/OeTBab8a7C3/u/X8nvmQM2Q8bZCjkaBRoUgAUKYHFYqS8UFu76sxSVGQIXCgtUvmqEWG6+iu4l7paUgtGrJCBCYh7PN8oNKDfKjXI7+6LzzPu0xdghz7WTV/OaxABJWfVPkYv5GM5vn7qLHCzkFg4sHOC2H+eHqJc9QMSvys+SP6HNT/+A7f0+gwtHfFe6Guwrv9Um30gDgAs/7lVp8kOudcQPL7RD7yjzM/ihH+G8M2Rj3JvxRppzWEB6avqbBECuyGPQYKE7mS++aRoVANHSUhsh9co9jfuctyMZKNA5cbtcCsPM4TCxRwWXBUfo3ceo/H36M3RR75CYx/NpXla5QfsGcSGC9cgtlxeE9Q+GfugTWldMR86vGPJI6H4iQlH8p98n7FxROTq/Yui/XWn1O3JGh+orofP4g2C+W2fnYwsFO7wV0RuXzEWZcgo/BMNjOwV+KIx1/acfqza8vu+tbb4xdDpY4QIxx7fpK9n/+tuOfq/bmPtZNbv/g999Qc5LoMVwh9HOnj9FjXUDOaWpdRLzrQUKDcqNMrDAj/bfGaltROvwiuax1ly/P+bptRvkCsfD2Oxlfgtag5W/b3dvvPIFnL2VV645lp2ZD7xn6JFboButIZldJzHTYl8qYWGhQsZnzgc+RkSyXhFAbtxmnFC/EVh6aoO7ki/q5yv2hr3jAI9vfoX17N5D3JeY1YZAEf5U94zKaFsAyVjmILfO4GUK5UaZBlB+pBfPVt0dqVCkyf27FgSQeylz4tQD8INWj4Chz5NB64V6AOqNzL8EtI86S7T50z8Niy/10peM1OrN+BIvSkOH+37LirDplYkmDTjAARaAA0aKVOz2EbBSl+mRNDR2oqXOKTdx2QzO0FE3yasNKqmkUWymXSYeyLtH3WSo4xx1Ezdp33lyQnemuVre1KWgMLEhgJM/hQZhNHDbaNtSLv/5jz/d44rXUqCR6nlt0ZZ1B+CEk+3uXznpWcc5dRUxIha5ANzZ0GF9CagHrRL1AMCddZJNT+5p6RIgTliW0a7zR0PL0fzIPWEvMzaSGvVm1ktR1MgIoP6e/M9a7OUn2xVA1t8BcBgi7RU1mpHwQXX9SpVop/lGnys3nDJILXPNxO0E4Cjr1tzQTCwKN/sYhRqiCWzubFQuMD/UWb33LmerUw8yCgojbC6s+naFudzG2UAFzcpoOwdwnVKTV1/3NEJX1gGFcqM8hRFSFwVKJCtZX27lqaLwFJAr9RGQetCyZWAuszjrgyeDli6BCJ2Ugkc5g94k/1+/myMkTVEDywRP9R4+f6PF4PvP5pnMj1OM6g9aDDYiWBxAQPD5lbnKlE2fWlDuBPtkXIGcctkMppnGljYoG2na7ONMu6ghmom7eXRaJ+Am7TtPoIflmbiXjGliAwQ5nhddJQu2pamb6mDg34/QVNZJOtci8t2KHLXXP5eAfSyvoZQ8vXsT5AI37BLQYlCVwJ3FWX/1kKWgCJ0AUCXadUNu6z+8Xe6rZJk3kdSAejN+q5+C8mcBdtcn8y8xXtQdmzdzV50I7UUaqbdXFNBplGH7l4DK4sDmgaV1Wv779yhABvvkApBrBhsyBPZhcLOPoxJLQTb7MxqSqMn8ECxTJJ5IU6RSBCLg6Pw6qZcGJOjBR7AYbFeu2/XYZUJbPpjfRZl9FK077WjdBw6HXwbxkX5SntpTBlBS54BcMAtOSsAMgxaBpfbQk0HL7xJQe0H7KFx6h+YvB1IKpgTEgBx8o1Uy4OvfzNzQ7fdPoYsa1/LBnfUKQiwA6O0+0Am985RI69/zg31rzwCO8n1/fbPZVM1mU1WUDbd3fN9vqqMKXz/zW3DiXRPKR6JURUCIwLcUFFFaoxPk0rJ/oYGyIOWD7PbSVBgNXKt3LEtjLV55NAQGRoZmZ8WQd1y3jg8d9+Zac0OztstKydNAzpHhiROUSqWgVCoF9YBSQCkIwxNJKQgC6pLfDZ0Bb03w8Njrg4i6YafhLwlNmh+buTOXCQwgihLYHmD5YJ32+4KknlZm5A4fNg2b4Ku1vtoHlsKTbpCQlGAtQbKNS93MaxVoCfxCbgMWbZDgphjc7OMoG6fQgg99zv/cKsXLxV+9C1eI+sgaTv2jQIOIWCLfTvNtRKBSx2xeoXNA/jv1O/+DMpOpLBZlClmuEfJo6IPjRxFhQLPIaRQEc2Ek1tlvLuocNHJhD4EZBt3ZdFq7Twat09U/ab3nTwaY4gzxusQY8rUstbOo2Xt21dkKGAiMQlimqB60CG2Ptb/cIKfg0r+XsJTrV6/tmhRhkVDirvWPryVIFMK36WApBnPLuXS6krhvdvdW9m9Qye5ZH2caN8Fl4gFqa2Zr7/vXyWVr1tSm25UTgin9w+OrhMXcde7R0qTFYPgsEBsArbBR3nHy/yHeDuLTm7UkXLbm3WJ5H3A09AE/wj9NolnfbA7NjymIRh7MMJhjmdwJ1pdwE2jXCepBKwnCWYf1gSqB++Se1ukXGZ39MLh6eiRo140Bc1y/xiCRmmkCJiug3o+/BYp2QgwE5JfTaXwt4yArQFJfuKtOFH/Rq2qZzmLCojw5dLIzFpkhCa0NuuXpyXKXD5Ybzga/qZrb3WbTd91mReE2O3T8ZtNtNpVCaXxfjdJsqqGbRl3litUFHjc281WTdxUVyCP+BiVA68CKYItBgMk2CBxgSe/S5TLFqrZ8MATwhSyKoVH0vB8Pj0rhCY/JDIPQwDmRlIJR2ZGlg8GeUQKCAIYT62IPCCQJAZRKgRNCkJgz1WOSHQHIIiT1gDrsrZvl1EJyASaDnik6CUhDXSLJ5XIHJEi8LgatOjuNOGVMkjzX/RX8IF4L4PhNpUbz+O5u/ngIhVIgZ44opY6gmNBJE3BV89cmfd7nI6hpXHybD+qqyenDfr5ZCXKEClxfj4GYzDAIVKyOWNFoqZeXdwF6EeBoz8jSbicRJ+ebbl/Wt1L+aQBn559dfTWE4emwumaegFKAk2wNZ8PZE+2AqiSoQhL8s7WKcRVi2KvN1jOh1WbawWQUh1yN+ln8LZDItYB8sIdBWQcJnTrMadloNLRYNPIhmfLB9KbEsHWI0nSfD0Cmo+CIZ3/RF/j+WvVZZlE0FX5T+XSQdyrQ+DVw1Xfdq8ev+7pyERW5wG+UU22mcljIo/UKQqGsjZGMidrHFe0c+QCIKwijGaiAkPH2chm+QCyQso+CuMJn3iYU9UhoUwZzsJaNhA5Bh6AetAJISnQuxZkO3SeDlv5TeOtnOfURzoqPvvMoZsGUz9BIZXE7eCKYakhtsog5BPJdn2mTBybz45J8Xhqg/qC5mqkKBUAKI1ZgkM1x59L1G5xW0PNJ+cGMlcUAYdvfoHxHUVEoRVM1nxsRHV8pJjT56fIPy6bzrS8+/9WRoxXBco6iLqfaDG81U0iNxWAAwZio1cqKNiRHQccvvPywhqCiY4ddy8taQqzjWorBXBbrEDSPd/QKDJrTmT0Y+pz4++DbBGcIKJWSIEg4jhMEJaoSdKPRiGInDnXcqBukFBUaple4Iq4GtYy/BQfXYeZdt2+3GAzIHyxe+a4qcKhupOBA40CO6G2mKMFi8BcAYzrHizocMpqWiXoYtJGaHPAfxdhXKv5rqqvOojY0E5cE1zciUS5ojDs5ec1XhDEdaYZdgXvFrfz1O7oFS9fCgyAgFMGzQRMdqOB/K9o5XBVA7bb6rYBTWQfjGsyOxiJaGCmOhj5hY2IS55i75XjkBopR5ugLBupcSsHfl+o9y98JOGPqAUFQKtnQCe2AQKKTScIYgdbzYWKoGPJ6T2aTDN5xB79jF0xCJc1AmSbNckbBNhaBlj1ec2iqKN9GTcqi/BxX+3R2swcStySSMRkmEAZjIbZAyA+Odyn4oL7p3269mWhpILVJbKKbyiv8x5Fi8v0zXseRm45FE/5x6k/Lff9w9dZUo64B7w9UkCMEgiiIS9AYp90MjqrgIC/Xbu25qcu04SFiA4NWFl8L0DmpS0eCE8yrIkamq5SoTKPev4qFGSb//IPcyxcJWqVuvleA+2TY0lpMHp4boyNmtRPWWVq4TGjjpxiUVZtArN6Mb2AmQCqrDwab7/whsMZmIC4BDOeYYrCui6DX1D4MaZWZWd8KjUNAU4aOTCmY2STO92dnH1u4/dtrvxxAjKKp1LRa706C6yuUxrsUs9vznFHDkHYZ0OJR0loCBDV0ymFCm3mRlEqlvKItPl7nMUW63or1zcTxrl2DGh1rtLU5T00ArosvOjRB+z7ZOi9KZnwwCZ5WQbL36qPISmqThIRVsHywfV2i/3H1mclbR568d/6osyTzWlQsH5SCKmRhfQOJSnBJvr5Anvd/Y8eUpk2el9qVjlXA85/PW1saXgIGUM/EYPS2Y9tCgmNYCp5cYZPMz8/bZXmOgq7bVGC/Wa49/Mc13/LBdf66RbmmJp3yg7fv7qDxxrUPGuJarfYwlCDIWS9iCZIS5WdpY0yTZQVc7V/DgI3y6pvLADqO9cDnWywRTmigpTYpvaEj0K4PtohGKfnCoyE4Nqh4cnMYwCesLA6OBY+0737XQhiwR/JCGCKNdiQB7D3B0PXzJr8fJJ6sVqtVXAVqmTa/YwPmTVI++EMIqjD5/PPuUh1A5g40QMqiLHpy8R0Bi+yRCOkNtYaGdOhJw1wcxcupTVIcq2esHD1ZezLPIcsHlcuD5K9+6/P7UUNcOfvm/XqtnsV95qkb3A3vHKhV/ltAjEbLWrV2q3VS5tB3fNFmWSXBKkU799Z3g2hr4Jrbv/PWyjpgeWFHvmGrgGFQuAOiNRrCMB7DMIw3OTnJP65aSPXBmFsccjB7okzwuyFAikGWJPnJX31+6MmgpQNCNwyD2YD2/54/6uz55CronCi+JD2o8nb2rxoHlpH7R7/qEihwCcjT3jGVZo+F3PnbSGCgUWFRZgEpdFlX1d3NLC8R4ECfLN5XpJ4nhxgbi+C1YttBBkj9g2cDcc2kP3E//uO4KnETl3nlBuQrx5euXl0n+E+CpRrA25ZWpTYJlWN/UUnOblzN2c+P04ZfOjg9Ng7BNfWJ57ehJUS72pTvxgiMAIOuv7StZlUYZ9ZZ6apRSsaqAk74U5PeWGgrd5ewRnEYuuY7obo/oC5JSkESJHtLJMy267B0RfDPqBtktVqtvp0Gk3Uri/e2/9XvrblEXnLJ74UWg+NjbWBy7w//IMwwWGz8tSzKYhFTlJLFxXuo2sCOe2vlnDhOoGXpr0ZHHZ/PWc5TqZCvK5qq6bqTJc6O/LzbrKBRStEc26RAjbKbIWc1qxmB71OjpgMmmQRyhLsHHv9A5/HO450PlJX1zVQqwHqkrgxUAJaX4/Iv6jiOY9BRzNdixdeutV7MwXNzTlVRuxXIsWZWEpC0W127OHEn3Tev+qDzt5fWg5YOUKFPkDTk5nB4L+HsELPD0vA6qrydSSaZrMAy1JEKqbxQy8D6ZtoAc08UXbIlCQ7tvKOYIVCaytJzvKlA54RPIM8JyVWCfZL6BA74kqcXbroFpaxvxm8q8ZHA//h1rq74GqV43X9X6l3SdU6p3YKJyyZGPwx8v1araSqTqEo+CHLdyAwarbq+GVAmK2JDx+WXhY5iHetYozW1sbEvNDrbNSfPq0GtIbWqQA4cQlloMF9yE+ujLrlMAu+ZDerXt3TA0gdXBXj7Jwnae43c89yf/tlW4HVruB2YXD7F3rNveT/+p9PS+ajnmwG8rVO001UzJKwpoo0URhhdFObtyLc1t1NtVjgn6OpW0TKoT+CgOh2/U4ZbmspF0VSuUkCn00JVlEY1V8VMvo+XZ6ebyhXA6AgINNSgvaxc3EmhCHd33RqHUgym/i0vyOIksa7EMSLWsY6Jo3gQ/TmgGZAomD3SH3xUUjsVyAXNeZnAtieTAAhagV1eYhZHnhqrBy0duGclTE5OLm6kfdTgSER/2e3C9QfbygHmVSZnUwy6CXjm7Bjjdik3clMVZDcoj5YRS+uO3fSNjuQUzN7eF1cxBPskPuTU7pB2JWn7jypAbbCeruoRQu2qytrHaW5Gy7OTIJlu33lCXxZLUgoq4EO7Z+KvE+Sg/tmsPfXNBCQKnX8wDxpdjIvxDlO7u68PEdQG+NiYE5u6z4qkfVG7X3ZyQG6sDA+E00EzKbmJClol3ARXzeKJU0F9rdSl8LUS6NzzF2HQrpu0YNQkkuofcXBc3YBQqPdzzfbfyVKgUt+MCvAMbXVwHPlCMFc8XeQOSVZebCuIH6xVSJRZ8hkb6w9M3fAzmT74azX4o+tZBxkGVbOp/NERrd1mGc2hhz4EMOlP+k3liiw84n6fGnlwpbwUhNJKdOPa11kMBunkLcOAJkbpl0Uc6ziKdRzHOtZQ0zGi5vKcO0bSn34Sd/XB3z9b/czuR46GQwmEKQbhO7/90d/+4vDBRtDyrRBYdY9/9n0fbh/NkoANrwPqbdrX0gbT6S+6VQ+SB5TZasAu4lDtGKgOSrtQhrZI1FTlhKF6ZBGkVvRSbMvuS5k++Pv8lPv1oco1qr2pqbE+6mZzQrz8xYk8TGg1EUUa3usT6Xep3SK1XQV6eppKBcbHKxAwazVsy+8UbRhLfJ1xX/0Fd4yfGSTSOo60JtKRjnSNWqxj/dm5QYVOCHtlsE/FNeujJjfJ5FnC5/NtwoQMg8iPVM9eHbpP7mm9uO7f/wasusfnHcefCfZ2MchaXXbbWSxf3Xzip40tkEx91MuoPk9GvvGuQHhkCExxUqVaRJgHtRwKUOzuccEy1YyCHTqr2DB009AtKJVi0HVXdSb909Y/WPkOhkmfdlS8bcLtZoKjXVeRLcUlBiuIzJlPXtHOkdhSYFu6sVugB0Qc61jHcUwtFRe2paZvt6VUaXMuiHU+paBzghCcaoMGQYC1i5Mz773nLGutXcwpyap/bSKEMHsS0+URMiGoZ6t/mOX+7K9JywdtgNpadXsTWYZisVhEFqWcAFhkwhRlUa6pImVnNmBpaHZ2dnZ28xYM7UCvBcj5la8AD4NfJ0FtUAngvuGzi9Rq+5l4AKR+NLzv5XuBSn33nL7MLqTDaal4MFvLLOjKYYDyh2krSLKUyi3PBrtf2NbBxCYlubHEqqKFgdrdsaldCTW7IuTBVOE6nbNWXejAxkTtTQKLQRXg3vGxKwjb+af3tDTwlWPIucvzVPoxKMdod1fFUO8HQzGVxqdSWZxVhzSD6b0PyQQpTFcSp3V3i5ejF6tFOBS8a/FQkBUAJm6CtrG6l7XvdBy1LHCVa22SJm9Y4yv9W3v3o4bcBIIZtByoVX9VuecuJpOxRYUWW22NntApH6Sb86mD3f9C48cYgYhXKC33wmD1c7xSbmO+3K2lAthnPQtrGrMOyamiRhIkrrWL71iTlOSH/8B90pBA1bSrg7SrJO28sYssA84wb4nSpM5GB6SZsQk6Rf30g+TNtgScbSRugqsb/yCKXRlsg5B2Mt8LLAY1Ln/rVw/ayiyNkFoSodeeAXIdZ5SOo40Et2Mx6G7+4nQz+fztlf3c0KjUGfTrlTp5IM8MGQbzdSr8ZV/q07OWfEKzpNB/+wXSdWra+Xb7cmmzdFMD3/6CqdlxHpzgc9VBjTFRvvYOMBG6mGFQGMKJPRwrxsitJ9a7rSJqbNYZzrePwtgThbEsLy/JSlLP3AZgjlC3CZQVoM5bglf++hbAi6QmqZelog5U6hUqdW5fGpCLL9t6GGE0Ei27q3kAPPRezeCtkK+/fIPNLtfw/y344Kyr8MIGXwop3dD3FU3ldkZPbfavGa9UFOW1a9dOr51eq9aqtdNrp9fKtWlajdi06QNj/p0H83l3bGzsA0MjhGm4XcN1ytk/NvbG/NDQpg9svnrAHaMp9MtCa00ca43QWsTassMaDNZqg5raYgXvC+OLvpRGQjFd+0cs5MPbD4WnoP0LuqjGWsOJO+usTxn6E0vnpSztXOgm/pnv1oHxUbx8fdx89+ibQRTRkNRvPDxOfi/uOMyXNUiRKv7p8vHgGWHEDxgEbInr4uA7wisHwhETZvV8v3nGh5z/Ax/8U/ArsxLUBsVm1jftRHezB/Xy7CL1+m5a3SsPR0h9EH7puiyh0GYwLCkUtG/agwpACyNiqFVFGsxL48dGMAi1KoM1qjBY+8LUElIXZZZ5aPmgz/ONSn2celj9gEPQKrmzTrc24ZvEnkD05YGJYKEby5jLkqf3fUha8FsCsj3oBIAM2vccMYFEFxGmikmjtSwOphQVRlSB6iLA2wYFaCLZXXtmAchR+XP/um2bGKLWqW9UG5psdlRvzTm5MlnVM6qbHmdiKWw69b/YmlkjNtqZV055AKAy35HEBsv6anens2JQxKSNplYFAcLwheo/v/dWSU9rs3xw6i5zbCg8sW1Na76z7VQWJ8kwqM9Z4MkTvXLTzj7tReBltWTdFT94+kFkG2gjN89YFUd7Rt+dBkNT2NgU4bcB0rw4CFWqCzYhJM0iWHsGyrkjqjNbrb+xE6Jgo9qgyArFE1zkuStQGSuLTRCaj2kMoM2g1fqeDZ5NKbSkQEvaZam1m8pem0Zfq9aqKf7SFIpBIKI2CFWo1Q6BFDLydYrBb4p4KPQTdxapE9c5NdYq9qczfnMp7lvzR0s9EtlZ7LRk8u+sLijM4O8A5rt/d0uW5lmavPGqz1eAbZpwpCgMWu6pyjijoBRGS2vYeUaz5mX5IoOwOLhI/eDxVMkNFOOj7BSHx4fCDoT4OEy7G070l7TGS+cOcTT8hh1S48wG3+k5U34pAPOtl96feRPOfvg9npZgNgmDIOMDAgMWc70U5hSEhlQbHKxfyivWb+kG02+6Ldeu82S+nU+X/AtaQaJI0j04H4MEL0sMwmdfZBfwB/EX75MgF0+tHwCWBhgM4FC7gmuzCbWhaKXHi4NUgSK9xHWqaT4oVBcHYZDkZ/42+P1c+drDJcb+7c/l8tBdsRP68geB/edjEPX6o+s62z/3b/7ChsGM7qaZDT3QXxTnr8MJRJTqBdoC8AvVTAXqYtAKZE3tbV+oDtaqLFYa8nL2J+5M0oQyYrlvRIHW3FjfGH9z6dw88Gjnwr/8+vXb4Wu9EW6/ZSuYIytyt7yDC78FntESLTVSS70oBvoTMrW0NTIvDtqJrR+618qUh6rv5uqjgZugArUojq3MuC+e6D+NF8W5mUuXzVec3QI+ny2Q67V/SwLmu/uzm95M2xn5+cU+9AE8NLg00FseInOyCl4ZtPpXbXGwaid5bbDBm5bQwDrEqTTLLv3prO3vzzeXzkl413Ln/HggBebF+7X96y7ikg8BmL+OASNEa1hzxQTZwsJSszjI4uV6cTBdVmJxsMsLifB+MGhZRCaRAe6Fcbh9D6sR57i9nNSj3QGn4yTnF0e7wRW3IdG8o+u+WpcHeLjvS94nDLWqnZdVLPerVdP/FxmsWk3QTpR02Q3730ODVahVP32o8rxMNCBa52VY64sVAxktBZiXHrnz84t31O/+EWUPHiSLTGQEycRXyiYXB9N2mao3526LgywW33P71zmng1qCNiP6IqUNkd+3IOPFyx661RHRqLWb/uvqM1C7O6WpJV4NqllNkuWB1RrVWvchVfj45hnOp6Dh4gUo3WX8fnTdSG8ETCyN9sy8f/Y30nXZFy/PoEaKvIxVpdsS/NH9+8Sv7IHn3vH1Xop4RmYt4/NLabTWOoo8KXR8wfqFcyguemvOb4xW+0V5xX2/wS8LLaA2qOt1ajD4tcEa1NA1oWOtF1cvPfqpPTUG3/nZzz6w+mDh8T/szEVXBtDNashsXRNfYAyLoHE62ngriTZ3Eax2H2EWX/dBDcjKYMlQ1Lxzz30/OPPRV4CPTVahClUjAb0H+MHB228OIhO0Qnc27j0kBxhbaaqNyF5ZjFcUr+ARHTeih7f5Yq+w7vwpkmLSDN8n5GrJJHAW9Kcm/jC8Ys68PYLoU6mGWCU2Yqn+aNihs4H7/amiknNb/eMSWE2GQePoIhi65DtvIhsuvjrKRS+Ij3yEWQkifs0HtfcRZmVPQxjec8trs5K7pU8Ga9VcEeHNbhR6LmhuNFoKOv/uIwBOpHVsOhDp3vAKD0zfGsJGx1F8IbxpDfFFK0LunZvzhBDmiolXXvt7c5GXeQ/RYu5W7wfpbOZzAaf9ES2IvJPP6fGnb0F4OsrM6JxnhC1L8sxFoATay8h0DkSLAnPxyiQvtdF/8N7usEujPWlGIgnFM0hdhUUJnGE0AobWu3BcYzyjF00qOQSgdeyZeAV5RCx6dUPRRcgkziXqBSiMKHoIsuXbfBAde/SXHxKfXJ2tEmtzIE4+qX8lJBrWwntZ9E0S+7dIohWA6k1GUbxgAVcaVZUr6nzOGQWR2VpGpIm2MViwG6r/WFz1gHOFeALBv2JjDAxdJ2djMdqRRqyZMcJOksjnODZVoJP6B1b0wz9uLihBLE/qq+aKxHkldukq0ERC9mvRsQTzH/+Qxff9YcgPdhnaVT5lQmDDwFVP+syZUc5MfAqjcTAOYbFYLBZDcEIpjCn27yOjJ4wnL8rwRF+S3co1+/uGwRik0b3SO2ekCOKBeD68xEG+9lSrNQH3CWOMoPFnV/w2I6Pz9xxa4h4RIY6tlF+GlecjndA/Lu1fF7rQFgmkvriEtlTWIPXG473bPFWUxePSDN+3+g+PAwh/cnJWGJzrTw7re2HVmS+hWccv/6E4de6YZpqhrSm2Ezg+vM27aH2k+REFaH2iSUSy/yXzp7bGiEs++oDluWmlR/HQz8+rz38Sc38djPg+q3KCyI/7KSQ0IEUkkFpsiGN/FmbliQss0AQ4G62r58JXSS/4IeCM9NcJjzZ3EYfOFf8odTHOcr+Zf/2v/PzAne3VzNcZqHxJb7xtlWiZNQzqoSdGLzBOouUZLSGaQ7/lglrY/NCPKSGd76x47ryPVZ+cZ+/6/NCQnL/io7/Ro7Ipvu4HLWftN7/wSTPJhwz37/u+EK3VE685++EZ7Wy9gIIqivK4hGMaLvV/ogrYC4xxf/lsS7PNfumQbJSfKspo1Gg7fFpi/uYrDwgZbXSZOLsKOFP/5bOitepDhFffgB6T56vWZnhWglN6GG7U/4QOaunIThw5XTIWVXtoQ0rCArhBctzpyK4WEBdjf04aYeZfAxgm5KRojV+LbN96PomMPC496wZxntGeG/BP2vrRqTbjJDZCpkgoN7i28FSgirI3BeLSU5uPS/B+bdUZEKwSp37xJsHADed10GiP1Cie96HF//2WNEY3zm164ga7uKgttqdYwo3MfCqDDH+Txx3yMPOv+eCkWMVcTvBEkP0xqP4xkzGx9o+5Nqtt6J/cqz5XlALn5OnCNGzPNxgKnrwZFjZ+e+Kdm+Ni+vcE5v2hIPHr80VZXPVRwEiHRkHKYlqtbLrOrCiWYn2pvggEtFrhP7mDfcgIBvyXkiRo72wfOj02NnpPMCAbjfoSgVNM/7SL6cxvjuKngqTl6ajViiKNA7qhdZqY2VVLiwIRNpuVQf//dlxVb5Eb99aNHmV1w/LQmBoevuaBoZfa5XKZTyv1nBTW+TmviOLi8bHxta3jsQBPi7krrofOp6MVbEa0PCETd/6akxP1H0W8xH1V7fEIL60zPEa7YjE9v1E/cd1lhZMwJ42W853hcKO9c/03C2yNW9oV5teWFUcOMSz7Baw0w359vjzwrevdRvATAexiHeyfxcORkJGQS1Mii3U7ptBwbxyqwxbNkEvy7EhmVCd+3U1AzL0GVkEyb2KJ0SDnMdIUmfjwxq/VBhcZ/C8/Qk5ccPIktPPdHk6P9csRAwjzmJa2Nbnsq7c+RrvyeJC4ndDpDB+zdDICzPzwNfuHOsyaJJltzc4ZM9OaS0xiEmNMYmb+ZwEYHBy814YhLrzzqtvtVjgsRLet8ARiZmZmxnSOmZljyWyr1YpmWq1W61ghf3BWtFK9VQrRQYgWwxISeOahWraWwQU0QX2xKxffsvslaA4vlLvn+vBCJe4kPD0UJGosMvOdjcejUYDnloBW0pptHZs1SetUZ7bVap1KZmfnrjp8eBAhvHN2IWybXbnO+8n3q4QQ3lXiKuGJwwghLAmFJ67yrvIoHG5QmJl5YmNiDl81c1h4XnJ4ttU6tVz4xrG/Ey2jwbNhGWMFiFirHoKHDrfz7fz4wXa+ja3uA/LtfNse26OfbDdlb19FHGzn26YsRR1u1YVGG/LtPLS58yvzkvZ1IGJaL+TH0M9VpqXu6J0Ho2tFKxMexePS/jQnOPPPBxcLkheufOFKgBeuvJhS8EK+e6G9dFHFoY02FCTwAlwJtCMKjbIE2voQlGGBQsNli8brHJd4qij1BkkD0/Nu2b8bVMQU3aRdxDvYvlUctAS79as/kmCWnD+KqP3Ez7fz7fxCmWPfs6uoLpThiVs1XHUywdHE2Vr6YkQfZmGl+82bk3gKdmjBlT0CRAjgynb+glRq6757f8LtezA9d3t+ar54LYgraUfCiCNAUXYtQaKNucKBrIM2zm+gtSlRr5de3X5qVmvxWLsC1Cv1fjLZRWXbkB2tuNbt/8q77XG7Uq980YOFMt7BLBIddxLcqGerQny8/H8AC98vT+SnOywAAAAASUVORK5CYII=";
