import java.util.HashMap;
import java.util.Map;

public class FindDuplicateArrayElements {
    public static void main(String[] args) {
        int[] numbers = {4, 2, 7, 4, 2, 9, 4, 5};
        Map<Integer, Integer> frequency = new HashMap<>();
        for (int number : numbers)
            frequency.put(number, frequency.getOrDefault(number, 0) + 1);
        System.out.print("Duplicate elements: ");
        boolean found = false;
        for (Map.Entry<Integer, Integer> entry : frequency.entrySet()) {
            if (entry.getValue() > 1) {
                System.out.print(entry.getKey() + " ");
                found = true;
            }
        }
        if (!found) System.out.print("None");
        System.out.println();
    }
}
