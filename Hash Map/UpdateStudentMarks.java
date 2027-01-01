import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class UpdateStudentMarks {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> students = new HashMap<>();
        students.put("Aarav", 85);
        students.put("Diya", 92);
        System.out.println("Before update: " + students);
        System.out.print("Student name: ");
        String name = sc.nextLine();
        if (students.containsKey(name)) {
            System.out.print("New marks: ");
            int marks = sc.nextInt();
            students.put(name, marks);
            System.out.println("Marks updated.");
        } else System.out.println("Student not found.");
        System.out.println("After update: " + students);
        sc.close();
    }
}
