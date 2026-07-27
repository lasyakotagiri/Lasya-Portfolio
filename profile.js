function showSection(id, btn) {
  let sections = document.querySelectorAll(".content");
  let buttons = document.querySelectorAll(".tabs button");

  sections.forEach(sec => sec.classList.remove("active"));
  buttons.forEach(b => b.classList.remove("active-tab"));

  document.getElementById(id).classList.add("active");
  btn.classList.add("active-tab");
}