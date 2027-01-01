import java.util.Arrays;
import java.util.Scanner;

public class MoveZerosToEnd {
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

        int write = 0;
        for (int value : arr) if (value != 0) arr[write++] = value;
        while (write < n) arr[write++] = 0;

        System.out.println("Array after moving zeros to the end: " + Arrays.toString(arr));
        sc.close();
    }
}
