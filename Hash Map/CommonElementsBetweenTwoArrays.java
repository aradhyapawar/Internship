import java.util.HashSet;
import java.util.Set;
import java.util.Arrays;

public class CommonElementsBetweenTwoArrays {
    public static void main(String[] args) {
        int[] first = {1, 2, 3, 4, 5};
        int[] second = {3, 4, 4, 5, 6};
        Set<Integer> values = new HashSet<>();
        for (int number : second) values.add(number);
        Set<Integer> common = new HashSet<>();
        for (int number : first)
            if (values.contains(number)) common.add(number);
        System.out.println("Common elements: " + common);
    }
}
