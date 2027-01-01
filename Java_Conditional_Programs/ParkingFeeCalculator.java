import java.util.Scanner;

public class ParkingFeeCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter parking duration in hours: ");
        double hours = sc.nextDouble();

        if (hours <= 0) {
            System.out.println("Enter a valid positive parking duration.");
        } else if (hours <= 2) {
            System.out.println("Parking fee: Rs. 30");
        } else if (hours <= 5) {
            System.out.println("Parking fee: Rs. 60");
        } else {
            System.out.println("Parking fee: Rs. 100");
        }
        sc.close();
    }
}
