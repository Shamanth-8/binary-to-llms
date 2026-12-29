// 07_stl.cpp - STL containers and algorithms
#include <algorithm>    // sort, find_if, count_if, max_element
#include <iostream>
#include <map>
#include <numeric>      // accumulate
#include <set>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> v = {42, 7, 19, 88, 3, 56};

    std::sort(v.begin(), v.end());
    std::cout << "sorted: ";
    for (int x : v) std::cout << x << " ";
    std::cout << "\n";

    int total = std::accumulate(v.begin(), v.end(), 0);
    auto big = std::count_if(v.begin(), v.end(), [](int x) { return x > 20; });
    auto it = std::find_if(v.begin(), v.end(), [](int x) { return x % 2 == 1; });
    std::cout << "sum = " << total << ", over 20: " << big
              << ", first odd: " << *it << "\n";
    std::cout << "max = " << *std::max_element(v.begin(), v.end()) << "\n";

    // std::map: sorted key -> value (like a Python dict, but kept in key order)
    std::map<std::string, int> marks = {{"Ravi", 74}, {"Asha", 88}};
    marks["Meera"] = 95;                        // add or update
    for (const auto& [name, m] : marks) {      // structured binding (C++17)
        std::cout << name << ": " << m << "\n";
    }

    // std::unordered_map: hash table, fastest lookups, no order
    std::unordered_map<std::string, int> word_count;
    for (std::string w : {"to", "be", "or", "not", "to", "be"}) {
        word_count[w]++;
    }
    std::cout << "'to' appears " << word_count["to"] << " times\n";

    // std::set: sorted, no duplicates (like a Python set, but ordered)
    std::set<int> unique = {5, 1, 5, 3, 1};
    std::cout << "set: ";
    for (int x : unique) std::cout << x << " ";
    std::cout << "\n";
    return 0;
}
