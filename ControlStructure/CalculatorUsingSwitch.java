import java.util.Scanner;
public class CalculatorUsingSwitch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter first number: ");
        double first = sc.nextDouble();
        System.out.print("Enter operator (+, -, *, /, %): ");
        char operator = sc.next().charAt(0);
        System.out.print("Enter second number: ");
        double second = sc.nextDouble();
        switch (operator) {
            case '+': System.out.println("Result: " + (first + second)); break;
            case '-': System.out.println("Result: " + (first - second)); break;
            case '*': System.out.println("Result: " + (first * second)); break;
            case '/':
                if (second == 0) System.out.println("Cannot divide by zero.");
                else System.out.println("Result: " + (first / second));
                break;
            case '%':
                if (second == 0) System.out.println("Cannot calculate remainder with zero.");
                else System.out.println("Result: " + (first % second));
                break;
            default: System.out.println("Invalid operator.");
        }
        sc.close();
    }
}
