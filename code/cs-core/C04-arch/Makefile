# Build everything with: make     Run everything with: make run
CC = gcc
CFLAGS = -Wall -Wextra

all: cache_traversal cache_levels branch_prediction false_sharing simd_sum

cache_traversal: cache_traversal.c
	$(CC) -O2 $(CFLAGS) $< -o $@
cache_levels: cache_levels.c
	$(CC) -O2 $(CFLAGS) $< -o $@
branch_prediction: branch_prediction.c
	$(CC) -O1 -fno-if-conversion -fno-if-conversion2 $(CFLAGS) $< -o $@
false_sharing: false_sharing.c
	$(CC) -O2 $(CFLAGS) -pthread $< -o $@
simd_sum: simd_sum.c
	$(CC) -O2 -fno-tree-vectorize $(CFLAGS) $< -o $@

run: all
	./cache_traversal
	./branch_prediction
	./false_sharing
	./simd_sum
	./cache_levels
	python3 amdahl.py

clean:
	rm -f cache_traversal cache_levels branch_prediction false_sharing simd_sum
