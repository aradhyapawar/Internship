import java.util.HashMap;
import java.util.Map;
import java.util.Arrays;

public class MergeArraysAndCountFrequencies {
    public static void main(String[] args) {
        int[] first = {1, 2, 2, 3};
        int[] second = {2, 3, 4, 4};
        int[] merged = new int[first.length + second.length];
        System.arraycopy(first, 0, merged, 0, first.length);
        System.arraycopy(second, 0, merged, first.length, second.length);
        Map<Integer, Integer> frequency = new HashMap<>();
        for (int number : merged)
            frequency.put(number, frequency.getOrDefault(number, 0) + 1);
        System.out.println("Merged array: " + Arrays.toString(merged));
        System.out.println("Frequencies: " + frequency);
    }
}
