import java.util.Arrays;
import java.util.Scanner;

public class SecondLargestDistinctElement {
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
        int largest = arr[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] != largest) {
                answer = arr[i];
                break;
            }
        }
        if (answer == null) System.out.println("No second-largest distinct element.");
        else System.out.println("Second-largest distinct element: " + answer);
        sc.close();
    }
}
