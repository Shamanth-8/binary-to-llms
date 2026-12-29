# Makefile for the inventory project.
#   make         build ./inventory
#   make asan    build with AddressSanitizer
#   make clean   remove the binary (keeps inventory.txt)
CXX = g++
CXXFLAGS = -std=c++17 -Wall -Wextra -g

inventory: inventory.cpp
	$(CXX) $(CXXFLAGS) inventory.cpp -o inventory

asan: CXXFLAGS += -fsanitize=address
asan: clean inventory

clean:
	rm -f inventory

.PHONY: clean asan
