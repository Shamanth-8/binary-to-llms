package bank;

/** A checked exception: the compiler forces callers of withdraw() to deal with it. */
public class InsufficientFundsException extends Exception {
    private static final long serialVersionUID = 1L;

    public InsufficientFundsException(String account, long balance, long wanted) {
        super("account " + account + " has " + Account.rupees(balance) + ", cannot take " + Account.rupees(wanted));
    }
}
