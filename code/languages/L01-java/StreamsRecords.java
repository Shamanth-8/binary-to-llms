// StreamsRecords.java : lambdas, method references, streams and records
import java.util.*;
import java.util.function.*;
import java.util.stream.*;

public class StreamsRecords {

    // A record: an immutable data class in one line (Java 16+)
    record Txn(String account, String type, double amount) {
        Txn {                                         // compact constructor for validation
            if (amount <= 0) throw new IllegalArgumentException("amount must be > 0");
        }
    }

    public static void main(String[] args) {
        // Lambdas are short functions you can pass around
        Function<Integer, Integer> square = x -> x * x;
        BiFunction<Integer, Integer, Integer> add = (a, b) -> a + b;
        Predicate<String> isLong = s -> s.length() > 5;
        Supplier<String> hello = () -> "hello";
        System.out.println(square.apply(9) + " " + add.apply(2, 3) + " " + isLong.test("Bangalore") + " " + hello.get());

        List<Txn> txns = List.of(
            new Txn("A1", "DEPOSIT", 5000),
            new Txn("A2", "DEPOSIT", 12000),
            new Txn("A1", "WITHDRAW", 1500),
            new Txn("A3", "DEPOSIT", 700),
            new Txn("A2", "WITHDRAW", 3000));

        System.out.println("first txn: " + txns.get(0));   // records print themselves
        System.out.println("equal records? " + new Txn("X", "DEPOSIT", 1).equals(new Txn("X", "DEPOSIT", 1)));

        // A stream pipeline: source -> intermediate steps -> terminal step
        double totalDeposits = txns.stream()
            .filter(t -> t.type().equals("DEPOSIT"))
            .mapToDouble(Txn::amount)                     // method reference
            .sum();
        System.out.println("total deposits = " + totalDeposits);

        List<String> bigAccounts = txns.stream()
            .filter(t -> t.amount() >= 3000)
            .map(Txn::account)
            .distinct()
            .sorted()
            .collect(Collectors.toList());
        System.out.println("accounts with a txn >= 3000: " + bigAccounts);

        // Group by account and compute net balance
        Map<String, Double> net = txns.stream().collect(Collectors.groupingBy(
            Txn::account, TreeMap::new,
            Collectors.summingDouble(t -> t.type().equals("DEPOSIT") ? t.amount() : -t.amount())));
        System.out.println("net per account: " + net);

        // Optional: a value that may be missing, instead of null
        Optional<Txn> biggest = txns.stream().max(Comparator.comparingDouble(Txn::amount));
        System.out.println("biggest: " + biggest.map(Txn::amount).orElse(0.0));

        String joined = IntStream.rangeClosed(1, 5).mapToObj(Integer::toString).collect(Collectors.joining("+"));
        System.out.println(joined + " = " + IntStream.rangeClosed(1, 5).sum());
    }
}
