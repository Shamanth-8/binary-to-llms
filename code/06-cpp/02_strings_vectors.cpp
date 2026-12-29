// 02_strings_vectors.cpp - std::string and std::vector replace char arrays and malloc
#include <iostream>
#include <string>
#include <vector>

int main() {
    // std::string grows by itself and knows its own length
    std::string first = "Shamanth";
    std::string full = first + " Patel";          // + joins strings
    std::cout << full << " has " << full.size() << " characters\n";
    std::cout << "first 5: " << full.substr(0, 5) << "\n";
    if (full.find("Patel") != std::string::npos) {
        std::cout << "found Patel\n";
    }

    // std::vector is a growable array: no malloc, no realloc, no free
    std::vector<int> marks = {88, 92, 75};
    marks.push_back(64);                           // add to the end
    marks.push_back(99);

    int sum = 0;
    for (int m : marks) {                          // range-based for loop
        sum += m;
    }
    std::cout << marks.size() << " marks, average "
              << static_cast<double>(sum) / marks.size() << "\n";

    std::cout << "marks.at(1) = " << marks.at(1) << "\n";   // at() checks bounds
    try {
        std::cout << marks.at(10) << "\n";
    } catch (const std::out_of_range& e) {
        std::cout << "at(10) threw out_of_range instead of reading junk\n";
    }

    std::vector<std::string> names = {"Asha", "Ravi"};
    names.push_back("Meera");
    for (const auto& n : names) {                  // auto: let the compiler work out the type
        std::cout << n << " ";
    }
    std::cout << "\n";
    return 0;
}
