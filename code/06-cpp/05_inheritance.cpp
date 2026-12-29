// 05_inheritance.cpp - inheritance and virtual functions
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;                 // always make a base destructor virtual
    virtual double area() const = 0;            // "= 0": every child MUST provide this
    virtual std::string name() const { return "shape"; }
};

class Circle : public Shape {                   // Circle IS A Shape
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
    std::string name() const override { return "circle"; }
private:
    double r_;
};

class Rectangle : public Shape {
public:
    Rectangle(double w, double h) : w_(w), h_(h) {}
    double area() const override { return w_ * h_; }
    std::string name() const override { return "rectangle"; }
protected:                                      // children can see these
    double w_, h_;
};

class Square : public Rectangle {               // a Square IS A Rectangle
public:
    explicit Square(double side) : Rectangle(side, side) {}
    std::string name() const override { return "square"; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(1.0));
    shapes.push_back(std::make_unique<Rectangle>(3.0, 4.0));
    shapes.push_back(std::make_unique<Square>(2.0));

    double total = 0;
    for (const auto& s : shapes) {
        // virtual: the right area() is picked at run time, based on the real object
        std::cout << s->name() << " area = " << s->area() << "\n";
        total += s->area();
    }
    std::cout << "total area = " << total << "\n";
    return 0;
}
