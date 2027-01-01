import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class CharacterFrequency {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String input = sc.nextLine();
        Map<Character, Integer> frequency = new HashMap<>();
        for (char ch : input.toCharArray()) {
            if (!Character.isWhitespace(ch))
                frequency.put(ch, frequency.getOrDefault(ch, 0) + 1);
        }
        System.out.println("Character frequencies: " + frequency);
        sc.close();
    }
}
