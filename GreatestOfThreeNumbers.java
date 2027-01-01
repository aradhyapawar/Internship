import java.util.Scanner;

public class GreatestOfThreeNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three numbers: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();

        double greatest = Math.max(a, Math.max(b, c));
        System.out.println("Greatest number: " + greatest);
        sc.close();
    }
}
