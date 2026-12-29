package bank;

/** An immutable record of one money movement. */
public record Transaction(Type type, long amountPaise, long balanceAfterPaise) {
    public enum Type { DEPOSIT, WITHDRAW }

    public Transaction {
        if (amountPaise <= 0) throw new IllegalArgumentException("amount must be positive");
    }
}
