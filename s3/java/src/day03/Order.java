package day03;

public class Order {
    public static void main(String[] args) {
        System.out.println("10% 할인: " + toWon(discount(10000,10)));
        System.out.println("배송비 더하기: " + toWon(withShipping(9000,3000)));
        System.out.println("30,000원 무료 배송: " + isFree(30000));
        System.out.println("50,000원 무료 배송: " + isFree(50000));
        System.out.println("20,000원 결제 금액: " + toWon(finalPrice(20000)));
        System.out.println("60,000원 결제 금액: " + toWon(finalPrice(60000)));

        int[] cart = {10000, 20000, 20000};
        System.out.println(formatOrder(cart.length, sumPrices(cart)));
    }
    static String toWon(int price){
        return price+ "원";
    }
    static int discount(int price, int rate){
        return price - (price * rate / 100);
    }
    static int withShipping(int price, int shipping){
        return price + shipping;
    }
    static boolean isFree(int price){
        return price >= 50000;
    }
    static int finalPrice(int price) {
        int discounted = discount(price, 10);
            if (isFree(discounted)){
                return discounted;
            }
            return withShipping(discounted, 3000);
        }
    static int sumPrices(int[] prices){
        int sum = 0;
        for (int i= 0; i < prices.length; i++){
            sum += prices[i];
        }
        return  sum;
    }

    static String formatOrder(int count, int totalPrice) {
        return count + "개 / " + toWon(totalPrice);
    }
}


