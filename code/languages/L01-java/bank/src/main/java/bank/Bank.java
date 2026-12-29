package bank;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/** Holds all accounts in a map and saves them to a plain text file. */
public class Bank {
    private final Map<String, Account> accounts = new LinkedHashMap<>();
    private int nextId = 1001;

    public Account open(String owner, long openingPaise) {
        String number = "AC" + nextId++;
        Account a = new Account(number, owner);
        if (openingPaise > 0) a.deposit(openingPaise);
        accounts.put(number, a);
        return a;
    }

    public Optional<Account> find(String number) {
        return Optional.ofNullable(accounts.get(number));
    }

    private Account require(String number) {
        return find(number).orElseThrow(() -> new IllegalArgumentException("no such account: " + number));
    }

    public void deposit(String number, long paise) { require(number).deposit(paise); }

    public void withdraw(String number, long paise) throws InsufficientFundsException {
        require(number).withdraw(paise);
    }

    /** Move money between two accounts. Either both sides happen or neither does. */
    public void transfer(String from, String to, long paise) throws InsufficientFundsException {
        if (from.equals(to)) throw new IllegalArgumentException("cannot transfer to the same account");
        Account a = require(from);
        Account b = require(to);
        a.withdraw(paise);          // throws before anything changes if funds are short
        b.deposit(paise);
    }

    public List<Account> all() { return new ArrayList<>(accounts.values()); }

    public long totalDepositsPaise() {
        return accounts.values().stream().mapToLong(Account::getBalancePaise).sum();
    }

    public List<Account> richest(int n) {
        return accounts.values().stream()
                .sorted(Comparator.comparingLong(Account::getBalancePaise).reversed())
                .limit(n)
                .toList();
    }

    // ---------- file save and load ----------
    // Format, one line per transaction:  number|owner|TYPE|amount|balanceAfter
    // An account with no transactions is saved as:  number|owner

    public void save(Path file) throws IOException {
        List<String> lines = new ArrayList<>();
        lines.add("#next=" + nextId);
        for (Account a : accounts.values()) {
            if (a.getHistory().isEmpty()) {
                lines.add(a.getNumber() + "|" + a.getOwner());
            }
            for (Transaction t : a.getHistory()) {
                lines.add(String.join("|", a.getNumber(), a.getOwner(), t.type().name(),
                        Long.toString(t.amountPaise()), Long.toString(t.balanceAfterPaise())));
            }
        }
        Path tmp = file.resolveSibling(file.getFileName() + ".tmp");
        Files.write(tmp, lines, StandardCharsets.UTF_8);       // write to a temp file first
        Files.move(tmp, file, java.nio.file.StandardCopyOption.REPLACE_EXISTING); // then swap it in
    }

    public static Bank load(Path file) throws IOException {
        Bank bank = new Bank();
        if (!Files.exists(file)) return bank;
        for (String line : Files.readAllLines(file, StandardCharsets.UTF_8)) {
            if (line.isBlank()) continue;
            if (line.startsWith("#next=")) {
                bank.nextId = Integer.parseInt(line.substring(6));
                continue;
            }
            String[] p = line.split("\\|");
            Account a = bank.accounts.computeIfAbsent(p[0], num -> new Account(num, p[1]));
            if (p.length == 5) {
                a.restore(new Transaction(Transaction.Type.valueOf(p[2]),
                        Long.parseLong(p[3]), Long.parseLong(p[4])));
            }
        }
        return bank;
    }
}
