import java.util.HashMap;
import java.util.Map;

public class FrequencyOfArrayElements {
    public static void main(String[] args) {
        int[] numbers = {2, 3, 2, 5, 3, 2, 8, 5};
        Map<Integer, Integer> frequency = new HashMap<>();
        for (int number : numbers)
            frequency.put(number, frequency.getOrDefault(number, 0) + 1);
        System.out.println("Frequencies: " + frequency);
    }
}
