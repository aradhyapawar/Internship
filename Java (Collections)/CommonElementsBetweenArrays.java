import java.util.LinkedHashSet;
import java.util.Scanner;
import java.util.Set;

public class CommonElementsBetweenArrays {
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

        Set<Integer> secondValues = new LinkedHashSet<>();
        for (int value : second) secondValues.add(value);
        Set<Integer> common = new LinkedHashSet<>();
        for (int value : first) if (secondValues.contains(value)) common.add(value);

        System.out.println("Common elements: " + common);
        sc.close();
    }
}
