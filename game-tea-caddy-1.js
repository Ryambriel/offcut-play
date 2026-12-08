'use strict';

const practice = [
  {name:'The pencil tray', desc:'A stop block and a broad back cut from one board.', w:6,h:4, parts:[['Stop block',2,2],['Tray back',4,4]], art:0},
  {name:'The pigeonhole', desc:'Three fittings. Not an inch of spare stock.', w:7,h:5, parts:[['Foot',3,2],['Side panel',4,5],['End cap',3,3]], art:1},
  {name:'The letter desk', desc:'Four pieces for a sorting desk. Set the small divider aside first.', w:8,h:6, parts:[['Divider',3,2],['Desk back',5,4],['Long shelf',5,2],['End panel',3,4]], art:2}
];
const stockRun = [
  {name:'The sample block', desc:'A small order from a single 8 × 6 plank.', parts:[['Sample block',2,2]], art:3},
  {name:'The breadboard', desc:'A wide face for the morning bake.', parts:[['Breadboard face',5,4]], art:4},
  {name:'The wall rack', desc:'Two rails. See what your earlier cuts left behind.', parts:[['Long rail',4,2],['Short rail',3,2]], art:5},
  {name:'The door stop', desc:'Finish with one narrow strip and a square foot.', parts:[['Trim strip',6,1],['Square foot',2,2]], art:6}
];
// Each commission has its own shelf, tally and unfinished bench.
const ferryRun = [
  {name:'The ticket hatch', desc:'Fit the shutter to the landing’s ticket window.', parts:[['Hatch shutter',4,3]], art:7},
  {name:'The fare boards', desc:'Two signs for the walkway: fares by the rail, sailings over the door.', parts:[['Fare sign',3,3],['Sailing board',5,3]], art:8},
  {name:'The stamp shelf', desc:'Make room for the ink pad and the brass date stamp.', parts:[['Shelf',3,2],['Stamp stand',2,2]], art:9},
  {name:'The last sailing', desc:'One slim name strip for the cabin door before the ferry goes.', parts:[['Name strip',3,1]], art:10}
];
// A boarded-up picture house is reopening. Every inch of this plank has a job.
const lyricRun = [
  {name:'The box office',desc:'A lip for the change tray and a counter flap. The queue starts at six.',parts:[['Tray lip',3,1],['Counter flap',4,3]],art:11},
  {name:'The film cans',desc:'The projectionist wants a reel stand with a low foot so the cans won’t roll.',parts:[['Reel stand',3,2],['Stand foot',2,2]],art:12},
  {name:'The usher’s lamp',desc:'A broad back for the little aisle light by the velvet curtain.',parts:[['Lamp back',5,4]],art:13},
  {name:'The lobby letters',desc:'New type for the lobby: a composing stick and a short rack for the spare letters.',parts:[['Letter stop',5,1],['Type rack',3,2]],art:14},
  {name:'The velvet rope',desc:'The brass hooks need a long oak rail. Leave it whole until the velvet rope goes up.',parts:[['Hook rail',7,2]],art:15}
];
// The old barrel organ is coming out for market day. Nine parts from one blank.
const organRun = [
  {name:'The crank bearings',desc:'Two worn blocks let the crank knock against its case. The joiner wants a matching pair.',parts:[['Near bearing',2,2],['Far bearing',2,2]],art:16},
  {name:'The bellows',desc:'The leather still holds air. It needs two wooden cheeks to keep the folds travelling straight.',parts:[['Lower cheek',6,2],['Upper cheek',6,2]],art:17},
  {name:'The pipe chest',desc:'A narrow ledge holds the rank of pipes. The little cap closes the tuning hatch.',parts:[['Pipe ledge',7,2],['Hatch cap',3,3]],art:18},
  {name:'The tune card',desc:'The organist keeps the tune list behind a long lip and a short stop.',parts:[['Card lip',6,1],['End stop',3,1]],art:19},
  {name:'The barrel lid',desc:'The painted barrel goes back in last. One broad lid closes the case for the walk to market.',parts:[['Barrel lid',8,3]],art:20}
];
const orchardRun = [
  {name:"The turner's foot",desc:'One square foot for the orchard stool.',parts:[['Foot',2,2]],art:3},
  {name:'The picking seat',desc:'A broad, clean face for the apple picker to sit on.',parts:[['Seat',4,2]],art:4},
  {name:'The cross brace',desc:'Fit the brace between the legs. The knot can stay in the scrap.',parts:[['Brace',3,2]],art:5}
];
// An arrow on a part locks it to width × height on the bench. The plank's
// grain remains aligned to the width on every offcut.
const loomRun = [
  {name:'The shuttle rest',desc:'A ledge to set the shuttle on between passes.',parts:[['Shuttle rest',4,1,true]],art:21},
  {name:'The yarn tray',desc:'Put a tray under the frame for the spare skeins.',parts:[['Tray floor',5,3]],art:22},
  {name:'The treadle',desc:'Two fittings for the pedal that lifts the threads.',parts:[['Treadle base',5,2],['Pedal stop',2,1,true]],art:23},
  {name:'The loom bed',desc:'A broad bed to square up the old frame.',parts:[['Loom bed',4,3,true]],art:24}
];
// Apothecary: two drawer fronts must be the untouched halves of a single cut.
// Pair provenance follows the actual scraps through the rack, not their rack positions.
const apothecaryRun = [
  {name:'The medicine drawers',desc:'The chemist wants the grain to run from one drawer front into its neighbour.',parts:[['Drawer fronts',4,2,false,true]],art:25},
  {name:'The bottle cupboard',desc:'A back for the cabinet and a short shelf for the amber bottles.',parts:[['Cabinet back',4,4],['Bottle shelf',3,2]],art:26},
  {name:'The label drawers',desc:'Two shallow drawers hold the labels, one for tinctures and one for powders.',parts:[['Label fronts',3,1,false,true]],art:27}
];
// Window seat: a live edge is the original rough bark line. Cutting it off
// doesn't grow a new one. Square parts must lie wholly in the clear wood.
const windowRun = [
  {name:'The wall plate',desc:'This plate sits flush against the plaster below the front window.',parts:[['Wall plate',5,3,false,false,'clean']],art:28},
  {name:'The end return',desc:'The little cap carries the rough edge around the corner.',parts:[['End return',3,1,false,false,'bark']],art:29},
  {name:'The back brace',desc:'Fit the brace to the wall and pack it level with a thin shim.',parts:[['Back brace',4,3,false,false,'clean'],['Packing shim',3,1,false,false,'clean']],art:30},
  {name:'The seat front',desc:'A square liner holds the seat up. Leave the wild edge on the front lip.',parts:[['Seat liner',6,1,false,false,'clean'],['Seat lip',6,2,false,false,'bark']],art:31}
];
// Two fixed brass stops on the packing shed's saw sled. Adjusting the mark is
// free; only an actual cut pins an unused stop. Both settings travel across jobs.
const caseRun = [
  {name:'The clock face',desc:'A carriage clock is going out on the night train. A square pad keeps its glass off the lid.',parts:[['Face pad',3,3]],art:32},
  {name:'The end caps',desc:'One end for the bell, one for the winding key. Both caps fit the same box.',parts:[['Bell end',3,2],['Key end',3,2]],art:33},
  {name:'The clock bed',desc:'A long bed carries the weight. The square chock stops the movement shifting on the train.',parts:[['Clock bed',5,2],['Heel chock',2,2]],art:34},
  {name:'The lid catch',desc:'Slip a small batten under the lip of the lid. Chalk the station name across the top.',parts:[['Catch batten',3,1]],art:35}
];
// Miniature furniture: every real saw pass takes one cell along its length.
// Dimensions on this bench are eighth-inch ticks rather than full inches.
const dresserRun = [
  {name:'The lower drawer',desc:'Boxwood for a drawer no wider than a thumbnail. The little side sits behind its face.',parts:[['Drawer side',2,2],['Drawer face',4,2]],art:36},
  {name:'The linen shelf',desc:'A shelf above the drawer holds one folded handkerchief.',parts:[['Linen shelf',3,2]],art:37},
  {name:'The dresser top',desc:'A single length overhangs both ends of the cabinet.',parts:[['Dresser top',6,2]],art:38},
  {name:'The drawer runners',desc:'A slender runner guides the drawer. The short stop keeps it from sliding through the back.',parts:[['Drawer runner',4,1],['Back stop',2,1]],art:39}
];
// A single walnut strip runs end to end through this maple board. Its column
// travels with the offcut; equal-sized pieces need not make the same ticket.
const caddyRun = [
  {name:'The sliding lid',desc:'The tea merchant wants a dark line down the middle of the lid.',parts:[['Sliding lid',5,2,false,false,null,'center']],art:40},
  {name:'The spoon drawer',desc:'A plain block stops the spoon. A strip of walnut frames one side of the drawer face.',parts:[['Drawer stop',2,2,false,false,null,'plain'],['Drawer face',3,3,false,false,null,'rim']],art:41},
  {name:'The lift-out tray',desc:'A pale rail guides the tray. The little grip has a stripe down its middle.',parts:[['Guide rail',4,1,false,false,null,'plain'],['Tray grip',3,1,false,false,null,'center']],art:42},
  {name:'The tea well',desc:'One last panel of plain maple keeps the loose tea in the well.',parts:[['Well divider',3,2,false,false,null,'plain']],art:43}
];
const contracts = {
  run:{name:'Joinery round',w:8,h:6,jobs:stockRun,first:20},
  ferry:{name:'Ferry kiosk',w:9,h:6,jobs:ferryRun,first:30},
  lyric:{name:'Lyric cinema',w:10,h:7,jobs:lyricRun,first:40},
  organ:{name:'Street organ',w:11,h:8,jobs:organRun,first:50},
  knot:{name:'Orchard stool',w:6,h:4,jobs:orchardRun,first:60,knot:[1,1]},
  loom:{name:'Loom frame',w:8,h:6,jobs:loomRun,first:70},
  apothecary:{name:'Apothecary cabinet',w:8,h:6,jobs:apothecaryRun,first:80},
  window:{name:'Window seat',w:9,h:6,jobs:windowRun,first:90,bark:true},
  packing:{name:'Clockmaker’s case',w:7,h:6,jobs:caseRun,first:100},
  dresser:{name:'Dollhouse dresser',w:9,h:7,jobs:dresserRun,first:110},
  caddy:{name:'Tea caddy',w:7,h:6,stripe:2,jobs:caddyRun,first:120}
};
const sketches = [
  'M13 39 89 13l59 17-76 28z M13 39v8l59 19 76-27v-9 M72 58v8 M23 39l65-21 46 12-64 23z M74 48l54-18',
  'M33 19l62-11 46 14-62 14z M33 19v31l46 15 62-17V22 M79 36v29 M38 24l35 12v22L38 46z M86 38l22-5v16l-22 6z M114 31l22-5v16l-22 6z',
  'M18 43l69-28 61 16-73 30z M18 43v8l57 16 73-29v-7 M75 61v6 M37 45V29l48-18 10 3v13 M59 51V35l49-18 10 3v11 M82 53V39l48-18 9 3v9',
  'M42 34 83 14l44 16-42 21z M42 34v8l43 20 42-21V30 M85 51v11 M52 36l37-17 M59 41l36-17 M89 47l29-14',
  'M21 38q-2-3 4-6l64-20q6-2 11 0l44 16q8 3 2 8l-67 24q-8 3-14 0Z M21 38v5l44 19q6 3 14 0l67-24 3-5 M114 20q5-2 8 0t-3 3-7-2z M37 39l68-23 M52 48l69-26',
  'M17 38 125 11l18 8L36 48z M17 38v6l19 10 107-28v-7 M36 48v6 M30 55l84-23 18 9-83 24z M49 65v5l83-23v-6',
  'M25 44 118 13l13 6L39 51z M25 44v5l14 7 92-30v-7 M39 51v5 M97 46l18-8 18 7-18 8z M97 46v7l18 8 18-8v-8 M115 53v8'
,
  'M26 54 36 18l68-6 29 17-4 29-79 6z M36 18l22 12 75-1 M50 64l8-34 M65 37l51-2-2 16-51 3z M64 55l-5 5 57-4 4-5 M82 35l-2 17 M97 34l-1 16',
  'M16 31l42-11 12 6-41 13z M29 39v22l42-12V26 M36 43l29-8 M36 49l16-5 M83 20l40-11 16 7-40 11z M99 27v25l40-13V16 M105 31l26-8 M105 37l11-3m6-2 9-3',
  'M19 42l62-21 58 13-62 23z M19 42v5l58 16 62-22v-7 M77 57v6 M36 43l20-6 19 4-20 7z M86 35l10-4 11 3-11 4z M94 32v-7q-5-6 1-10q7-4 10 2q2 4-4 9v6',
  'M18 43l99-29 21 7-100 33z M18 43v5l20 12 100-34v-5 M38 54v6 M43 43l7-2m11-4 12-4m10-3 16-5 M109 22l6-2',
  'M22 49V16l50-6 28 10v26l-50 10z M22 16l28 10 50-6 M50 26v30 M55 31l38-5v13l-38 6z M54 48l42-7 9 4-44 8z M117 42l21-6 11 5-21 7z M117 42v6l11 6 21-8v-5',
  'M31 51l28-32 21 6-27 35z M31 51v5l22 10 28-37v-5 M94 51q-16-7-8-24t24-5q12 7 5 21t-21 8z M100 40q-5-2-2-6t6-1-4 7z M95 24q-6 7-2 9m15 8q-1 6-6 7 M78 55l32-9 11 6-32 9z',
  'M54 18l45-6 17 10-45 8z M54 18v34l17 11 45-10V22 M71 30v33 M78 38q4-10 16-8t10 12l-27 6z M83 51l17-4-2 6-12 3z M39 29l-10-2m9 13-12 4m89-30 7-6',
  'M21 34l64-16 7 4-64 17z M21 34v9l7 5 64-19v-7 M28 39v9 M56 54l56-17 29 9-58 19z M56 54v4l27 11 58-20v-3 M67 54l49-13m-38 18 48-15 M43 17l8-2 4 8-7 2z M88 26l8-2 2 7-8 2z',
  'M19 36l105-23 12 6-106 26z M19 36v5l11 7 106-25v-4 M30 45v3 M45 41v8q-2 7-6 2m39-19v8q-2 7-6 2m39-18v8q-2 7-6 2 M39 53q17 15 33-9 16 15 33-9',
  'M27 35l26-10 18 7-26 11z M27 35v15l18 7 26-10V32 M45 43v14 M52 39q4-8 9-4t-1 8-8-4z M82 41l26-11 17 7-26 12z M82 41v16l17 7 26-12V37 M99 49v15 M107 45q4-7 8-4t0 7-8-3z M47 44l61-23 16 6v8l12 5',
  'M22 48l64-23 50 14-67 24z M22 48v5l47 17 67-25v-6 M25 43l61-21 47 12-65 24z M28 38l58-20 44 10-63 23z M32 32l55-23 41 13-61 22z M32 32l-4 6m39 6v7m61-29 2 6 M47 28l38-14',
  'M24 44l63-20 49 14-66 23z M24 44v7l46 16 66-24v-5 M70 61v6 M44 45V29l6-2v18 M56 42V21l6-2v24 M68 38V15l6-2v24 M80 35V10l6-2v24 M100 40l13-4 9 3-14 5z',
  'M28 41l64-19 25 9-64 21z M28 41v6l25 10 64-21v-5 M53 52v5 M45 39l7-22 51-12-6 21z M58 24l31-8m-33 13 19-5 M48 43l43-13 M89 54l23-7 12 4-23 8z',
  'M21 34l60-19 53 18-61 22z M21 34v14l52 18 61-24v-9 M73 55v11 M31 34l50-15 41 14-50 18z M43 32l32-9 M111 40l6-2v5l-6 2z M65 56l-6-2v6l6 2z',
  'M26 50l69-18 47 10-68 18z M26 50v6l48 10 68-18v-6 M74 60v6 M44 46V22l75-19 13 3v37 M49 22l75-16 M57 32l49-15 8 2-46 17z M63 40l55-16 12 3-52 17z',
  'M21 31l94-19 27 15-94 22z M21 31v17l27 16 94-23V27 M48 49v15 M34 33l80-17 17 9-82 19z M56 34q-7-5 8-11t23 6q-8 6-19 6zm30-7q8-13 25-11 4 1 0 6t-25 9',
  'M30 52l60-25 49 9-61 26z M30 52v6l48 10 61-26v-6 M78 62v6 M47 50l71-38 8 3-69 39z M63 53l22-13 10 2-24 13zm15-24 44-15 M111 45l12-5 11 4-13 5z',
  'M19 40l86-28 45 15-89 28z M19 40v9l42 16 89-27V27 M61 55v10 M29 39l75-25 32 12-76 25z M45 41l65-22 M50 45l66-22 M56 47l66-21 M66 56l76-25'
,
  'M20 25l76-15 43 16-78 18z M20 25v27l41 16 78-19V26 M61 44v24 M25 31l14 6v16l-14-6z M42 38l15 6v16l-15-6z M28 39l6 2m12 5 6 2 M70 48l54-13m-54 21 54-13',
  'M25 20l65-11 39 13-65 14z M25 20v31l39 15 65-15V22 M64 36v30 M32 29l24 8v19l-24-9z M72 41l47-10v14l-47 11z M76 41v-8l3-5v-5l6-1v6l3 3v8 M95 36v-8l3-4v-5l6-1v5l3 3v8',
  'M19 30l41-8 26 9-42 11z M19 30v13l25 10 42-11V31 M44 42v11 M25 33l11 4v6l-11-4z M73 42l42-10 26 10-43 11z M73 42v13l25 10 43-12V42 M98 53v12 M79 45l11 4v6l-11-4z'
,
  'M31 46l79-21 29 12-79 22z M31 46v6l29 13 79-22v-6 M60 59v6 M43 45l65-17 14 6-65 17z M57 48l5-2m18-5 6-2m18-5 6-2 M29 40V10l86-7v17 M38 35V15l68-6v12 M74 11v15',
  'M31 37l88-21 13 6-76 19-12-2-7 4-6-2z M31 41v7l6 2 7-4 12 2 76-19v-7 M44 39v7 M56 41v7 M69 35l11-3 6 1 18-5 M70 35v9',
  'M26 48v-14l98-24v13L26 48z M26 48l17 11 98-26-17-10 M43 59v-8l-17-10 M77 34v9l25-7v-9 M46 46l17-4 8 4-17 4z M54 50v3l17-4v-3',
  'M25 44l111-23 8 5-108 24-4-1-5 3-4-2z M23 50v6l4 2 5-3 4 1 108-24v-6 M36 50v6 M37 62l94-24 9 5-94 24z M46 67v3l94-24v-3 M47 46l24-6m9-2 23-6m9-2 13-3'
,
  'M32 47l68-16 30 13-70 18z M32 47v6l28 15 70-18v-6 M60 62v6 M66 40V21l28-6 10 4v18 M66 21l10 4 28-6 M76 25v14 M82 31q1-7 8-7t8 5q-2 8-10 8t-6-6 M89 29l2-3m-2 3 3 2 M74 15q1-8 9-10t12 4l-3 2q-4-7-11-2l-4 6',
  'M19 41l41-11 26 11-42 13z M19 41v9l25 12 42-13v-8 M44 54v8 M29 42l30-8m7 3-30 8 M82 27l34-9 23 10-34 10z M82 27v7l23 12 34-11v-7 M105 38v8 M87 29l29-8',
  'M17 45l95-23 29 12-96 26z M17 45v6l28 15 96-26v-6 M45 60v6 M55 48l31-8 12 5-31 8z M62 41v-9l17-5 12 5v9 M62 32l12 5 17-5 M74 37v9 M26 46l22 8m50-26 24 8',
  'M24 39l76-20 35 15-77 23z M24 39v13l34 16 77-22V34 M58 57v11 M38 37l76-20 8 4-77 21z M50 45l27-7m13-3 14-4 M35 47l8 3m20 6 16-4 M105 44l16-4' ,
  // A drawer pulled halfway open; exploded shelf; overhanging cap; paired runners.
  'M29 28l65-14 38 14-64 17z M29 28v29l38 13 65-18V28 M68 45l-1 25 M34 43l33 12 40-11-32-11z M34 43l-10 4v10l33 13 44-11v-8 M24 47l32 12 45-11 M56 59l1 11 M38 55q3-3 6 1t-3 3z M77 48l39-10',
  'M30 52V20l66-14 33 14v32 M30 20l34 13 65-13 M64 33v33 M41 45l54-12 24 9-54 13z M41 45v4l24 10 54-13v-4 M49 42l19-6 13 3-19 5z M63 40l6 2m2-3 4 1 M70 59l45-11 M37 52l20 8',
  'M22 28l79-16 40 14-80 19z M22 28v5l39 16 80-19v-4 M61 45v4 M33 38v20l30 12 66-16V33 M63 50v20 M38 41l18 7v14l-18-7z M72 52l46-11v8L72 61z M75 55l15-3m14-3 9-2 M41 26l54-10',
  'M22 48l83-21 17 7-83 23z M22 48v6l17 10 83-24v-6 M39 57v7 M75 51l28-8 15 6-29 9z M75 51v6l14 8 29-9v-7 M89 58v7 M39 45l33-8m7-2 11-3 M108 14l13 4m-6-8 2 11',
  // The lid half-slid in its runners; a spoon drawer; a lift-out tea tray; the well.
  'M22 39l65-16 45 16-67 19z M22 39v13l43 16 67-20V39 M65 58v10 M33 34l64-17 36 12-65 18z M33 34v4l35 13 65-19v-3 M51 28l65-17 7 3-65 17z M84 46l28-8',
  'M21 46l52-14 41 15-53 15z M21 46v9l40 14 53-16v-6 M61 62v7 M31 45l40-11 26 10-36 11z M87 29l32-8 23 8-32 9z M87 29v11l23 8 32-9V29 M110 38v10 M91 42v-9l4 2v8 M75 22q-4-2-1-5t7-1q3 2-1 4l-20 7-2-2z',
  'M20 39l74-17 43 16-75 19z M20 39v11l42 16 75-19v-9 M62 57v9 M31 39l61-13 33 12-62 15z M49 29l47-13 22 7-48 14z M49 29v4l21 9 48-15v-5 M76 26l8-2 6 2-8 2z M77 27v-4l8-2 5 2v4',
  'M23 38l67-16 46 15-68 19z M23 38v12l45 16 68-19V37 M68 56v10 M34 38l55-12 34 11-55 14z M61 44V33l14-4 23 8v7 M61 33l23 8 14-4 M84 41v7 M101 50l15-4'
];

const el=id=>document.getElementById(id), svg=el('board');
const sessionByMode={};
const saveKey='offcut-orders:workbench-v1', packingKey='offcut-orders:packing-bench-v1';
// The installed previous edition still opens the v1 cabinet. Never leave
// its active drawer pointing at a commission that edition cannot recognize.
const caddyKey='offcut-orders:tea-bench-v1';
function readCaddyBackup(){
  try{
    const r=JSON.parse(localStorage.getItem(caddyKey)),s=JSON.parse(r.bench.state);
    return caddyRun[s.j]&&Array.isArray(s.stock)&&Array.isArray(r.bench.log)&&s.stock.every(b=>Array.isArray(b.pieces)&&b.pieces.every(p=>Number.isInteger(p.stripe)&&p.stripe>=-1&&p.stripe<p.w))?r:null;
  }catch{return null;}
}
const dresserKey='offcut-orders:dresser-bench-v1';
function readDresserBackup(){
  try{
    const r=JSON.parse(localStorage.getItem(dresserKey)),s=JSON.parse(r.bench.state);
    return dresserRun[s.j]&&Array.isArray(s.stock)&&Number.isInteger(s.dust)&&s.dust>=0&&Array.isArray(r.bench.log)?r:null;
  }catch{return null;}
}
function readPackingBackup(){
  try {
    const r=JSON.parse(localStorage.getItem(packingKey)),s=JSON.parse(r.bench.state);
    if(!caseRun[s.j]||!Array.isArray(s.stock)||!Array.isArray(s.stops)||s.stops.length>2||
       !s.stops.every(n=>Number.isInteger(n)&&n>=1&&n<=6)||!Array.isArray(r.bench.log))return null;
    return r;
  }catch{return null;}
}
let mode='run', lastContract='run', st, jobStart, log=[], filed=[], schedule=false, bests={};
const isRun=()=>Object.hasOwn(contracts,mode);
const benchSnapshot=()=>({state:snap(),jobStart,log,schedule,filed});
function restoreBench(bench) {
  ({jobStart,log,schedule}=bench);
  // Earlier editions saved only the current ticket; never fabricate an old cut.
  filed=Array.isArray(bench.filed)?bench.filed:[];
  st=JSON.parse(bench.state);
}
function saveBench() {
  if(isRun()&&!st.bought&&complete()&&st.j===lineup().length-1) {
    const best=bests[mode];
    if(!best||st.bought<best.bought||st.bought===best.bought&&st.total<best.total) bests[mode]={bought:st.bought,total:st.total};
  }
  sessionByMode[mode]=benchSnapshot();
  const fallback=sessionByMode.window?'window':Object.keys(sessionByMode).find(id=>id!=='packing'&&id!=='dresser'&&id!=='caddy'&&Object.hasOwn(contracts,id))||'run';
  const newDesk=id=>id==='packing'||id==='dresser'||id==='caddy';
  const oldMode=newDesk(mode)?fallback:mode,oldLast=newDesk(lastContract)?fallback:lastContract;
  const markers=mode==='caddy'?{caddyDesk:true}:lastContract==='caddy'?{caddyReturn:true}:mode==='dresser'?{dresserDesk:true}:lastContract==='dresser'?{dresserReturn:true}:mode==='packing'?{packingDesk:true}:lastContract==='packing'?{packingReturn:true}:{};
  try {localStorage.setItem(saveKey,JSON.stringify({mode:oldMode,lastContract:oldLast,best:bests.run||null,bests,sessionByMode,...markers}));} catch {}
  // An old, already-open tab can still write an earlier v1 snapshot. It cannot
  // overwrite this commission's private drawer or take away a filed personal best.
  if(sessionByMode.caddy)try{localStorage.setItem(caddyKey,JSON.stringify({bench:sessionByMode.caddy,bests}));}catch{}
  if(sessionByMode.dresser)try{localStorage.setItem(dresserKey,JSON.stringify({bench:sessionByMode.dresser,bests}));}catch{}
  if(sessionByMode.packing)try{localStorage.setItem(packingKey,JSON.stringify({bench:sessionByMode.packing,bests}));}catch{}
}
const lineup=()=>isRun()?contracts[mode].jobs:practice;
const current=()=>lineup()[st.j];
const stock=()=>st.stock.find(b=>b.id===st.active);
const activePart=()=>stock()?.pieces.find(p=>p.id===st.selected&&!p.used);
const complete=()=>st.idx===current().parts.length;
const fit=(p,w,h,grain=false)=>p.w===w&&p.h===h || !grain&&p.w===h&&p.h===w;
const canCut=(p,w,h,grain=false)=>p.w>=w&&p.h>=h || !grain&&p.w>=h&&p.h>=w;
const size=(w,h)=>w+' × '+h;
const edgeMatches=(p,w,h,edge)=>edge==='bark'?!!p.bark&&p.w===w&&p.h===h:!edge||!p.bark&&fit(p,w,h);
const edgeWord=edge=>edge==='bark'?'bark edge':'square edges';
const markedSize=(w,h,grain,pair,edge)=> (pair?'2 × ('+size(w,h)+')':size(w,h))+(grain?' <span class="grain-mark" role="img" aria-label="grain required">↔</span>':'')+(edge?' <span class="edge-tag">· '+edgeWord(edge)+'</span>':'');
const stripeName=k=>k==='center'?'centre stripe':k==='rim'?'edge stripe':'plain maple';
const stripeStub=k=>k?' <span class="stripe-tag"><i class="wood-chip '+k+'" aria-hidden="true"></i>'+stripeName(k)+'</span>':'';
const stripeFits=(width,col,kind)=>kind==='plain'?col<0:col>=0&&(kind==='center'?col*2===width-1:col===0||col===width-1);
const stripeLabel=p=>p.stripe<0?'plain maple':p.w===1?'walnut':(p.stripe===0||p.stripe===p.w-1?'walnut at edge':p.stripe*2===p.w-1?'walnut at centre':'walnut in column '+(p.stripe+1));
const span=()=>{const p=activePart();return !p?0:st.axis==='V'?p.w:p.h};
const hasStops=()=>mode==='packing';
const thickBlade=()=>mode==='dresser';
const markUnit=()=>thickBlade()?' ticks':'″';
const maxStep=(p,axis)=>!p?0:(axis==='V'?p.w:p.h)-1;
const marksFor=(p,axis)=>{
  const end=maxStep(p,axis);
  if(end<1)return [];
  return hasStops()&&st.stops.length===2 ? st.stops.filter(s=>s<=end).slice().sort((a,b)=>a-b) : Array.from({length:end},(_,i)=>i+1);
};
const pendingMark=()=>!hasStops()||marksFor(activePart(),st.axis).includes(st.mark);
const snap=()=>JSON.stringify(st);
const avail=b=>b.pieces.filter(p=>!p.used);
const allParts=()=>st.stock.flatMap(b=>b.pieces);
const axisName=()=>st.axis==='V'?'Vertical cut':'Horizontal cut';
const historyPush=()=>log.push(snap());
const hide=(id,on)=>{el(id).hidden=on};

function addBlank(w,h,fresh=false,knot,pairCut,bark=false,stripe,grainY=0) {
  const id=st.nextStock++;
  st.stock.push({id,w,h,fresh,pieces:[{id:st.nextPiece++,x:0,y:0,w,h,used:false,...(Number.isInteger(stripe)?{stripe,grainY}:{}),...(knot?{knot:[...knot]}:{}),...(pairCut?{pairCut}:{}),...(bark?{bark:true}:{})}]});
  st.active=id;
  st.selected=stock().pieces[0].id;
}
function normalize() {
  if(!activePart()) st.selected=stock()?.pieces.find(p=>!p.used)?.id;
  const p=activePart();
  if(hasStops()){
    const other=st.axis==='V'?'H':'V';
    if(!marksFor(p,st.axis).length&&marksFor(p,other).length)st.axis=other;
    const choices=marksFor(p,st.axis);
    if(!choices.includes(st.mark))st.mark=choices.length?choices.reduce((a,b)=>Math.abs(b-st.mark)<Math.abs(a-st.mark)?b:a):0;
    return;
  }
  if(p&&span()<2&&(st.axis==='V'?p.h:p.w)>1) st.axis=st.axis==='V'?'H':'V';
  st.mark=Math.max(1,Math.min(st.mark,span()-1));
}
function fileParts() {
  const delivered=[];
  while(!complete()) {
    const [label,w,h,grain,pair,edge,pattern]=current().parts[st.idx];
    if(pair){
      const fronts=allParts().filter(p=>!p.used&&p.pairCut&&fit(p,w,h));
      const a=fronts.find(p=>fronts.some(q=>q!==p&&q.pairCut===p.pairCut));
      if(!a)break;
      const b=fronts.find(q=>q!==a&&q.pairCut===a.pairCut);
      for(const q of [a,b]){q.used=true;q.label=label;}
      delivered.push(label+' (pair)');st.idx++;continue;
    }
    const match=allParts().find(p=>!p.used&&!p.knot&&fit(p,w,h,grain||pattern&&pattern!=='plain')&&(!pattern||stripeFits(p.w,p.stripe,pattern))&&edgeMatches(p,w,h,edge));
    if(!match) break;
    match.used=true;
    match.label=label;
    delivered.push(label);
    st.idx++;
  }
  normalize();
  return delivered;
}
// A guillotine cut divides one rectangle into two. Partition the remaining
// orders between those rectangles (or between separate scraps). This checks
// for a definite loss after a cut; it never previews a move or gives a hint.
function packable(stockDims, targets) {
  const n=targets.length;
  if(!n)return true;
  if(n>12)return true; // No shipped commission has more than nine parts.
  // The board's grain runs along x on every scrap. A grain-marked
  // target cannot rotate, so transposed boxes and cuts aren't equivalent.
  const directional=targets.some(([, , grain])=>grain);
  const shapes=directional?targets:targets.map(([w,h])=>[Math.max(w,h),Math.min(w,h)]);
  const full=(1<<n)-1, area=new Uint16Array(full+1), maxW=new Uint8Array(full+1), maxH=new Uint8Array(full+1);
  for(let m=1;m<=full;m++){
    const bit=m&-m,[w,h]=shapes[31-Math.clz32(bit)],rest=m^bit;
    area[m]=area[rest]+w*h;maxW[m]=Math.max(maxW[rest],w);maxH[m]=Math.max(maxH[rest],h);
  }
  const memo=new Map();
  function box(w,h,m) {
    if(!m)return true;
    if(!directional&&w<h)[w,h]=[h,w];
    if(area[m]>w*h||!directional&&(maxW[m]>w||maxH[m]>h))return false;
    if(directional){
      for(let left=m;left;left&=left-1){
        const [a,b,grain]=shapes[31-Math.clz32(left&-left)];
        if(!canCut({w,h},a,b,grain))return false;
      }
    }
    if((m&(m-1))===0)return true;
    // Unused margins do not have to be represented in the search.
    const key=(w*64+h)*4096+m;
    if(memo.has(key))return memo.get(key);
    for(let a=(m-1)&m;a;a=(a-1)&m){
      const b=m^a;
      for(let x=1;x<w;x++)if(box(x,h,a)&&box(w-x,h,b)){memo.set(key,true);return true;}
      if(directional||w!==h)for(let y=1;y<h;y++)if(box(w,y,a)&&box(w,h-y,b)){memo.set(key,true);return true;}
    }
    memo.set(key,false);return false;
  }
  const wood=stockDims.filter(([w,h])=>shapes.some(([a,b,grain])=>canCut({w,h},a,b,grain))).sort((a,b)=>b[0]*b[1]-a[0]*a[1]);
  const room=[0];for(let i=wood.length-1;i>=0;i--)room.unshift(room[0]+wood[i][0]*wood[i][1]);
  const assigned=new Map();
  function place(i,m) {
    if(!m)return true;
    if(i===wood.length||area[m]>room[i])return false;
    const [w,h]=wood[i];
    if(box(w,h,m))return true;
    const key=i*4096+m;
    if(assigned.has(key))return assigned.get(key);
    for(let a=(m-1)&m;a;a=(a-1)&m)if(area[m^a]<=room[i+1]&&box(w,h,a)&&place(i+1,m^a)){assigned.set(key,true);return true;}
    const ok=place(i+1,m);assigned.set(key,ok);return ok;
  }
  return place(0,full);
}
// Exact forward search for the small marked-board commission. Rehearse the
// actual filing order; clean stock is interchangeable but knot offsets aren't.
function knotPackable(remaining,orders) {
  const mem=new Map();
  function useful([w,h,x,y],from) {
    return orders.slice(from).some(([a,b])=>[[a,b],[b,a]].some(([u,v])=>
      u<=w&&v<=h&&(x<0||x>=u||w-1-x>=u||y>=v||h-1-y>=v)));
  }
  function search(pieces,i) {
    pieces=pieces.slice();
    for(;i<orders.length;i++){
      const [w,h]=orders[i],at=pieces.findIndex(([a,b,x])=>x<0&&((w===a&&h===b)||(h===a&&w===b)));
      if(at<0)break;
      pieces.splice(at,1);
    }
    if(i===orders.length)return true;
    pieces=pieces.filter(p=>useful(p,i)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]||a[3]-b[3]);
    if(pieces.reduce((n,[w,h,x])=>n+w*h-(x>=0),0)<orders.slice(i).reduce((n,[w,h])=>n+w*h,0))return false;
    const key=i+':'+pieces.join(';');if(mem.has(key))return mem.get(key);
    for(let j=0;j<pieces.length;j++) {
      const [w,h,x,y]=pieces[j],rest=pieces.filter((_,k)=>k!==j);
      for(const vert of [true,false])for(let t=1;t<(vert?w:h);t++){
        const a=[vert?t:w,vert?h:t,-1,-1],b=[vert?w-t:w,vert?h:h-t,-1,-1];
        if(x>=0){const second=(vert?x:y)>=t,p=second?b:a;p[2]=x-(second&&vert?t:0);p[3]=y-(second&&!vert?t:0);}
        if((useful(a,i)||useful(b,i))&&search([...rest,a,b],i)){mem.set(key,true);return true;}
      }
    }
    mem.set(key,false);return false;
  }
  return search(remaining,0);
}
// A fresh matched pair must fit inside one double-width or double-height
// blank. A pair already separated by an earlier bisection instead uses two
// still-intact sibling scraps. Search both possibilities, not a greedy reserve.
// No commission singles have the same dimensions as a requested pair member.
function pairPackable(stock,orders) {
  const k=orders.findIndex(o=>o[4]);
  if(k<0)return packable(stock.map(p=>[p.w,p.h]),orders.map(o=>[o[1],o[2]]));
  const [,w,h]=orders[k],rest=orders.filter((_,i)=>i!==k);
  for(let i=0;i<stock.length;i++){
    const p=stock[i];if(!p.pairCut||!fit(p,w,h))continue;
    for(let j=i+1;j<stock.length;j++)if(stock[j].pairCut===p.pairCut&&fit(stock[j],w,h)&&pairPackable(stock.filter((_,at)=>at!==i&&at!==j),rest))return true;
  }
  return pairPackable(stock,[...rest,['blank',w*2,h]]) || pairPackable(stock,[...rest,['blank',w,h*2]]);
}
// Allocate the outstanding parts across scraps. Across-the-board cuts carry
// the bark into both halves; along-the-board cuts leave it only on the first
// half. Spare waste needn't be represented, but dimensions and edge status do.
function barkPackable(wood,targets) {
  const n=targets.length;if(!n)return true;
  const full=(1<<n)-1, area=new Uint16Array(full+1), edgeSpan=new Uint8Array(full+1);
  for(let m=1;m<=full;m++){
    const bit=m&-m,[w,h,e]=targets[31-Math.clz32(bit)],r=m^bit;
    area[m]=area[r]+w*h; edgeSpan[m]=edgeSpan[r]+(e?w:0);
  }
  const memo=new Map(),assigned=new Map();
  const fits=(w,h,e,a,b,need)=>need?e&&w>=a&&h>=b:w>=a&&h-e>=b||w>=b&&h-e>=a;
  function box(w,h,e,m) {
    if(!m)return true;
    if(area[m]>w*h||edgeSpan[m]>(e?w:0))return false;
    for(let left=m;left;left&=left-1)if(!fits(w,h,e,...targets[31-Math.clz32(left&-left)]))return false;
    if((m&(m-1))===0)return true;
    const key=[w,h,e,m].join();if(memo.has(key))return memo.get(key);
    for(let a=(m-1)&m;a;a=(a-1)&m){
      const b=m^a;
      for(let x=1;x<w;x++)if(box(x,h,e,a)&&box(w-x,h,e,b)){memo.set(key,true);return true;}
      for(let y=1;y<h;y++)if(box(w,y,e,a)&&box(w,h-y,0,b)){memo.set(key,true);return true;}
    }
    memo.set(key,false);return false;
  }
  const stock=wood.filter(([w,h,e])=>targets.some(t=>fits(w,h,e,...t)));
  const free=[0], rough=[0];
  for(let i=stock.length-1;i>=0;i--){const [w,h,e]=stock[i];free.unshift(free[0]+w*h);rough.unshift(rough[0]+(e?w:0));}
  function onRack(i,m) {
    if(!m)return true;
    if(i===stock.length||area[m]>free[i]||edgeSpan[m]>rough[i])return false;
    const [w,h,e]=stock[i],key=i+':'+m;if(assigned.has(key))return assigned.get(key);
    if(box(w,h,e,m))return true;
    for(let a=(m-1)&m;a;a=(a-1)&m)if(box(w,h,e,a)&&onRack(i+1,m^a)){assigned.set(key,true);return true;}
    const ok=onRack(i+1,m);assigned.set(key,ok);return ok;
  }
  return onRack(0,full);
}
// Does any pair of stops still cut every outstanding ticket? For a fixed pair,
// partition the unfinished order among the two children of each guillotine cut.
// Allow the empty partition: trimming waste can be essential with a fixed sled.
function stopPackable(wood,targets,pinned,max) {
  if(!targets.length)return true;
  const n=targets.length,full=(1<<n)-1,area=new Uint16Array(full+1);
  for(let m=1;m<=full;m++){const bit=m&-m,[w,h]=targets[31-Math.clz32(bit)];area[m]=area[m^bit]+w*h;}
  if(wood.reduce((v,[w,h])=>v+w*h,0)<area[full])return false;
  function withStops(stops){
    const memo=new Map(),rack=new Map();
    function blank(w,h,m){
      if(!m)return true;
      if(area[m]>w*h)return false;
      if(w<h)[w,h]=[h,w];
      const key=(w*32+h)*(full+1)+m;
      if(memo.has(key))return memo.get(key);
      if((m&(m-1))===0){const [x,y]=targets[31-Math.clz32(m)];if((x===w&&y===h)||(x===h&&y===w))return true;}
      for(let k=m;k;k&=k-1){const [a,b]=targets[31-Math.clz32(k&-k)];if(Math.max(a,b)>w||Math.min(a,b)>h){memo.set(key,false);return false;}}
      for(const t of stops)for(let axis=0;axis<2;axis++){
        const a=axis?h:w,b=axis?w:h;if(t>=a||axis&&w===h)continue;
        for(let s=m;;s=(s-1)&m){
          if(area[s]<=t*b&&area[m^s]<=(a-t)*b&&blank(t,b,s)&&blank(a-t,b,m^s)){memo.set(key,true);return true;}
          if(!s)break;
        }
      }
      memo.set(key,false);return false;
    }
    function allocate(i,m){
      if(!m)return true;if(i>=wood.length)return false;
      const key=i*(full+1)+m;if(rack.has(key))return rack.get(key);
      const [w,h]=wood[i];
      for(let s=m;;s=(s-1)&m){
        if(blank(w,h,s)&&allocate(i+1,m^s)){rack.set(key,true);return true;}
        if(!s)break;
      }
      rack.set(key,false);return false;
    }
    return allocate(0,full);
  }
  if(pinned.length===2)return withStops(pinned);
  for(let a=1;a<=max;a++)for(let b=a+1;b<=max;b++){
    if(pinned.length&&pinned[0]!==a&&pinned[0]!==b)continue;
    if(withStops([a,b]))return true;
  }
  return false;
}
// Inflate every piece and every target by one tick in BOTH dimensions. After
// a real crosscut, (left+1)+(right+1) = board+1, since one tick was sawn
// away. The same identity holds for a rip. A one-tick virtual leftover is
// a real edge trim that leaves no second piece. Thus the normal exact
// guillotine packer can prove a loss without teaching a single winning move.
function dresserPackable(wood,targets){
  const margins=pieces=>pieces.map(([w,h])=>[w+1,h+1]);
  return packable(margins(wood),margins(targets));
}
// A rectangle is described by width, height and the stripe's local column
// (-1 if entirely maple). A feasible cut assigns disjoint sets of tickets to
// its children. Material on either side stays put; transposing a striped
// target is NOT a symmetry. Only all-maple targets may rotate.
function caddyPackable(wood,targets){
  const n=targets.length,full=(1<<n)-1,area=[0],ribbon=[0],memo=new Map(),assign=new Map();
  if(!n)return true;
  for(let m=1;m<=full;m++){const z=m&-m,[w,h,k]=targets[31-Math.clz32(z)];
    area[m]=area[m^z]+w*h;ribbon[m]=ribbon[m^z]+(k==='plain'?0:h);}
  function room(w,h,c,t){
    const [a,b,k]=t;
    if(k==='plain'){
      const width=c<0?w:Math.max(c,w-c-1);
      return width>=a&&h>=b||width>=b&&h>=a;
    }
    if(c<0||h<b||w<a)return false;
    if(k==='center')return a%2===1&&c>=(a-1)/2&&w-c-1>=(a-1)/2;
    return c>=a-1||w-c>=a;
  }
  function box(w,h,c,m){
    if(!m)return true;
    if(area[m]>w*h||ribbon[m]>(c<0?0:h))return false;
    if(c>=0)c=Math.min(c,w-1-c); // Material reads the same in a mirror.
    const key=w+','+h+','+c+':'+m;if(memo.has(key))return memo.get(key);
    for(let q=m;q;q&=q-1)if(!room(w,h,c,targets[31-Math.clz32(q&-q)])){memo.set(key,false);return false;}
    if(!(m&(m-1))){memo.set(key,true);return true;}
    for(let a=(m-1)&m;a;a=(a-1)&m){
      const b=m^a;
      for(let x=1;x<w;x++)if(box(x,h,c<x?c:-1,a)&&box(w-x,h,c>=x?c-x:-1,b)){memo.set(key,true);return true;}
      for(let y=1;y<h;y++)if(box(w,y,c,a)&&box(w,h-y,c,b)){memo.set(key,true);return true;}
    }
    memo.set(key,false);return false;
  }
  function allocate(i,m){
    if(!m)return true;if(i===wood.length)return false;
    const key=i+':'+m;if(assign.has(key))return assign.get(key);
    const [w,h,c]=wood[i];
    for(let a=m;;a=(a-1)&m){
      if(box(w,h,c,a)&&allocate(i+1,m^a)){assign.set(key,true);return true;}
      if(!a)break;
    }
    assign.set(key,false);return false;
  }
  return allocate(0,full);
}
let failureKey='', failureText='';
function caddyLoss(wood,orders){
  const dims=wood.map(p=>p.slice(0,2)),t=orders.map(p=>[p[1],p[2],p[6]]);
  if(!packable(dims,t.map(q=>q.slice(0,2))))return 'The remaining wood can’t make all the pieces for the caddy.';
  const j=t.findIndex(q=>!caddyPackable(wood,[q]));
  if(j<0){
    // Find a genuine conflict rather than blaming a random ticket. Nothing
    // is shown until an irreversible saw cut has already ended the run.
    let joint=t.map((_,i)=>i);
    for(const i of joint.slice()){
      const rest=joint.filter(k=>k!==i);
      if(!caddyPackable(wood,rest.map(k=>t[k])))joint=rest;
    }
    const names=joint.map(i=>orders[i][0].toLowerCase());
    if(names.length===2)return 'The '+names[0]+' and '+names[1]+' fit separately. The remaining pattern can’t make both.';
    if(names.length===3)return 'The '+names[0]+', '+names[1]+' and '+names[2]+' fit separately, but not together with this pattern.';
    return 'The '+names.slice(0,-1).join(', ')+ ' and '+names.at(-1)+' fit separately. The maple and walnut left won’t make them all together.';
  }
  const [w,h,k]=t[j],name=orders[j][0].toLowerCase();
  return 'The '+name+' still fits by size. No '+size(w,h)+' offcut can give it '+(k==='plain'?'plain maple without a stripe':k==='center'?'a stripe down its centre':'a stripe on its edge')+'.';
}
function runFailure() {
  if(!isRun()||(complete()&&st.j===lineup().length-1))return '';
  if(st.bought)return 'This old run used spare boards. Restart to play with one board.';
  const remaining=[...current().parts.slice(st.idx),...lineup().slice(st.j+1).flatMap(j=>j.parts)];
  const target=remaining.map(([,w,h,grain])=>grain?[w,h,grain]:[w,h]);
  const marked=mode==='knot';
  const wood=allParts().filter(p=>!p.used).map(({w,h,knot})=>marked?[w,h,...(knot||[-1,-1])]:[w,h]);
  const paired=mode==='apothecary', liveEdge=mode==='window', openStock=paired||liveEdge?allParts().filter(p=>!p.used):null;
  const edgeWood=liveEdge?openStock.map(p=>[p.w,p.h,Number(!!p.bark)]):null;
  const edgeTargets=liveEdge?remaining.map(([,w,h,,,edge])=>[w,h,edge==='bark']):null;
  const inlay=mode==='caddy',patternWood=inlay?allParts().filter(p=>!p.used).map(p=>[p.w,p.h,p.stripe]):null;
  const patternOrders=inlay?remaining.map(p=>[p[1],p[2],p[6]]):null;
  const key=JSON.stringify(inlay?[mode,patternWood,patternOrders]:hasStops()?[mode,wood,target,st.stops]:paired?[mode,remaining,openStock.map(p=>[p.w,p.h,p.pairCut||0])]:liveEdge?[mode,edgeTargets,edgeWood]:[mode,target,wood]);
  if(key===failureKey)return failureText;
  failureKey=key;
  const goal=current().parts[st.idx];
  failureText=(inlay?caddyPackable(patternWood,patternOrders):thickBlade()?dresserPackable(wood,target):hasStops()?stopPackable(wood,target,st.stops,Math.max(contracts[mode].w,contracts[mode].h)-1):paired?pairPackable(openStock,remaining):liveEdge?barkPackable(edgeWood,edgeTargets):marked?knotPackable(wood,target):packable(wood,target))?''
    :inlay?caddyLoss(patternWood,remaining)
    :thickBlade()&&packable(wood,target)?'The pieces would fit with a hairline cut. There isn’t room for the wood this blade takes between them.'
    :thickBlade()?'The remaining offcuts can’t make every part of the dresser.'
    :hasStops()&&packable(wood,target)?'There’s enough wood, but the stop '+(st.stops.length===1?'you pinned leaves no second setting that can finish this case.':'settings can’t cut the remaining pieces.')
    :liveEdge&&packable(wood,target)?'The sizes still fit, but the wood left has the wrong edges for the remaining tickets.'
    :paired&&packable(wood,remaining.flatMap(([,w,h,,pair])=>pair?[[w,h],[w,h]]:[[w,h]]))?'The sizes still fit, but the fronts can no longer come from one cut.'
    :marked?'The remaining wood can’t make every piece clear of the knot.'
    :mode==='loom'&&packable(wood,target.map(([w,h])=>[w,h]))?'The wood left can’t make every marked piece with the grain.'
    :goal&&!wood.some(([w,h])=>canCut({w,h},goal[1],goal[2]))?'No piece left is big enough for '+size(goal[1],goal[2])+'.'
    :'The wood you have left can’t fill all the remaining orders.';
  return failureText;
}
function note(delivered=[]) {
  if(complete()) {
    if(!isRun()) return 'All parts filed in '+st.cuts+' cuts.';
    if(st.j===lineup().length-1) return (mode==='caddy'?'The tea caddy is fitted. ':thickBlade()?'The little drawer slides home. ':hasStops()?'The clock is packed for the night train. ':mode==='window'?'The window seat is fitted. ':mode==='apothecary'?'Both sets of drawer fronts are fitted. ':mode==='loom'?'The loom is square again. ':mode==='knot'?'The orchard stool is ready. ':mode==='organ'?'The crank turns. Market day can begin. ':mode==='lyric'?'House lights on. Five tickets filed. ':mode==='ferry'?'Ferry kiosk fitted. ':'Four jobs filed. ')+(st.bought===0?'One plank, '+st.total+' cuts.':'Try again with fewer extra planks.');
    const remaining=allParts().filter(p=>!p.used).length;
    return remaining ? remaining+(remaining===1?' leftover piece goes':' leftover pieces go')+' with you to the next job.' : 'No wood left for the next job.';
  }
  const [label,w,h,grain]=current().parts[st.idx];
  if(!allParts().some(p=>!p.used&&canCut(p,w,h,grain))) return 'No piece left is big enough for '+size(w,h)+'. Undo a move or restart the practice job.';
  if(delivered.length) return delivered.join(' + ')+' filed. Cut the next part.';
  if(!activePart()) return 'Pick another piece below the board.';
  if(hasStops()&&st.stops.length===2)return 'Choose a saved mark on this piece, then tap Make cut.';
  return 'Move the saw line with + or −, then tap Make cut.';
}
function begin(j=0, carry=[]) {
  if(!isRun()||!j)filed=[];
  const ledger = j&&isRun()?{bought:st.bought,total:st.total}:{bought:0,total:0};
  const shared=thickBlade()?{dust:j?st.dust:0,lastStrip:j?st.lastStrip:null}:hasStops()?{stops:j?st.stops.slice():[]}:{};
  st={j,...shared,stock:[],idx:0,nextStock:1,nextPiece:1,active:1,selected:1,axis:'V',mark:1,cuts:0, ...ledger, message:''};
  if(isRun()&&j) carry.forEach(p=>addBlank(p.w,p.h,false,p.knot,p.pairCut,p.bark,p.stripe,p.grainY||0));
  else addBlank(isRun()?contracts[mode].w:current().w,isRun()?contracts[mode].h:current().h,true,isRun()?contracts[mode].knot:null,undefined,isRun()&&contracts[mode].bark,isRun()?contracts[mode].stripe:undefined);
  if(st.stock.length) {
    st.active=st.stock.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0].id;
    st.selected=stock().pieces[0].id;
  }
  const delivered=fileParts();
  st.message=(isRun()&&!j?(thickBlade()?'A miniature dresser, four tickets, one board.':mode==='organ'?'Market day: rebuild a street organ from one 11 × 8 plank.':mode==='lyric'?'Opening night: five tickets, one plank. No wood to spare.':mode==='ferry'?'New commission: four tickets for the ferry landing, one plank.':'One plank, four jobs. Check what’s coming before you cut.'):note(delivered));
  log=[];
  jobStart=snap();
  draw();
}
function switchMode(next) {
  if(mode===next) return;
  sessionByMode[mode]=benchSnapshot();
  mode=next;
  if(isRun())lastContract=mode;
  if(sessionByMode[mode]) {
    restoreBench(sessionByMode[mode]);
    draw();
  } else {
    schedule=false;
    begin();
  }
}
function saw() {
  const p=activePart(), m=st.mark;
  if(!p||complete()||runFailure()||m<1||m>=span()||!pendingMark()) return;
  historyPush();
  if(hasStops()&&!st.stops.includes(m))st.stops.push(m);
  const a={...p,id:st.nextPiece++}, b={...p,id:st.nextPiece++};
  const widthLoss=thickBlade()?1:0;
  if(st.axis==='V'){a.w=m;b.x+=m+widthLoss;b.w-=m+widthLoss}
  else {a.h=m;b.y+=m+widthLoss;b.h-=m+widthLoss}
  if(mode==='caddy'){
    if(st.axis==='V'){a.stripe=p.stripe<m?p.stripe:-1;b.stripe=p.stripe>=m?p.stripe-m:-1;}
    else b.grainY=(p.grainY||0)+m;
  }
  if(widthLoss){
    const strip=st.axis==='V'?{x:p.x+m,y:p.y,w:1,h:p.h}:{x:p.x,y:p.y+m,w:p.w,h:1};
    st.dust+=strip.w*strip.h; st.lastStrip=[strip.w,strip.h];
    (stock().dustTracks??=[]).push(strip);
  }
  if(mode==='apothecary'){
    delete a.pairCut;delete b.pairCut;
    if(a.w===b.w&&a.h===b.h&&apothecaryRun.some(j=>j.parts.some(([,w,h,,pair])=>pair&&fit(a,w,h))))a.pairCut=b.pairCut=st.total+1;
  }
  if(st.axis==='H'&&p.bark)delete b.bark;
  if(p.knot){
    const [x,y]=p.knot,vert=st.axis==='V',second=(vert?x:y)>=m;
    delete a.knot;delete b.knot;
    (second?b:a).knot=[x-(second&&vert?m:0),y-(second&&!vert?m:0)];
  }
  stock().pieces.splice(stock().pieces.indexOf(p),1,a,...(b.w>0&&b.h>0?[b]:[]));
  st.selected=a.id;
  st.cuts++;
  st.total++;
  const delivered=fileParts();
  st.message=note(delivered);
  if(!delivered.length&&!complete()){
    const [,w,h,grain,pair,edge,pattern]=current().parts[st.idx];
    if(pattern&&[a,b].some(q=>fit(q,w,h))){
      const turns=w!==h&&pattern!=='plain'&&[a,b].some(q=>q.w===h&&q.h===w&&stripeFits(q.w,q.stripe,pattern));
      st.message=turns?'Right size turned sideways. A striped part can’t turn.':pattern==='plain'?'Right size, but this part needs plain maple.':'Right size, but the walnut needs to run '+(pattern==='center'?'down the middle.':'along one edge.');
    } else if(pair&&[a,b].some(q=>fit(q,w,h))){
      st.message="Right size, but not a pair. Both fronts must come from the same cut.";
    } else if(edge&&[a,b].some(q=>fit(q,w,h)&&!edgeMatches(q,w,h,edge))){
      const sawBark=[a,b].some(q=>q.bark&&fit(q,w,h));
      st.message=edge==='bark'?(sawBark?'Right size, but the bark belongs on the '+w+'″ side.':'Right size, but this piece needs its original bark edge.'):'Right size, but bark won’t sit flush. Use a piece with square edges.';
    } else if(grain&&w!==h&&[a,b].some(q=>q.w===h&&q.h===w)){
      st.message='That piece runs across the grain. Parts marked ↔ can’t turn.';
    }
  }
  draw();
  const mat=document.querySelector('.mat');
  mat.classList.remove('cut-feedback');
  void mat.offsetWidth;
  mat.classList.add('cut-feedback');
  if(complete()||runFailure()) el('next').focus({preventScroll:true});
}
function rerenderWithFocus(selector) {
  draw();
  if(selector) svg.querySelector(selector)?.focus({preventScroll:true});
}
function selectWood(id,event=null) {
  if(complete()||runFailure()) return;
  const p=stock()?.pieces.find(k=>k.id===id&&!k.used);
  if(!p) return;
  const already=st.selected===id;
  st.selected=id;
  normalize();
  if(already&&event&&span()>1) {
    const matrix=svg.getScreenCTM(), pos=new DOMPoint(event.clientX,event.clientY);
    if(matrix) {
      const model=pos.matrixTransform(matrix.inverse());
      const step=st.axis==='V'?(model.x-boardMetrics.ox)/boardMetrics.unit-p.x:(model.y-boardMetrics.oy)/boardMetrics.unit-p.y;
      const nearest=Math.round(step);
      if(nearest>=1&&nearest<span()&&(!hasStops()||marksFor(p,st.axis).includes(nearest))&&Math.abs(step-nearest)*boardMetrics.unit<=16) st.mark=nearest;
    }
  }
  st.message='Selected '+size(p.w,p.h)+(thickBlade()?' ticks. ':' in. ')+(span()>1?axisName()+' at '+st.mark+markUnit()+'.':'Too small to cut.');
  rerenderWithFocus(event?null:'[data-id="'+id+'"]');
}
function selectBlank(id) {
  if(st.active===id)return;
  st.active=id;
  normalize();
  st.message=note();
  draw();
  el('blanks').querySelector('[data-blank="'+id+'"]')?.focus({preventScroll:true});
}
function adjust(d) {
  if(span()<2||complete()||runFailure())return;
  if(hasStops()){
    const options=marksFor(activePart(),st.axis),idx=options.indexOf(st.mark),next=options[idx+d];
    if(next==null)return;st.mark=next;
  }else st.mark=Math.max(1,Math.min(st.mark+d,span()-1));
  st.message=axisName()+' set at '+st.mark+markUnit()+'.';
  draw();
}
function changeAxis() {
  const p=activePart();
  if(!p||complete()||runFailure()||(st.axis==='V'?p.h:p.w)<=1||(hasStops()&&!marksFor(p,st.axis==='V'?'H':'V').length)) return;
  st.axis=st.axis==='V'?'H':'V';
  st.mark=1;
  normalize();
  st.message=axisName()+' set at '+st.mark+markUnit()+'.';
  draw();
}
// Catalog par is proven by the developer-only guillotine solver; never suggest a cut.
const catalogPar={run:5,ferry:6,lyric:7,organ:8,knot:3,loom:6,apothecary:6,window:6,packing:6,dresser:7,caddy:7,practice:[2,2,3]};
function displayReceipt(end, final) {
  const show=end&&(!isRun()||final);
  const receipt=el('cutReceipt');
  receipt.hidden=!show;
  receipt.parentElement.classList.toggle('with-receipt',show);
  if(!show){el('next').removeAttribute('aria-describedby');return;}
  el('next').setAttribute('aria-describedby','cutReceipt');
  const par=isRun()?catalogPar[mode]:catalogPar.practice[st.j];
  const n=isRun()?st.total:st.cuts;
  const exact=n===par&&(!isRun()||st.bought===0);
  el('receiptTitle').textContent=exact?'Perfect cut sheet':'Filed cut sheet';
  if(isRun()) {
    const tally=(extra,cuts)=>(extra+1)+' '+(extra?'planks':'plank')+' / '+cuts+' cuts';
    el('receiptLine').textContent='Yours: '+tally(st.bought,n)+'. Best on one plank: '+par+' cuts.';
  } else {
    el('receiptLine').textContent='Yours: '+n+' cuts. Minimum: '+par+'.';
  }
}
// Tear up a ticket only AFTER a committed cut has already ended a commission.
// A novice can still make today's sample yet lose a later order. Print the
// first outstanding ticket the remaining wood cannot fulfill, not a solution.
// Specialty benches keep their existing edge, knot, grain, pair and stop notes.
const plainStock=new Set(['run','ferry','lyric','organ']);
let rejectionCache=null;
function rejectedTicket() {
  const open=[];
  for(let j=st.j;j<lineup().length;j++){
    const job=lineup()[j];
    for(const part of job.parts.slice(j===st.j?st.idx:0))open.push({job,j,part});
  }
  const wood=allParts().filter(p=>!p.used).map(p=>[p.w,p.h]);
  const key=JSON.stringify([mode,st.j,st.idx,wood]);
  if(rejectionCache?.key===key)return rejectionCache.slip;
  const possible=pieces=>packable(wood,pieces.map(({part:[,w,h]})=>[w,h]));
  // Prefixes are monotone for the ordinary reversible-dimension stock.
  let low=0,high=open.length;
  while(low<high){const mid=(low+high)>>1;if(possible(open.slice(0,mid+1)))low=mid+1;else high=mid;}
  if(low===open.length)return null;
  const blocked=open[low],[name,w,h]=blocked.part;
  const title='Ticket '+String(blocked.j+1).padStart(2,'0')+' · '+blocked.job.name;
  let line;
  if(!possible([blocked])){
    const sizes=wood.map(([a,b])=>size(a,b)),need='the '+size(w,h)+' '+name.toLowerCase();
    if(!sizes.length)line='No wood remains for '+need+'.';
    else if(sizes.length===1)line='The last offcut is '+sizes[0]+'. It can’t make '+need+'.';
    else if(sizes.length===2)line=(sizes[0]===sizes[1]?'Both offcuts are '+sizes[0]:'The offcuts are '+sizes[0]+' and '+sizes[1])+'. Neither can make '+need+'.';
    else line='None of the '+sizes.length+' remaining offcuts is big enough for '+need+'.';
  }else{
    // Drop unrelated orders; the named pieces must really compete for wood.
    let joint=open.slice(0,low+1);
    for(const earlier of joint.slice(0,-1)){
      const rest=joint.filter(q=>q!==earlier);if(!possible(rest))joint=rest;
    }
    const names=joint.map(q=>q.part[0].toLowerCase());
    if(names.length===2)line='The '+names[0]+' and the '+names[1]+' each fit alone. The remaining wood can’t make both.';
    else if(names.length===3)line='The '+names[0]+', '+names[1]+' and '+names[2]+' each fit alone. They won’t all fit together.';
    else line='The '+name.toLowerCase()+' fits by itself, but not together with '+(names.length-1)+' other pieces still due.';
  }
  const slip={title,line};rejectionCache={key,slip};return slip;
}
function displayTicket() {
  const J=current(), won=complete(), failure=runFailure(), end=won||!!failure, final=won&&st.j===lineup().length-1;
  displayReceipt(won&&!failure,final);
  const lossSlip=failure&&!st.bought&&plainStock.has(mode)?rejectedTicket():null;
  el('cutReceipt').classList.toggle('loss-slip',!!lossSlip);
  document.querySelector('.tools').classList.toggle('with-loss-slip',!!lossSlip);
  if(lossSlip){
    el('cutReceipt').hidden=false;
    el('cutReceipt').parentElement.classList.add('with-receipt');
    el('receiptTitle').textContent=lossSlip.title;
    el('receiptLine').textContent=lossSlip.line;
    el('next').setAttribute('aria-describedby','cutReceipt');
  }
  el('folio').textContent=String(st.j+1).padStart(2,'0')+' / '+String(lineup().length).padStart(2,'0');
  el('jobNo').textContent='Nº '+String(st.j+(isRun()?contracts[mode].first:14));
  el('job').textContent=J.name;
  el('desc').textContent=J.desc;
  hide('knotLegend',mode!=='knot');
  hide('grainLegend',mode!=='loom');
  hide('pairLegend',mode!=='apothecary');
  hide('edgeLegend',mode!=='window');
  hide('stopLegend',!hasStops());
  hide('bladeLegend',!thickBlade());hide('stripeLegend',mode!=='caddy');
  if(thickBlade())el('dustTally').textContent=st.dust?(st.lastStrip?'Last strip: '+size(...st.lastStrip)+'. ':'')+'Sawdust: '+st.dust+(st.dust===1?' square.':' squares.'):'';
  if(hasStops()){
    const labels=st.stops.map(v=>v+'″');
    el('stopA').textContent=labels[0]||'open';el('stopB').textContent=labels[1]||'open';
    el('stopA').classList.toggle('pinned',!!labels[0]);el('stopB').classList.toggle('pinned',!!labels[1]);
    el('stopHelp').textContent=!labels.length?'The first two different ruler marks you cut at lock in for the whole case.':labels.length===1?'Repeat this length, or make a cut at a second length to pin the other stop.':'Stops pinned. Use either length in either direction.';
  }
  const target=J.parts[st.idx];
  const goal=el('goal');
  goal.classList.toggle('done',won&&!failure);
  goal.classList.toggle('failed',!!failure);
  const goalText=failure?'Run ended':won?'✓ Job complete':mode==='caddy'?
    'Cut the '+target[0].toLowerCase()+': '+size(target[1],target[2])+stripeStub(target[6]):
    (target[4]?'Make a pair: ':mode==='loom'?'Cut ':J.parts.length>1?'Next piece: ':'Make one ')+(target[4]?size(target[1],target[2])+' each':markedSize(target[1],target[2],target[3],false,target[5])+stripeStub(target[6]))+
    (J.parts.length>1?' ('+(st.idx+1)+' of '+J.parts.length+')':(mode==='loom'||target[4]||target[5]||target[6])?'':' piece');
  if(goal.innerHTML!==goalText)goal.innerHTML=goalText;
  hide('orders',J.parts.length===1);
  el('orders').innerHTML=J.parts.map(([name,w,h,grain,pair,edge,pattern],i)=>'<li class="'+(i<st.idx?'done':'')+'"><span>'+(i<st.idx?'✓ ':i===st.idx?'› ':'· ')+name+'</span><b>'+markedSize(w,h,grain,pair,edge)+stripeStub(pattern)+'</b></li>').join('');
  el('pencil').textContent=isRun()?'Use what you have. Unfiled pieces go back on the rack after each ticket.':'Set the pieces aside in order. Exact sizes file automatically.';
  el('draft').innerHTML='<g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="'+sketches[J.art]+'"/></g><path d="M8 60l7 1m-4-5-1 10m144-49 7-2m-4-3 1 9" fill="none" stroke="#ae6950" stroke-width="1"/>';
  const canFit=target&&allParts().some(p=>!p.used&&canCut(p,target[1],target[2],target[3]));
  el('note').classList.toggle('short-stock',!!failure||!end&&!canFit);
  el('note').textContent=failure|| (end?note():!canFit?note():
    !st.cuts&&!st.bought&&st.j===0&&isRun()?
      (mode==='caddy'?'One stripe serves the whole caddy. Open Upcoming jobs for the other pieces.':thickBlade()?'Four jobs share this little boxwood sheet. Open Upcoming jobs to read them all.':hasStops()?'One board. Measuring is free; only making a cut pins a stop.':mode==='window'?'Four tickets, one plank. Check which parts need bark before cutting.':mode==='apothecary'?'Three jobs, one board. Check which later tickets need a pair.':mode==='knot'?'Three jobs for one stool, all from this board.':mode==='loom'?'One plank, four jobs. Check what the later tickets need.':'All '+lineup().length+' jobs share this board. Open Upcoming jobs to see what comes next.'):
      (st.message.includes(' filed.')||st.message.startsWith('Reopened ')||st.message.startsWith('That piece runs across')||st.message.startsWith('Right size'))?st.message:note());
  el('axis').textContent=axisName();
  el('axis').setAttribute('aria-label','Turn saw. Current direction: '+axisName());
  const p=activePart();
  el('axis').disabled=!p||end||(st.axis==='V'?p.h:p.w)<=1||hasStops()&&!marksFor(p,st.axis==='V'?'H':'V').length;
  el('mark').textContent=span()>1?st.mark+(thickBlade()?'⁄8″':'″'):'—';
  el('minus').disabled=st.mark<=1||end;
  el('plus').disabled=st.mark>=span()-1||end;
  el('cut').disabled=span()<2||end;
  if(hasStops()){
    const options=marksFor(p,st.axis);
    el('mark').textContent=options.length?st.mark+'″':'—';
    el('minus').disabled=end||options.indexOf(st.mark)<=0;
    el('plus').disabled=end||!options.length||options.indexOf(st.mark)>=options.length-1;
    el('cut').disabled=end||!options.length;
    if(!options.length&&!end&&st.stops.length===2)el('note').textContent='Neither stop fits this scrap. Select another piece.';
  }
  el('minus').setAttribute('aria-label',thickBlade()?'Move cut one tick toward the start':hasStops()?'Previous available saw length':'Move cut one inch left or up');
  el('plus').setAttribute('aria-label',thickBlade()?'Move cut one tick toward the end':hasStops()?'Next available saw length':'Move cut one inch right or down');
  hide('cut',end);hide('next',!end);hide('resetRun',!isRun()||!!failure);
  el('next').textContent=failure?'Restart run':!final?'Next job →':isRun()?'New run ↺':'Replay tickets ↺';
  hide('axis',!!failure);document.querySelector('.step').hidden=!!failure;
  hide('reset',isRun());hide('undo',isRun());
  el('reset').disabled=!log.length;
  el('undo').disabled=isRun()||!log.length;
  el('count').textContent=isRun()
    ?(st.bought?'Earlier rules · '+(st.bought+1)+' planks · ':'One board · ')+st.total+(st.total===1?' saw cut':' saw cuts')
    :st.cuts+(st.cuts===1?' CUT':' CUTS')+' / '+st.idx+' OF '+J.parts.length+' PARTS FILED';
  document.querySelector('.tools').classList.toggle('complete',end);
  document.querySelector('.tools').classList.toggle('run-ended',!!failure);
}
function caddyRackName(b){
  const pieces=avail(b);
  if(!pieces.length)return 'filed';if(pieces.length===1)return stripeLabel(pieces[0]);
  return pieces.some(p=>p.stripe>=0)?'with walnut':'plain maple';
}
function displayMode() {
  el('workingBench').classList.toggle('caddy-bench',mode==='caddy');
  hide('runLedger',!isRun());
  el('commission').value=lastContract;
  if(isRun()){
    const C=contracts[mode];
    el('ledgerStock').textContent=size(C.w,C.h)+(thickBlade()?' TICKS · STARTING PLANK':' IN. STARTING PLANK');
  }
  const best=bests[mode];
  for(const [id,on] of [['campaignMode',isRun()],['classicMode',mode==='practice']]) el(id).setAttribute('aria-pressed',String(on));
  hide('lookAhead',!isRun());
  hide('schedule',!isRun()||!schedule);
  el('lookAhead').setAttribute('aria-expanded',String(isRun()&&schedule));
  if(schedule&&isRun()) {
    const future=lineup().slice(st.j+1);
    el('schedule').innerHTML=('<strong>One board. Fewer cuts is better.</strong> '+(mode==='caddy'?'Striped pieces must match width × height as printed. Plain maple may turn.':thickBlade()?'Measurements count eighth-inch ticks. Every cut turns a one-tick band to dust.':hasStops()?'Only two cutting lengths for the whole case. Rotating pieces is fine.':mode==='window'?'The rough line is the bark edge. On bark parts it runs along the first measurement.':mode==='apothecary'?'Each requested pair must be the two halves of one cut.':mode==='loom'?'Only unmarked pieces can turn.':'Exact pieces file in ticket order; rotated sizes count.'))+(best&&!best.bought?' <span>Best: '+best.total+' cuts.</span>':'')+
      (future.length?'<ul>'+future.map(J=>'<li>'+J.name+': '+J.parts.map(([,w,h,grain,pair,edge,pattern])=>markedSize(w,h,grain,pair,edge)+stripeStub(pattern)).join(' · ')+'</li>').join('')+'</ul>':'<p>This is the last ticket. The tally below is your run score.</p>');
  }
  const rackStock=st.stock.filter(b=>avail(b).length||b.id===st.active);
  // One cutting sheet isn't a choice. Showing a lone 8 × 6 button after it
  // was sawn in half looked like a whole new plank on the rack.
  hide('rack',!isRun()||(plainStock.has(mode)||thickBlade()||mode==='caddy')&&rackStock.length<2);
  const buttons=rackStock.map(b=>'<button data-blank="'+b.id+'" aria-pressed="'+(b.id===st.active)+'" aria-label="Stock '+b.id+', '+size(b.w,b.h)+(thickBlade()?' eighth-inch ticks':' inches')+(mode==='caddy'?', '+caddyRackName(b):'')+(avail(b).some(p=>p.bark)?', bark edge':'')+(b.pieces.some(p=>p.knot)?', contains knot':'')+'">'+size(b.w,b.h)+(mode==='caddy'?' · '+caddyRackName(b):'')+(avail(b).some(p=>p.bark)?' · bark':'')+(b.pieces.some(p=>p.knot)?' · knot':'')+'</button>').join('');
  if(buttons!==el('blanks').innerHTML) {
    const k=document.activeElement?.dataset.blank;
    el('blanks').innerHTML=buttons;
    for(const n of el('blanks').querySelectorAll('button'))n.onclick=()=>selectBlank(+n.dataset.blank);
    if(k)el('blanks').querySelector('[data-blank="'+k+'"]')?.focus({preventScroll:true});
  }
}
const noise=n=>{const a=Math.sin(n*165.271+12.725)*4358.545;return a-Math.floor(a)};
let boardMetrics;
function displayBoard() {
  const B=stock(),end=complete()||!!runFailure();
  if(mode!=='caddy')svg.setAttribute('viewBox','50 12 580 364');
  if(!B){el('stock').textContent='RACK EMPTY';svg.innerHTML='<text x="340" y="207" text-anchor="middle" fill="#31496c" font-size="28" font-family="Georgia">No stock left on the bench.</text>';return}
  const selected=activePart();
  el('stock').textContent=plainStock.has(mode)||thickBlade()||mode==='caddy'?
    (end?'Cut sheet: '+size(B.w,B.h):!st.total?'Starting board: '+size(B.w,B.h):selected?'Selected wood: '+size(selected.w,selected.h):'Cut sheet: '+size(B.w,B.h))+(thickBlade()?' ticks':' in.'):
    'Your wood: '+size(B.w,B.h)+' in.';
  const unit=Math.min(516/B.w,298/B.h),ox=(680-B.w*unit)/2,oy=(408-B.h*unit)/2;
  if(mode==='caddy'){
    // Frame this particular workpiece and its rulers. In portrait the original
    // square board shouldn't read as a thumbnail in a mostly empty mat.
    const vw=Math.max(194,B.w*unit+62),vh=Math.max(118,B.h*unit+60);
    svg.setAttribute('viewBox',[ox-38-(vw-B.w*unit-62)/2,oy-37-(vh-B.h*unit-60)/2,vw,vh].join(' '));
  }
  boardMetrics={unit,ox,oy};
  let o='<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7 7 0" stroke="#293827" opacity=".16"/></pattern></defs>';
  if(thickBlade())o+='<defs><pattern id="bladeHatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-1 1l2-2M0 7l7-7m-1 8 2-2" stroke="#7a402c" stroke-width="1.6"/></pattern></defs>';
  o+='<g fill="#f8eed5" stroke="#24446b"><rect x="'+ox+'" y="'+(oy-28)+'" width="'+(unit*B.w)+'" height="18"/><rect x="'+(ox-27)+'" y="'+oy+'" width="17" height="'+(unit*B.h)+'"/></g>';
  for(let i=0;i<=2*B.w;i++) {
    const x=ox+i*unit/2;
    o+='<path d="M'+x+' '+(oy-10)+'v-'+(i%2?5:10)+'" stroke="#24446b"/>';
    if(i%2===0&&i<2*B.w)o+='<text x="'+(x+4)+'" y="'+(oy-15)+'" fill="#24446b" font-family="monospace" font-size="10">'+i/2+'</text>';
  }
  for(let i=0;i<=2*B.h;i++)o+='<path d="M'+(ox-10)+' '+(oy+i*unit/2)+'h-'+(i%2?5:10)+'" stroke="#24446b"/>';
  if(thickBlade())for(const [n,s] of (B.dustTracks||[]).entries()){
    // Sparsely drawn curls sit in the actual missing band, never over usable wood.
    const bx=ox+s.x*unit,by=oy+s.y*unit,wide=s.w>1,len=Math.max(s.w,s.h);
    let marks='';
    for(let k=0;k<len;k++)for(let j=0;j<2;j++){
      const u=(k+.22+.54*j)*unit, v=(.30+.38*noise(n*31+k*3+j))*unit;
      const x=bx+(wide?u:v),y=by+(wide?v:u),z=Math.min(.12*unit,5);
      marks+='M'+x+' '+y+'q'+z+' '+(-.9*z)+' '+(1.5*z)+' 0t'+z+' '+(-.4*z);
    }
    o+='<g data-sawdust-band="true" role="img" aria-label="Sawdust, '+s.w+' by '+s.h+' ticks" pointer-events="none"><path d="'+marks+'" fill="none" stroke="#795335" stroke-width="1.5" opacity=".6"/></g>';
  }
  for(const p of B.pieces) {
    const x=ox+p.x*unit+2,y=oy+p.y*unit+2,w=p.w*unit-4,h=p.h*unit-4,sel=!p.used&&p.id===st.selected;
    const clickable=!p.used&&!end;
    o+='<g class="'+(clickable?'stockPiece':'filed')+'" data-id="'+p.id+'" '+(clickable?'role="button" tabindex="0" aria-pressed="'+sel+'" aria-label="Select '+p.w+' by '+p.h+(thickBlade()?' tick wood':' inch wood')+(mode==='caddy'?', '+stripeLabel(p):'')+(mode==='apothecary'&&p.pairCut&&allParts().some(q=>q!==p&&!q.used&&q.pairCut===p.pairCut)?', matched set from cut '+p.pairCut:'')+(p.bark?', bark along the '+p.w+' inch side':'')+(p.knot?', knot in column '+(p.knot[0]+1)+', row '+(p.knot[1]+1):'')+'"':'')+'>';
    o+='<defs><clipPath id="p'+p.id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath></defs><rect class="edge" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1" fill="'+(p.used?'#d6dcd2':sel?'#f5cb87':'#e4b574')+'" stroke="'+(sel?'#233f64':'#6e6758')+'" stroke-width="'+(sel?3:1)+'"/><g clip-path="url(#p'+p.id+')" fill="none">';
    for(let i=0;i<4;i++){
      const yy=oy+(i+.48)*B.h*unit/4, a=9+noise(i+11)*13;
      o+='<path d="M'+(ox-5)+' '+yy+' c92 '+a+' 142 '+(-a)+' 232 0 s153 '+(-a)+' 298 0" stroke="#93693e" opacity=".23" stroke-width="2"/>';
    }
    for(let i=1;i<p.w;i++)o+='<path d="M'+(x-2+unit*i)+' '+y+'v'+h+'" stroke="#6e5135" stroke-width="1.25" stroke-dasharray="2 7" opacity=".55"/>';
    for(let i=1;i<p.h;i++)o+='<path d="M'+x+' '+(y-2+unit*i)+'h'+w+'" stroke="#6e5135" stroke-width="1.25" stroke-dasharray="2 7" opacity=".55"/>';
    if(mode==='caddy'&&p.stripe>=0){
      const sx=x-2+unit*p.stripe,u=unit,originalTop=y-2-(p.grainY||0)*u;
      // The two walnut rays wind through the whole original board. A trimmed
      // block keeps its actual portion, even after it's carried to another job.
      o+='<g data-walnut="true" aria-hidden="true"><rect x="'+sx+'" y="'+y+'" width="'+u+'" height="'+h+'" fill="'+(p.used?'#776c63':'#674d38')+'"/>';
      o+='<g transform="translate('+sx+' '+originalTop+') scale('+u+')" fill="none" stroke-linecap="round"><path d="M.13-.2C.28.33.12.69.19 1.12S.37 2.13.29 2.95S.11 4.16.22 4.87S.37 5.73.31 6.22M.64-.22C.52.43.47.81.62 1.31S.82 2.23.76 2.76S.48 3.65.45 4.12C.42 4.68.58 5.26.47 6.22" stroke="#c2a17d" opacity=".68" stroke-width=".029"/><path d="M.38 1.26C.42 1.70.54 1.97.64 2.20C.65 1.92.57 1.61.55 1.47M.36 3.28C.36 3.74.28 4.10.32 4.36M.78 4.17C.64 4.65.72 5.12.70 5.38" stroke="#ad8e68" opacity=".76" stroke-width=".022"/></g></g>';
    }
    if(p.knot){
      const cx=x-2+(p.knot[0]+.5)*unit,cy=y-2+(p.knot[1]+.5)*unit;
      o+='<g aria-hidden="true" data-knot="true" transform="translate('+cx+' '+cy+') scale('+(unit/60)+')"><path d="M-22 3Q-17-6-9-10Q1-18 15-9L22-2Q10 13-1 13Q-13 14-22 3Z" fill="#cf9259" stroke="#55321f" stroke-width="2.5"/><path d="M-13 3Q-4-10 6-6Q12-5 14-1Q5 9-5 7Z" fill="#593822"/><path d="M-7 2Q-3-2 3-2" stroke="#f5cc91" stroke-width="2" fill="none"/></g>';
    }
    if(p.bark){
      const rough=y+Math.min(24,.44*unit);
      let d='M'+x+' '+y;
      for(let i=0;i<p.w;i++){
        const left=x+i*w/p.w,step=w/p.w;
        d+=' Q'+(left+.22*step)+' '+(rough+2)+' '+(left+.43*step)+' '+(rough-4)+' T'+(left+.77*step)+' '+(rough-1)+' L'+(left+step)+' '+(rough-3);
      }
      d+='V'+y+'H'+x+'Z';
      o+='<path aria-hidden="true" data-bark="true" d="'+d+'" fill="'+(p.used?'#887968':'#61402c')+'" stroke="#51341f" stroke-width="1.4"/>';
    }
    if(mode==='loom'&&!p.used){
      const gx=x+10,gy=y+h-13;
      o+='<path aria-hidden="true" data-grain="true" d="M'+gx+' '+gy+'h24m-20-4-4 4 4 4m16-8 4 4-4 4" fill="none" stroke="#743d26" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    }
    if(mode==='apothecary'&&!p.used&&p.pairCut&&allParts().some(q=>q!==p&&!q.used&&q.pairCut===p.pairCut)){
      const u=Math.min(unit,42),tx=x+w-5,ty=y+h-5;
      o+='<g aria-hidden="true" data-matched="true" fill="none" stroke="#703f27" stroke-width="2"><path d="M'+(tx-u*.42)+' '+ty+'l'+(u*.18)+' '+(-u*.28)+' '+(u*.18)+' '+(u*.28)+' M'+(tx-u*.27)+' '+(ty-1)+'l'+(u*.15)+' '+(-u*.22)+'"/></g>';
    }
    if(p.used)o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#hatch)"/>';
    o+='</g>';
    if(mode==='caddy')o+='<rect x="'+(x+3)+'" y="'+(y+4)+'" width="'+Math.min(w-5,p.used?54:39)+'" height="18" fill="#f2dfb6" opacity=".94" rx=".8"/>';
    o+='<text x="'+(x+7)+'" y="'+(y+(p.bark?Math.min(24,.44*unit)+17:19))+'" fill="'+(p.used?'#2d473a':'#583b26')+'" font-family="monospace" font-weight="bold" font-size="14">'+(p.used?'✓ ':'')+p.w+'×'+p.h+'</text>';
    if(sel&&span()>1&&!end&&pendingMark()) {
      const xx=x-2+st.mark*unit, yy=y-2+st.mark*unit;
      if(thickBlade()){
        const vx=st.axis==='V'?xx:x,vy=st.axis==='H'?yy:y,vw=st.axis==='V'?Math.min(unit,x+w-xx):w,vh=st.axis==='H'?Math.min(unit,y+h-yy):h;
        o+='<g data-saw-kerf="1" aria-hidden="true" pointer-events="none"><rect x="'+vx+'" y="'+vy+'" width="'+vw+'" height="'+vh+'" fill="#e8c1a4" opacity=".65"/><rect x="'+vx+'" y="'+vy+'" width="'+vw+'" height="'+vh+'" fill="url(#bladeHatch)"/></g>';
      }
      const d=st.axis==='V'?'M'+xx+' '+(y-6)+'v'+(h+12):'M'+(x-6)+' '+yy+'h'+(w+12);
      o+='<path d="'+d+'" stroke="#f9e2b7" stroke-width="7"/><path d="'+d+'" stroke="#9c3628" stroke-width="3" stroke-dasharray="9 4"/>';
    }
    if(clickable)o+='<rect class="hit" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
    o+='</g>';
  }
  const focusedId=document.activeElement?.classList?.contains('stockPiece')?document.activeElement.dataset.id:null;
  svg.innerHTML=o;
  for(const n of svg.querySelectorAll('.stockPiece')) {
    n.onclick=e=>selectWood(+n.dataset.id,e);
    n.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();selectWood(+n.dataset.id)}
    };
  }
  if(focusedId)svg.querySelector('[data-id="'+focusedId+'"]')?.focus({preventScroll:true});
}
function draw(){saveBench();displayTicket();displayMode();displayBoard()}

el('campaignMode').onclick=()=>switchMode(lastContract);
el('commission').onchange=e=>switchMode(e.target.value);
el('classicMode').onclick=()=>switchMode('practice');
el('lookAhead').onclick=()=>{schedule=!schedule;saveBench();displayMode()};
el('axis').onclick=changeAxis;
el('plus').onclick=()=>adjust(1);
el('minus').onclick=()=>adjust(-1);
el('cut').onclick=saw;
el('undo').onclick=()=>{
  if(!isRun()&&log.length){st=JSON.parse(log.pop());draw();}
};
// A restart discards the current job's undo history. Keep the pencil on the
// harmless choice so a second tap or held Enter never throws work away.
const rewindDialog=el('rewindDialog');
let restartScope=null;
function askRestart(scope) {
  if(scope==='job'&&!log.length)return;
  if(scope==='run'&&st.j===0&&!log.length){begin();return;}
  restartScope=scope;
  const whole=scope==='run';
  el('resetTitle').textContent=whole?'Start this commission again?':'Restart this job?';
  el('resetDetail').textContent=whole
    ?stockName()+' returns to its first ticket and starting plank. Your personal best and other benches stay.'
    :'Undo all moves on “'+current().name+'”? '+(isRun()?'Earlier tickets and the stock you brought in stay.':'Your other practice tickets stay as they are.');
  el('discardTicket').textContent=whole?'Restart commission':'Restart job';
  rewindDialog.returnValue='keep';
  rewindDialog.showModal();
  el('keepTicket').focus();
}
const stockName=()=>el('commission').selectedOptions[0].textContent.replace(/^\d+ · /,'');
el('reset').onclick=()=>askRestart('job');
el('resetRun').onclick=()=>askRestart('run');
window.addEventListener('keydown',e=>{
  if(!rewindDialog.open)return;
  // Allow the dialog's native Escape, Tab and Enter behavior. Do not pass
  // bench shortcuts through to the wood or let Escape leave the order book.
  e.stopPropagation();
},true);
rewindDialog.querySelector('form').addEventListener('submit',e=>{
  e.preventDefault();
  const scope=restartScope;restartScope=null;
  const discard=e.submitter?.value==='discard';
  rewindDialog.close(discard?'discard':'keep');
  if(!discard||!scope)return;
  if(scope==='run')begin();
  else {st=JSON.parse(jobStart);log=[];draw();}
  const title=el('job');title.setAttribute('tabindex','-1');title.focus({preventScroll:true});
});
el('next').onclick=()=>{
  const failed=runFailure();
  if(!complete()&&!failed)return;
  const next=failed?lineup().length:st.j+1;
  if(next===lineup().length)begin();
  else {
    // No-action jobs (parts filed directly from the rack) are not undo stops.
    /* Commission cuts are final; practice still supports undo. */
    begin(next,allParts().filter(p=>!p.used));
  }
  el('job').setAttribute('tabindex','-1');
  el('job').focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('select, input, textarea, [contenteditable=true]'))return;
  const k=e.key.toLowerCase();
  if(!['arrowleft','arrowup','arrowright','arrowdown','r','z'].includes(k))return;
  if(runFailure()||(complete()&&k!=='z'))return;
  e.preventDefault();
  if(k==='r')changeAxis();
  else if(k==='z')el('undo').click();
  else adjust(k==='arrowleft'||k==='arrowup'?-1:1);
});

function boot() {
  try {
    const saved=JSON.parse(localStorage.getItem(saveKey));
    if(saved&&(Object.hasOwn(contracts,saved.mode)||saved.mode==='practice')) {
      mode=saved.mode;
      Object.assign(sessionByMode,saved.sessionByMode);
      bests=saved.bests||{run:saved.best};
      const newer=readPackingBackup();
      if(newer){
        sessionByMode.packing=newer.bench;
        for(const [id,b] of Object.entries(newer.bests||{})){
          if(!Object.hasOwn(contracts,id)||!Number.isInteger(b?.total)||b.total<0||b.bought!==0)continue;
          const prior=bests[id];if(!prior||prior.bought>0||b.total<prior.total)bests[id]=b;
        }
      }
      const doll=readDresserBackup();
      if(doll){
        sessionByMode.dresser=doll.bench;
        for(const [id,b] of Object.entries(doll.bests||{})){
          const prior=bests[id];
          if(Object.hasOwn(contracts,id)&&Number.isInteger(b?.total)&&b.total>=0&&b.bought===0&&(!prior||prior.bought||b.total<prior.total))bests[id]=b;
        }
      }
      const caddy=readCaddyBackup();
      if(caddy){
        sessionByMode.caddy=caddy.bench;
        for(const [id,b] of Object.entries(caddy.bests||{})){
          const prior=bests[id];
          if(Object.hasOwn(contracts,id)&&Number.isInteger(b?.total)&&b.total>=0&&b.bought===0&&(!prior||prior.bought||b.total<prior.total))bests[id]=b;
        }
      }
      if(saved.caddyDesk&&sessionByMode.caddy)mode='caddy';
      else if(saved.dresserDesk&&sessionByMode.dresser)mode='dresser';
      else if(saved.packingDesk&&sessionByMode.packing)mode='packing';
      lastContract=isRun()?mode:(saved.caddyReturn&&sessionByMode.caddy?'caddy':saved.dresserReturn&&sessionByMode.dresser?'dresser':saved.packingReturn&&sessionByMode.packing?'packing':Object.hasOwn(contracts,saved.lastContract)?saved.lastContract:'run');
      restoreBench(sessionByMode[mode]);
      if(!current()||!Array.isArray(st.stock)||!Array.isArray(log)) throw Error('Invalid save');
      draw();
      return;
    }
  } catch {}
  mode='run';
  begin();
}
boot();
