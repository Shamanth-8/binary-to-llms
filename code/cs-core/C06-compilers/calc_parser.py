"""calc_parser.py: stage 2, a recursive-descent parser.

Grammar (one function per rule; lower rules bind tighter):
    program := stmt (NEWLINE stmt)*
    stmt    := 'let' NAME '=' expr | 'print' expr | expr
    expr    := term (('+' | '-') term)*
    term    := unary (('*' | '/' | '%') unary)*
    unary   := '-' unary | power
    power   := atom ('^' unary)?                 # right-associative: 2^3^2 = 2^9
    atom    := NUMBER | NAME | NAME '(' args ')' | '(' expr ')'
    args    := expr (',' expr)*
"""
from calc_ast import BinOp, Call, ExprStmt, Let, Num, Print, Program, UnaryOp, Var
from calc_lexer import CalcError, Token


class Parser:
    def __init__(self, tokens: list[Token]):
        self.tokens, self.pos = tokens, 0

    # helpers -----------------------------------------------------------
    def peek(self) -> Token:
        return self.tokens[self.pos]

    def advance(self) -> Token:
        tok = self.tokens[self.pos]
        self.pos += 1
        return tok

    def expect(self, kind: str) -> Token:
        tok = self.peek()
        if tok.kind != kind:
            shown = tok.text if tok.text.strip() else tok.kind
            raise CalcError(f"line {tok.line}: expected {kind}, got {shown!r}")
        return self.advance()

    # grammar rules -----------------------------------------------------
    def program(self) -> Program:
        stmts = []
        while self.peek().kind != "EOF":
            if self.peek().kind == "NEWLINE":       # blank lines are fine
                self.advance()
                continue
            stmts.append(self.stmt())
            if self.peek().kind not in ("NEWLINE", "EOF"):
                tok = self.peek()
                raise CalcError(f"line {tok.line}: unexpected {tok.text!r} after statement")
        return Program(stmts)

    def stmt(self):
        if self.peek().kind == "LET":
            self.advance()
            name = self.expect("NAME").text
            self.expect("EQUALS")
            return Let(name, self.expr())
        if self.peek().kind == "PRINT":
            self.advance()
            return Print(self.expr())
        return ExprStmt(self.expr())

    def expr(self):
        node = self.term()
        while self.peek().kind in ("PLUS", "MINUS"):
            op = self.advance()
            node = BinOp(op.text, node, self.term(), op.line)   # loop = left-associative
        return node

    def term(self):
        node = self.unary()
        while self.peek().kind in ("STAR", "SLASH", "PERCENT"):
            op = self.advance()
            node = BinOp(op.text, node, self.unary(), op.line)
        return node

    def unary(self):
        if self.peek().kind == "MINUS":
            self.advance()
            return UnaryOp("-", self.unary())
        return self.power()

    def power(self):
        base = self.atom()
        if self.peek().kind == "CARET":
            op = self.advance()
            return BinOp("^", base, self.unary(), op.line)      # recursion = right-associative
        return base

    def atom(self):
        tok = self.peek()
        if tok.kind == "NUMBER":
            self.advance()
            return Num(float(tok.text))
        if tok.kind == "NAME":
            self.advance()
            if self.peek().kind == "LPAREN":                    # a function call
                self.advance()
                args = [self.expr()]
                while self.peek().kind == "COMMA":
                    self.advance()
                    args.append(self.expr())
                self.expect("RPAREN")
                return Call(tok.text, args, tok.line)
            return Var(tok.text, tok.line)
        if tok.kind == "LPAREN":
            self.advance()
            node = self.expr()
            self.expect("RPAREN")
            return node
        shown = tok.text if tok.text.strip() else tok.kind
        raise CalcError(f"line {tok.line}: expected a number, name or '(', got {shown!r}")


def parse(tokens: list[Token]) -> Program:
    return Parser(tokens).program()
