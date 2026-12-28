package day01;

public class CourseCard {
    public static void main(String[] args) {
        String tltle = "자바 기초";
        String name = "김자바";
        int credit = 3;
        int class_full = 30;
        int class_count = 27;
        String class_room = "B202";

        int remain = class_full - class_count;

        System.out.println("==== 과목 카드 ====");
        System.out.println("과목: " + tltle + "(" + credit+ "학점)");
        System.out.println("강사: " + name + " / " + "강의실: "+ class_room);
        System.out.println("남은 자리: " + remain);

        if (remain == 0) {
            System.out.println("안내: 마감");
        } else if (remain <= 5) {
            System.out.println("안내: 마감 임박");
        } else {
            System.out.println("안내: 신청 가능");
        }
    }
}
