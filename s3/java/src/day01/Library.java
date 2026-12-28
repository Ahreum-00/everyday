package day01;

public class Library {
    public static void main(String[] args) {
        String Library_name = "중앙도서관";
        final int MAX_BOOKS = 5;
        int rental = 3;
        int overday = 4;
        int book1 = 12000;
        int book2 = 15000;
        int book3 = 18000;

        int total = book1 + book2 + book3;
        int avg = total / rental;
        int remain = MAX_BOOKS - rental;

        System.out.println(Library_name);
        System.out.println("빌린 책: " + rental + "권, " + "합계: " + total+ "원");
        System.out.println("한 권 평균: " + avg + "원");
        System.out.println(rental == MAX_BOOKS ? "대출 한도" : "더 빌릴 수 있는 책: " + remain + "권");
        System.out.print("연체 "+ overday +"일:");

        if (overday == 0) {
            System.out.println("연체 없음");
        }else if(overday <= 7) {
            System.out.println("경고");
        }else {
            System.out.println("대출 정지");
        }

    }
}
