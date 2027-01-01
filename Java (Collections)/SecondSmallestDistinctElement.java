import java.util.Arrays;
import java.util.Scanner;

public class SecondSmallestDistinctElement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        int n = sc.nextInt();
        if (n < 2) {
            System.out.println("Enter at least two elements.");
            sc.close();
            return;
        }

        int[] arr = new int[n];
        System.out.println("Enter " + n + " elements:");
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Arrays.sort(arr);

        Integer answer = null;
        int smallest = arr[0];
        for (int i = 1; i < n; i++) {
            if (arr[i] != smallest) {
                answer = arr[i];
                break;
            }
        }
        if (answer == null) System.out.println("No second-smallest distinct element.");
        else System.out.println("Second-smallest distinct element: " + answer);
        sc.close();
    }
}
