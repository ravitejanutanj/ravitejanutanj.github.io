/* Ravi Teja Jyothula — Lightweight Vanilla JS (Zero Dependencies)
 * Features: Image Lightbox Modal (carousel + gallery), Instagram Carousel Sample
 * (prev/next, progress dots, touch swipe, arrow keys), Case Study Filter/Search,
 * Coursework Filter/Search, and single-file preview tab switching.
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
    var activeGroup = [];
    var currentIdx = 0;

    function getMeta(img) {
      var slide = img.closest ? img.closest(".ig-slide") : null;
      if (slide) {
        return {
          title: slide.getAttribute("data-slide-title") || (img.getAttribute("alt") || ""),
          desc: slide.getAttribute("data-slide-desc") || ""
        };
      }
      var card = img.closest ? img.closest(".gallery-card") : null;
      var titleEl = card ? card.querySelector("h3") : null;
      var descEl = card ? card.querySelector(".gallery-body p") : null;
      return {
        title: titleEl ? titleEl.textContent : (img.getAttribute("alt") || ""),
        desc: descEl ? descEl.textContent : ""
      };
    }

    function openGroupAt(group, idx) {
      if (!group.length) return;
      activeGroup = group;
      if (idx < 0) idx = activeGroup.length - 1;
      if (idx >= activeGroup.length) idx = 0;
      currentIdx = idx;
      var img = activeGroup[currentIdx];
      var meta = getMeta(img);
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt || meta.title;
      captionEl.innerHTML = "";
      var strong = document.createElement("strong");
      strong.textContent = meta.title + " (" + (currentIdx + 1) + " / " + activeGroup.length + ")";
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

    function bindGroup(selector) {
      var imgs = Array.prototype.slice.call(document.querySelectorAll(selector));
      for (var i = 0; i < imgs.length; i++) {
        (function (index, image) {
          image.setAttribute("tabindex", "0");
          image.addEventListener("click", function () { openGroupAt(imgs, index); });
          image.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openGroupAt(imgs, index);
            }
          });
        })(i, imgs[i]);
      }
    }

    bindGroup(".ig-slide img");
    bindGroup(".gallery-card .gallery-img-wrap img");

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) { close(); return; }
      var btn = e.target && e.target.closest ? e.target.closest("[data-lb]") : null;
      if (!btn) return;
      var action = btn.getAttribute("data-lb");
      if (action === "close") close();
      else if (action === "prev") openGroupAt(activeGroup, currentIdx - 1);
      else if (action === "next") openGroupAt(activeGroup, currentIdx + 1);
    });

    document.addEventListener("keydown", function (e) {
      if (!backdrop.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") openGroupAt(activeGroup, currentIdx - 1);
      else if (e.key === "ArrowRight") openGroupAt(activeGroup, currentIdx + 1);
    });
  }

  /* ---------- 2. Instagram Carousel Sample ---------- */
  function initIgCarousel() {
    var carousels = Array.prototype.slice.call(document.querySelectorAll("[data-ig-carousel]"));
    for (var c = 0; c < carousels.length; c++) {
      (function (root) {
        var track = root.querySelector("[data-ig-track]");
        var viewport = root.querySelector(".ig-viewport");
        var slides = Array.prototype.slice.call(root.querySelectorAll(".ig-slide"));
        var dots = Array.prototype.slice.call(root.querySelectorAll("[data-ig-dot]"));
        var prevBtn = root.querySelector("[data-ig-prev]");
        var nextBtn = root.querySelector("[data-ig-next]");
        var badge = root.querySelector("[data-ig-badge]");
        var titleEl = root.querySelector("[data-ig-title]");
        var descEl = root.querySelector("[data-ig-desc]");
        if (!track || !slides.length) return;

        var idx = 0;

        function goTo(newIdx) {
          if (newIdx < 0) newIdx = slides.length - 1;
          if (newIdx >= slides.length) newIdx = 0;
          idx = newIdx;
          track.style.transform = "translateX(-" + (idx * 100) + "%)";
          if (badge) badge.textContent = (idx + 1) + " / " + slides.length;
          if (titleEl) titleEl.textContent = slides[idx].getAttribute("data-slide-title") || "";
          if (descEl) descEl.textContent = slides[idx].getAttribute("data-slide-desc") || "";
          for (var i = 0; i < dots.length; i++) {
            var isActive = i === idx;
            dots[i].classList.toggle("active", isActive);
            if (isActive) dots[i].setAttribute("aria-current", "true");
            else dots[i].removeAttribute("aria-current");
          }
        }

        if (prevBtn) prevBtn.addEventListener("click", function () { goTo(idx - 1); });
        if (nextBtn) nextBtn.addEventListener("click", function () { goTo(idx + 1); });
        for (var d = 0; d < dots.length; d++) {
          (function (dotIdx) {
            dots[dotIdx].addEventListener("click", function () { goTo(dotIdx); });
          })(d);
        }

        if (viewport) {
          viewport.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") { e.preventDefault(); goTo(idx - 1); }
            else if (e.key === "ArrowRight") { e.preventDefault(); goTo(idx + 1); }
          });

          var touchStartX = null;
          viewport.addEventListener("touchstart", function (e) {
            if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
          }, { passive: true });
          viewport.addEventListener("touchend", function (e) {
            if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
            var dx = e.changedTouches[0].clientX - touchStartX;
            touchStartX = null;
            if (Math.abs(dx) > 40) {
              if (dx < 0) goTo(idx + 1);
              else goTo(idx - 1);
            }
          }, { passive: true });
        }

        goTo(0);
      })(carousels[c]);
    }
  }

  /* ---------- 3. Case Studies Search & Filter (17) ---------- */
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

  /* ---------- 4. University Courses Search & Filter (78) ---------- */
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

  /* ---------- 5. Single-File Preview Tab Navigation ---------- */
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
    initIgCarousel();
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
