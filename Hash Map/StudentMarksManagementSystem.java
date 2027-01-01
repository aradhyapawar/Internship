import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class StudentMarksManagementSystem {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> students = new HashMap<>();
        int choice;
        do {
            System.out.println("\\n1.Add  2.Search  3.Update  4.Remove  5.Display  0.Exit");
            System.out.print("Choice: ");
            choice = sc.nextInt();
            sc.nextLine();
            switch (choice) {
                case 1:
                    System.out.print("Student name: ");
                    String name = sc.nextLine();
                    System.out.print("Marks: ");
                    int marks = sc.nextInt();
                    sc.nextLine();
                    students.put(name, marks);
                    break;
                case 2:
                    System.out.print("Name to search: ");
                    name = sc.nextLine();
                    System.out.println(students.containsKey(name) ? "Marks: " + students.get(name) : "Student not found.");
                    break;
                case 3:
                    System.out.print("Name to update: ");
                    name = sc.nextLine();
                    if (students.containsKey(name)) {
                        System.out.print("New marks: ");
                        marks = sc.nextInt();
                        sc.nextLine();
                        students.put(name, marks);
                    } else System.out.println("Student not found.");
                    break;
                case 4:
                    System.out.print("Name to remove: ");
                    name = sc.nextLine();
                    System.out.println(students.remove(name) != null ? "Removed." : "Student not found.");
                    break;
                case 5:
                    for (Map.Entry<String, Integer> entry : students.entrySet())
                        System.out.println(entry.getKey() + " : " + entry.getValue());
                    break;
                case 0:
                    System.out.println("Exiting.");
                    break;
                default:
                    System.out.println("Invalid choice.");
            }
        } while (choice != 0);
        sc.close();
    }
}
