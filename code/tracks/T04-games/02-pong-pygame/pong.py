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
