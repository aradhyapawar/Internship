import java.util.LinkedHashMap;
import java.util.Map;

public class FirstNonRepeatingElement {
    public static void main(String[] args) {
        int[] numbers = {4, 5, 1, 2, 1, 4, 5, 3};
        Map<Integer, Integer> frequency = new LinkedHashMap<>();
        for (int number : numbers)
            frequency.put(number, frequency.getOrDefault(number, 0) + 1);
        boolean found = false;
        for (Map.Entry<Integer, Integer> entry : frequency.entrySet()) {
            if (entry.getValue() == 1) {
                System.out.println("First non-repeating element: " + entry.getKey());
                found = true;
                break;
            }
        }
        if (!found) System.out.println("No non-repeating element.");
    }
}
