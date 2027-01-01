import java.util.HashMap;
import java.util.Map;

public class DisplayAllStudentsAndMarks {
    public static void main(String[] args) {
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        students.put("Kabir", 78);
        for (String name : students.keySet())
            System.out.println(name + " : " + students.get(name));
    }
}
