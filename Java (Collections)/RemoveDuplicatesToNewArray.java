import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.Scanner;
import java.util.Set;

public class RemoveDuplicatesToNewArray {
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

        Set<Integer> unique = new LinkedHashSet<>();
        for (int value : arr) unique.add(value);
        int[] result = new int[unique.size()];
        int index = 0;
        for (int value : unique) result[index++] = value;

        System.out.println("New array without duplicates: " + Arrays.toString(result));
        sc.close();
    }
}
