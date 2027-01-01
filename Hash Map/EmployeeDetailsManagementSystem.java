import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class EmployeeDetailsManagementSystem {
    static class Employee {
        String name;
        String department;
        double salary;

        Employee(String name, String department, double salary) {
            this.name = name;
            this.department = department;
            this.salary = salary;
        }

        public String toString() {
            return "Name: " + name + ", Department: " + department + ", Salary: " + salary;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<Integer, Employee> employees = new HashMap<>();
        int choice;
        do {
            System.out.println("\\n1.Add employee  2.Search by ID  3.Remove  4.Display all  0.Exit");
            System.out.print("Choice: ");
            choice = sc.nextInt();
            sc.nextLine();
            switch (choice) {
                case 1:
                    System.out.print("Employee ID: ");
                    int id = sc.nextInt();
                    sc.nextLine();
                    System.out.print("Name: ");
                    String name = sc.nextLine();
                    System.out.print("Department: ");
                    String department = sc.nextLine();
                    System.out.print("Salary: ");
                    double salary = sc.nextDouble();
                    sc.nextLine();
                    employees.put(id, new Employee(name, department, salary));
                    break;
                case 2:
                    System.out.print("Employee ID: ");
                    id = sc.nextInt();
                    sc.nextLine();
                    Employee employee = employees.get(id);
                    System.out.println(employee == null ? "Employee not found." : employee);
                    break;
                case 3:
                    System.out.print("Employee ID to remove: ");
                    id = sc.nextInt();
                    sc.nextLine();
                    System.out.println(employees.remove(id) == null ? "Employee not found." : "Employee removed.");
                    break;
                case 4:
                    for (Map.Entry<Integer, Employee> entry : employees.entrySet())
                        System.out.println("ID: " + entry.getKey() + ", " + entry.getValue());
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
