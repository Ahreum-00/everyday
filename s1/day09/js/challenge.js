const courses = [
 { name: "아메리카노", price: 3000 },
 { name: "카페라테", price: 3500 },
 { name: "녹차", price: 3200 },
];

const menu = document.querySelector("#menu");
menu.innerHTML = courses
    .map((c) => `<div class="card" data-name="${c.name}" data-price="${c.price}">
        ${c.name} ${c.price} </div>`)
    .join("");


let selectedPrice = 0;
let qty = 1;
let sizeExtra = 0;

function updatePrice() {
    const total = (selectedPrice + sizeExtra) * qty;
    document.querySelector("#price").textContent = `합계: ${total}원`;
}
updatePrice();


menu.addEventListener("click", (e) =>{
    const card = e.target.closest(".card");
    document.querySelectorAll("#menu .card")
    .forEach((c) => c.classList.remove("selected"))
    
   card.classList.add("selected");

   selectedPrice = Number(card.dataset.price)
   updatePrice();
   
console.log(`선택: (${card.dataset.name})`);
});


const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const qtyPl = document.querySelector("#qty");

minusBtn.disabled = true;

plusBtn.addEventListener("click", () => {
    qty = qty +1;
    qtyPl.textContent = qty;
    minusBtn.disabled = false;
    updatePrice();
});
minusBtn.addEventListener("click", () => {
    qty = qty -1;
    qtyPl.textContent = qty;   
    if(qty === 1){minusBtn.disabled = true};
    updatePrice();
});

const size = document.querySelector("#size");

size.addEventListener("change", () =>{
  sizeExtra = Number(size.value);
  updatePrice();
});

const orderBtn = document.querySelector("#order");
const ord = document.createElement("button");
    ord.textContent = "주문하기";
    orderBtn.append(ord);


const memoInput = document.querySelector("#memo");
const memoText = document.querySelector("#memo-text");

memoInput.addEventListener("input", (e) =>{
    memoText.textContent = `요청: ${e.target.value}`
});

memoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        console.log("요청 저장: " +e.target.value);
    }
});