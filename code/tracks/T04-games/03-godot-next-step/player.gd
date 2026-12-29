# player.gd: a top-down player for Godot 4 (GDScript).
# Attach to a CharacterBody2D that has a Sprite2D and a CollisionShape2D as children.
# Uses Godot's built-in input actions ui_left, ui_right, ui_up, ui_down (arrow keys).
extends CharacterBody2D

@export var speed: float = 220.0      # @export shows this in the Inspector so you can tweak it

func _physics_process(delta: float) -> void:
	var direction := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	velocity = direction * speed       # Godot multiplies by delta inside move_and_slide()
	move_and_slide()                   # moves and slides along walls instead of stopping dead
