let pages = document.querySelectorAll(".page");
let index = 0;

function nextPage(){
  pages[index].classList.remove("active");
  index++;
  pages[index].classList.add("active");
}
