const p = "Hi, this is regex color code. color color2";

const regexMatchInitial = /color/;
const regexSearchInitial = /is/;
const regexReplaceInitial = / code/;

const regexMatchGlobal = /color/g;
const regexSearchGlobal = /is/g;
const regexReplaceGlobal = / code/g;

const matchInitial = p.match(regexMatchInitial); // returns array containing the given match FIRST-ONE | NULL otherwise | Case sensitive
const searchInitial = p.search(regexSearchInitial); // returns an index of where the first match is found FIRST-ONE | NULL otherwise | Case sensitive
const replaceInitial = p.replace(regexReplaceInitial, ""); // returns a string with replaced characters FIRST-ONE | NULL otherwise | Case sensitive

const matchGlobal = p.match(regexMatchGlobal); // returns array containing the given match GLOBALLY | NULL otherwise | Case sensitive
const searchGlobal = p.search(regexSearchGlobal); // returns an index of where the first match is found GLOBALLY | NULL otherwise | Case sensitive
const replaceGlobal = p.replace(regexReplaceGlobal, ""); // returns a string with replaced characters GLOBALLY | NULL otherwise | Case sensitive

console.log(matchInitial);
console.log(searchInitial);
console.log(replaceInitial);

console.log(matchGlobal);
console.log(searchGlobal);
console.log(replaceGlobal);

const letters = "abcDEFGHijklmNOPqrstUvwXyz";

const regexCaseInsensitive = /gh/gi;

const matchCaseInsensitive = letters.match(regexCaseInsensitive);

console.log(matchCaseInsensitive); // returns array containing the given CASE INSENSITIVE match GLOBALLY | NULL otherwise

const word = "This sentense cotains both the words color and colour.";

const regexWithOrOperator = /color|colour/gi;

const matchBothColorAndColour = word.match(regexWithOrOperator);

console.log(matchBothColorAndColour); // returns array containing the given CASE INSENSITIVE match FOR BOTH CASES GLOBALLY | NULL otherwise

const shortSentense =
  "A sentense containing both color and colour words but some extra text after that as well.";

const regexWithOrAndOtherMatchesAsWell = /(color|colour) words but some/gi;

const matchBothColorAndColourAlongsideOtherText = shortSentense.match(
  regexWithOrAndOtherMatchesAsWell,
);

console.log(matchBothColorAndColourAlongsideOtherText); // returns array containing the given CASE INSENSITIVE 
// match FOR THE WORDS AND OTHER TEXT ALONGSIDE WITH IT GLOBALLY | NULL otherwise

// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false
// IMPORTANT REGEX METHOD - test() - returns true or false


// OTHER COMMON MATCHERS

// \w - select all word characters - avoiding spaces, tabs, newlines, special characters and numbers
// \d - select all number digits - avoiding spaces, tabs, newlines, special characters and words characters
// \s - select all spaces and tabs - avoiding words, numbers, newlines, and special characters
// \s - select all tabs only - avoiding words, numbers, newlines, special characters and singular spaces
// \W - select everthing except word characters
// \D - select everthing except number digits
// \S - select everthing except spaces and tabs
// \n - select all new lines - avoiding words, numbers, special characters and spaces
// \. - select everything except a new line
// [abc] - select a, b and c anywhere in the text
// [ABC] - select A, B and C anywhere in the text 
// [abc]/gi - case insensitive expression for upper two expression
// [A-Za-z] - RANGE - any alphabet between A to Z or a to z 
// [^abc] - NEGATION - any alphabet except a, b and c
// [^A-Gj-m] - NEGATION - any alphabet except A to G or j to m

// QUANTIFICATION

// ? - 0 or 1 occurance
// * - 0 or 1 or more than 1 occurances
// + - 1 or more than 1 occurances


// [colou?r] - OPTIONAL - select both color and colour (u is optional)
// [colou?r]/gi - OPTIONAL - select both color and colour (u is optional) - case insensitive
// [colou?r*] - OPTIONAL - select both color and colour (u is optional) - r may or may not repeat more than once
// [colou?r*]/gi - OPTIONAL - select both color and colour (u is optional) - r may or may not repeat more than once - case insensitive
// [colou?r+] - OPTIONAL - select both color and colour (u is optional) - r must appear once
// [colou?r+]/gi - OPTIONAL - select both color and colour (u is optional) - r must appear once - case insensitive

// [colou?r{3}] - OPTIONAL - select both color and colour (u is optional) - r must appear 3 times
// [colou?r{1, 3}] - OPTIONAL - select both color and colour (u is optional) 
// - r must appear a minimum of 1 time and a maximum of 3 times


// ESCAPE THE REGEX SPECIAL CHARACTERS USING \

// [color?r\?] - ESCAPE - the second question mark is not a regex but rather part of the string

// START AND END DETERMINATION USING ^ AND $

// ^color?r\? - DETERMINE START - if the string starts from color? or colour? - then only it matches
// color?r\?$ - DETERMINE END  - if the string ends with color? or colour? - then only it matches
// ^color?r\?$ - DETERMINE START AND END - if the whole string is exactly colour? or color? - then only it matches
// [^[0-9]$] - DETERMINE START - if the string only has digits - then only it matches


