// ─────────────────────────────────────────────
//  POEMS INDEX
//
//  This is the only file that knows about all poems.
//  Every other part of the app reads from here.
//
//  TO ADD A NEW POEM:
//  1. Create a new file in src/data/poems/ (e.g. 003.js)
//  2. Import it below
//  3. Add it to the `poems` array
//  That's it. Nothing else needs to change.
//
//  TO REMOVE A POEM:
//  1. Remove the import line
//  2. Remove it from the array
//
//  TO REORDER:
//  Just reorder the entries in the array.
// ─────────────────────────────────────────────

import poem001 from "./001";
import poem002 from "./002";
import poem003 from "./003";
import poem004 from "./004";
import poem005 from "./005";
import poem006 from "./006";
import poem007 from "./007";
import poem008 from "./008";
import poem009 from "./009";
import poem010 from "./010";
import poem011 from "./011";
import poem012 from "./012";
import poem013 from "./013";
import poem014 from "./014";
import poem015 from "./015";
import poem016 from "./016";
import poem017 from "./017";
import poem018 from "./018";
import poem019 from "./019";
import poem020 from "./020";
import poem021 from "./021";
import poem022 from "./022";
import poem023 from "./023";
import poem024 from "./024";
import poem025 from "./025";
import poem026 from "./026";
import poem027 from "./027";
import poem028 from "./028";
import poem029 from "./029";
import poem030 from "./030";

const poems = [
  poem001,
  poem002,
  poem003,
  poem004,
  poem005,
  poem006,
  poem007,
  poem008,
  poem009,
  poem010,
  poem011,
  poem012,
  poem013,
  poem014,
  poem015,
  poem016,
  poem017,
  poem018,
  poem019,
  poem020,
  poem021,
  poem022,
  poem023,
  poem024,
  poem025,
  poem026,
  poem027,
  poem028,
  poem029,
  poem030,

];

export default poems;
