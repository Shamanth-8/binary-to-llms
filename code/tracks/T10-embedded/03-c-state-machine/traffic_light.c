/* traffic_light.c: a pedestrian crossing as a finite state machine.
 * Runs on a PC: time is simulated one second per "tick". On a microcontroller
 * you would call the same update() function from loop() using millis().
 *
 * Build and run:  make && ./traffic_light      (or: gcc -Wall -std=c99 traffic_light.c -o traffic_light)
 */
#include <stdbool.h>
#include <stdio.h>

typedef enum { CARS_GREEN, CARS_YELLOW, CARS_RED_WALK, CARS_RED_CLEAR } State;

static const char *STATE_NAMES[] = {"CARS_GREEN", "CARS_YELLOW", "CARS_RED_WALK", "CARS_RED_CLEAR"};

/* How long each state lasts, in seconds. Green is a minimum: it waits for a button press. */
static const int DURATION[] = {10, 3, 8, 2};

typedef struct {
    State state;
    int seconds_in_state;
    bool walk_requested;    /* set by the button, cleared when people get to walk */
} Crossing;

/* One tick of the state machine: decide whether to move to the next state. */
static void update(Crossing *c, bool button_pressed) {
    if (button_pressed) {
        c->walk_requested = true;
    }
    c->seconds_in_state++;

    State next = c->state;
    switch (c->state) {
    case CARS_GREEN:
        if (c->walk_requested && c->seconds_in_state >= DURATION[CARS_GREEN]) next = CARS_YELLOW;
        break;
    case CARS_YELLOW:
        if (c->seconds_in_state >= DURATION[CARS_YELLOW]) next = CARS_RED_WALK;
        break;
    case CARS_RED_WALK:
        if (c->seconds_in_state >= DURATION[CARS_RED_WALK]) next = CARS_RED_CLEAR;
        break;
    case CARS_RED_CLEAR:
        if (c->seconds_in_state >= DURATION[CARS_RED_CLEAR]) next = CARS_GREEN;
        break;
    }

    if (next != c->state) {
        if (next == CARS_RED_WALK) c->walk_requested = false;   /* request served */
        c->state = next;
        c->seconds_in_state = 0;
    }
}

/* What the lights show in each state: the "outputs" of the machine. */
static void show(int t, const Crossing *c) {
    const char *car = "RED", *walker = "DON'T WALK";
    if (c->state == CARS_GREEN) car = "GREEN";
    if (c->state == CARS_YELLOW) car = "YELLOW";
    if (c->state == CARS_RED_WALK) walker = "WALK";
    printf("t=%2ds  %-14s  cars: %-6s  people: %-10s%s\n", t, STATE_NAMES[c->state],
           car, walker, c->walk_requested ? "  (button waiting)" : "");
}

int main(void) {
    Crossing c = {CARS_GREEN, 0, false};
    const int presses[] = {4, 30};           /* someone presses the button at t=4 s and t=30 s */
    const int n_presses = sizeof presses / sizeof presses[0];

    for (int t = 0; t <= 45; t++) {
        bool pressed = false;
        for (int i = 0; i < n_presses; i++) {
            if (presses[i] == t) pressed = true;
        }
        if (pressed) printf("        --- button pressed ---\n");
        update(&c, pressed);
        show(t, &c);
    }
    return 0;
}
