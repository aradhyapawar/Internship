import java.util.Scanner;
public class GreetingMethod {
    public static void greet(String name) {
        System.out.println("Hello, " + name + "! Welcome to Java programming.");
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        greet(name);
        sc.close();
    }
}
