/* echo_server.c: the same TCP echo server in C, using the raw socket API
 * that Python's socket module wraps. Localhost only.
 * Build: gcc -Wall -Wextra echo_server.c -o echo_server
 * Run:   ./echo_server          (port 9001)    ./echo_server 9101
 */
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

int main(int argc, char **argv) {
    int port = (argc > 1) ? atoi(argv[1]) : 9001;

    int srv = socket(AF_INET, SOCK_STREAM, 0);          /* 1. make a TCP socket */
    if (srv < 0) { perror("socket"); return 1; }
    int yes = 1;
    setsockopt(srv, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof yes);

    struct sockaddr_in addr;
    memset(&addr, 0, sizeof addr);
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);                         /* host to network byte order */
    inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);     /* localhost only */

    if (bind(srv, (struct sockaddr *)&addr, sizeof addr) < 0) { perror("bind"); return 1; }  /* 2 */
    if (listen(srv, 8) < 0) { perror("listen"); return 1; }                                 /* 3 */
    printf("echo server (C) on 127.0.0.1:%d\n", port);
    fflush(stdout);

    for (;;) {
        struct sockaddr_in client;
        socklen_t len = sizeof client;
        int conn = accept(srv, (struct sockaddr *)&client, &len);                        /* 4 */
        if (conn < 0) { perror("accept"); continue; }
        char ip[INET_ADDRSTRLEN];
        inet_ntop(AF_INET, &client.sin_addr, ip, sizeof ip);
        printf("client connected from %s:%d\n", ip, ntohs(client.sin_port));
        fflush(stdout);

        char buf[4096];
        ssize_t n;
        while ((n = recv(conn, buf, sizeof buf, 0)) > 0) {                                /* 5 */
            ssize_t sent = 0;
            while (sent < n) {                     /* send() may send less than asked */
                ssize_t k = send(conn, buf + sent, n - sent, 0);
                if (k < 0) { perror("send"); break; }
                sent += k;
            }
        }
        close(conn);                                                                      /* 6 */
        printf("client closed\n");
        fflush(stdout);
    }
}
