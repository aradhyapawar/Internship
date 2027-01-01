import java.util.HashMap;
import java.util.Map;

public class ConvertArraysToHashMap {
    public static void main(String[] args) {
        String[] keys = {"A", "B", "C", "D"};
        Integer[] values = {10, 20, 30, 40};
        if (keys.length != values.length) {
            System.out.println("Arrays must have the same length.");
            return;
        }
        Map<String, Integer> map = new HashMap<>();
        for (int i = 0; i < keys.length; i++) map.put(keys[i], values[i]);
        System.out.println("HashMap: " + map);
    }
}
