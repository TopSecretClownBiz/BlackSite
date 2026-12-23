// STREET MAP. Which picture you land on when you go each way.
// Directions: left, right, forward, back.
//   left / right = click the left / right screen edge (or press the arrow key)
//   forward      = click the top edge (or Up arrow)     [so far only used by North Main center: walks you up to School St]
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

    'main-st-north-center': { left: 'main-st-north-left',  right: 'main-st-north-right', forward: 'school-st-center', back: 'main-st-south-center' },
    'main-st-north-left':   { right: 'main-st-north-center' },
    'main-st-north-right':  { left: 'main-st-north-center' },

    // School St runs west to east across the north end of Main. Facing north = City School. Left = west, right = east, back = south (down Main).
    'school-st-center': { left: 'school-st-left', right: 'school-st-right', back: 'main-st-north-center' },
    'school-st-left':   { right: 'school-st-center' },
    'school-st-right':  { left: 'school-st-center', forward: 'school-st-far-east', right: 'housing-north' },

    // Housing: identical company houses. These three pictures (north/south/inner) get reused for every
    // housing row in the game -- only the scene id and exits change, the art stays the same.
    'housing-north': { back: 'school-st-right', left: 'housing-north-left', right: 'housing-north-right', forward: 'housing-south' },
    'housing-north-left':  { right: 'housing-north' },
    'housing-north-right': { left: 'housing-north' },

    'housing-south': { back: 'housing-north', left: 'housing-south-left', right: 'housing-south-right' },
    'housing-south-left':  { right: 'housing-south' },
    'housing-south-right': { left: 'housing-south' },
    'school-st-far-east': { back: 'school-st-right', right: 'desert-st-north' },

    // Desert St: the perimeter road outside the brick wall. Runs north-south, this stretch facing south.
    'desert-st-north': { left: 'school-st-far-east', forward: 'desert-st-south' },
    'desert-st-south': { back: 'desert-st-north' }
  }
};
