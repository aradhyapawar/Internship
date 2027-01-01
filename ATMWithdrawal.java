import java.util.Scanner;

public class ATMWithdrawal {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        final int correctPin = 1234;
        double balance = 10000.00;

        System.out.print("Enter ATM PIN: ");
        int pin = sc.nextInt();

        if (pin != correctPin) {
            System.out.println("Incorrect PIN. Transaction cancelled.");
        } else {
            System.out.print("Enter withdrawal amount: Rs. ");
            double amount = sc.nextDouble();

            if (amount <= 0) {
                System.out.println("Withdrawal amount must be positive.");
            } else if (amount > balance) {
                System.out.println("Insufficient balance.");
            } else {
                balance -= amount;
                System.out.printf("Withdrawal successful.%nRemaining balance: Rs. %.2f%n", balance);
            }
        }
        sc.close();
    }
}
