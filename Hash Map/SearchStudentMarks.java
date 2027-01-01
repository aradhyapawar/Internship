import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class SearchStudentMarks {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        students.put("Kabir", 78);
        System.out.print("Enter student name: ");
        String name = sc.nextLine();
        Integer marks = students.get(name);
        if (marks == null) System.out.println("Student not found.");
        else System.out.println(name + "'s marks: " + marks);
        sc.close();
    }
}
