import java.util.HashSet;
import java.util.Set;

public class PairWithTargetSum {
    public static void main(String[] args) {
        int[] numbers = {2, 7, 11, 15, 3, 6};
        int target = 9;
        Set<Integer> seen = new HashSet<>();
        Set<String> printed = new HashSet<>();
        boolean found = false;
        for (int number : numbers) {
            int complement = target - number;
            if (seen.contains(complement)) {
                int a = Math.min(number, complement);
                int b = Math.max(number, complement);
                String pair = a + "," + b;
                if (printed.add(pair)) {
                    System.out.println(a + " + " + b + " = " + target);
                    found = true;
                }
            }
            seen.add(number);
        }
        if (!found) System.out.println("No pair found.");
    }
}
