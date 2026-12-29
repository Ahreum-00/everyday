package day02;

public class StudyWeek {
    public static void main(String[] args) {
        String[] days = {"월", "화", "수", "목", "금","토", "일"};
        int[] hours = {2, 3, 1, 4, 2, 5, 3};

        int total = 0;
        int overTime = 0;
        int maxDay = 0;

        for (int i=0; i < days.length; i++){
            System.out.println(days[i] + ": " + hours[i] + "시간");

            total += hours[i];

            if (hours[i] >= 3){
                overTime++;
            }
            if(hours[i] > hours[maxDay]){
                maxDay = i;
            }

        }
        System.out.println("이번 주 공부: " + total + "시간");
        if (total >= 20){
            System.out.println("주간 목표 달성");
        } else {
            System.out.println("남은 시간: " + (20 - total) + "시간");
        }

        System.out.println("3시간 이상: "+ overTime+ "일");
        System.out.println("가장 많이 공부한 요일: " + days[maxDay]);
    }
}
