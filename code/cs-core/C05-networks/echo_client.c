/* echo_client.c: TCP echo client in C. Sends each argument as a line.
 * Build: gcc -Wall -Wextra echo_client.c -o echo_client
 * Run:   ./echo_client 9001 hello namaskara
 */
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

int main(int argc, char **argv) {
    if (argc < 3) { fprintf(stderr, "usage: %s PORT MESSAGE...\n", argv[0]); return 1; }
    int port = atoi(argv[1]);

    int s = socket(AF_INET, SOCK_STREAM, 0);
    if (s < 0) { perror("socket"); return 1; }
    struct sockaddr_in addr;
    memset(&addr, 0, sizeof addr);
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);
    inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);
    if (connect(s, (struct sockaddr *)&addr, sizeof addr) < 0) { perror("connect"); return 1; }

    for (int i = 2; i < argc; i++) {
        char out[1024];
        int len = snprintf(out, sizeof out, "%s\n", argv[i]);
        if (send(s, out, len, 0) != len) { perror("send"); return 1; }
        char in[1024];
        int got = 0;
        while (got < len) {                        /* a stream: keep reading until all bytes are back */
            ssize_t n = recv(s, in + got, sizeof in - 1 - got, 0);
            if (n <= 0) { fprintf(stderr, "server closed\n"); return 1; }
            got += n;
        }
        in[got] = '\0';
        printf("echo: %s", in);
    }
    close(s);
    return 0;
}
