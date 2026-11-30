const libTitle = document.querySelector("#lib-title");
libTitle.textContent = "신착 도서";

const notice = document.querySelector("#notice");
notice.innerHTML = "<strong>이번 주</strong> 새로 들어온 책";

const bookList = [
  { title: "자바스크립트 입문", author: "김코딩", isNew: true },
  { title: "HTML과 CSS", author: "박웹", isNew: false },
  { title: "리액트 첫걸음", author: "이리액", isNew: true },
];
const books = document.querySelector("#books");

bookList.forEach((b) =>{
  const book = document.createElement("li");
  book.textContent = `${b.title} - ${b.author}`;
  books.append(book);
});

const bookItems = document.querySelectorAll("#books li");

bookItems.forEach((li, i) => {
  if(bookList[i].isNew){
    li.classList.add("selected");
  }
});

const count = document.querySelector("#count");
count.textContent = `총 ${bookItems.length}권`;

bookItems[2].remove();
count.textContent = `총 ${document.querySelectorAll("#books li").length}권`;

const shelf = document.querySelector("#shelf");

shelf.innerHTML = bookList
  .filter((b) => b.isNew)
  .map((b) => `<div class="card">${b.title}</div>`)
  .join("");

  
libTitle.classList.add("selected");
console.log(libTitle.classList.contains("selected"));


const reBooks = document.querySelectorAll("#books li");

reBooks.forEach((li,i)=>{
  li.textContent =`${i+1}.${li.textContent}`;
});

const moreBtn = document.createElement("button");
moreBtn.textContent = "더 보기";
moreBtn.dataset.page = "2";

shelf.append(moreBtn);
console.log(moreBtn.dataset.page);
