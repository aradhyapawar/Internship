import java.util.Scanner;

public class LoanEligibility {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter age: ");
        int age = sc.nextInt();
        System.out.print("Enter monthly salary in rupees: ");
        double salary = sc.nextDouble();

        // Example eligibility rules: age 21-60 and monthly salary at least Rs. 15,000.
        if (age < 0 || salary < 0) {
            System.out.println("Invalid age or salary.");
        } else if (age >= 21 && age <= 60 && salary >= 15000) {
            System.out.println("Eligible for loan (based on the example criteria).");
        } else {
            System.out.println("Not eligible for loan (based on the example criteria).");
        }
        sc.close();
    }
}
