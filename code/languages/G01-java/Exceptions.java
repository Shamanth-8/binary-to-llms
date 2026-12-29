// Exceptions.java : checked vs unchecked exceptions, try-with-resources, custom exceptions
import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;

class InsufficientFundsException extends Exception {      // checked: callers must handle it
    InsufficientFundsException(String msg) { super(msg); }
}

public class Exceptions {
    static int balance = 500;

    static void withdraw(int amount) throws InsufficientFundsException {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive"); // unchecked
        if (amount > balance) throw new InsufficientFundsException("balance " + balance + " < " + amount);
        balance -= amount;
    }

    static int parsePositive(String s) {
        try {
            int v = Integer.parseInt(s.trim());
            return v;
        } catch (NumberFormatException e) {
            System.out.println("  not a number: '" + s + "'");
            return -1;
        } finally {
            System.out.println("  finally always runs (input was '" + s + "')");
        }
    }

    public static void main(String[] args) {
        try {
            withdraw(200);
            System.out.println("Withdrew 200, balance " + balance);
            withdraw(1000);
            System.out.println("never printed");
        } catch (InsufficientFundsException e) {
            System.out.println("Caught checked exception: " + e.getMessage());
        }

        try {
            withdraw(-5);
        } catch (IllegalArgumentException | InsufficientFundsException e) {   // multi-catch
            System.out.println("Caught: " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }

        System.out.println("parsePositive(\"42\") = " + parsePositive("42"));
        System.out.println("parsePositive(\"4x2\") = " + parsePositive("4x2"));

        // try-with-resources closes the reader automatically, even on errors
        String text = "line one\nline two\n";
        try (BufferedReader r = new BufferedReader(new StringReader(text))) {
            String line;
            int count = 0;
            while ((line = r.readLine()) != null) count++;
            System.out.println("Read " + count + " lines");
        } catch (IOException e) {
            System.out.println("IO problem: " + e.getMessage());
        }
    }
}
