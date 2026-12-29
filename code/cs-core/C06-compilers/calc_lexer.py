"""calc_lexer.py: stage 1, the lexer (tokenizer).

Turns source text like  "let x = 2 * (3 + 4)"  into a list of tokens:
  LET  NAME(x)  EQUALS  NUMBER(2)  STAR  LPAREN  NUMBER(3)  PLUS  NUMBER(4)  RPAREN  EOF
"""
from dataclasses import dataclass

KEYWORDS = {"let": "LET", "print": "PRINT"}
SYMBOLS = {"+": "PLUS", "-": "MINUS", "*": "STAR", "/": "SLASH", "%": "PERCENT",
           "^": "CARET", "(": "LPAREN", ")": "RPAREN", "=": "EQUALS", ",": "COMMA"}


class CalcError(Exception):
    """Any error in a calc program, with the line where it happened."""


@dataclass
class Token:
    kind: str          # NUMBER, NAME, PLUS, NEWLINE, EOF, ...
    text: str          # the exact characters from the source
    line: int

    def __repr__(self) -> str:
        return f"{self.kind}({self.text})" if self.kind in ("NUMBER", "NAME") else self.kind


def tokenize(src: str) -> list[Token]:
    tokens, i, line = [], 0, 1
    while i < len(src):
        ch = src[i]
        if ch in " \t\r":                                   # skip spaces
            i += 1
        elif ch == "#":                                     # comment to end of line
            while i < len(src) and src[i] != "\n":
                i += 1
        elif ch in "\n;":                                   # statement separators
            tokens.append(Token("NEWLINE", ch, line))
            line += ch == "\n"
            i += 1
        elif ch.isdigit() or (ch == "." and i + 1 < len(src) and src[i + 1].isdigit()):
            start = i
            while i < len(src) and (src[i].isdigit() or src[i] == "."):
                i += 1
            text = src[start:i]
            if text.count(".") > 1:
                raise CalcError(f"line {line}: bad number {text!r}")
            tokens.append(Token("NUMBER", text, line))
        elif ch.isalpha() or ch == "_":
            start = i
            while i < len(src) and (src[i].isalnum() or src[i] == "_"):
                i += 1
            word = src[start:i]
            tokens.append(Token(KEYWORDS.get(word, "NAME"), word, line))
        elif ch in SYMBOLS:
            tokens.append(Token(SYMBOLS[ch], ch, line))
            i += 1
        else:
            raise CalcError(f"line {line}: unexpected character {ch!r}")
    tokens.append(Token("EOF", "", line))
    return tokens
