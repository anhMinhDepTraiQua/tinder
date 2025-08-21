// 1. Dữ liệu
const cards = [
  {
    img: "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/a1b529fc-93b3-4ca3-8826-41e42fa5af50/portrait-of-a-woman-in-a-professional-setting-dreamy2x.png",
    name: "nguyen van a, 21",
    location: "Hanoi, Vietnam"
  },
  {
    img: "https://cafebiz.cafebizcdn.vn/162123310254002176/2023/10/25/z4813277701687-510933581a70b464516d3e146ac34edc-4735-1698218519720-16982185198431013731516.jpg",
    name: "nguyen van b, 22",
    location: "Da Nang, Vietnam"
  },
  {
    img: "https://cafebiz.cafebizcdn.vn/162123310254002176/2023/10/25/395209126-7098402140171579-3912294698631496411-n-5168-1698218521013-16982185211191625182965.jpg",
    name: "nguyen van c, 23",
    location: "Ho Chi Minh City, Vietnam"
  },
  {
    img: "https://cafebiz.cafebizcdn.vn/162123310254002176/2023/10/25/395077889-7098397910172002-7185806433740806974-n-4208-1698218520400-169821852049895214161.jpg",
    name: "nguyen van d, 20",
    location: "Hai Phong, Vietnam"
  }
];

let currentIndex = 0;
let isDragging = false;
let startX = 0, startY = 0, offsetX = 0, offsetY = 0;

const tinderCard = document.querySelector(".img-container");
const dislikeBtn = document.querySelector(".dislikeButton");
const likeBtn = document.querySelector(".likeButton");

// 2. Render nội dung card vào .img-container
function renderCard(index) {
  if (index >= cards.length) {
    tinderCard.innerHTML = `<div style="text-align:center;padding:40px;color:#333;">Hết card rồi!</div>`;
    return;
  }
  tinderCard.innerHTML = `
    <img src="${cards[index].img}" alt="${cards[index].name}">
    <div class="img-text">
      <h2>${cards[index].name}</h2>
      <p>${cards[index].location}</p>
    </div>
  `;
  tinderCard.style.transform = "translate(0,0) rotate(0)";
  tinderCard.style.opacity = "1";
  tinderCard.style.transition = "none";
}

// 3. Reset màu nút
function resetButtonColors() {
  likeBtn.style.background = "#fff";
  dislikeBtn.style.background = "#fff";
}

// 4. Cập nhật opacity khi kéo
function updateCardOpacity() {
  const maxOffset = 200;
  const absOffset = Math.abs(offsetX);
  let opacity = 1 - Math.min(absOffset / maxOffset, 1);
  tinderCard.style.opacity = opacity;
}

// 5. Sang card tiếp theo
function nextCard() {
  currentIndex++;
  setTimeout(() => {
    renderCard(currentIndex);
  }, 300); // delay một chút cho mượt sau animation
}

// 6. Xử lý chuột
function handleMouseDown(e) {
  if (currentIndex >= cards.length) return;
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  tinderCard.style.transition = "none";
}
function handleMouseMove(e) {
  if (!isDragging) return;
  offsetX = e.clientX - startX;
  offsetY = e.clientY - startY;
  let rotation = offsetX / 20;
  tinderCard.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg)`;
  if (offsetX > 50) {
    likeBtn.style.background = "green";
    dislikeBtn.style.background = "#fff";
  } else if (offsetX < -50) {
    dislikeBtn.style.background = "red";
    likeBtn.style.background = "#fff";
  } else {
    resetButtonColors();
  }
  updateCardOpacity();
}
function handleMouseUp() {
  if (!isDragging) return;
  isDragging = false;
  const threshold = 150;
  if (offsetX > threshold) {
    tinderCard.style.transition = "transform 0.5s ease-out";
    tinderCard.style.transform = "translate(1000px, 0) rotate(45deg)";
    nextCard();
  } else if (offsetX < -threshold) {
    tinderCard.style.transition = "transform 0.5s ease-out";
    tinderCard.style.transform = "translate(-1000px, 0) rotate(-45deg)";
    nextCard();
  } else {
    tinderCard.style.transition = "transform 0.3s ease-out";
    tinderCard.style.transform = "translate(0, 0) rotate(0)";
  }
  resetButtonColors();
  offsetX = 0; offsetY = 0;
}

// 7. Xử lý cảm ứng
function handleTouchStart(e) {
  if (currentIndex >= cards.length) return;
  isDragging = true;
  const touch = e.touches[0];
  startX = touch.clientX;
  startY = touch.clientY;
  tinderCard.style.transition = "none";
}
function handleTouchMove(e) {
  if (!isDragging) return;
  const touch = e.touches[0];
  offsetX = touch.clientX - startX;
  offsetY = touch.clientY - startY;
  let rotation = offsetX / 20;
  tinderCard.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg)`;
  if (offsetX > 50) {
    likeBtn.style.background = "green";
    dislikeBtn.style.background = "#fff";
  } else if (offsetX < -50) {
    dislikeBtn.style.background = "red";
    likeBtn.style.background = "#fff";
  } else {
    resetButtonColors();
  }
  updateCardOpacity();
}
function handleTouchEnd() {
  if (!isDragging) return;
  isDragging = false;
  const threshold = 150;
  if (offsetX > threshold) {
    tinderCard.style.transition = "transform 0.5s ease-out";
    tinderCard.style.transform = "translate(1000px, 0) rotate(45deg)";
    nextCard();
  } else if (offsetX < -threshold) {
    tinderCard.style.transition = "transform 0.5s ease-out";
    tinderCard.style.transform = "translate(-1000px, 0) rotate(-45deg)";
    nextCard();
  } else {
    tinderCard.style.transition = "transform 0.3s ease-out";
    tinderCard.style.transform = "translate(0, 0) rotate(0)";
  }
  resetButtonColors();
  offsetX = 0; offsetY = 0;
}

// 8. Event listener
tinderCard.addEventListener("mousedown", handleMouseDown);
window.addEventListener("mousemove", handleMouseMove);
window.addEventListener("mouseup", handleMouseUp);

tinderCard.addEventListener("touchstart", handleTouchStart);
window.addEventListener("touchmove", handleTouchMove);
window.addEventListener("touchend", handleTouchEnd);

// Khi bấm dislike
dislikeBtn.addEventListener("click", () => {
  if (currentIndex >= cards.length) return;
  tinderCard.style.transition = "transform 0.5s ease-out";
  tinderCard.style.transform = "translate(-1000px, 0) rotate(-45deg)";
  nextCard();
});

// Khi bấm like
likeBtn.addEventListener("click", () => {
  if (currentIndex >= cards.length) return;
  tinderCard.style.transition = "transform 0.5s ease-out";
  tinderCard.style.transform = "translate(1000px, 0) rotate(45deg)";
  nextCard();
});


// 9. Khởi tạo
renderCard(currentIndex);
