package bank;

import java.lang.reflect.Method;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * JUnit-style tests that need no library: every method whose name starts with "test"
 * is found by reflection and run. A test passes if it returns, and fails if it throws.
 * With Maven and JUnit 5 you would write @Test on each method and use Assertions.assertEquals.
 */
public class BankTest {

    // ---- tiny assertion helpers, named like JUnit's ----
    static void assertEquals(Object expected, Object actual) {
        if (!expected.equals(actual)) throw new AssertionError("expected " + expected + " but got " + actual);
    }
    static void assertTrue(boolean cond, String msg) {
        if (!cond) throw new AssertionError(msg);
    }
    interface ThrowingRunnable { void run() throws Exception; }
    static <T extends Throwable> T assertThrows(Class<T> type, ThrowingRunnable r) {
        try {
            r.run();
        } catch (Throwable t) {
            if (type.isInstance(t)) return type.cast(t);
            throw new AssertionError("expected " + type.getSimpleName() + " but got " + t);
        }
        throw new AssertionError("expected " + type.getSimpleName() + " but nothing was thrown");
    }

    // ---- the tests ----
    public void testOpenGivesSequentialNumbers() {
        Bank b = new Bank();
        assertEquals("AC1001", b.open("Asha", 0).getNumber());
        assertEquals("AC1002", b.open("Ravi", 0).getNumber());
    }

    public void testDepositAndWithdraw() throws Exception {
        Bank b = new Bank();
        Account a = b.open("Asha", 100_000);      // Rs 1000.00
        b.deposit(a.getNumber(), 50_050);           // Rs 500.50
        b.withdraw(a.getNumber(), 20_000);          // Rs 200.00
        assertEquals(130_050L, a.getBalancePaise());
        assertEquals(3, a.getHistory().size());
    }

    public void testOverdraftIsRefusedAndBalanceUnchanged() {
        Bank b = new Bank();
        Account a = b.open("Ravi", 10_000);
        InsufficientFundsException e = assertThrows(InsufficientFundsException.class,
                () -> b.withdraw(a.getNumber(), 10_001));
        assertTrue(e.getMessage().contains("AC1001"), "message should name the account");
        assertEquals(10_000L, a.getBalancePaise());
    }

    public void testNegativeAmountsRejected() {
        Bank b = new Bank();
        Account a = b.open("Meera", 0);
        assertThrows(IllegalArgumentException.class, () -> a.deposit(-5));
        assertThrows(IllegalArgumentException.class, () -> a.withdraw(0));
    }

    public void testTransferIsAllOrNothing() throws Exception {
        Bank b = new Bank();
        Account x = b.open("Asha", 50_000);
        Account y = b.open("Ravi", 0);
        b.transfer(x.getNumber(), y.getNumber(), 20_000);
        assertEquals(30_000L, x.getBalancePaise());
        assertEquals(20_000L, y.getBalancePaise());
        assertThrows(InsufficientFundsException.class, () -> b.transfer(x.getNumber(), y.getNumber(), 99_999));
        assertEquals(30_000L, x.getBalancePaise());
        assertEquals(20_000L, y.getBalancePaise());
        assertEquals(50_000L, b.totalDepositsPaise());
    }

    public void testRichest() {
        Bank b = new Bank();
        b.open("A", 100); b.open("B", 900); b.open("C", 500);
        assertEquals("B", b.richest(2).get(0).getOwner());
        assertEquals("C", b.richest(2).get(1).getOwner());
    }

    public void testSaveAndLoadRoundTrip() throws Exception {
        Path dir = Files.createTempDirectory("banktest");
        Path file = dir.resolve("bank.txt");
        Bank b = new Bank();
        Account a = b.open("Asha", 100_000);
        b.open("Kiran", 0);
        b.withdraw(a.getNumber(), 25_000);
        b.save(file);

        Bank loaded = Bank.load(file);
        assertEquals(2, loaded.all().size());
        assertEquals(75_000L, loaded.find("AC1001").orElseThrow().getBalancePaise());
        assertEquals(2, loaded.find("AC1001").orElseThrow().getHistory().size());
        assertEquals("Kiran", loaded.find("AC1002").orElseThrow().getOwner());
        assertEquals("AC1003", loaded.open("New", 0).getNumber());   // numbering continues
        Files.deleteIfExists(file);
        Files.deleteIfExists(dir);
    }

    public void testParseRupees() {
        assertEquals(25_000L, BankApp.parseRupees("250"));
        assertEquals(25_050L, BankApp.parseRupees("250.5"));
        assertEquals(25_005L, BankApp.parseRupees("250.05"));
    }

    // ---- a 20-line test runner ----
    public static void main(String[] args) throws Exception {
        int passed = 0, failed = 0;
        for (Method m : BankTest.class.getDeclaredMethods()) {
            if (!m.getName().startsWith("test")) continue;
            try {
                m.invoke(new BankTest());               // fresh object per test, like JUnit
                System.out.println("PASS " + m.getName());
                passed++;
            } catch (java.lang.reflect.InvocationTargetException e) {
                System.out.println("FAIL " + m.getName() + ": " + e.getCause());
                failed++;
            }
        }
        System.out.println(passed + " passed, " + failed + " failed");
        if (failed > 0) System.exit(1);
    }
}
