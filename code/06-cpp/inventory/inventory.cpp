// inventory.cpp - a small shop inventory with classes, vectors and a save file.
//
// Usage:
//   ./inventory add NAME QTY PRICE    add a new item, or restock an existing one
//   ./inventory sell NAME QTY         sell some units (refuses if not enough stock)
//   ./inventory remove NAME           delete an item completely
//   ./inventory list                  show every item, sorted by name
//   ./inventory low [LIMIT]           items with stock below LIMIT (default 5)
//   ./inventory value                 total value of all stock
// Data lives in inventory.txt in the current folder, one item per line.
#include <algorithm>
#include <fstream>
#include <iomanip>      // std::setw, std::fixed, std::setprecision
#include <iostream>
#include <numeric>
#include <optional>
#include <string>
#include <vector>

// ---------- Item: one product on the shelf ----------
class Item {
public:
    Item(std::string name, int qty, double price)
        : name_(std::move(name)), qty_(qty), price_(price) {}

    const std::string& name() const { return name_; }
    int qty() const { return qty_; }
    double price() const { return price_; }
    double value() const { return qty_ * price_; }

    void restock(int amount, double new_price) {
        qty_ += amount;
        price_ = new_price;
    }

    bool sell(int amount) {
        if (amount <= 0 || amount > qty_) return false;
        qty_ -= amount;
        return true;
    }

private:
    std::string name_;
    int qty_;
    double price_;
};

// ---------- Inventory: owns all items and knows how to save/load ----------
class Inventory {
public:
    explicit Inventory(std::string path) : path_(std::move(path)) { load(); }

    void add(const std::string& name, int qty, double price) {
        if (Item* it = find(name)) {
            it->restock(qty, price);
        } else {
            items_.emplace_back(name, qty, price);   // build the Item in place
        }
    }

    bool sell(const std::string& name, int qty) {
        Item* it = find(name);
        return it != nullptr && it->sell(qty);
    }

    bool remove(const std::string& name) {
        auto it = std::remove_if(items_.begin(), items_.end(),
                                 [&](const Item& i) { return i.name() == name; });
        if (it == items_.end()) return false;
        items_.erase(it, items_.end());
        return true;
    }

    void list(std::ostream& out, std::optional<int> below = std::nullopt) const {
        std::vector<Item> sorted = items_;
        std::sort(sorted.begin(), sorted.end(),
                  [](const Item& a, const Item& b) { return a.name() < b.name(); });
        out << std::left << std::setw(14) << "Item" << std::right
            << std::setw(6) << "Qty" << std::setw(10) << "Price" << std::setw(12) << "Value" << "\n";
        out << std::fixed << std::setprecision(2);
        int shown = 0;
        for (const auto& i : sorted) {
            if (below && i.qty() >= *below) continue;
            out << std::left << std::setw(14) << i.name() << std::right
                << std::setw(6) << i.qty() << std::setw(10) << i.price()
                << std::setw(12) << i.value() << "\n";
            shown++;
        }
        if (shown == 0) out << "(nothing to show)\n";
    }

    double total_value() const {
        return std::accumulate(items_.begin(), items_.end(), 0.0,
                               [](double sum, const Item& i) { return sum + i.value(); });
    }

    bool save() const {
        std::ofstream out(path_);              // RAII: closes itself at the end
        if (!out) return false;
        for (const auto& i : items_) {
            out << i.name() << " " << i.qty() << " " << i.price() << "\n";
        }
        return true;
    }

private:
    void load() {
        std::ifstream in(path_);
        std::string name;
        int qty;
        double price;
        while (in >> name >> qty >> price) {   // stops at end of file or bad line
            items_.emplace_back(name, qty, price);
        }
    }

    Item* find(const std::string& name) {
        for (auto& i : items_) {
            if (i.name() == name) return &i;
        }
        return nullptr;
    }

    std::string path_;
    std::vector<Item> items_;
};

// ---------- small helpers for reading numbers safely ----------
static std::optional<int> to_int(const std::string& s) {
    try {
        size_t used = 0;
        int v = std::stoi(s, &used);
        if (used != s.size()) return std::nullopt;
        return v;
    } catch (...) {
        return std::nullopt;
    }
}

static std::optional<double> to_double(const std::string& s) {
    try {
        size_t used = 0;
        double v = std::stod(s, &used);
        if (used != s.size()) return std::nullopt;
        return v;
    } catch (...) {
        return std::nullopt;
    }
}

static void usage() {
    std::cout << "usage:\n"
              << "  inventory add NAME QTY PRICE\n"
              << "  inventory sell NAME QTY\n"
              << "  inventory remove NAME\n"
              << "  inventory list\n"
              << "  inventory low [LIMIT]\n"
              << "  inventory value\n";
}

int main(int argc, char* argv[]) {
    std::vector<std::string> args(argv + 1, argv + argc);   // C-style argv -> vector
    if (args.empty()) {
        usage();
        return 1;
    }

    Inventory inv("inventory.txt");
    const std::string& cmd = args[0];

    if (cmd == "add" && args.size() == 4) {
        auto qty = to_int(args[2]);
        auto price = to_double(args[3]);
        if (!qty || !price || *qty <= 0 || *price < 0) {
            std::cout << "QTY must be a positive whole number and PRICE a number.\n";
            return 1;
        }
        inv.add(args[1], *qty, *price);
        inv.save();
        std::cout << "Added " << *qty << " x " << args[1] << ".\n";
    } else if (cmd == "sell" && args.size() == 3) {
        auto qty = to_int(args[2]);
        if (!qty || !inv.sell(args[1], *qty)) {
            std::cout << "Cannot sell: unknown item or not enough stock.\n";
            return 1;
        }
        inv.save();
        std::cout << "Sold " << *qty << " x " << args[1] << ".\n";
    } else if (cmd == "remove" && args.size() == 2) {
        if (!inv.remove(args[1])) {
            std::cout << "No item called " << args[1] << ".\n";
            return 1;
        }
        inv.save();
        std::cout << "Removed " << args[1] << ".\n";
    } else if (cmd == "list") {
        inv.list(std::cout);
    } else if (cmd == "low") {
        int limit = 5;
        if (args.size() == 2) {
            auto l = to_int(args[1]);
            if (!l) { usage(); return 1; }
            limit = *l;
        }
        inv.list(std::cout, limit);
    } else if (cmd == "value") {
        std::cout << std::fixed << std::setprecision(2)
                  << "Total stock value: Rs " << inv.total_value() << "\n";
    } else {
        usage();
        return 1;
    }
    return 0;
}
