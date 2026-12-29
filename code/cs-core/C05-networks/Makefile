CC = gcc
CFLAGS = -Wall -Wextra -O2
all: echo_server echo_client
echo_server: echo_server.c
	$(CC) $(CFLAGS) $< -o $@
echo_client: echo_client.c
	$(CC) $(CFLAGS) $< -o $@
clean:
	rm -f echo_server echo_client
