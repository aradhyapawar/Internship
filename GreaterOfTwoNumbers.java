import java.util.Scanner;

public class GreaterOfTwoNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter first number: ");
        double first = sc.nextDouble();
        System.out.print("Enter second number: ");
        double second = sc.nextDouble();

        if (first > second) {
            System.out.println("Greater number: " + first);
        } else if (second > first) {
            System.out.println("Greater number: " + second);
        } else {
            System.out.println("Both numbers are equal.");
        }
        sc.close();
    }
}
