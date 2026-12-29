package bank;

import java.nio.file.Path;
import java.util.Scanner;

/** A small console menu on top of Bank. Data lives in bank.txt in the current folder. */
public class BankApp {
    private static final Path FILE = Path.of("bank.txt");

    static long parseRupees(String s) {
        // "250" -> 25000 paise, "250.5" -> 25050 paise
        String[] parts = s.trim().split("\\.");
        long rupees = Long.parseLong(parts[0]);
        long paise = 0;
        if (parts.length > 1) {
            String frac = (parts[1] + "00").substring(0, 2);
            paise = Long.parseLong(frac);
        }
        return rupees * 100 + paise;
    }

    public static void main(String[] args) throws Exception {
        Bank bank = Bank.load(FILE);
        Scanner in = new Scanner(System.in);
        System.out.println("Mini Bank. Commands: open NAME AMOUNT | dep AC AMOUNT | wd AC AMOUNT | tx FROM TO AMOUNT | list | hist AC | quit");
        while (true) {
            System.out.print("> ");
            if (!in.hasNextLine()) break;
            String[] cmd = in.nextLine().trim().split("\\s+");
            if (cmd.length == 0 || cmd[0].isEmpty()) continue;
            try {
                switch (cmd[0]) {
                    case "open" -> {
                        Account a = bank.open(cmd[1], parseRupees(cmd[2]));
                        System.out.println("Opened " + a.getNumber() + " for " + a.getOwner());
                    }
                    case "dep" -> { bank.deposit(cmd[1], parseRupees(cmd[2])); System.out.println("OK"); }
                    case "wd" -> { bank.withdraw(cmd[1], parseRupees(cmd[2])); System.out.println("OK"); }
                    case "tx" -> { bank.transfer(cmd[1], cmd[2], parseRupees(cmd[3])); System.out.println("OK"); }
                    case "list" -> {
                        bank.all().forEach(System.out::println);
                        System.out.println("Total held: " + Account.rupees(bank.totalDepositsPaise()));
                    }
                    case "hist" -> bank.find(cmd[1]).ifPresentOrElse(
                            a -> a.getHistory().forEach(t -> System.out.printf("  %-8s %14s  balance %s%n",
                                    t.type(), Account.rupees(t.amountPaise()), Account.rupees(t.balanceAfterPaise()))),
                            () -> System.out.println("No such account"));
                    case "quit" -> { bank.save(FILE); System.out.println("Saved to " + FILE); return; }
                    default -> System.out.println("Unknown command");
                }
                bank.save(FILE);                       // save after every change
            } catch (InsufficientFundsException e) {
                System.out.println("Refused: " + e.getMessage());
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Missing argument");
            } catch (IllegalArgumentException e) {       // also catches NumberFormatException
                System.out.println("Error: " + e.getMessage());
            }
        }
        bank.save(FILE);
    }
}
