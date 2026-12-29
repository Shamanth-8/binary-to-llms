// Oop.java : encapsulation, inheritance, interfaces, polymorphism
import java.util.List;

interface Payable {                    // an interface is a contract
    double monthlyPay();
    default String describePay() {     // interfaces can carry default code
        return String.format("pays %.0f a month", monthlyPay());
    }
}

abstract class Employee implements Payable {
    private final String name;         // private: encapsulation
    protected final int id;            // visible to subclasses

    Employee(String name, int id) {    // constructor
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name required");
        this.name = name;
        this.id = id;
    }

    public String getName() { return name; }      // read-only access

    public abstract String role();                 // every subclass must supply this

    @Override
    public String toString() {
        return role() + " #" + id + " " + name + " " + describePay();
    }
}

class Engineer extends Employee {                  // inheritance
    private final double salary;
    Engineer(String name, int id, double salary) {
        super(name, id);                           // call the parent constructor
        this.salary = salary;
    }
    @Override public String role() { return "Engineer"; }
    @Override public double monthlyPay() { return salary / 12; }
}

class Intern extends Employee {
    private final double stipend;
    Intern(String name, int id, double stipend) {
        super(name, id);
        this.stipend = stipend;
    }
    @Override public String role() { return "Intern"; }
    @Override public double monthlyPay() { return stipend; }
}

class Contractor implements Payable {              // not an Employee, still Payable
    private final double hourly;
    private final int hours;
    Contractor(double hourly, int hours) { this.hourly = hourly; this.hours = hours; }
    @Override public double monthlyPay() { return hourly * hours; }
}

public class Oop {
    public static void main(String[] args) {
        List<Employee> team = List.of(
            new Engineer("Asha", 1, 1_200_000),
            new Intern("Ravi", 2, 25_000),
            new Engineer("Meera", 3, 1_800_000)
        );
        for (Employee e : team) {
            System.out.println(e);                 // polymorphism: each object's own role() runs
        }

        List<Payable> payroll = List.of(team.get(0), team.get(1), new Contractor(800, 40));
        double total = 0;
        for (Payable p : payroll) total += p.monthlyPay();
        System.out.printf("Monthly payroll: %.0f%n", total);

        // Pattern matching for instanceof (Java 16+)
        Payable p = payroll.get(2);
        if (p instanceof Contractor c) {
            System.out.println("Third payee is a contractor: " + c.describePay());
        }

        try {
            new Intern("", 9, 1000);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rejected: " + ex.getMessage());
        }
    }
}
