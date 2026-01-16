document.addEventListener("DOMContentLoaded", function () {
  fetch("load_comments.php")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("comments-section").innerHTML = data;
    })
    .catch((error) => {
      console.error("Error loading comments:", error);
    });
});