# Track T4: Game development

**For:** anyone who wants to make games, or use game-dev skills (real-time loops, graphics, physics) in jobs like AR/VR and simulation · **Before this:** [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Lesson 9: Personal computers and OOP](../main-path/09-personal-computers-and-oop.md), [Lesson 22: Coding agents](../main-path/22-coding-agents-and-vibe-coding.md) · **Time:** 6 to 8 weeks for the roadmap, one weekend for the build-alongs

## What you'll be able to build

- A Snake game that runs in your terminal, using only Python's standard library
- A two-player Pong in pygame, with smooth movement that runs the same on fast and slow laptops
- Your first Godot scene with a moving player, as the step into a real engine
- A plan for a small portfolio of finished games and a list of the roles to apply for

All code is in [code/tracks/T04-games/](../../../code/tracks/T04-games/README.md).

---

## 1. How this field got here

Every game, from Pong to a 2026 open-world game, runs the same idea: a **game loop** that repeats many times a second.

```
while the game is running:
    1. read input      (keys, mouse, touch, controller)
    2. update the world (move things, check collisions, keep score)
    3. draw the frame   (put pixels on the screen)
```

What changed over 50 years is how much work fits inside one turn of that loop.

| Year | Milestone | Why it matters |
|---|---|---|
| 1972 | Atari's **Pong** | Two paddles and a ball; the first big arcade hit. Built from circuits, not software |
| 1977 to early 1990s | Home consoles and the **8-bit era** (Atari 2600, NES) | Tiny memory (the NES had 2 KB of RAM), so games were written in **assembly** ([Lesson 3](../main-path/03-machine-code-and-assembly.md)) |
| 1980s to 1990s | **C** takes over on PCs and later consoles | Faster to write than assembly and still close to the hardware ([Lesson 5](../main-path/05-c-from-scratch.md)) |
| 1993 | id Software's **Doom** | Written mostly in C, fast pseudo-3D on ordinary PCs. Its engine was licensed to other studios; this is the start of the **game engine** business (id Tech) |
| 1996 | **Quake** and the 3dfx **Voodoo** card | True 3D worlds, and add-in **3D accelerator** cards that took drawing work off the CPU |
| 1999 | Nvidia **GeForce 256**, sold as the first "GPU" | The same kind of chip later trains neural networks ([Lesson 15](../main-path/15-deep-learning.md)) |
| 1998 onward | **Unreal Engine** (Epic Games) | Grows into the standard engine for big 3D games, written in **C++** ([Lesson 6](../main-path/06-cpp-from-scratch.md)) |
| 2005 | **Unity** launches | A cheaper, easier engine scripted in C#. Becomes the most common choice for mobile and indie games |
| 2008 | iPhone **App Store**; Android Market the same year | Phones become the largest gaming platform. India is a mobile-first market, so most Indian studios build mobile games |
| 2014 | **Godot** goes open source (MIT licence); **Unreal Engine 4** source code becomes available on GitHub | Professional engines become free or cheap for learners |
| 2022 | **Unreal Engine 5** released | Film-quality lighting and huge detailed worlds |
| 2023 | Unity announces a per-install "runtime fee", then cancels it in 2024 after a backlash | Many indie developers try Godot, and it grows fast |

The pattern: **assembly** to **C** to **C++** to engines with friendlier scripting (C#, GDScript, Blueprints). Each step meant less fighting the hardware. Engines themselves are still written in C++ for speed.

"AI" in games also meant something long before LLMs: **pathfinding** (the A* algorithm finds a route around walls), **finite state machines** (a guard switches between "patrol", "chase" and "search"), and **behaviour trees**. These are still how most enemies think today.

## 2. How AI changed it

**What AI tools do well now**

- **Generated assets.** Image models make concept art, textures and icons in seconds ([Lesson 21](../main-path/21-multimodal-models.md)); tools for 3D models, sound, music and voices keep improving.
- **Neural rendering.** Nvidia's DLSS (2018 onward) uses a neural network to upscale lower-resolution frames, so games run faster.
- **AI-driven NPCs.** Characters connected to an LLM answer anything the player says, instead of following a fixed dialogue tree (Nvidia showed this with its ACE tools in 2023). Making it fun, consistent and cheap for millions of players is still hard.
- **Coding agents.** A coding agent ([Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)) can write a small 2D prototype from one paragraph in an afternoon.

**What still needs a human**

- **Is it fun?** Game feel comes from playtesting and tiny tweaks to numbers.
- **A consistent style.** Generated pieces often don't match; art direction is a human job.
- **Rights and trust.** Who owns a generated asset, and was the model trained on artists' work without permission? Steam asks developers to disclose AI-generated content, and voice actors have pushed for consent rules on AI voices.
- **Performance.** At 60 FPS each loop gets about 16 ms. Agents often write code that works but is too slow; profiling is your job.

## 3. The stack today

| Tool | Language | Best for | Cost |
|---|---|---|---|
| **pygame** | Python | Learning the game loop, tiny 2D games | Free, open source |
| **Godot 4** | GDScript (Python-like), C# | 2D games, small 3D games, indie | Free, open source (MIT) |
| **Unity** | C# | Mobile games, AR/VR, most studio jobs in India | Free tier for learners and small teams; paid plans above a revenue limit |
| **Unreal Engine 5** | C++ and Blueprints (visual scripting) | High-end 3D, PC and console, film and simulation | Free to start; royalty once a game earns past a threshold |
| **Phaser** | JavaScript | Games that run in a browser | Free, open source |
| **Raw C/C++ with SDL or raylib** | C, C++ | Learning how engines work underneath | Free |

**Recommendation:** spend one week on pygame to understand the loop (projects 1 and 2 below), then **pick Unity with C#** if you want a job, because Indian studios mostly make mobile games and Unity is what most of their job posts ask for. Pick **Godot** instead if you want to make and publish your own indie games, or you prefer fully open-source tools. Leave Unreal until you are comfortable with C++ and 3D maths.

## 4. Roadmap

| Stage | Weeks | Learn | Prove it with |
|---|---|---|---|
| 1. The loop | 1 | Game loop, frame rate, delta time, input, collision with rectangles | Snake and Pong (below) |
| 2. Engine basics | 2 to 3 | Unity or Godot editor, scenes, game objects or nodes, components, physics bodies, prefabs or scenes as reusable pieces | A platformer with one level |
| 3. Game systems | 4 to 5 | State machines for enemies, A* pathfinding, UI and menus, saving progress, sound, animation | Add enemies, a menu and save/load to the platformer |
| 4. Maths and performance | 6 | Vectors, dot product, basic trigonometry, the profiler, object pooling, draw calls | Keep your game at 60 FPS on an old phone |
| 5. Ship it | 7 to 8 | Builds for Android and web, store listing, analytics, a game jam | A published game on itch.io or the Play Store |

Learn Git ([Lesson 13](../main-path/13-how-modern-software-is-built.md)) from day one. Engines create large binary files, so also learn **Git LFS** (large file storage).

---

## 5. Build along: Snake in the terminal

**Goal:** see the game loop with nothing else in the way. Uses only `curses`, which comes with Python on Linux and Mac. On Windows, run `pip install windows-curses` first.

The code keeps the **game state** in one dictionary and splits the loop into `step` (update) and `draw`. That split matters: you can test the rules without a screen, and engines are organised the same way.

```python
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
```

Run it with `python3 snake.py` in a terminal at least 40 columns wide and 20 rows tall.

**How it works:** `screen.timeout(120)` makes `getch()` wait at most 120 ms for a key, so the loop runs about 8 times a second even when you press nothing. The snake moves by adding a new head and removing the tail; when it eats, the tail stays, so it grows.

**Try next:** speed up every 5 points, or save a high score to a file.

## 6. Build along: Pong in pygame

**Goal:** a real window, smooth movement and collisions.

```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install pygame
python pong.py
```

```python
"""Two-player Pong. Keys: left W/S, right Up/Down, Esc quits. First to 5 wins."""
import random
import pygame

W, H = 800, 500
PADDLE_W, PADDLE_H, PADDLE_SPEED = 12, 90, 420     # speeds are pixels per second
BALL_SIZE, BALL_SPEED = 14, 360
WIN_SCORE = 5


class Game:
    def __init__(self):
        self.left = pygame.Rect(30, H // 2 - PADDLE_H // 2, PADDLE_W, PADDLE_H)
        self.right = pygame.Rect(W - 30 - PADDLE_W, H // 2 - PADDLE_H // 2, PADDLE_W, PADDLE_H)
        self.ball = pygame.Rect(0, 0, BALL_SIZE, BALL_SIZE)
        self.scores = [0, 0]
        self.winner = None
        self.reset_ball(direction=random.choice([-1, 1]))

    def reset_ball(self, direction):
        self.ball.center = (W // 2, H // 2)
        self.pos = pygame.Vector2(self.ball.center)   # exact position as floats
        self.vel = pygame.Vector2(BALL_SPEED * direction, random.uniform(-200, 200))

    def update(self, dt, keys):
        """Move everything by dt seconds. Same speed on fast and slow PCs."""
        if self.winner:
            return
        for rect, up, down in ((self.left, pygame.K_w, pygame.K_s),
                               (self.right, pygame.K_UP, pygame.K_DOWN)):
            if keys[up]:
                rect.y -= PADDLE_SPEED * dt
            if keys[down]:
                rect.y += PADDLE_SPEED * dt
            rect.clamp_ip(pygame.Rect(0, 0, W, H))       # keep paddles on screen

        self.pos += self.vel * dt
        self.ball.center = (round(self.pos.x), round(self.pos.y))

        if self.ball.top <= 0 or self.ball.bottom >= H:  # bounce off top/bottom
            self.vel.y = -self.vel.y
            self.ball.clamp_ip(pygame.Rect(0, 0, W, H))
            self.pos.y = self.ball.centery

        for paddle in (self.left, self.right):           # bounce off paddles
            moving_towards = (self.vel.x < 0) == (paddle is self.left)
            if self.ball.colliderect(paddle) and moving_towards:
                offset = (self.ball.centery - paddle.centery) / (PADDLE_H / 2)
                self.vel.x = -max(-900, min(900, self.vel.x * 1.05))  # faster each hit, capped
                self.vel.y = offset * 300                  # edge hits go steeper

        if self.ball.right < 0:                           # someone scored
            self.point(scorer=1)
        elif self.ball.left > W:
            self.point(scorer=0)

    def point(self, scorer):
        self.scores[scorer] += 1
        if self.scores[scorer] >= WIN_SCORE:
            self.winner = "Left" if scorer == 0 else "Right"
        self.reset_ball(direction=-1 if scorer == 0 else 1)

    def draw(self, screen, font):
        screen.fill((15, 15, 25))
        for y in range(0, H, 30):                          # dashed centre line
            pygame.draw.rect(screen, (60, 60, 80), (W // 2 - 2, y, 4, 15))
        for rect in (self.left, self.right, self.ball):
            pygame.draw.rect(screen, (240, 240, 240), rect)
        text = font.render(f"{self.scores[0]}   {self.scores[1]}", True, (240, 240, 240))
        screen.blit(text, text.get_rect(midtop=(W // 2, 15)))
        if self.winner:
            msg = font.render(f"{self.winner} wins! R to restart", True, (255, 200, 80))
            screen.blit(msg, msg.get_rect(center=(W // 2, H // 2)))


def main():
    pygame.init()
    screen = pygame.display.set_mode((W, H))
    pygame.display.set_caption("Pong")
    font = pygame.font.Font(None, 48)
    clock = pygame.time.Clock()
    game = Game()
    running = True
    while running:                                         # the game loop
        dt = clock.tick(60) / 1000                         # cap at 60 FPS, dt in seconds
        for event in pygame.event.get():                   # 1. input
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    running = False
                elif event.key == pygame.K_r and game.winner:
                    game = Game()
        game.update(dt, pygame.key.get_pressed())          # 2. update
        game.draw(screen, font)                            # 3. draw
        pygame.display.flip()
    pygame.quit()


if __name__ == "__main__":
    main()
```

**Three ideas to notice:**

1. **Delta time.** `clock.tick(60)` returns the last frame's length. Moving by `speed * dt` gives the same speed on a fast laptop and a slow one. Engines give you this too (`delta` in Godot, `Time.deltaTime` in Unity).
2. **Floats for position.** `Rect` stores whole pixels, so the ball's exact position lives in a `Vector2`, or slow movement gets rounded away.
3. **Collision response.** Where the ball hits the paddle sets its angle. `moving_towards` stops a double bounce inside a paddle.

**Try next:** a computer player for the right paddle (move towards `ball.centery`, but slower than the ball so it can lose), a sound on each hit with `pygame.mixer`, or turn it into Breakout (one paddle at the bottom, a grid of `Rect` bricks that disappear when hit).

## 7. Build along: your next step in a real engine

pygame makes you write everything. An engine gives you physics, collisions, animation, audio, UI and export to phones for free. Here is the first script most people write in **Godot 4**: a player that moves with the arrow keys.

```gdscript
# player.gd: a top-down player for Godot 4 (GDScript).
# Attach to a CharacterBody2D that has a Sprite2D and a CollisionShape2D as children.
# Uses Godot's built-in input actions ui_left, ui_right, ui_up, ui_down (arrow keys).
extends CharacterBody2D

@export var speed: float = 220.0      # @export shows this in the Inspector so you can tweak it

func _physics_process(delta: float) -> void:
	var direction := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	velocity = direction * speed       # Godot multiplies by delta inside move_and_slide()
	move_and_slide()                   # moves and slides along walls instead of stopping dead
```

**Steps (about an hour):** install Godot 4 from godotengine.org; make a scene with a `CharacterBody2D` root plus `Sprite2D` and `CollisionShape2D` children; attach `player.gd` and press F6. Then add a `StaticBody2D` wall and watch `move_and_slide()` stop you. Finally, rebuild Pong in Godot to see how much code the engine saves.

**If you chose Unity instead,** do the same with a `Rigidbody2D` and a C# script, following the free pathways on Unity Learn, which Unity keeps up to date with the editor.

**Your outline for the next month:** platformer (one level) → add enemies with a state machine → menu, sound and save game → export to Android or web → publish on itch.io → enter a game jam.

---

## 8. Working with AI tools in this field

- **Prototype fast, then read it.** Ask an agent: "Make a pygame Breakout with 5 rows of bricks, 3 lives and a score. Keep game logic separate from drawing." Then read every line before you change anything. Use Git so you can roll back.
- **Ask about engine APIs, then check the docs.** Models mix up versions (Godot 3 and 4 code look alike but differ), so name the version in every prompt: "Godot 4, GDScript" or "Unity 6, C#".
- **Placeholder art is fine; final art needs care.** For a published game, check the tool's licence and the store's AI disclosure rules.
- **Let AI write the boring parts** (save/load, menus, tests for game rules). Keep the parts that decide how the game feels for yourself.
- **Profile, don't guess.** When it's slow, paste the profiler's numbers into your prompt.

## 9. Jobs and next steps

**Role names freshers apply for in India:**

- Game Developer / Junior Game Developer (often Unity)
- Gameplay Programmer (junior)
- Unity Developer, Godot Developer
- AR/VR Developer (often Unity: simulators, walkthroughs, education)
- Game Tester / QA Tester (a common way in)
- Technical Artist (art plus code: shaders, tools)
- Tools or Engine Programmer (C++; rarer, needs strong fundamentals)

Look on studio career pages and game-dev communities, not only general job boards.

**Portfolio ideas:**

1. **Three small finished games beat one big unfinished one.** Put them on itch.io with a GIF each.
2. **Enter game jams** (Global Game Jam, Ludum Dare, GMTK Game Jam).
3. **One game with an AI twist**, which fits your AI/ML background: an NPC driven by a small local model ([Lesson 23](../main-path/23-open-vs-closed-models-and-running-locally.md)), or an enemy trained with reinforcement learning.
4. **Clean GitHub repos** with a README, screenshots and build steps.

---

## Key terms

- **Game loop**: the repeat of input, update and draw that runs every frame
- **Frame rate (FPS)**: frames drawn per second; 60 FPS leaves about 16 ms per frame
- **Delta time**: how long the last frame took, used to make movement speed independent of FPS
- **Game engine**: a ready-made framework (Unity, Unreal, Godot) for rendering, physics, audio and export
- **Collision detection / response**: noticing that two things touch / deciding what happens next
- **Finite state machine**: an object that is in exactly one state at a time and switches on events
- **NPC**: non-player character, controlled by the game

## Check yourself

1. What are the three steps of the game loop, and which function does each in `pong.py`?
2. Why does Pong multiply speed by `dt` instead of moving a fixed number of pixels per frame?
3. Why were 1980s console games written in assembly, and why are engines still written in C++ today?
4. Name two things AI tools now do well in game development and two that still need a human.

**Back to:** [README](../../reference/contents.md)
