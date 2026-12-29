"""Snake in the terminal, using only Python's standard library.

Run:   python3 snake.py        (arrow keys or WASD to move, q to quit)
Windows: pip install windows-curses first.
"""
import curses
import random

WIDTH, HEIGHT = 30, 15                      # size of the play area in cells
DIRS = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}
KEYS = {curses.KEY_UP: "up", curses.KEY_DOWN: "down",
        curses.KEY_LEFT: "left", curses.KEY_RIGHT: "right",
        ord("w"): "up", ord("s"): "down", ord("a"): "left", ord("d"): "right"}


def new_game():
    """Return the whole game state as a plain dictionary."""
    snake = [(5, 7), (4, 7), (3, 7)]        # head first
    return {"snake": snake, "dir": "right", "food": place_food(snake),
            "score": 0, "over": False}


def place_food(snake):
    free = [(x, y) for x in range(WIDTH) for y in range(HEIGHT) if (x, y) not in snake]
    return random.choice(free)


def change_dir(state, new_dir):
    """Turn, but never straight back into yourself."""
    dx, dy = DIRS[state["dir"]]
    nx, ny = DIRS[new_dir]
    if (dx + nx, dy + ny) != (0, 0):
        state["dir"] = new_dir


def step(state):
    """Move the snake one cell. This is the 'update' part of the game loop."""
    if state["over"]:
        return
    dx, dy = DIRS[state["dir"]]
    hx, hy = state["snake"][0]
    head = (hx + dx, hy + dy)
    hit_wall = not (0 <= head[0] < WIDTH and 0 <= head[1] < HEIGHT)
    if hit_wall or head in state["snake"][:-1]:
        state["over"] = True
        return
    state["snake"].insert(0, head)
    if head == state["food"]:
        state["score"] += 1
        state["food"] = place_food(state["snake"])
    else:
        state["snake"].pop()                # no food: tail moves forward too


def draw(screen, state):
    """The 'draw' part of the game loop."""
    screen.erase()
    screen.addstr(0, 0, "+" + "-" * WIDTH + "+")
    for y in range(HEIGHT):
        screen.addstr(y + 1, 0, "|" + " " * WIDTH + "|")
    screen.addstr(HEIGHT + 1, 0, "+" + "-" * WIDTH + "+")
    fx, fy = state["food"]
    screen.addstr(fy + 1, fx + 1, "*")
    for i, (x, y) in enumerate(state["snake"]):
        screen.addstr(y + 1, x + 1, "@" if i == 0 else "o")
    msg = f"Score: {state['score']}   q = quit"
    if state["over"]:
        msg = f"Game over! Score: {state['score']}   r = restart, q = quit"
    screen.addstr(HEIGHT + 2, 0, msg)
    screen.refresh()


def main(screen):
    curses.curs_set(0)                      # hide the cursor
    screen.timeout(120)                     # wait at most 120 ms for a key: game speed
    state = new_game()
    while True:                             # the game loop: input -> update -> draw
        key = screen.getch()
        if key == ord("q"):
            break
        if key == ord("r") and state["over"]:
            state = new_game()
        elif key in KEYS:
            change_dir(state, KEYS[key])
        step(state)
        draw(screen, state)


if __name__ == "__main__":
    curses.wrapper(main)
