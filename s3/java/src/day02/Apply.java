package day02;

public class Apply {
    public static void main(String[] args) {
        String className = "리액트";
        int credit = 6;
        int enrolled = 30;
        int applicants = 27;
        int endCredit = 9;
        final int MAX_CREDITS = 18;

        if (className.isBlank()) {
            System.out.println("과목 이름을 입력해 주세요");
        } else if (applicants >= enrolled){
            System.out.println("정원이 찼습니다");
        } else if (endCredit + credit > MAX_CREDITS) {
            System.out.println("정원이 넘습니다");
        } else {
            endCredit += credit;
            System.out.println(className + "신청 완료");
            System.out.println("담은 학점: " + endCredit);
        }

    }
}
