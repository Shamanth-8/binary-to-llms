# Makefile for Lesson 6 examples. "make" builds all, "make clean" tidies up.
CXX = g++
CXXFLAGS = -std=c++17 -Wall -Wextra -g

PROGS = 01_hello 02_strings_vectors 03_references 04_classes_raii 05_inheritance \
        06_templates 07_stl 08_smart_pointers 09_lambdas

all: $(PROGS)

%: %.cpp
	$(CXX) $(CXXFLAGS) $< -o $@

clean:
	rm -f $(PROGS) bank_log.txt

.PHONY: all clean
