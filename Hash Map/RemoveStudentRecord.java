import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class RemoveStudentRecord {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        students.put("Kabir", 78);
        System.out.println("Records: " + students);
        System.out.print("Enter student name to remove: ");
        String name = sc.nextLine();
        if (students.remove(name) != null) System.out.println("Record removed.");
        else System.out.println("Student not found.");
        System.out.println("Remaining records: " + students);
        sc.close();
    }
}
