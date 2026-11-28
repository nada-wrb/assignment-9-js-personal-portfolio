var html = document.documentElement;
var btnMode = document.querySelector('.mode');
var btnSetting = document.querySelector('.btn-setting');
var btnCancel = document.querySelector('.cancel-setting');
var btnReset = document.querySelector('#reset-settings');
var side = document.querySelector('.side-bar');
var font = document.querySelectorAll('.font');
var theme = document.querySelectorAll('.theme-btn');
var menu = document.querySelector('#nav-links');
var menuButton = document.querySelector('.nav-toggle');
var links = menu.querySelectorAll('.nav-link');

var storageKey = 'assessment-9-appearance';
var selectedFont = 'tajawal';
var selectedTheme = 'purple';

btnMode.addEventListener('click', mode);
btnSetting.addEventListener('click', addSetting);
btnCancel.addEventListener('click', cancel);
btnReset.addEventListener('click', resetSetting);

for (var i = 0; i < font.length; i++) {
  font[i].addEventListener('click', addSelect);
}

for (var i = 0; i < theme.length; i++) {
  theme[i].addEventListener('click', addTheme);
}

function mode() {
  html.classList.toggle('dark');
  btnMode.setAttribute('aria-pressed', html.classList.contains('dark'));
  saveSettings();
}

function addSetting() {
  if (side.classList.contains('sidebar-toggle')) {
    cancel();
    return;
  }

  side.classList.add('sidebar-toggle');
  side.inert = false;
  btnSetting.setAttribute('aria-expanded', 'true');
  btnCancel.focus();
}

function cancel() {
  side.classList.remove('sidebar-toggle');
  side.inert = true;
  btnSetting.setAttribute('aria-expanded', 'false');
  btnSetting.focus();
}

function addSelect() {
  changeFont(this.getAttribute('data-font'));
  saveSettings();
}

function changeFont(name) {
  selectedFont = name;
  document.body.style.fontFamily = '"Tajawal", sans-serif';

  if (name === 'alexandria') {
    document.body.style.fontFamily = '"Alexandria", sans-serif';
  }

  if (name === 'cairo') {
    document.body.style.fontFamily = '"Cairo", sans-serif';
  }

  for (var i = 0; i < font.length; i++) {
    var selected = font[i].getAttribute('data-font') === name;
    font[i].classList.toggle('active', selected);
    font[i].setAttribute('aria-pressed', selected);
  }
}

function addTheme() {
  changeTheme(this.getAttribute('data-theme'));
  saveSettings();
}

function changeTheme(name) {
  selectedTheme = name;

  for (var i = 0; i < theme.length; i++) {
    var color = theme[i].getAttribute('data-theme');
    var selected = color === name;

    html.classList.remove('theme-' + color);
    theme[i].classList.toggle('active', selected);
    theme[i].setAttribute('aria-pressed', selected);
  }

  html.classList.add('theme-' + name);
}

function resetSetting() {
  html.classList.add('dark');
  btnMode.setAttribute('aria-pressed', 'true');
  changeFont('tajawal');
  changeTheme('purple');
  saveSettings();
}

function loadSettings() {
  try {
    var saved = JSON.parse(localStorage.getItem(storageKey));

    if (saved) {
      if (saved.font) selectedFont = saved.font;
      if (saved.theme) selectedTheme = saved.theme;
      if (saved.dark === false) html.classList.remove('dark');
    }
  } catch (error) {
    // Default settings still work without storage.
  }

  btnMode.setAttribute('aria-pressed', html.classList.contains('dark'));
  changeFont(selectedFont);
  changeTheme(selectedTheme);
}

function saveSettings() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      dark: html.classList.contains('dark'),
      font: selectedFont,
      theme: selectedTheme
    }));
  } catch (error) {
    // Settings still work until the page is closed.
  }
}

function showMenu(show) {
  menu.classList.toggle("open", show);
  menuButton.setAttribute("aria-expanded", show);
}

menuButton.addEventListener("click", function () {
  showMenu(!menu.classList.contains("open"));
});

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    showMenu(false);
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape" || dialog.open) return;
  if (!side.inert) {
    cancel();
  } else if (menu.classList.contains("open")) {
    showMenu(false);
    menuButton.focus();
  }
});

loadSettings();

var tabs = document.querySelectorAll(".tab");
var cards = document.querySelectorAll("#portfolio-grid [data-category]");

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function filterProjects() {
    var filter = this.dataset.filter;

    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.toggle("active", tabs[j] === this);
      tabs[j].setAttribute("aria-pressed", tabs[j] === this);
    }

    for (var j = 0; j < cards.length; j++) {
      var hide = filter !== "all" && cards[j].dataset.category !== filter;
      cards[j].classList.toggle("hide", hide);
    }
  });
}
tabs[0].click();

var dialog = document.querySelector("#project-dialog");
var previews = document.querySelectorAll(".project-open");

for (var i = 0; i < previews.length; i++) {
  previews[i].addEventListener("click", function openProject() {
    var card = this.closest("[data-category]");
    var image = card.querySelector("img");
    dialog.querySelector("h2").textContent = card.querySelector("h3").textContent.trim();
    dialog.querySelector("p").textContent = card.querySelector("p").textContent.trim();
    dialog.querySelector("img").src = image.src;
    dialog.querySelector("img").alt = image.alt;
    dialog.showModal();
  });
}

dialog.querySelector(".dialog-close").addEventListener("click", function () {
  dialog.close();
});

dialog.addEventListener("click", function (event) {
  var box = dialog.getBoundingClientRect();
  var outside = event.clientX < box.left || event.clientX > box.right ||
    event.clientY < box.top || event.clientY > box.bottom;
  if (event.target === dialog && outside) dialog.close();
});

var track = document.querySelector("#testimonials-carousel");
var slides = track.querySelectorAll(".slide");
var dots = document.querySelectorAll(".carousel-indicator");
var previous = document.querySelector("#prev-testimonial");
var next = document.querySelector("#next-testimonial");
var current = 0;

for (var i = dots.length; i < slides.length; i++) {
  var dot = dots[0].cloneNode();
  dots[0].parentElement.appendChild(dot);
}

dots = document.querySelectorAll(".carousel-indicator");

function showSlide(index) {
  var visible = Math.max(1, Math.round(track.clientWidth / (slides[0].offsetWidth || 1)));
  var last = Math.max(0, slides.length - visible);
  current = Math.max(0, Math.min(index, last));

  var distance = slides[0].offsetLeft - slides[current].offsetLeft;
  track.style.transform = "translateX(" + distance + "px)";
  previous.disabled = current === 0;
  next.disabled = current === last;

  for (var i = 0; i < dots.length; i++) {
    dots[i].hidden = i > last;
    dots[i].classList.toggle("active", i === current);
    dots[i].setAttribute("aria-pressed", i === current);
  }
}

for (var i = 0; i < dots.length; i++) {
  dots[i].dataset.index = i;
  dots[i].setAttribute("aria-label", "عرض التوصية " + (i + 1));
  dots[i].addEventListener("click", function selectSlide() {
    showSlide(Number(this.dataset.index));
  });
}

next.addEventListener("click", function () { showSlide(current + 1); });
previous.addEventListener("click", function () { showSlide(current - 1); });
window.addEventListener("resize", function () { showSlide(current); });
showSlide(0);

var topButton = document.querySelector("#scroll-to-top");
var header = document.querySelector("#header");

function updateScroll() {
  var currentLink = 0;
  for (var i = 0; i < links.length; i++) {
    var section = document.querySelector(links[i].getAttribute("href"));
    if (section.getBoundingClientRect().top <= header.offsetHeight + 72) currentLink = i;
  }

  for (var i = 0; i < links.length; i++) {
    links[i].classList.toggle("active", i === currentLink);
    if (i === currentLink) links[i].setAttribute("aria-current", "location");
    else links[i].removeAttribute("aria-current");
  }

  var show = window.scrollY > 450;
  topButton.classList.toggle("show", show);
  topButton.tabIndex = show ? 0 : -1;
}

window.addEventListener("scroll", updateScroll);
topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
updateScroll();

var form = document.querySelector("#contact-form");
var formNote = document.querySelector("#form-note");
var mailLink = document.querySelector('#contact a[href^="mailto:"]');

form.addEventListener("submit", function sendMessage(event) {
  event.preventDefault();

  var name = form.elements["name"].value.trim();
  var message = form.elements["message"].value.trim();
  if (!name || !message) {
    formNote.textContent = "اكتب اسمك وتفاصيل المشروع الأول.";
    return;
  }

  var subject = "استفسار عن مشروع من " + name;
  var details = "الاسم: " + name +
    "\nالبريد الإلكتروني: " + form.elements["email"].value +
    "\nرقم الهاتف: " + form.elements["phone"].value +
    "\nنوع المشروع: " + form.elements["project-type"].value +
    "\nالميزانية: " + form.elements["budget"].value +
    "\n\n" + message;

  formNote.textContent = "هيتفتح تطبيق البريد بمسودة الرسالة. ابعتها من هناك بعد مراجعتها.";
  window.location.href = mailLink.getAttribute("href") + "?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(details);
});

