import java.util.Scanner;
public class SumOfNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the last number (n): ");
        int n = sc.nextInt();
        if (n < 1) System.out.println("Please enter a positive integer.");
        else {
            int sum = 0;
            for (int i = 1; i <= n; i++) sum += i;
            System.out.println("Sum from 1 to " + n + " = " + sum);
        }
        sc.close();
    }
}
