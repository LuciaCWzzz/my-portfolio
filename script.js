document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    var navbar = document.getElementById("navbar-collapse-toggle");
    if (navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  });
});
