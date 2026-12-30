import { everlongCoverage, everlongAccuracyNote, everlongTracks } from "./approved/everlong.ts";
import { eighths, fitBar, grid, guitar, holdBars, makeSong, restBars, section, times } from "./chart.ts";
import { HALF, RECORDINGS } from "./recordings.ts";
import type { SongTab, TabCol } from "./types";

const rec = RECORDINGS;

const sna = grid("1:7*6 1:7*2 1:10*3 1:7*3 1:5*2 1:3*8 1:2*8");
const snaVar = grid("1:7*6 1:7*2 1:10*3 1:7*3 1:5*2 1:3*4 1:2*4 1:3*4 1:2*4");
const snaChords = grid("1:7+2:9*6 1:7+2:9*2 1:10+2:12*3 1:7+2:9*3 1:5+2:7*2 1:3+2:5*8 1:2+2:4*8");
const snaChordVar = grid("1:7+2:9*6 1:7+2:9*2 1:10+2:12*3 1:7+2:9*3 1:5+2:7*2 1:3+2:5*4 1:2+2:4*4 1:3+2:5*4 1:2+2:4*4");
const snaPre = [...holdBars("0:3+1:5", 1), ...holdBars("0:5+1:7", 1), ...holdBars("0:3+1:5", 1), ...holdBars("0:5+1:7", 1)];
const snaChorus = [...sna, ...sna, ...snaVar, ...snaVar];
const snaChordChorus = [...snaChords, ...snaChords, ...snaChordVar, ...snaChordVar];
const snaSlide = [
  ...eighths("3:7 3:5 3:4 3:2 2:4 2:2 2:0 1:2"),
  ...eighths("1:3 1:2 1:0 0:3 0:2 0:0 1:2 1:0"),
  ...eighths("3:4sd 3:2 2:4 2:2 2:0 1:3 1:2 1:0"),
  ...holdBars("1:2+2:4", 1),
];

const smoke = eighths("2:0+3:0 2:3+3:3 2:5+3:5 . 2:0+3:0 2:3+3:3 2:6+3:6 2:5+3:5 2:0+3:0 2:3+3:3 2:5+3:5 . 2:3+3:3 2:0+3:0 . .");
const smokeG = "0:3+1:5+2:5";
const smokeF = "0:1+1:3+2:3";
const smokeVerse = [...holdBars(smokeG, 1), ...grid(`${smokeG}*10 ${smokeF}*4 ${smokeG}*2`)];
const smokeC = "1:3+2:5+3:5";
const smokeAb = "0:4+1:6+2:6";
const smokeChorus = [
  ...holdBars(smokeC, 1),
  ...holdBars(smokeAb, 1),
  ...holdBars(smokeG, 1),
  ...holdBars(smokeG, 1),
  ...holdBars(smokeC, 1),
  ...holdBars(smokeAb, 1),
];
const smokeLead = eighths("3:0 3:3 3:5 3:7 3:5 3:3 3:0 3:3 4:3 4:1 3:0 3:3 3:5 3:3 3:0 .");

const caa = [
  ...eighths("0:0 0:0 0:1 0:2 1:0 0:2 1:0 0:2"),
  ...eighths("0:2 0:1 0:0 1:2 0:0 0:0 1:2 0:0"),
];
const caaFs = "0:2+1:4+2:4+4:0+5:0";
const caaAsus = "1:0+2:2+3:2+4:0+5:0";
const caaChorus = [...holdBars(caaFs, 1), ...holdBars(caaAsus, 1)];
const caaBridge = [...holdBars("1:2+2:4+3:4", 1), ...holdBars("1:5+2:7+3:7", 1)];
const caaSolo = [
  ...eighths("3:4 3:2 3:0 2:4 3:0 3:2 3:4 3:6"),
  ...eighths("3:4 3:2 2:4 2:2 1:4 1:2 1:0 0:2"),
];

const sandBar1 = grid("0:0+1:7pm 0:0+1:7pm . . 0:6pm 0:6pm 0:5pm 0:5pm 0:0+1:7pm 0:0+1:7pm . . . . . .");
const sandBar2 = grid("0:0pm 0:0pm 0:3pm 0:2pm 0:0pm . . . 0:0pm 0:0pm . . 0:6pm 0:6pm 0:5pm 0:5pm");
const sand = [...sandBar1, ...sandBar2];
const sandMove = fitBar(["0:2+1:4", "1:3+2:5", "1:2+2:4"]);
const sandChorus = [
  ...sandMove,
  ...sandMove,
  ...sandMove,
  ...holdBars("0:0+1:2", 1),
  ...sandMove,
  ...sandMove,
  ...holdBars("0:3+1:5", 1),
  ...holdBars("0:2+1:4", 1),
];
const sandCleanBar = [...grid("0:0*4 1:7*4 2:5*4 0:6*4"), ...grid("0:5*4 1:7*4 0:0*8")];
const sandClean = times(sandCleanBar, 4);
const sandVerseCell = eighths("0:0+1:2 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:1+1:3");
const sandTurn = eighths("0:3+1:5 0:3+1:5 0:3+1:5 0:3+1:5 0:2+1:4 0:2+1:4 0:2+1:4 0:2+1:4");
const sandVerseLine = [...sandVerseCell, ...sandVerseCell, ...sandBar1, ...sandTurn];
const sandPre = [...holdBars("0:2+1:4", 1), ...holdBars("0:7+1:9", 1), ...holdBars("0:2+1:4", 1), ...holdBars("0:7+1:9", 1)];
const sandSolo = [
  ...eighths("5:7 5:10 5:8 5:7 4:8 4:7 4:5 5:7"),
  ...eighths("5:10 5:8 5:7 5:5 4:7 4:5 4:3 5:3"),
];

const sweetCell = (fret: number, stringIndex: number) =>
  grid(`${stringIndex}:${fret} 4:15 3:14 3:12 5:15 3:14 5:14 3:14`);
const sweetCycle = [
  ...times(sweetCell(12, 2), 4),
  ...times(sweetCell(14, 2), 4),
  ...times(sweetCell(12, 3), 4),
  ...times(sweetCell(12, 2), 4),
];
const sweetIntroEnd = grid("5:15 5:14 5:12 5:10 4:12 4:10 3:12 3:9 5:12*8");
const sweetIntro = [...sweetCycle, ...sweetCycle, ...sweetIntroEnd];
const sweetD = "2:0+3:2+4:3+5:2";
const sweetC = "1:3+2:2+3:0+4:1+5:0";
const sweetG = "0:3+1:2+2:0+3:0+4:0+5:3";
const sweetA = "1:0+2:2+3:2+4:2+5:0";
const sweetEm = "0:0+1:2+2:2";
const sweetB7 = "1:2+2:1+3:2+4:0+5:2";
const sweetAm = "1:0+2:2+3:2+4:1+5:0";
const sweetPair = (shape: string) => holdBars(shape, 2);
const sweetVerseCycle = [...sweetPair(sweetD), ...sweetPair(sweetC), ...sweetPair(sweetG), ...sweetPair(sweetD)];
const sweetChorusCycle = [...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...sweetPair(sweetD)];
const sweetChorusClose = [...times(sweetChorusCycle, 3), ...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...holdBars(sweetD, 1), ...grid(`${sweetD}*12 0:11+1:13*4`)];
const sweetSoloPart1 = [...holdBars(sweetEm, 1), ...holdBars(sweetC, 1), ...holdBars(sweetB7, 1), ...holdBars(sweetAm, 1)];
const sweetSoloPart2 = [
  ...holdBars(sweetEm, 1),
  ...holdBars(sweetG, 1),
  ...holdBars(sweetA, 1),
  ...holdBars(sweetC, 1),
  ...holdBars(sweetD, 1),
];
const sweetOutroRhythm = [
  ...holdBars(sweetEm, 1),
  ...holdBars(sweetG, 1),
  ...holdBars(sweetAm, 1),
  ...fitBar([sweetC, sweetD]),
];
const sweetLeadVerse = [...grid(".*48"), ...grid(`${sweetD}*8`), ...grid(".*56"), ...grid(`${sweetC}*8`), ...grid(".*8")];
const sweetLeadChorus = [...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...holdBars(sweetD, 2)];
const sweetLeadOutro = [
  ...eighths("5:12 5:10 5:8 5:7 4:8 4:7 4:5 3:7"),
  ...eighths("5:7 5:8 5:10 5:12 5:10 5:8 5:7 4:8"),
];

const wallHit = "x.x..x.x.x..x.x.";
const wallHalfHit = "x.x.x.x.";
function wall(shape: string, pattern = wallHit): TabCol[] {
  const strum = grid(shape)[0]!;
  const cols: TabCol[] = [];
  for (const mark of pattern) {
    const notes = mark === "x" ? strum.n.map((note) => ({ ...note })) : [];
    const prev = cols[cols.length - 1];
    const same = prev && prev.n.length === notes.length && prev.n.every((note, i) => note.s === notes[i]?.s && note.f === notes[i]?.f);
    if (prev && same) prev.d += 1;
    else cols.push({ d: 1, n: notes });
  }
  return cols;
}
const wallHalf = (shape: string) => wall(shape, wallHalfHit);
const wallEm = "0:0+1:2+2:2+3:0+4:3+5:3";
const wallG = "0:3+1:2+2:0+3:0+4:3+5:3";
const wallD = "2:0+3:2+4:3+5:3";
const wallA = "1:0+2:2+3:0+4:3+5:3";
const wallC = "1:3+2:2+3:0+4:3+5:3";
const wallVerse = [...wallHalf(wallEm), ...wallHalf(wallG), ...wallHalf(wallD), ...wallHalf(wallA)];
const wallChorus = [...wallHalf(wallC), ...wallHalf(wallEm), ...wallHalf(wallG), ...wallHalf(wallEm)];
const wallPre = [...wallHalf(wallC), ...wallHalf(wallD), ...wall(wallEm)];
const wallGF = "0:2+1:2+2:0+3:0+4:3+5:3";
const wallWalk = [...wallHalf(wallC), ...wallHalf(wallD), ...wallHalf(wallG), ...wallHalf(wallGF), ...wall(wallEm)];
const wallChorusStop = [
  ...times(wallChorus, 3),
  ...wallHalf(wallC),
  ...wallHalf(wallEm),
  ...wallHalf(wallG),
  ...grid(`${wallEm}*8`),
];

const ironBar1 = grid("0:7+1:9*8 0:10+1:12*2 0:10+1:12*2 0:12+1:14*2 0:12+1:14*2");
const ironBar2 = eighths("0:15+1:17 0:14+1:16 0:15+1:17 0:14+1:16 0:15+1:17 0:10+1:12 0:10+1:12 0:12+1:14");
const iron = [...ironBar1, ...ironBar2];
const ironVerse = eighths("0:7 0:7 1:5 1:7 1:5 0:7 0:5 0:7");
const ironIntro = [...grid(".*32"), ...holdBars("0:0+2:2", 6)];
const ironInterlude = eighths("0:7 0:7 0:7 0:7 0:5 0:3 0:5 0:7");
const ironChorus = [
  ...holdBars("0:0+1:2", 1),
  ...holdBars("0:5+1:7", 1),
  ...grid("0:7+1:9*8 0:7+1:9*8"),
  ...eighths("0:7 0:8 0:9 0:10 0:11 0:12 1:10 1:12"),
];
const ironTurn = [...eighths("2:11 2:9 1:11 1:10 1:9 1:7 0:7 0:7"), ...holdBars("0:7+1:9", 1)];
const ironSoloBack = [
  ...holdBars("0:9+1:11", 1),
  ...holdBars("0:11+1:13", 1),
  ...holdBars("1:2+2:4", 1),
  ...holdBars("0:9+1:11", 1),
];

function stairBar(shape: string): TabCol[] {
  return eighths(`${shape} 3:0 ${shape} 4:0 ${shape} 5:0 ${shape} 4:0`);
}
const stairIntro = [
  ...stairBar("0:0+1:2+2:2"),
  ...stairBar("1:3+2:2+3:0+4:1"),
  ...holdBars("2:3+3:2+4:1+5:1", 1),
  ...stairBar("1:2+2:0+3:0+4:0"),
  ...stairBar("0:0+1:2+2:2"),
  ...stairBar("1:3+2:2+3:0"),
  ...holdBars("2:3+3:2+4:1", 1),
  ...eighths("1:2 2:0 1:0 0:0 1:2+2:2 2:2 1:2 0:0"),
  ...stairBar("0:0+1:2+2:2"),
  ...stairBar("0:4+1:2+2:2"),
  ...stairBar("1:3+2:2+3:0"),
  ...stairBar("2:0+3:2+4:3"),
  ...holdBars("2:3+3:2+4:1+5:1", 1),
  ...stairBar("0:3+1:2+2:0+3:0"),
  ...stairBar("1:0+2:2+3:2"),
  ...holdBars("0:0+1:2+2:2", 1),
];
const stairVerse = [
  ...stairBar("0:0+1:2+2:2"),
  ...stairBar("1:3+2:2+3:0"),
  ...stairBar("2:0+3:2+4:3"),
  ...holdBars("2:3+3:2+4:1", 1),
  ...holdBars("1:3+2:2+3:0+4:1", 1),
  ...holdBars("2:0+3:2+4:3", 1),
  ...holdBars("2:3+3:2+4:1", 1),
  ...holdBars("0:0+1:2+2:2", 1),
  ...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
  ...fitBar(["2:3+3:2+4:1", "0:0+1:2+2:2"]),
  ...fitBar(["1:3+2:2+3:0", "0:3+1:2+2:0"]),
  ...holdBars("2:0+3:2+4:3", 1),
  ...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
  ...fitBar(["2:3+3:2+4:1", "0:0+1:2+2:2"]),
  ...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
  ...holdBars("2:3+3:2+4:1", 1),
];
const stairMiddle = [
  ...holdBars("0:0+1:2+2:2", 1),
  ...holdBars("1:3+2:2+3:0", 1),
  ...holdBars("2:0+3:2+4:3", 1),
  ...holdBars("2:3+3:2+4:1", 1),
  ...holdBars("0:3+1:2+2:0", 1),
  ...holdBars("1:0+2:2+3:2", 1),
  ...holdBars("0:0+1:2+2:2", 1),
  ...holdBars("0:0+1:2+2:2", 1),
];
const stairFanfare = [
  ...holdBars("1:3+2:2+3:0", 1),
  ...holdBars("0:3+1:2+2:0", 1),
  ...holdBars("1:0+2:2+3:2", 1),
  ...holdBars("2:0+3:2+4:3", 1),
];
const stairSolo = [
  ...eighths("3:7 5:5 4:8 4:5 3:7 3:5 2:7 1:8"),
  ...eighths("3:9 3:7 3:5 2:7 2:5 1:8 1:7 1:5"),
  ...eighths("5:8 5:7 5:5 4:8 4:7 4:5 3:7 3:5"),
  ...eighths("2:7 2:9 2:10 2:12 1:10 1:12 1:13 1:8"),
];
const stairOutro = [
  ...holdBars("0:0+1:2+2:2", 1),
  ...holdBars("0:3+1:2+2:0", 1),
  ...holdBars("1:3+2:2+3:0", 1),
  ...holdBars("0:0+1:2+2:2", 1),
  ...holdBars("0:3+1:5", 1),
  ...holdBars("0:3+1:5", 1),
  ...holdBars("1:3+2:5", 1),
  ...holdBars("0:0+1:2+2:2", 1),
];

const nem = eighths("0:0 3:0 4:0 5:0 4:0 3:0");
function nemPick(shape: string): TabCol[] {
  const notes = grid(shape)[0]!.n;
  const bass = notes[0]!;
  const mid = notes[1] ?? bass;
  const high = notes[notes.length - 1] ?? bass;
  return [bass, mid, high, mid, high, mid].map((note) => ({ d: 2, n: [{ ...note }] }));
}
const nemEm = "0:0+1:2+2:2+3:0";
const nemD = "2:0+3:2+4:3+5:2";
const nemC = "1:3+2:2+3:0+4:1+5:0";
const nemA = "1:0+2:2+3:2+4:2+5:0";
const nemG = "0:3+1:2+2:0+3:0+4:0+5:3";
const nemB7 = "1:2+2:1+3:2+4:0+5:2";
const nemIntro = [
  ...times(nem, 4),
  ...eighths("5:7 5:8 5:7 5:5 5:3 5:0"),
  ...eighths("5:7 5:8 5:10 5:8 5:7 5:5"),
  ...grid("5:12*2 4:12*2 3:12*2 5:12*2 4:12*2 3:12*2"),
  ...grid("5:12*2 4:12*2 5:12*2 3:12*2 4:12*2 5:12*2"),
  ...nemPick(nemEm),
  ...nemPick(nemD),
  ...nemPick(nemC),
  ...nemPick(nemG),
  ...nemPick(nemB7),
  ...nemPick(nemEm),
  ...eighths("0:0 3:0 4:0"),
];
const nemVerse = [
  ...nemPick(nemEm),
  ...nemPick(nemD),
  ...nemPick(nemC),
  ...nemPick(nemEm),
  ...nemPick(nemD),
  ...nemPick(nemC),
  ...nemPick(nemEm),
  ...nemPick(nemD),
  ...nemPick(nemC),
  ...nemPick(nemEm),
  ...nemPick(nemD),
  ...eighths("2:0 3:2 4:3 1:3 2:2 3:0"),
  ...nemPick(nemC),
  ...nemPick(nemEm),
  ...eighths("0:3 1:2 2:0 1:2 2:1 3:2"),
  ...nemPick(nemEm),
];
const nemChorus = [...nemPick(nemC), ...nemPick(nemA), ...nemPick(nemD), ...nemPick(nemEm)];
const nemOutro = [...times(nem, 4), ...eighths("5:7 5:5 5:3 5:2 5:0 4:0"), ...nemPick(nemEm), ...holdBars(nemEm, 1, 12)];

const wish = eighths("3:2su 3:4 4:3 3:4 2:0 2:0 1:0 1:2");
const wishPhrase = eighths("3:4 3:2 3:0 2:2 2:0 1:2 1:0 2:2");
const wishHold = (shape: string) => holdBars(shape, 1);
const wishEm7 = "0:0+1:2+2:0+3:0+4:0";
const wishG = "0:3+1:2+2:0+3:0+4:0+5:3";
const wishA7 = "1:0+2:2+3:0+4:3+5:0";
const wishIntroChords = [
  ...wishHold(wishEm7),
  ...wishHold(wishG),
  ...wishHold(wishEm7),
  ...wishHold(wishG),
  ...wishHold(wishEm7),
  ...wishHold(wishA7),
  ...wishHold(wishEm7),
  ...wishHold(wishA7),
];
const wishChords = [
  ...wishHold("1:3+2:2+3:0+4:1+5:0"),
  ...wishHold("2:0+3:2+4:3+5:2"),
  ...wishHold("1:0+2:2+3:2+4:1+5:0"),
  ...wishHold("0:3+1:2+2:0+3:0+4:0+5:3"),
  ...wishHold("2:0+3:2+4:3+5:2"),
  ...wishHold("1:3+2:2+3:0+4:1+5:0"),
  ...wishHold("1:0+2:2+3:2+4:1+5:0"),
  ...wishHold("0:3+1:2+2:0+3:0+4:0+5:3"),
];
const wishLeadIntro = [...times(wish, 4), ...times(wishPhrase, 4)];
const wishOutroLead = [...times(wishPhrase, 4), ...times(wish, 4)];

function hotelArp(shape: string): TabCol[] {
  const notes = grid(shape)[0]!.n;
  const order = [0, 2, 3, 4, 5, 4, 3, 2].map((index) => notes[Math.min(index, notes.length - 1)]!);
  return order.map((note) => ({ d: 2, n: [{ s: note.s, f: note.f }] }));
}
const hotelEm = "0:0+1:2+2:2+3:0+4:0+5:0";
const hotelB7 = "1:2+2:1+3:2+4:0+5:2";
const hotelD = "2:0+3:2+4:3+5:2";
const hotelA = "1:0+2:2+3:2+4:2+5:0";
const hotelC = "1:3+2:2+3:0+4:1+5:0";
const hotelG = "0:3+1:2+2:0+3:0+4:0+5:3";
const hotelAm = "1:0+2:2+3:2+4:1+5:0";
const hotelCycle = [hotelEm, hotelB7, hotelD, hotelA, hotelC, hotelG, hotelAm, hotelB7].flatMap(hotelArp);
const hotelChorus = [hotelC, hotelG, hotelB7, hotelEm, hotelC, hotelG, hotelAm, hotelB7].flatMap(hotelArp);
const hotelLeadFill = eighths("4:5 4:3 3:4 3:2 4:3 4:5 5:3 5:5");
const hotelChorusFill = eighths("3:5 4:5 3:4 4:3 3:5 4:7 5:5 5:3");
const hotelFelder = eighths("5:7 4:8 5:7 4:5 3:7 3:5 2:7 2:5");
const hotelWalsh = eighths("5:12 5:10 5:8 5:7 4:8 4:7 4:5 5:7");
const hotelHarmony = eighths("5:7 5:8 5:10 5:12 4:10 4:8 4:7 5:7");

function birdBar(spec: string): TabCol[] {
  return eighths(spec);
}
const bird = eighths("0:3+4:0 3:0 1:0+4:1 3:0 1:2+4:3 3:0 1:10+4:12 3:0");
const birdVerse = [
  ...bird,
  ...bird,
  ...birdBar("1:3+5:0 3:0 1:3+5:0 3:0 1:3+4:0 3:0"),
  ...birdBar("1:4+5:1 3:0 1:4+4:1 3:0"),
  ...birdBar("2:0+5:2 3:0 2:0+5:2 3:0 2:0+4:2 3:0 2:0+5:2 3:0"),
  ...birdBar("2:1+5:3 3:0 2:1+4:3 3:0 2:1+5:3 3:0 2:1+4:3 3:0"),
  ...birdBar("2:2+5:3 3:0 2:2+4:3 3:0 2:2+5:3 3:0"),
  ...birdBar("2:2+4:0 3:0 2:2+5:3 3:0"),
  ...birdBar("2:1+5:2 3:0 2:1+4:2 3:0 2:1+5:2 3:0 2:1+4:2 3:0"),
  ...birdBar("2:0+5:0 3:0 2:0+4:0 3:0 2:0+5:0 3:0 2:0+4:0 3:0"),
  ...birdBar("1:3+5:0 3:0 1:3+4:0 3:0 1:2+5:0 3:0"),
  ...birdBar("1:3+4:1 3:0 1:3+5:0 3:0 1:3+4:1 3:0 1:3+5:0 3:0"),
  ...birdBar("1:2+4:3 3:0 1:0+4:1 3:0 1:2+5:0 3:0 1:3+5:2 3:0"),
  ...bird,
  ...bird,
];
const birdBridge = [
  ...birdBar("1:8+4:10 3:0 1:8+5:8 3:0 1:8+4:10 3:0 1:8+5:8 3:0"),
  ...birdBar("1:7+4:8 3:0 1:7+5:7 3:0 1:7+4:8 3:0 1:7+5:7 3:0"),
  ...birdBar("1:5+4:6 3:0 1:5+5:5 3:0 1:5+4:6 3:0 1:5+5:5 3:0"),
  ...birdBar("1:3+4:5 3:0 1:3+5:3 3:0 1:3+4:5 3:0 1:3+5:3 3:0"),
  ...birdBar("1:1+4:3 3:0 1:1+5:1 3:0 1:1+4:3 3:0 1:1+5:1 3:0"),
  ...birdBar("1:3+4:5 3:0 1:3+5:3 3:0 1:3+4:5 3:0 1:3+5:3 3:0"),
  ...birdBar("1:1+4:3 3:0 1:1+5:1 3:0 1:1+4:3 3:0 1:1+5:1 3:0"),
  ...birdBar("1:0+4:2 3:0 1:0+5:0 3:0 1:0+4:2 3:0 1:0+5:0 3:0"),
  ...birdBar("2:0+4:1 3:0 2:0+5:2 3:0 2:0+4:1 3:0 2:0+5:2 3:0"),
  ...holdBars("0:3+1:2+2:0+3:0+4:0", 1),
];
const birdOutro = [
  ...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:0+4:2 3:0 2:0+4:1 3:0"),
  ...holdBars("0:3+1:2+2:0+3:0", 1),
  ...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:0+4:2 3:0 2:0+4:1 3:0"),
  ...holdBars("0:3+1:2+2:0+3:0+4:0", 1),
];
const birdIntro = [...bird, ...bird, ...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:3+5:3 3:0 0:3+4:0 3:0")];
const birdInterlude = [...bird, ...birdBar("1:2+4:3 3:0 1:0+4:1 3:0 0:3+4:0 3:0 0:3+5:3 3:0")];

function song(slug: string, extra: Omit<Parameters<typeof makeSong>[0], "bpm" | "tuning" | "capo" | "key" | "timeSig">): SongTab {
  const meta = rec[slug];
  if (!meta) throw new Error(slug);
  return makeSong({
    ...extra,
    bpm: meta.bpm,
    tuning: meta.tuning,
    capo: meta.capo,
    key: meta.key,
    timeSig: meta.timeSig,
  });
}

export const ROCK: SongTab[] = [
  song("seven-nation-army", {
    id: "seven-nation-army",
    slug: "seven-nation-army",
    title: "Seven Nation Army",
    artist: "The White Stripes",
    genre: "Rock",
    difficulty: 1,
    techniques: ["su"],
    featured: true,
    accuracy: "needs-review",
    accuracyNote: "Riff is on the A string, frets 7-7-10-7-5-3-2, so it sounds E E G E D C B. The record is still open-A slide an octave down. Chorus bars 3-4 and 7-8 use the D-C-B variation. Every section stays needs-review.",
    coverage: "Intro, verse, pre-chorus, chorus, slide break, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Main riff",
        tone: "distorted",
        accuracy: "needs-review",
        accuracyNote: "Written in standard tuning. The record is open A.",
        sections: [
          section("Intro", times(sna, 4), "needs-review"),
          section("Verse", times(sna, 8), "needs-review"),
          section("Pre-chorus", snaPre, "needs-review"),
          section("Chorus", times(snaChorus, 2), "needs-review"),
          section("Slide break", snaSlide, "needs-review"),
          section("Outro", [...times(snaChorus, 2), ...holdBars("0:0+1:2", 1)], "needs-review"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Power chords",
        tone: "distorted",
        accuracy: "needs-review",
        accuracyNote: "Rests through the intro and verse, then the power chords.",
        sections: [
          section("Intro", restBars(8), "needs-review"),
          section("Verse", restBars(16), "needs-review"),
          section("Pre-chorus", snaPre, "needs-review"),
          section("Chorus", times(snaChordChorus, 2), "needs-review"),
          section("Slide break", snaSlide, "needs-review"),
          section("Outro", [...times(snaChordChorus, 2), ...holdBars("0:0+1:2", 1)], "needs-review"),
        ],
      }),
    ],
  }),
  song("everlong", {
    id: "everlong",
    slug: "everlong",
    title: "Everlong",
    artist: "Foo Fighters",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    featured: true,
    accuracy: "needs-review",
    accuracyNote: everlongAccuracyNote,
    coverage: everlongCoverage,
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: everlongTracks,
  }),
  song("smoke-on-the-water", {
    id: "smoke-on-the-water",
    slug: "smoke-on-the-water",
    title: "Smoke on the Water",
    artist: "Deep Purple",
    genre: "Classic Rock",
    difficulty: 1,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "The riff is eighth notes on the D and G strings: G5, Bb5, C5, then the Db5 pass. 114 BPM. Verse holds G5 and dips to F5 once.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "distorted",
        sections: [
          section("Intro", times(smoke, 4), "needs-review"),
          section("Verse", times(smokeVerse, 4), "needs-review"),
          section("Chorus", smokeChorus, "needs-review"),
          section("Solo", times(smoke, 8), "needs-review"),
          section("Outro", times(smoke, 4), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        sections: [
          section("Intro", times(smoke, 4), "needs-review"),
          section("Verse", times(smokeVerse, 4), "needs-review"),
          section("Chorus", smokeChorus, "needs-review"),
          section("Solo", times(smokeLead, 8), "needs-review"),
          section("Outro", times(smoke, 4), "needs-review"),
        ],
      }),
    ],
  }),
  song("come-as-you-are", {
    id: "come-as-you-are",
    slug: "come-as-you-are",
    title: "Come As You Are",
    artist: "Nirvana",
    genre: "Grunge",
    difficulty: 2,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Half step down, 120 BPM. Studio notes also mention a whole step down; this chart stays a half step. The riff is two bars and alternates the low E and A strings. Chorus is F#5 and Asus2. Bridge is B5 and D5.",
    coverage: "Intro, verse, chorus, solo, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "clean",
        tuning: HALF,
        sections: [
          section("Intro", times(caa, 4), "needs-review"),
          section("Verse", times(caa, 4), "needs-review"),
          section("Chorus", times(caaChorus, 4), "needs-review"),
          section("Solo", times(caa, 4), "needs-review"),
          section("Bridge", times(caaBridge, 4), "needs-review"),
          section("Outro", [...times(caa, 3), ...holdBars(caaAsus, 2)], "needs-review"),
        ],
      }),
      guitar({
        id: "high",
        name: "Second Guitar",
        tone: "clean",
        tuning: HALF,
        sections: [
          section("Intro", restBars(8), "needs-review"),
          section("Verse", restBars(8), "needs-review"),
          section("Chorus", times(caaChorus, 4), "needs-review"),
          section("Solo", times(caaSolo, 4), "needs-review"),
          section("Bridge", times(caaBridge, 4), "needs-review"),
          section("Outro", restBars(8), "needs-review"),
        ],
      }),
    ],
  }),
  song("enter-sandman", {
    id: "enter-sandman",
    slug: "enter-sandman",
    title: "Enter Sandman",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    techniques: ["pm"],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "123 BPM. Clean intro is a single-note arpeggio. Main riff is two bars, with the E5 octave and the G F# turnaround on the second bar. Chorus repeats F#5 C5 B5, then E5.",
    coverage: "Clean intro, main riff, verse, pre-chorus, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "dist",
        name: "Distorted Guitar",
        tone: "distorted",
        sections: [
          section("Clean intro", restBars(8), "needs-review"),
          section("Main riff", times(sand, 4), "needs-review"),
          section("Verse", times(sandVerseLine, 4), "needs-review"),
          section("Pre-chorus", sandPre, "needs-review"),
          section("Chorus", times(sandChorus, 2), "needs-review"),
          section("Solo", [...times(sand, 4), ...sandPre, ...sandChorus], "needs-review"),
          section("Outro", times(sand, 4), "needs-review"),
        ],
      }),
      guitar({
        id: "clean",
        name: "Clean Guitar",
        tone: "clean",
        sections: [
          section("Clean intro", sandClean, "needs-review"),
          section("Main riff", restBars(8), "needs-review"),
          section("Verse", restBars(16), "needs-review"),
          section("Pre-chorus", restBars(4), "needs-review"),
          section("Chorus", restBars(16), "needs-review"),
          section("Solo", restBars(20), "needs-review"),
          section("Outro", restBars(8), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        sections: [
          section("Clean intro", restBars(8), "needs-review"),
          section("Main riff", restBars(8), "needs-review"),
          section("Verse", restBars(16), "needs-review"),
          section("Pre-chorus", restBars(4), "needs-review"),
          section("Chorus", restBars(16), "needs-review"),
          section("Solo", times(sandSolo, 10), "needs-review"),
          section("Outro", restBars(8), "needs-review"),
        ],
      }),
    ],
  }),
  song("sweet-child-o-mine", {
    id: "sweet-child-o-mine",
    slug: "sweet-child-o-mine",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Eb standard, sounding Db, 125 BPM. Intro cycle is 8 bars: D D C C G G D D, then a short descending ending. Rhythm waits through the first cycle. Chorus is A C D D, and the last chorus bar pushes to D#5. Solo backing is Em C B7 Am, then Em G A C D.",
    coverage: "Intro, verse, chorus, interlude, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        tuning: HALF,
        sections: [
          section("Intro", sweetIntro, "needs-review"),
          section("Verse", times(sweetLeadVerse, 3), "needs-review"),
          section("Chorus", [...times(sweetLeadChorus, 3), ...sweetLeadChorus], "needs-review"),
          section("Interlude", times(sweetCycle, 1), "needs-review"),
          section("Solo", times(sweetLeadOutro, 18), "needs-review"),
          section("Outro", times(sweetLeadOutro, 8), "needs-review"),
        ],
      }),
      guitar({
        id: "rhythm",
        name: "Rhythm Guitar",
        tone: "distorted",
        tuning: HALF,
        sections: [
          section("Intro", [...restBars(8), ...sweetVerseCycle, ...holdBars(sweetD, 1)], "needs-review"),
          section("Verse", times(sweetVerseCycle, 3), "needs-review"),
          section("Chorus", sweetChorusClose, "needs-review"),
          section("Interlude", sweetVerseCycle, "needs-review"),
          section("Solo", [...times(sweetSoloPart1, 4), ...times(sweetSoloPart2, 4)], "needs-review"),
          section("Outro", times(sweetOutroRhythm, 4), "needs-review"),
        ],
      }),
    ],
  }),
  song("wonderwall", {
    id: "wonderwall",
    slug: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    genre: "Rock",
    difficulty: 1,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Capo 2, 87 BPM. Shapes are Em7, G, Dsus4, A7sus4, strummed in 16ths, sounding in F# minor.",
    coverage: "Verse, chorus, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Acoustic",
        tone: "acoustic",
        capo: 2,
        sections: [
          section("Verse", times(wallVerse, 8), "needs-review"),
          section("Pre-chorus", [...times(wallPre, 2), ...wallWalk], "needs-review"),
          section("Chorus", wallChorusStop, "needs-review"),
          section("Chorus 2", times(wallChorus, 4), "needs-review"),
          section("Outro", times(wallChorus, 4), "needs-review"),
        ],
      }),
    ],
  }),
  song("iron-man", {
    id: "iron-man",
    slug: "iron-man",
    title: "Iron Man",
    artist: "Black Sabbath",
    genre: "Metal",
    difficulty: 1,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "76 BPM. Main riff roots B5, D5, D5, E5, E5, G5 on the low E, then a short walk down. Chorus bar 3 is two B5 hits, then a rising run. Solo backing moves to C# minor.",
    coverage: "Main riff, verse, chorus, pre-solo turnaround, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "distorted",
        sections: [
          section("Intro", ironIntro, "needs-review"),
          section("Main riff", times(iron, 4), "needs-review"),
          section("Verse", times(ironVerse, 8), "needs-review"),
          section("Interlude", times(ironInterlude, 2), "needs-review"),
          section("Chorus", ironChorus, "needs-review"),
          section("Pre-solo", ironTurn, "needs-review"),
          section("Solo", times(ironSoloBack, 4), "needs-review", 96),
          section("Outro", times(iron, 4), "needs-review"),
        ],
      }),
    ],
  }),
  song("stairway-to-heaven", {
    id: "stairway-to-heaven",
    slug: "stairway-to-heaven",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Intro is 84 BPM in A minor, written as a 16-bar chord outline rather than a 2-bar loop. Verse uses the open turnaround. Solo is on the electric track and ends on A-string fret 8.",
    coverage: "Intro, verse, 12-string middle, fanfare, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Acoustic",
        tone: "acoustic",
        sections: [
          section("Intro", stairIntro, "needs-review"),
          section("Verse", stairVerse, "needs-review"),
          section("Bridge", restBars(8), "needs-review"),
          section("Fanfare", restBars(4), "needs-review"),
          section("Solo", restBars(8), "needs-review", 108),
          section("Outro", restBars(8), "needs-review", 96),
        ],
      }),
      guitar({
        id: "twelve",
        name: "12-string",
        tone: "acoustic",
        sections: [
          section("Intro", restBars(16), "needs-review"),
          section("Verse", restBars(16), "needs-review"),
          section("Bridge", stairMiddle, "needs-review"),
          section("Fanfare", stairFanfare, "needs-review"),
          section("Solo", restBars(8), "needs-review", 108),
          section("Outro", restBars(8), "needs-review", 96),
        ],
      }),
      guitar({
        id: "electric",
        name: "Electric Guitar",
        tone: "distorted",
        sections: [
          section("Intro", restBars(16), "needs-review"),
          section("Verse", restBars(16), "needs-review"),
          section("Bridge", restBars(8), "needs-review"),
          section("Fanfare", restBars(4), "needs-review"),
          section("Solo", times(stairSolo, 2), "needs-review", 108),
          section("Outro", stairOutro, "needs-review", 96),
        ],
      }),
    ],
  }),
  song("nothing-else-matters", {
    id: "nothing-else-matters",
    slug: "nothing-else-matters",
    title: "Nothing Else Matters",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "6/8 at 69 BPM to the dotted quarter. Intro keeps the open-string cell, then the high melody, harmonics, and a 3/8 turnaround. Verse and chorus are one chord per bar.",
    coverage: "Intro, verse, chorus, interlude, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Fingerstyle",
        tone: "clean",
        sections: [
          section("Intro", nemIntro, "needs-review"),
          section("Verse", nemVerse, "needs-review"),
          section("Chorus", times(nemChorus, 2), "needs-review"),
          section("Interlude", [...nemPick(nemEm), ...nemPick(nemD), ...nemPick(nemC), ...nemPick(nemG)], "needs-review"),
          section("Solo", restBars(8, 12), "needs-review"),
          section("Outro", nemOutro, "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        sections: [
          section("Intro", grid(".*174"), "needs-review"),
          section("Verse", restBars(16, 12), "needs-review"),
          section("Chorus", restBars(8, 12), "needs-review"),
          section("Interlude", restBars(4, 12), "needs-review"),
          section("Solo", times(eighths("5:7 5:8 5:10 5:12 5:10 5:8"), 8), "needs-review"),
          section("Outro", restBars(7, 12), "needs-review"),
        ],
      }),
    ],
  }),
  song("wish-you-were-here", {
    id: "wish-you-were-here",
    slug: "wish-you-were-here",
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "60 BPM. Intro and outro chords are the Em7 G A7sus4 vamp. The lead rests while the vocal is in.",
    coverage: "Intro, verse, solo, second verse, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "lead",
        name: "Melody",
        tone: "acoustic",
        sections: [
          section("Intro", wishLeadIntro, "needs-review"),
          section("Verse", restBars(8), "needs-review"),
          section("Solo", times(wishPhrase, 8), "needs-review"),
          section("Verse 2", restBars(8), "needs-review"),
          section("Outro", wishOutroLead, "needs-review"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Chords",
        tone: "acoustic",
        sections: [
          section("Intro", wishIntroChords, "needs-review"),
          section("Verse", wishChords, "needs-review"),
          section("Solo", wishIntroChords, "needs-review"),
          section("Verse 2", wishChords, "needs-review"),
          section("Outro", wishIntroChords, "needs-review"),
        ],
      }),
    ],
  }),
  song("hotel-california", {
    id: "hotel-california",
    slug: "hotel-california",
    title: "Hotel California",
    artist: "Eagles",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "74 BPM, B minor. The 12-string part is a broken arpeggio at capo 7. Chorus is C G B7 Em, then C G Am B7. Lead rests through the first 8 intro bars.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "arp",
        name: "Arpeggio",
        tone: "clean",
        capo: 7,
        sections: [
          section("Intro", times(hotelCycle, 2), "needs-review"),
          section("Verse", times(hotelCycle, 2), "needs-review"),
          section("Chorus", hotelChorus, "needs-review"),
          section("Verse 2", times(hotelCycle, 2), "needs-review"),
          section("Chorus 2", hotelChorus, "needs-review"),
          section("Verse 3", times(hotelCycle, 2), "needs-review"),
          section("Solo", times(hotelCycle, 5), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "clean",
        capo: 0,
        sections: [
          section("Intro", [...restBars(8), ...times(hotelLeadFill, 8)], "needs-review"),
          section("Verse", times(hotelLeadFill, 16), "needs-review"),
          section("Chorus", times(hotelChorusFill, 8), "needs-review"),
          section("Verse 2", times(hotelLeadFill, 16), "needs-review"),
          section("Chorus 2", times(hotelChorusFill, 8), "needs-review"),
          section("Verse 3", times(hotelLeadFill, 16), "needs-review"),
          section("Solo", [...times(hotelFelder, 16), ...times(hotelWalsh, 16), ...times(hotelHarmony, 8)], "needs-review"),
        ],
      }),
    ],
  }),
  song("blackbird", {
    id: "blackbird",
    slug: "blackbird",
    title: "Blackbird",
    artist: "The Beatles",
    genre: "Folk",
    difficulty: 3,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Standard tuning, G major, 94 BPM, no capo. Verse keeps the opening two bars, then the chromatic tenth walk, with 3/4 and 2/4 bars in the climb and descent.",
    coverage: "Intro, verse, bridge, interlude, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Fingerstyle",
        tone: "acoustic",
        sections: [
          section("Intro", birdIntro, "needs-review"),
          section("Verse", birdVerse, "needs-review"),
          section("Bridge", birdBridge, "needs-review"),
          section("Interlude", birdInterlude, "needs-review"),
          section("Outro", birdOutro, "needs-review"),
        ],
      }),
    ],
  }),
];
