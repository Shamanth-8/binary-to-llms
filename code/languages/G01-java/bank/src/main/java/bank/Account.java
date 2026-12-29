package bank;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** One bank account. Balance is kept in paise (a long) so money maths never has rounding errors. */
public class Account {
    private final String number;
    private final String owner;
    private long balancePaise;
    private final List<Transaction> history = new ArrayList<>();

    public Account(String number, String owner) {
        if (number == null || number.isBlank()) throw new IllegalArgumentException("account number required");
        if (owner == null || owner.isBlank()) throw new IllegalArgumentException("owner required");
        this.number = number;
        this.owner = owner;
    }

    public String getNumber() { return number; }
    public String getOwner() { return owner; }
    public long getBalancePaise() { return balancePaise; }
    public List<Transaction> getHistory() { return Collections.unmodifiableList(history); }

    public void deposit(long paise) {
        if (paise <= 0) throw new IllegalArgumentException("deposit must be positive");
        balancePaise += paise;
        history.add(new Transaction(Transaction.Type.DEPOSIT, paise, balancePaise));
    }

    public void withdraw(long paise) throws InsufficientFundsException {
        if (paise <= 0) throw new IllegalArgumentException("withdrawal must be positive");
        if (paise > balancePaise) {
            throw new InsufficientFundsException(number, balancePaise, paise);
        }
        balancePaise -= paise;
        history.add(new Transaction(Transaction.Type.WITHDRAW, paise, balancePaise));
    }

    /** Used only when loading from a file: restores a past transaction without re-checking rules. */
    void restore(Transaction t) {
        history.add(t);
        balancePaise = t.balanceAfterPaise();
    }

    public static String rupees(long paise) {
        return String.format("Rs %d.%02d", paise / 100, paise % 100);
    }

    @Override
    public String toString() {
        return String.format("%-6s %-12s %15s", number, owner, rupees(balancePaise));
    }
}
