// 03_references.cpp - references: a second name for an existing variable
#include <iostream>
#include <string>
#include <vector>

void double_it(int& x) {             // & here means "reference": no copy, no pointer syntax
    x *= 2;
}

void swap_values(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

// const reference: fast (no copy) AND safe (cannot change it)
double average(const std::vector<int>& v) {
    double sum = 0;
    for (int x : v) sum += x;
    return v.empty() ? 0.0 : sum / v.size();
}

int main() {
    int score = 21;
    int& alias = score;              // alias IS score, just another name
    alias = 30;
    std::cout << "score = " << score << "\n";

    double_it(score);
    std::cout << "after double_it, score = " << score << "\n";

    int a = 1, b = 2;
    swap_values(a, b);
    std::cout << "after swap, a = " << a << ", b = " << b << "\n";

    std::vector<int> marks = {70, 80, 90};
    std::cout << "average = " << average(marks) << "\n";

    // Compare with the C way: void double_it(int *x) { *x *= 2; }  called as double_it(&score)
    return 0;
}
