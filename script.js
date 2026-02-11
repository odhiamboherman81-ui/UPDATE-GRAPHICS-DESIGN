function openPopup(imgSrc) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popupImg").src = imgSrc;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
