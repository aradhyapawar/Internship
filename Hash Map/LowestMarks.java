import java.util.HashMap;
import java.util.Map;

public class LowestMarks {
    public static void main(String[] args) {
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        students.put("Kabir", 78);
        if (students.isEmpty()) {
            System.out.println("No student records.");
            return;
        }
        String lowStudent = null;
        int lowest = Integer.MAX_VALUE;
        for (Map.Entry<String, Integer> entry : students.entrySet()) {
            if (entry.getValue() < lowest) {
                lowest = entry.getValue();
                lowStudent = entry.getKey();
            }
        }
        System.out.println("Lowest marks: " + lowStudent + " - " + lowest);
    }
}
