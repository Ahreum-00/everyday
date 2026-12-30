package day03;

public class TimeTable {
    public static void main(String[] args) {
        System.out.println("09:30은 " + minutes("09:30") + "분");
        System.out.println("13:00은 " + minutes("13:00") + "분");

        subject("자바 기초", "09:00", "10:30");
        subject("리액트", "10:00", "12:00");
        subject("자료구조", "10:30", "12:00");

        System.out.println("자바 기초와 리액트 겹침: "+ overlap("09:00", "10:00","10:30","12:00"));
        System.out.println("자바 기초와 리액트 겹침: "+ overlap("09:00", "10:00","10:30","12:00"));
    }
    static int minutes(String time) {
        int hour = Integer.parseInt(time.substring(0,2));
        int minute = Integer.parseInt(time.substring(3,5));
        return hour * 60 + minute;
    }
    static void subject(String name, String start, String end){
        int line = minutes(end) - minutes(start);
        System.out.println(name + " " + start+ "~"+ end+ " (" + line + "분)" );
    }
    static boolean overlap(String t1, String t2, String t3, String t4){
        int start1 = minutes(t1);
        int end1 = minutes(t2);
        int start2 = minutes(t3);
        int end2 = minutes(t4);

        return  start1 < end2 && start2 < end1;
    }
}
