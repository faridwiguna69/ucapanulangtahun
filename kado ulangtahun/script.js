const papers = [
  document.querySelector("#p1"),
  document.querySelector("#p2"),
  document.querySelector("#p3")
];

let currentLocation = 1;
let numOfPapers = papers.length;
let maxLocation = numOfPapers + 1;

const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");
const bgMusic = document.getElementById("bg-music");

let musicStarted = false;
function playMusic() {
  if (!musicStarted) {
    bgMusic.play();
    musicStarted = true;
  }
}

nextBtn.addEventListener("click", () => {
  playMusic();
  if (currentLocation < maxLocation) {
    papers[currentLocation - 1].classList.add("flipped");
    currentLocation++;
  }
});

prevBtn.addEventListener("click", () => {
  playMusic();
  if (currentLocation > 1) {
    papers[currentLocation - 2].classList.remove("flipped");
    currentLocation--;
  }
});
