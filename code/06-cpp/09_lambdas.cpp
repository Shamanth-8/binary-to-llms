// 09_lambdas.cpp - lambdas: small unnamed functions you can pass around
#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>

struct Student {
    std::string name;
    int marks;
};

int main() {
    auto square = [](int x) { return x * x; };
    std::cout << "square(9) = " << square(9) << "\n";

    int bonus = 5;
    auto add_bonus = [bonus](int m) { return m + bonus; };     // capture by value
    std::cout << "70 with bonus = " << add_bonus(70) << "\n";

    int counter = 0;
    auto tick = [&counter]() { counter++; };                   // capture by reference
    tick(); tick(); tick();
    std::cout << "counter = " << counter << "\n";

    std::vector<Student> cls = {{"Ravi", 74}, {"Asha", 88}, {"Meera", 95}, {"Kiran", 58}};

    // Sort by marks, highest first. Python: sorted(cls, key=lambda s: -s.marks)
    std::sort(cls.begin(), cls.end(),
              [](const Student& a, const Student& b) { return a.marks > b.marks; });
    for (const auto& s : cls) std::cout << s.name << " " << s.marks << "\n";

    // Store a lambda in std::function, like passing a callback
    std::function<bool(const Student&)> passed = [](const Student& s) { return s.marks >= 60; };
    auto n = std::count_if(cls.begin(), cls.end(), passed);
    std::cout << n << " of " << cls.size() << " passed\n";
    return 0;
}
