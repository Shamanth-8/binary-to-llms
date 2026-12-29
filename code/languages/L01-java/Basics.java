// Basics.java : types, control flow, methods, arrays and Strings
import java.util.Arrays;

public class Basics {

    // A method: return type, name, typed parameters
    static double average(int[] marks) {
        int total = 0;
        for (int m : marks) {          // "for-each" loop
            total += m;
        }
        return (double) total / marks.length;   // cast so we do not lose the decimals
    }

    static String grade(int marks) {
        if (marks >= 90) return "O";
        else if (marks >= 80) return "A";
        else if (marks >= 70) return "B";
        else return "C";
    }

    // Overloading: same name, different parameter types
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }

    public static void main(String[] args) {
        // 1. Primitive types
        byte b = 100;              // 1 byte
        short s = 30_000;          // 2 bytes
        int i = 2_000_000_000;     // 4 bytes
        long l = 8_000_000_000L;   // 8 bytes
        float f = 7.6f;            // 4 bytes
        double d = 3.141592653589793;
        char c = 'A';              // 2 bytes, a UTF-16 code unit
        boolean ok = true;
        System.out.println("byte " + b + ", short " + s + ", int " + i + ", long " + l);
        System.out.println("float " + f + ", double " + d + ", char " + c + " (" + (int) c + "), boolean " + ok);

        // Integer overflow wraps around, like C, but it is defined behaviour in Java
        int max = Integer.MAX_VALUE;
        System.out.println("Integer.MAX_VALUE + 1 = " + (max + 1));

        // var: the compiler works out the type (still static typing)
        var city = "Bangalore";
        System.out.println(city + " has " + city.length() + " letters");

        // 2. Control flow
        int[] marks = {88, 74, 95, 58};
        for (int k = 0; k < marks.length; k++) {
            System.out.println("Student " + k + ": " + marks[k] + " -> " + grade(marks[k]));
        }
        System.out.printf("Average: %.2f%n", average(marks));

        int n = 1;
        while (n < 100) n *= 2;
        System.out.println("First power of 2 >= 100: " + n);

        // Modern switch expression (Java 14+)
        int day = 3;
        String name = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            default -> "Some other day";
        };
        System.out.println("Day 3 is " + name);

        // 3. Overloading
        System.out.println("add(2, 3) = " + add(2, 3) + ", add(2.5, 3.5) = " + add(2.5, 3.5));

        // 4. Arrays have a fixed size and are bounds-checked
        int[] squares = new int[5];
        for (int k = 0; k < squares.length; k++) squares[k] = (k + 1) * (k + 1);
        System.out.println("squares = " + Arrays.toString(squares));
        Arrays.sort(marks);
        System.out.println("sorted marks = " + Arrays.toString(marks));
        try {
            System.out.println(squares[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught: " + e.getMessage());
        }

        // 5. Strings are immutable objects
        String first = "Namaskara";
        String greeting = first + ", Sham";
        System.out.println(greeting.toUpperCase() + " | index of Sham: " + greeting.indexOf("Sham"));
        String a1 = new String("hi");
        String a2 = new String("hi");
        System.out.println("a1 == a2 ? " + (a1 == a2) + "   a1.equals(a2) ? " + a1.equals(a2));

        // StringBuilder for building strings in a loop
        StringBuilder sb = new StringBuilder();
        for (int k = 1; k <= 5; k++) sb.append(k).append(k < 5 ? "," : "");
        System.out.println("built: " + sb);
        // Text block (Java 15+)
        String json = """
            {"name": "Sham", "city": "Bangalore"}
            """;
        System.out.print(json);
    }
}
