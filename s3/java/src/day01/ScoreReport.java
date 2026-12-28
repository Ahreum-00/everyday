package day01;

public class ScoreReport {
    public static void main(String[] args) {
        String s1 = "90";
        String s2 = "85";
        String s3 = "78";
        String s4 = "85";

        int n1 = Integer.parseInt(s1);
        int n2 = Integer.parseInt(s2);
        int n3 = Integer.parseInt(s3);
        int n4 = Integer.parseInt(s4);

        int total = n1 + n2 + n3 + n4;
        double avg = total / 4.0;

        System.out.println("총점: " + total + "점");
        System.out.println("평균: " + avg + "점");

        boolean pass = n1 >= 60 && n2 >= 60 && n3 >= 60 && n4 >= 60;

        System.out.print("결과: ");
        if (avg >= 80 && pass) {
            System.out.println("통과");
        } else {
            System.out.println("재시험");
        }
    }
}
