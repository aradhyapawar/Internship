import java.util.Scanner;

public class VowelOrConsonant {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an alphabet character: ");
        String input = sc.next();

        if (input.length() != 1 || !Character.isLetter(input.charAt(0))) {
            System.out.println("Invalid input. Enter one alphabet character.");
        } else {
            char ch = Character.toLowerCase(input.charAt(0));
            if ("aeiou".indexOf(ch) >= 0) {
                System.out.println("Vowel");
            } else {
                System.out.println("Consonant");
            }
        }
        sc.close();
    }
}
