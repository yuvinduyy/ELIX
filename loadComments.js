function loadComments() {
  console.log("we are here");
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "display_comments.php", true); // Ensure this file exists in the same directory
  xhr.onload = function () {
    if (xhr.status === 200) {
      document.getElementById("comments-section").innerHTML = xhr.responseText;
    } else {
      document.getElementById("comments-section").innerHTML =
        "Failed to load comments.";
    }
  };
  xhr.onerror = function () {
    document.getElementById("comments-section").innerHTML =
      "Error while loading comments.";
  };
  xhr.send();
}
// Call the function to load comments when the page loads
document.addEventListener("DOMContentLoaded", loadComments);

// YOU HAVE TO HARD RELOAD THE PAGE TO SEE THE CHANGES FIX THAT
