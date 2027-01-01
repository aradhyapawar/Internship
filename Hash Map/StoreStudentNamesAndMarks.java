import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class StoreStudentNamesAndMarks {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> students = new HashMap<>();
        System.out.print("How many students? ");
        int n = sc.nextInt();
        sc.nextLine();
        for (int i = 0; i < n; i++) {
            System.out.print("Student name: ");
            String name = sc.nextLine();
            System.out.print("Marks: ");
            int marks = sc.nextInt();
            sc.nextLine();
            students.put(name, marks);
        }
        System.out.println("Student records: " + students);
        sc.close();
    }
}
