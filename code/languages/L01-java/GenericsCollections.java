// GenericsCollections.java : generics, ArrayList, HashMap, HashSet, sorting
import java.util.*;

// A generic class: T is filled in when you use it
class Pair<A, B> {
    private final A first;
    private final B second;
    Pair(A first, B second) { this.first = first; this.second = second; }
    A first() { return first; }
    B second() { return second; }
    @Override public String toString() { return "(" + first + ", " + second + ")"; }
}

public class GenericsCollections {

    // A generic method with a bound: T must be comparable to itself
    static <T extends Comparable<T>> T largest(List<T> items) {
        T best = items.get(0);
        for (T x : items) if (x.compareTo(best) > 0) best = x;
        return best;
    }

    public static void main(String[] args) {
        // ArrayList: a growable array, like Python's list
        List<String> cities = new ArrayList<>();
        cities.add("Bangalore");
        cities.add("Mysore");
        cities.add("Chikmagalur");
        cities.add(1, "Hubli");                 // insert at index 1
        System.out.println(cities + " size " + cities.size());
        cities.remove("Mysore");
        System.out.println("after remove: " + cities + ", contains Hubli? " + cities.contains("Hubli"));

        // Generics stop mistakes at compile time:
        // cities.add(42);   // would not compile: int is not a String

        // Lists hold objects, so int is "boxed" into Integer automatically
        List<Integer> marks = new ArrayList<>(List.of(88, 74, 95, 58));
        Collections.sort(marks);
        System.out.println("sorted marks " + marks + ", largest " + largest(marks));

        // HashMap: key -> value, like Python's dict
        Map<String, Integer> wordCount = new HashMap<>();
        String text = "to be or not to be that is the question";
        for (String w : text.split(" ")) {
            wordCount.merge(w, 1, Integer::sum);   // add 1, or start at 1
        }
        System.out.println("count of 'to' = " + wordCount.get("to") + ", 'be' = " + wordCount.getOrDefault("be", 0));
        // TreeMap keeps keys sorted, so the print order is stable
        System.out.println("sorted counts " + new TreeMap<>(wordCount));

        // HashSet: unique items
        Set<String> unique = new TreeSet<>(Arrays.asList(text.split(" ")));
        System.out.println(unique.size() + " unique words: " + unique);

        // Sorting objects with a Comparator
        List<Pair<String, Integer>> students = new ArrayList<>(List.of(
            new Pair<>("Asha", 88), new Pair<>("Ravi", 74), new Pair<>("Meera", 95)));
        students.sort(Comparator.comparing((Pair<String, Integer> p) -> p.second()).reversed());
        System.out.println("by marks, high first: " + students);

        // Deque as a stack and a queue
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1); stack.push(2); stack.push(3);
        System.out.println("stack pop -> " + stack.pop());
        Queue<Integer> queue = new ArrayDeque<>(List.of(1, 2, 3));
        System.out.println("queue poll -> " + queue.poll());
    }
}
