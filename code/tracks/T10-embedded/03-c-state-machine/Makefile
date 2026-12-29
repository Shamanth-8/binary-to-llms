CC = gcc
CFLAGS = -Wall -Wextra -std=c99 -O2

traffic_light: traffic_light.c
	$(CC) $(CFLAGS) traffic_light.c -o traffic_light

run: traffic_light
	./traffic_light

clean:
	rm -f traffic_light
