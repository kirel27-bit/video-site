const videos = [
  {
    title: "Gul Video",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  },
  {
    title: "Ayiq Video",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  }
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const modal = document.getElementById("modal");
const player = document.getElementById("player");
const closeBtn = document.getElementById("close");

function render(list) {
  grid.innerHTML = "";
  list.forEach(v => {
    const card = document.createElement("div");
    card.className = "card";

    const vid = document.createElement("video");
    vid.src = v.src;
    vid.muted = true;
    vid.loop = true;
    vid.play();

    const title = document.createElement("h3");
    title.textContent = v.title;

    const btn = document.createElement("button");
    btn.textContent = "Ko'rish";
    btn.onclick = () => openModal(v.src);

    card.appendChild(vid);
    card.appendChild(title);
    card.appendChild(btn);

    grid.appendChild(card);
  });
}

function openModal(src) {
  modal.style.display = "flex";
  player.src = src;
  player.play();
}

closeBtn.onclick = () => {
  modal.style.display = "none";
  player.pause();
};

search.addEventListener("input", () => {
  const q = search.value.toLowerCase();
  const filtered = videos.filter(v => v.title.toLowerCase().includes(q));
  render(filtered);
});

render(videos);
