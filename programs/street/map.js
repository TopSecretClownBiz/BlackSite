// STREET MAP. Which picture you land on when you go each way.
// Directions: left, right, forward, back.
//   left / right = click the left / right screen edge (or press the arrow key)
//   forward      = click the top edge (or Up arrow)     [walking down the street: nothing built yet]
//   back         = click the bottom edge (or Down arrow)
// At the crossroads, "back" from South Main turns you around to face North Main, and the other way round.
// Names must match the scene file names in the "scenes" folder (without .js).
// Change a name here and nothing else needs to move.

window.STREET = {
  start: 'main-st-south-center',

  exits: {
    'main-st-south-center': { left: 'main-st-south-left',  right: 'main-st-south-right', back: 'main-st-north-center' },
    'main-st-south-left':   { right: 'main-st-south-center' },
    'main-st-south-right':  { left: 'main-st-south-center' },

    'main-st-north-center': { left: 'main-st-north-left',  right: 'main-st-north-right', back: 'main-st-south-center' },
    'main-st-north-left':   { right: 'main-st-north-center' },
    'main-st-north-right':  { left: 'main-st-north-center' }
  }
};
