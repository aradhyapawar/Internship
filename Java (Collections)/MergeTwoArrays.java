import java.util.Arrays;
import java.util.Scanner;

public class MergeTwoArrays {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter first array size: ");
        int n = sc.nextInt();
        if (n < 0) {
            System.out.println("Invalid size.");
            sc.close();
            return;
        }
        int[] first = new int[n];
        System.out.println("Enter first array elements:");
        for (int i = 0; i < n; i++) first[i] = sc.nextInt();

        System.out.print("Enter second array size: ");
        int m = sc.nextInt();
        if (m < 0) {
            System.out.println("Invalid size.");
            sc.close();
            return;
        }
        int[] second = new int[m];
        System.out.println("Enter second array elements:");
        for (int i = 0; i < m; i++) second[i] = sc.nextInt();

        int[] merged = new int[n + m];
        System.arraycopy(first, 0, merged, 0, n);
        System.arraycopy(second, 0, merged, n, m);
        System.out.println("Merged array: " + Arrays.toString(merged));
        sc.close();
    }
}
