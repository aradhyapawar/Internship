import java.util.HashMap;
import java.util.Map;

public class TwoMostFrequentNumbers {
    public static void main(String[] args) {
        int[] numbers = {1, 3, 2, 3, 4, 1, 3, 2, 2, 2};
        Map<Integer, Integer> frequency = new HashMap<>();
        for (int number : numbers)
            frequency.put(number, frequency.getOrDefault(number, 0) + 1);

        int firstNumber = 0, secondNumber = 0;
        int firstCount = -1, secondCount = -1;
        for (Map.Entry<Integer, Integer> entry : frequency.entrySet()) {
            int value = entry.getKey(), count = entry.getValue();
            if (count > firstCount) {
                secondCount = firstCount;
                secondNumber = firstNumber;
                firstCount = count;
                firstNumber = value;
            } else if (count > secondCount) {
                secondCount = count;
                secondNumber = value;
            }
        }
        System.out.println("Most frequent: " + firstNumber + " (" + firstCount + ")");
        if (secondCount >= 0)
            System.out.println("Second most frequent: " + secondNumber + " (" + secondCount + ")");
    }
}
