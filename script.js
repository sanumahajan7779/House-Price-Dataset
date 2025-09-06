
// Simple Like button interaction
const likeButton = document.getElementById('likeBtn');

likeButton.addEventListener('click', () => {
  if (likeButton.textContent === "👍 Like") {
    likeButton.textContent = "✅ Liked";
    likeButton.style.color = "#0a66c2";
  } else {
    likeButton.textContent = "👍 Like";
    likeButton.style.color = "gray";
  }
});
