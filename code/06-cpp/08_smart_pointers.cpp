// 08_smart_pointers.cpp - unique_ptr and shared_ptr: heap memory without delete
#include <iostream>
#include <memory>
#include <string>

struct Model {
    std::string name;
    explicit Model(std::string n) : name(std::move(n)) {
        std::cout << "  load " << name << "\n";
    }
    ~Model() { std::cout << "  free " << name << "\n"; }
};

int main() {
    std::cout << "unique_ptr: exactly one owner\n";
    {
        auto m = std::make_unique<Model>("tiny-llm");
        std::cout << "  using " << m->name << "\n";
        auto moved = std::move(m);              // ownership moves; m is now empty
        std::cout << "  m is " << (m ? "full" : "empty") << " after move\n";
    }                                           // freed here, automatically

    std::cout << "shared_ptr: many owners, freed when the last one goes\n";
    std::shared_ptr<Model> keep;
    {
        auto a = std::make_shared<Model>("embedder");
        auto b = a;                             // second owner
        std::cout << "  owners: " << a.use_count() << "\n";
        keep = b;                               // third owner, outlives the block
        std::cout << "  owners: " << a.use_count() << "\n";
    }
    std::cout << "  after block, owners: " << keep.use_count() << "\n";
    keep.reset();                               // last owner lets go -> freed
    std::cout << "end of main\n";
    return 0;
}
