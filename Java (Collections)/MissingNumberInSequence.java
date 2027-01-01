import java.util.Scanner;

public class MissingNumberInSequence {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter n (sequence is from 1 to n): ");
        int n = sc.nextInt();
        if (n < 2) {
            System.out.println("n must be at least 2.");
            sc.close();
            return;
        }

        System.out.println("Enter " + (n - 1) + " distinct numbers from 1 to " + n + ", with one missing:");
        long expectedSum = (long) n * (n + 1) / 2;
        long actualSum = 0;
        for (int i = 0; i < n - 1; i++) actualSum += sc.nextInt();

        System.out.println("Missing number: " + (expectedSum - actualSum));
        sc.close();
    }
}
