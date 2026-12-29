# Track 4 code: Game development

Code for [Track 4: Game development](../../../content/books/tracks/T04-game-development.md).

| Folder | Project | Needs |
|---|---|---|
| `01-snake-terminal/` | Snake in the terminal | Python 3 only (Windows: `pip install windows-curses`) |
| `02-pong-pygame/` | Two-player Pong | Python 3 and pygame |
| `03-godot-next-step/` | A Godot 4 player script | Godot 4 (free download from godotengine.org) |

## 1. Snake (terminal)

```bash
cd 01-snake-terminal
python3 snake.py
```

Make your terminal at least 40 columns by 20 rows first. Arrow keys or WASD move, `r` restarts after game over, `q` quits.

## 2. Pong (pygame)

```bash
cd 02-pong-pygame
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python pong.py
```

Left paddle: W and S. Right paddle: Up and Down. First to 5 wins, `r` restarts, Esc quits.
Do not commit the `.venv` folder.

## 3. Godot next step

1. Install Godot 4 and create a new project.
2. Add a scene with a `CharacterBody2D` root. Give it a `Sprite2D` child (drag in the Godot icon) and a `CollisionShape2D` child with a rectangle shape.
3. Attach `03-godot-next-step/player.gd` to the `CharacterBody2D`, save the scene, press F6 to run it, and move with the arrow keys.

## What was tested

- `snake.py`: game logic tested with a small script, and the real curses game run in a pseudo-terminal (Linux, Python 3.13).
- `pong.py`: run with pygame 2.6 using SDL's dummy (no window) video driver, including a full game with a simulated right player, and the main loop for 120 frames.
- `player.gd`: **not run here** (no Godot in the test machine). It uses standard Godot 4 APIs; if your Godot version complains, check the Godot 4 docs for `CharacterBody2D`.
