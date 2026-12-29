// 04_classes_raii.cpp - classes, constructors, destructors and RAII
#include <iostream>
#include <string>
#include <fstream>

class BankAccount {
public:
    // Constructor: runs when an object is created
    BankAccount(std::string owner, double opening)
        : owner_(std::move(owner)), balance_(opening) {
        std::cout << "  [open account for " << owner_ << "]\n";
    }

    // Destructor: runs automatically when the object goes away
    ~BankAccount() {
        std::cout << "  [close account for " << owner_ << "]\n";
    }

    void deposit(double amount) {
        if (amount > 0) balance_ += amount;
    }

    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance_) return false;
        balance_ -= amount;
        return true;
    }

    double balance() const { return balance_; }      // const: does not change the object
    const std::string& owner() const { return owner_; }

private:                    // only the class's own functions can touch these
    std::string owner_;
    double balance_;
};

// RAII: "Resource Acquisition Is Initialisation". The object owns a resource
// (here a file) and its destructor releases it, no matter how we leave the scope.
class LogFile {
public:
    explicit LogFile(const std::string& path) : out_(path) {
        std::cout << "  [log file opened]\n";
    }
    ~LogFile() {
        std::cout << "  [log file closed]\n";        // out_ also closes itself
    }
    void write(const std::string& line) { out_ << line << "\n"; }
private:
    std::ofstream out_;
};

int main() {
    std::cout << "start of main\n";
    {
        BankAccount acc("Sham", 1000.0);
        acc.deposit(500.0);
        if (!acc.withdraw(5000.0)) {
            std::cout << "withdraw 5000 refused, not enough money\n";
        }
        acc.withdraw(200.0);
        std::cout << acc.owner() << " has Rs " << acc.balance() << "\n";

        LogFile log("bank_log.txt");
        log.write("balance checked");
        std::cout << "end of block\n";
    }   // <- both destructors run here, in reverse order of creation
    std::cout << "end of main\n";
    return 0;
}
