import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class ProductInventoryUsingHashMap {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> inventory = new HashMap<>();
        int choice;
        do {
            System.out.println("\\n1.Add/Update product  2.Search  3.Remove  4.Display  0.Exit");
            System.out.print("Choice: ");
            choice = sc.nextInt();
            sc.nextLine();
            switch (choice) {
                case 1:
                    System.out.print("Product name: ");
                    String product = sc.nextLine();
                    System.out.print("Quantity: ");
                    int quantity = sc.nextInt();
                    sc.nextLine();
                    inventory.put(product, quantity);
                    break;
                case 2:
                    System.out.print("Product name: ");
                    product = sc.nextLine();
                    if (inventory.containsKey(product))
                        System.out.println("Quantity: " + inventory.get(product));
                    else System.out.println("Product not found.");
                    break;
                case 3:
                    System.out.print("Product name to remove: ");
                    product = sc.nextLine();
                    System.out.println(inventory.remove(product) != null ? "Removed." : "Product not found.");
                    break;
                case 4:
                    for (Map.Entry<String, Integer> entry : inventory.entrySet())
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
