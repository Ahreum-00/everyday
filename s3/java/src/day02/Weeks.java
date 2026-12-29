package day02;

public class Weeks {
    public static void main(String[] args) {
        int taskCount = 0;

        for (int week = 1; week <= 8; week++) {
            String schedule = switch (week) {
                case 4 -> "중간고사";
                case 8 -> "기말고사";
                default -> "수업";
            };

            if (schedule.equals("수업") && week % 2 ==0){
                schedule +=" .과제";
                taskCount++;
            }
            System.out.println(week + "주:" +schedule);
        }
        System.out.println("과제는 모두"+ taskCount + "번");

    }
}
