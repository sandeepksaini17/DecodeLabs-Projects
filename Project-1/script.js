
(function(){
  "use strict";

  /* ---------- State ---------- */
  var books = [
    { id: cryptoId(), title: "The Night Circus", author: "Erin Morgenstern", status: "reading", progress: 62 },
    { id: cryptoId(), title: "Atomic Habits", author: "James Clear", status: "finished", progress: 100 },
    { id: cryptoId(), title: "Project Hail Mary", author: "Andy Weir", status: "wishlist", progress: 0 }
  ];
  var activeFilter = "all";

  function cryptoId(){
    return "b_" + Math.random().toString(36).slice(2, 10);
  }

  /* ---------- DOM refs ---------- */
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");
  var form = document.getElementById("addBookForm");
  var formMsg = document.getElementById("formMsg");
  var grid = document.getElementById("bookGrid");
  var chips = document.querySelectorAll(".chip");
  var statTotal = document.getElementById("statTotal");
  var statReading = document.getElementById("statReading");
  var statFinished = document.getElementById("statFinished");

  /* ---------- Mobile nav ---------- */
  navToggle.addEventListener("click", function(){
    var open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    primaryNav.classList.toggle("open", !open);
  });
  primaryNav.addEventListener("click", function(e){
    if (e.target.tagName === "A" && window.matchMedia("(max-width: 767px)").matches){
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("open");
    }
  });

  /* ---------- Rendering ---------- */
  function statusLabel(status){
    return { reading:"Reading", finished:"Finished", wishlist:"Wishlist" }[status];
  }

  function renderBooks(){
    var visible = books.filter(function(b){
      return activeFilter === "all" || b.status === activeFilter;
    });

    grid.innerHTML = "";

    if (visible.length === 0){
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = "<strong>Nothing here yet</strong>Add a book above, or try a different filter.";
      grid.appendChild(empty);
      return;
    }

    visible.forEach(function(book){
      var card = document.createElement("article");
      card.className = "book-card";
      card.setAttribute("aria-label", book.title + " by " + book.author);

      var progress = book.status === "finished" ? 100 : (book.status === "wishlist" ? 0 : book.progress);

      card.innerHTML =
        '<div class="book-card-top">' +
          '<div>' +
            '<h3 class="book-title">' + escapeHtml(book.title) + '</h3>' +
            '<p class="book-author">' + escapeHtml(book.author) + '</p>' +
          '</div>' +
          '<span class="status-tag status-' + book.status + '">' + statusLabel(book.status) + '</span>' +
        '</div>' +
        '<div class="progress-track" role="progressbar" aria-valuenow="' + progress + '" aria-valuemin="0" aria-valuemax="100" aria-label="Reading progress">' +
          '<div class="progress-fill" style="width:' + progress + '%"></div>' +
        '</div>' +
        '<p class="progress-label">' + progress + '% complete</p>' +
        '<div class="book-actions"></div>';

      var actions = card.querySelector(".book-actions");

      if (book.status !== "finished"){
        var finishBtn = document.createElement("button");
        finishBtn.className = "btn-ghost";
        finishBtn.textContent = "Mark finished";
        finishBtn.addEventListener("click", function(){
          book.status = "finished";
          book.progress = 100;
          renderAll();
        });
        actions.appendChild(finishBtn);
      }

      if (book.status === "wishlist"){
        var startBtn = document.createElement("button");
        startBtn.className = "btn-ghost";
        startBtn.textContent = "Start reading";
        startBtn.addEventListener("click", function(){
          book.status = "reading";
          book.progress = 0;
          renderAll();
        });
        actions.appendChild(startBtn);
      }

      var removeBtn = document.createElement("button");
      removeBtn.className = "btn-ghost btn-danger";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", function(){
        books = books.filter(function(b){ return b.id !== book.id; });
        renderAll();
      });
      actions.appendChild(removeBtn);

      grid.appendChild(card);
    });
  }

  function renderStats(){
    statTotal.textContent = books.length;
    statReading.textContent = books.filter(function(b){ return b.status === "reading"; }).length;
    statFinished.textContent = books.filter(function(b){ return b.status === "finished"; }).length;
  }

  function renderAll(){
    renderBooks();
    renderStats();
  }

  function escapeHtml(str){
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------- Filters ---------- */
  chips.forEach(function(chip){
    chip.addEventListener("click", function(){
      activeFilter = chip.dataset.filter;
      chips.forEach(function(c){ c.setAttribute("aria-pressed", String(c === chip)); });
      renderBooks();
    });
  });

  /* ---------- Form ---------- */
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var title = document.getElementById("titleInput").value.trim();
    var author = document.getElementById("authorInput").value.trim();
    var status = document.getElementById("statusInput").value;

    if (!title || !author){
      formMsg.textContent = "Please add both a title and an author.";
      return;
    }

    books.unshift({
      id: cryptoId(),
      title: title,
      author: author,
      status: status,
      progress: status === "finished" ? 100 : 0
    });

    formMsg.textContent = '"' + title + '" was added to your shelf.';
    form.reset();
    document.getElementById("statusInput").value = "reading";
    renderAll();

    setTimeout(function(){ formMsg.textContent = ""; }, 3500);
  });

  /* ---------- Init ---------- */
  renderAll();
})();
