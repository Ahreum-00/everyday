package day01;

public class StudyTime {
    public static void main(String[] args) {
        int study_time = 7384;

        int hours = study_time / (60*60);
        int minute = (study_time % (60*60)) / 60;
        int seconds = study_time % 60;

        System.out.println(study_time + "초");
        System.out.println(hours + "시간 " + minute + "분 " + seconds + "초");

    }
}
