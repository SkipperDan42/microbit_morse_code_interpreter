// Define inputs for transmitter:
// - pressing A or B will send dots or dashes
// - pressing A and B will send a slash and defines the end of a letter
// - pressing the logo will send a vertical bar and defines the end of a word
// 
// This could easily be extended to send another character and define the end of a sentence.
input.onButtonPressed(Button.A, function () {
    radio.sendString(".")
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("/")
})
// The code for the receiver micro:bit sorts the received inputs, building them into letters and words before printing them out.
// 
// 1. Add each additional dot or dash to the morseLetter.
// 2. Once a slash is received, compare the assembled morseLetter to the Morse Alphabet array to find a match - if a match is found use its index to get the index of the equivalent letter in the alphabet. Add this letter to the word. Clear the morseLetter and realLetter variables.
// 3. Continue accepting new letters until the vertical bar is received, then print the word to the screen and clear the word variable.
radio.onReceivedString(function (receivedString) {
    if (receivedString == ".") {
        morseLetter = "" + morseLetter + "."
    } else if (receivedString == "-") {
        morseLetter = "" + morseLetter + "-"
    } else if (receivedString == "/") {
        for (let value of morse) {
            if (value == morseLetter) {
                realLetter = alphabet[morse.indexOf(morseLetter)]
            }
        }
        realWord = "" + realWord + realLetter
        morseLetter = ""
        realLetter = ""
    } else if (receivedString == "|") {
        basic.showString(realWord)
        realWord = ""
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("-")
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    radio.sendString("|")
})
// Initialise all variables in transmitter:
// - define the radio group
// 
// Initialise all variables in transmitter:
// - define the radio group
// - set the letter and word variables to blank strings
// - define both an alphabet array and an equivalent morse array (these must be in identical order as the indexes will be used to translate.
let morse: string[] = []
let alphabet: string[] = []
let realWord = ""
let realLetter = ""
let morseLetter = ""
radio.setGroup(1)
morseLetter = ""
realLetter = ""
realWord = ""
alphabet = [
"a",
"b",
"c",
"d",
"e",
"f",
"g",
"h",
"i",
"j",
"k",
"l",
"m",
"n",
"o",
"p",
"q",
"r",
"s",
"t",
"u",
"v",
"w",
"x",
"y",
"z"
]
morse = [
".-",
"-...",
"-.-.",
"-..",
".",
"..-.",
"--.",
"....",
"..",
".---",
"-.-",
".-..",
"--",
"-.",
"---",
".--.",
"--.-",
".-.",
"...",
"-",
"..-",
"...-",
".--",
"-..-",
"-.--",
"--.."
]
