import java.util.HashMap;
import java.util.Map;

public class HighestMarks {
    public static void main(String[] args) {
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        students.put("Kabir", 78);
        if (students.isEmpty()) {
            System.out.println("No student records.");
            return;
        }
        String topStudent = null;
        int highest = Integer.MIN_VALUE;
        for (Map.Entry<String, Integer> entry : students.entrySet()) {
            if (entry.getValue() > highest) {
                highest = entry.getValue();
                topStudent = entry.getKey();
            }
        }
        System.out.println("Highest marks: " + topStudent + " - " + highest);
    }
}
