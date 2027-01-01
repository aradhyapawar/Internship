import java.util.Scanner;

public class ShoppingDiscount {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter bill amount in rupees: ");
        double bill = sc.nextDouble();

        if (bill < 0) {
            System.out.println("Invalid bill amount.");
        } else {
            double rate;
            if (bill < 1000) rate = 0.00;
            else if (bill < 5000) rate = 0.05;
            else if (bill < 10000) rate = 0.10;
            else rate = 0.15;

            double discount = bill * rate;
            double finalAmount = bill - discount;
            System.out.printf("Discount: %.0f%%%n", rate * 100);
            System.out.printf("Discount amount: Rs. %.2f%n", discount);
            System.out.printf("Final bill: Rs. %.2f%n", finalAmount);
        }
        sc.close();
    }
}
