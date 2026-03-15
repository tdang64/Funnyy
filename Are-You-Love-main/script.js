const no = document.getElementById("no");
const yes = document.getElementById("yes");
const gif = document.getElementById("catGif");
const title = document.getElementById("title");

let clickCount = 0;

const gifs = [
  "img/crazy-cat-insane-cat.gif",
  "img/cute-cat-cutie.gif",
  "img/mewing-cat.gif",
  "img/what-the-dog-dog-loading.gif",
];

const texts = [
  "Do You Love Me? ❤️",
  "Are you sure? 🥺",
  "Really sure?? 😭",
  "Stop pressing No 😡",
  "You have no choice 😈",
  "Pleaseeeeee baeeeeee",
];

no.addEventListener("click", () => {
  clickCount++;

  no.style.position = "fixed";

  const maxWidth = window.innerWidth - no.offsetWidth;
  const maxHeight = window.innerHeight - no.offsetHeight;

  const randomX = Math.random() * maxWidth;
  const randomY = Math.random() * maxHeight;

  no.style.left = randomX + "px";
  no.style.top = randomY + "px";

  /* đổi gif */
  gif.src = gifs[clickCount % gifs.length];

  /* đổi text */
  if (clickCount < texts.length) {
    title.innerText = texts[clickCount];
  }

  /* yes to dần */
  yes.style.transform = `scale(${1 + clickCount * 0.3})`;
});

yes.addEventListener("click", () => {
  window.location.href = "love.html";
});
