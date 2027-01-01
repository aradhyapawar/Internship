import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class PairsWithTargetSum {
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
        System.out.print("Enter target sum: ");
        int target = sc.nextInt();

        Set<Integer> seen = new HashSet<>();
        Set<String> printedPairs = new HashSet<>();
        boolean found = false;
        System.out.println("Pairs with target sum:");
        for (int value : arr) {
            int complement = target - value;
            if (seen.contains(complement)) {
                int low = Math.min(value, complement);
                int high = Math.max(value, complement);
                String key = low + ":" + high;
                if (printedPairs.add(key)) {
                    System.out.println(low + " + " + high + " = " + target);
                    found = true;
                }
            }
            seen.add(value);
        }
        if (!found) System.out.println("No pair found.");
        sc.close();
    }
}
