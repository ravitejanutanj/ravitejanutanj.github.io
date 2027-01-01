/* Ravi Teja Jyothula — Lightweight Vanilla JS (Zero Dependencies)
 * Features: Image Lightbox Modal, Case Study Filter/Search, Coursework Filter/Search,
 * and optional single-file preview tab switching.
 */
(function () {
  "use strict";

  function safeScrollTop() {
    try {
      window.scrollTo(0, 0);
    } catch (err) {
      /* ignore scroll restriction in sandboxed frames */
    }
  }

  /* ---------- 1. Image Lightbox / Modal ---------- */
  function initLightbox() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll(".gallery-card .gallery-img-wrap img"));
    if (!imgs.length) return;

    var backdrop = document.createElement("div");
    backdrop.className = "lightbox-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Image zoom preview");
    backdrop.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <img class="lightbox-img" src="" alt="">' +
      '  <div class="lightbox-caption"></div>' +
      '  <div class="lightbox-controls">' +
      '    <button type="button" class="lightbox-btn" data-lb="prev" aria-label="Previous image">&larr; Prev</button>' +
      '    <button type="button" class="lightbox-btn" data-lb="next" aria-label="Next image">Next &rarr;</button>' +
      '    <button type="button" class="lightbox-btn lightbox-close" data-lb="close" aria-label="Close preview">&times; Close</button>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(backdrop);

    var modalImg = backdrop.querySelector(".lightbox-img");
    var captionEl = backdrop.querySelector(".lightbox-caption");
    var currentIdx = 0;

    function getMeta(img) {
      var card = img.closest ? img.closest(".gallery-card") : null;
      var titleEl = card ? card.querySelector("h3") : null;
      var descEl = card ? card.querySelector(".gallery-body p") : null;
      return {
        title: titleEl ? titleEl.textContent : (img.getAttribute("alt") || ""),
        desc: descEl ? descEl.textContent : ""
      };
    }

    function openAt(idx) {
      if (idx < 0) idx = imgs.length - 1;
      if (idx >= imgs.length) idx = 0;
      currentIdx = idx;
      var img = imgs[currentIdx];
      var meta = getMeta(img);
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt || meta.title;
      captionEl.innerHTML = "";
      var strong = document.createElement("strong");
      strong.textContent = meta.title + " (" + (currentIdx + 1) + " / " + imgs.length + ")";
      captionEl.appendChild(strong);
      if (meta.desc) {
        var small = document.createElement("small");
        small.textContent = meta.desc;
        captionEl.appendChild(small);
      }
      backdrop.classList.add("open");
    }

    function close() {
      backdrop.classList.remove("open");
      modalImg.src = "";
    }

    for (var i = 0; i < imgs.length; i++) {
      (function (index, image) {
        image.setAttribute("tabindex", "0");
        image.addEventListener("click", function () { openAt(index); });
        image.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openAt(index);
          }
        });
      })(i, imgs[i]);
    }

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) { close(); return; }
      var btn = e.target && e.target.closest ? e.target.closest("[data-lb]") : null;
      if (!btn) return;
      var action = btn.getAttribute("data-lb");
      if (action === "close") close();
      else if (action === "prev") openAt(currentIdx - 1);
      else if (action === "next") openAt(currentIdx + 1);
    });

    document.addEventListener("keydown", function (e) {
      if (!backdrop.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") openAt(currentIdx - 1);
      else if (e.key === "ArrowRight") openAt(currentIdx + 1);
    });
  }

  /* ---------- 2. Case Studies Search & Filter (17) ---------- */
  function initCaseStudyFilter() {
    var input = document.getElementById("cs-search");
    var countEl = document.getElementById("cs-count");
    var pills = Array.prototype.slice.call(document.querySelectorAll("[data-cs-filter]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll(".cs-card"));
    if (!cards.length || (!input && !pills.length)) return;

    var activeCat = "all";

    function matchesCategory(card, cat) {
      if (cat === "all") return true;
      var text = (card.textContent || "").toLowerCase();
      var id = (card.id || "").toLowerCase();
      if (cat === "ops") return id.indexOf("retail-cx") !== -1 || id.indexOf("customer-flow") !== -1 || text.indexOf("operations") !== -1 || text.indexOf("pickup satisfaction") !== -1;
      if (cat === "social") return id.indexOf("mittz") !== -1 || id.indexOf("disney") !== -1 || id.indexOf("sprite") !== -1 || text.indexOf("social media") !== -1;
      if (cat === "brand") return id.indexOf("walmart") !== -1 || id.indexOf("apple") !== -1 || id.indexOf("sushi") !== -1 || id.indexOf("first-general") !== -1 || id.indexOf("coke") !== -1 || id.indexOf("beyhive") !== -1;
      if (cat === "analytics") return id.indexOf("bank") !== -1 || id.indexOf("food-crayon") !== -1 || id.indexOf("velocore") !== -1 || id.indexOf("noah") !== -1;
      return true;
    }

    function applyFilter() {
      var q = input ? (input.value || "").trim().toLowerCase() : "";
      var visible = 0;
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var text = (card.textContent || "").toLowerCase();
        var ok = matchesCategory(card, activeCat) && (!q || text.indexOf(q) !== -1);
        card.classList.toggle("is-hidden", !ok);
        if (ok) visible++;
      }
      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + cards.length + " case studies";
      }
    }

    for (var p = 0; p < pills.length; p++) {
      pills[p].addEventListener("click", function () {
        activeCat = this.getAttribute("data-cs-filter") || "all";
        for (var j = 0; j < pills.length; j++) {
          pills[j].classList.toggle("active", pills[j] === this);
        }
        applyFilter();
      });
    }
    if (input) input.addEventListener("input", applyFilter);
    applyFilter();
  }

  /* ---------- 3. University Courses Search & Filter (78) ---------- */
  function initCourseFilter() {
    var input = document.getElementById("course-search");
    var countEl = document.getElementById("course-count");
    var pills = Array.prototype.slice.call(document.querySelectorAll("[data-course-filter]"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("[data-course-program]"));
    if (!sections.length || (!input && !pills.length)) return;

    var allItems = [];
    for (var s = 0; s < sections.length; s++) {
      var prog = sections[s].getAttribute("data-course-program");
      var lis = sections[s].querySelectorAll(".term-box li");
      for (var k = 0; k < lis.length; k++) {
        allItems.push({ el: lis[k], prog: prog });
      }
    }
    var activeProg = "all";

    function applyFilter() {
      var q = input ? (input.value || "").trim().toLowerCase() : "";
      var visible = 0;
      for (var i = 0; i < allItems.length; i++) {
        var item = allItems[i];
        var text = (item.el.textContent || "").toLowerCase();
        var ok = (activeProg === "all" || item.prog === activeProg) && (!q || text.indexOf(q) !== -1);
        item.el.classList.toggle("is-hidden", !ok);
        if (ok) visible++;
      }
      for (var s = 0; s < sections.length; s++) {
        var sec = sections[s];
        var progMatch = activeProg === "all" || sec.getAttribute("data-course-program") === activeProg;
        var boxes = sec.querySelectorAll(".term-box");
        var secVisible = 0;
        for (var b = 0; b < boxes.length; b++) {
          var remaining = boxes[b].querySelectorAll("li:not(.is-hidden)").length;
          boxes[b].classList.toggle("is-hidden", remaining === 0);
          secVisible += remaining;
        }
        sec.classList.toggle("is-hidden", !progMatch || secVisible === 0);
      }
      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + allItems.length + " completed courses";
      }
    }

    for (var p = 0; p < pills.length; p++) {
      pills[p].addEventListener("click", function () {
        activeProg = this.getAttribute("data-course-filter") || "all";
        for (var j = 0; j < pills.length; j++) {
          pills[j].classList.toggle("active", pills[j] === this);
        }
        applyFilter();
      });
    }
    if (input) input.addEventListener("input", applyFilter);
    applyFilter();
  }

  /* ---------- 4. Single-File Preview Tab Navigation ---------- */
  function initPreviewTabs() {
    var panels = document.querySelectorAll(".page-panel");
    if (!panels.length) return;
    var panelMap = {
      "index.html": "panel-home",
      "images.html": "panel-images",
      "case-study.html": "panel-case-study",
      "marketing-projects.html": "panel-marketing-projects",
      "certifications.html": "panel-certifications"
    };

    function showPage(name, hash) {
      var targetId = panelMap[name];
      if (!targetId) return;
      for (var i = 0; i < panels.length; i++) {
        panels[i].classList.remove("active");
      }
      var target = document.getElementById(targetId);
      if (target) target.classList.add("active");
      var navBtns = document.querySelectorAll(".nav [data-tab]");
      for (var j = 0; j < navBtns.length; j++) {
        var isActive = navBtns[j].getAttribute("data-tab") === name;
        navBtns[j].classList.toggle("active", isActive);
        if (isActive) navBtns[j].setAttribute("aria-current", "page");
        else navBtns[j].removeAttribute("aria-current");
      }
      if (hash) {
        var el = document.getElementById(hash);
        if (el && el.scrollIntoView) {
          try { el.scrollIntoView(true); return; } catch (err) { /* ignore */ }
        }
      }
      safeScrollTop();
    }

    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var btn = e.target.closest("[data-tab]");
      if (btn) {
        e.preventDefault();
        showPage(btn.getAttribute("data-tab"));
        return;
      }
      var a = e.target.closest("a[href]");
      if (a) {
        var href = a.getAttribute("href") || "";
        if (href.charAt(0) === "#") return;
        var parts = href.split("#");
        if (panelMap[parts[0]]) {
          e.preventDefault();
          showPage(parts[0], parts[1] || null);
        }
      }
    });
  }

  function boot() {
    initLightbox();
    initCaseStudyFilter();
    initCourseFilter();
    initPreviewTabs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
