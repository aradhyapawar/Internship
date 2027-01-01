import java.util.Arrays;
import java.util.Scanner;

public class RotateArrayRight {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        int n = sc.nextInt();
        if (n <= 0) {
            System.out.println("Array size must be positive.");
            sc.close();
            return;
        }
        int[] arr = new int[n];
        System.out.println("Enter " + n + " elements:");
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.print("Enter number of right rotations: ");
        int k = sc.nextInt();
        k = ((k % n) + n) % n;

        int[] result = new int[n];
        for (int i = 0; i < n; i++) result[(i + k) % n] = arr[i];
        System.out.println("Array after right rotation: " + Arrays.toString(result));
        sc.close();
    }
}
