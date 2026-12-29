// pybind_example.cpp - expose a C++ function to Python with pybind11.
// NOT built by the Makefile, because it needs the pybind11 package.
// To try it:
//   pip install pybind11
//   c++ -O3 -Wall -shared -std=c++17 -fPIC $(python3 -m pybind11 --includes) \
//       pybind_example.cpp -o fastmath$(python3-config --extension-suffix)
//   python3 -c "import fastmath; print(fastmath.dot([1,2,3], [4,5,6]))"   # 32.0
#include <pybind11/pybind11.h>
#include <pybind11/stl.h>       // converts Python lists <-> std::vector
#include <stdexcept>
#include <vector>

double dot(const std::vector<double>& a, const std::vector<double>& b) {
    if (a.size() != b.size()) throw std::invalid_argument("sizes differ");
    double sum = 0;
    for (size_t i = 0; i < a.size(); i++) sum += a[i] * b[i];
    return sum;
}

PYBIND11_MODULE(fastmath, m) {
    m.doc() = "tiny example of C++ called from Python";
    m.def("dot", &dot, "dot product of two lists");
}
