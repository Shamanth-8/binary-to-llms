// 06_templates.cpp - templates: write once, use with many types
#include <iostream>
#include <string>
#include <vector>

// A function template. The compiler writes a separate version for each type used.
template <typename T>
T biggest(const std::vector<T>& items) {
    T best = items.at(0);
    for (const T& x : items) {
        if (x > best) best = x;
    }
    return best;
}

// A class template: a pair of values of any two types
template <typename K, typename V>
struct Pair {
    K key;
    V value;
    void print() const { std::cout << key << " -> " << value << "\n"; }
};

int main() {
    std::vector<int> marks = {72, 95, 88};
    std::vector<double> prices = {19.5, 4.25, 99.99};
    std::vector<std::string> names = {"Asha", "Meera", "Ravi"};

    std::cout << "biggest int:    " << biggest(marks) << "\n";
    std::cout << "biggest double: " << biggest(prices) << "\n";
    std::cout << "biggest string: " << biggest(names) << " (alphabetical)\n";

    Pair<std::string, int> p{"Asha", 88};
    Pair<int, double> q{7, 7.6};
    p.print();
    q.print();
    // std::vector<int> itself is a class template: vector<T> with T = int
    return 0;
}
