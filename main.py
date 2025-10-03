def on_button_pressed_a():
    radio.send_string(".")
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    radio.send_string("/")
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_received_string(receivedString):
    global morseWord, realWord
    if receivedString == ".":
        morseWord = "" + morseWord + "."
    elif receivedString == "-":
        morseWord = "" + morseWord + "-"
    elif receivedString == "/":
        for value in morse:
            if value == morseWord:
                realWord = alphabet[morseWord.index_of(morseWord)]
    else:
        pass
radio.on_received_string(on_received_string)

def on_button_pressed_b():
    radio.send_string("-")
input.on_button_pressed(Button.B, on_button_pressed_b)

morse: List[str] = []
alphabet: List[str] = []
realWord = ""
morseWord = ""
radio.set_group(1)
morseWord = ""
realWord = ""
alphabet = ["a",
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
    "z"]
morse = [".-",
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
    "--.."]