// Small progressive enhancements. Content and direct enquiry links work without JS.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.documentElement.classList.add("js");
  const menu = document.querySelector(".menu");
  if (menu) {
    const summary = menu.querySelector("summary");
    const label = summary.querySelector("span");
    let closeTimer;
    const regions = [
      ...document.querySelectorAll("main, .site-foot, .mobile-action, .brand, .topbar"),
    ];
    function state(open) {
      summary.setAttribute("aria-expanded", String(open));
      label.textContent = open
        ? summary.dataset.closeLabel
        : summary.dataset.openLabel;
      regions.forEach((el) => {
        el.inert = open;
      });
      document.body.style.overflow = open ? "hidden" : "";
    }
    function close(restore = true) {
      clearTimeout(closeTimer);
      if (!menu.open) return;
      if (restore) summary.focus();
      state(false);
      menu.classList.add("closing");
      closeTimer = setTimeout(
        () => {
          menu.open = false;
          menu.classList.remove("closing");
        },
        reduced.matches ? 0 : 160,
      );
    }
    state(false);
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (menu.open) close();
      else {
        clearTimeout(closeTimer);
        menu.classList.remove("closing");
        menu.open = true;
        state(true);
      }
    });
    menu.addEventListener("keydown", (e) => {
      if (!menu.open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      if (e.key === "Tab") {
        const focusable = [...menu.querySelectorAll("summary, a[href]")];
        const first = focusable[0],
          last = focusable.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    menu
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", () => close(false)));
    window.matchMedia("(min-width: 1041px)").addEventListener("change", (e) => {
      if (e.matches) close(false);
    });
  }

  const demo = document.querySelector("[data-demo]");
  if (demo) {
    const slots = [...demo.querySelectorAll(".demo-slot")];
    const replay = demo.querySelector(".replay");
    const status = demo.querySelector(".room-status");
    let timers = [];
    function reset() {
      timers.forEach(clearTimeout);
      timers = [];
      slots.forEach((s) =>
        s.classList.remove("is-pending", "is-typing", "is-entering"),
      );
      demo.classList.remove("lights-off");
      status.textContent = status.dataset.on;
      replay.disabled = false;
    }
    function later(fn, delay) {
      timers.push(setTimeout(fn, delay));
    }
    function play() {
      reset();
      if (reduced.matches || document.hidden) return;
      replay.disabled = true;
      demo.classList.add("lights-off");
      status.textContent = status.dataset.off;
      slots.forEach((s) => s.classList.add("is-pending"));
      slots.forEach((slot, i) => {
        later(() => slot.classList.add("is-typing"), i * 850);
        later(
          () => {
            slot.classList.remove("is-pending", "is-typing");
            slot.classList.add("is-entering");
            if (i === 1) {
              demo.classList.remove("lights-off");
              status.textContent = status.dataset.on;
            }
          },
          i * 850 + 600,
        );
      });
      later(reset, 3500);
    }
    replay.hidden = reduced.matches;
    replay.addEventListener("click", play);
    // The complete resting example is the server-rendered initial state. Only
    // after it is visible do we play once; no scroll observer gates visibility.
    if (!reduced.matches) later(play, 1100);
    reduced.addEventListener("change", () => {
      reset();
      replay.hidden = reduced.matches;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) reset();
    });

    // After the example has played, the visitor can tap a command and watch the example
    // room answer: the lights dim or return, and the AC and geyser show as small notes.
    const tryBox = demo.querySelector(".lux-try");
    if (tryBox) {
      const list = demo.querySelector(".demo-messages");
      const chips = demo.querySelector(".lux-chips");
      const buttons = [...tryBox.querySelectorAll(".lux-cmd")];
      let busy = false;
      const say = (who, text) => {
        const slot = document.createElement("div");
        slot.className = "demo-slot is-entering";
        const line = document.createElement("p");
        line.className = `msg ${who}`;
        line.textContent = text;
        slot.append(line);
        list.append(slot);
        while (list.children.length > 6) list.firstElementChild.remove();
        list.scrollTop = list.scrollHeight;
      };
      const apply = (button) => {
        const effect = button.dataset.effect;
        if (effect === "lights-off") {
          demo.classList.add("lights-off");
          status.textContent = status.dataset.off;
        } else if (effect === "lights-on") {
          demo.classList.remove("lights-off");
          status.textContent = status.dataset.on;
        } else if (button.dataset.chip && chips && !chips.querySelector(`[data-effect="${effect}"]`)) {
          const chip = document.createElement("span");
          chip.className = "lux-chip";
          chip.dataset.effect = effect;
          chip.textContent = button.dataset.chip;
          chips.append(chip);
        }
      };
      tryBox.addEventListener("click", (e) => {
        const button = e.target.closest(".lux-cmd");
        if (!button || busy) return;
        busy = true;
        timers.forEach(clearTimeout);
        timers = [];
        slots.forEach((s) =>
          s.classList.remove("is-pending", "is-typing", "is-entering"),
        );
        buttons.forEach((b) => (b.disabled = true));
        say("me", button.dataset.say);
        setTimeout(() => apply(button), reduced.matches ? 0 : 420);
        setTimeout(
          () => {
            say("home", button.dataset.reply);
            buttons.forEach((b) => (b.disabled = false));
            busy = false;
          },
          reduced.matches ? 0 : 820,
        );
      });
      const open = () => {
        tryBox.hidden = false;
      };
      if (reduced.matches) open();
      else setTimeout(open, 4700);
    }
  }

  // The home photograph drifts a little slower than the page, the header gains a shadow
  // once the page has moved, and the example speaker layout places its speakers one by one.
  const heroImage = document.querySelector(".lux-hero .lux-media .photo-scene");
  const head = document.querySelector(".site-head");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    if (head) head.classList.toggle("is-scrolled", y > 8);
    if (heroImage && !reduced.matches && y < window.innerHeight * 1.2)
      heroImage.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0)`;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(onScroll);
    },
    { passive: true },
  );
  onScroll();
  const plan = document.querySelector(".cinema-plan");
  if (plan && !reduced.matches && "IntersectionObserver" in window) {
    plan.querySelectorAll(".illo g").forEach((g, i) => {
      g.style.animationDelay = `${220 + i * 90}ms`;
    });
    plan.classList.add("is-waiting");
    new IntersectionObserver(
      (entries, o) => {
        if (!entries[0].isIntersecting) return;
        plan.classList.replace("is-waiting", "is-playing");
        o.disconnect();
      },
      { threshold: 0.35 },
    ).observe(plan);
  }

  document.querySelectorAll(".faq details").forEach((details) => {
    const summary = details.querySelector("summary");
    const answer = details.querySelector(".faq-answer");
    let animation;
    summary.addEventListener("click", (e) => {
      if (reduced.matches || !answer.animate) return;
      e.preventDefault();
      if (animation) {
        animation.cancel();
        animation = null;
      }
      const opening = !details.open || details.dataset.closing === "true";
      delete details.dataset.closing;
      if (opening) {
        details.open = true;
        animation = answer.animate(
          [{ height: "0px" }, { height: `${answer.scrollHeight}px` }],
          { duration: 220, easing: "ease-out" },
        );
      } else {
        details.dataset.closing = "true";
        animation = answer.animate(
          [{ height: `${answer.scrollHeight}px` }, { height: "0px" }],
          { duration: 180, easing: "ease-in" },
        );
      }
      animation.onfinish = () => {
        if (!opening) details.open = false;
        delete details.dataset.closing;
        animation = null;
      };
    });
  });

  const bar = document.querySelector(".mobile-action");
  const footer = document.querySelector(".site-foot");
  if (bar && footer && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      bar.hidden = entries[0].isIntersecting;
    }).observe(footer);
  }

  // Sections rise gently into place as they are reached. Everything is visible without
  // JavaScript and for anyone who prefers reduced motion; only what starts below the fold
  // is animated, and the helper classes are removed once the movement has finished.
  if (!reduced.matches && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      "main .sec-head, main .steps > li, main .cap, main .feature, main .pkg, main .story-copy, main .story-facts, main .story-figure, main .svc-facts, main .usp-top, main .cinema-art, main .benefit-cinema .copy, main .brand-group, main .faq, main .about-services article, main .voice, main .delivery-foot, main .panel, main .story-statement, main .cinema-epic .copy, main .cinema-plan, main .tile, main .sector, main .svc-facts-strip dl > div, main .checklist, main .picker-grid > li, main .picker-bar, main .spotlight-plan",
    );
    const fold = window.innerHeight * 0.92;
    const pending = new Set();
    const settle = (el) => {
      pending.delete(el);
      el.classList.remove("reveal", "is-in");
      el.style.removeProperty("--reveal-delay");
    };
    const show = (el) => {
      if (el.classList.contains("is-in")) return;
      observer.unobserve(el);
      el.classList.add("is-in");
      setTimeout(() => settle(el), 1200);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) return;
      const place = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--reveal-delay", `${Math.min(place, 5) * 60}ms`);
      el.classList.add("reveal");
      pending.add(el);
      observer.observe(el);
    });
    // A fast scroll or a jump to an anchor can pass a section between two observer
    // checks. Once scrolling pauses, anything on screen is shown and anything already
    // scrolled past is simply made visible, so nothing can stay hidden.
    let sweepTimer;
    const sweep = () => {
      pending.forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.bottom < 0) {
          observer.unobserve(el);
          settle(el);
        } else if (box.top < window.innerHeight * 0.94) show(el);
      });
    };
    window.addEventListener(
      "scroll",
      () => {
        clearTimeout(sweepTimer);
        sweepTimer = setTimeout(sweep, 140);
      },
      { passive: true },
    );
  }

  // Cinema Revival: ticked rows of the checklist go into the WhatsApp message. With nothing
  // ticked the button keeps its usual message.
  const plural = (d, n) =>
    !n ? d.none : n === 1 ? d.one : d.many.replace("{n}", String(n));
  const checklist = document.querySelector("[data-checklist]");
  if (checklist) {
    const d = checklist.dataset;
    const send = checklist.querySelector("[data-checklist-send]");
    const count = checklist.querySelector(".checklist-count");
    const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
    const update = () => {
      const picked = boxes.filter((b) => b.checked).map((b) => b.value);
      boxes.forEach((b) =>
        b.closest("label").classList.toggle("is-on", b.checked),
      );
      count.textContent = plural(d, picked.length);
      const text = picked.length
        ? `${d.message}\n${d.line}${picked.join(", ")}`
        : d.message;
      send.href = `https://wa.me/${d.wa}?text=${encodeURIComponent(text)}`;
    };
    checklist.addEventListener("change", update);
    update();
  }

  // Business Software: the picked modules and their listed prices, added up. The prices
  // are the ones printed on each card; the WhatsApp message carries the same list.
  const picker = document.querySelector("[data-picker]");
  if (picker) {
    const d = picker.dataset;
    const boxes = [...picker.querySelectorAll('input[type="checkbox"]')];
    const send = picker.querySelector("[data-picker-send]");
    const label = send.querySelector("[data-picked]");
    const count = picker.querySelector(".picker-count");
    const total = picker.querySelector(".picker-total");
    const bar = picker.querySelector(".picker-bar");
    const money = (n) => `\u20b9${n.toLocaleString("en-IN")}${d.month}`;
    const update = () => {
      const picked = boxes.filter((b) => b.checked);
      boxes.forEach((b) =>
        b.closest("label").classList.toggle("is-on", b.checked),
      );
      const sum = picked.reduce((n, b) => n + Number(b.dataset.price), 0);
      count.textContent = plural(d, picked.length);
      total.hidden = !picked.length;
      total.querySelector("strong").textContent = money(sum);
      bar.classList.toggle(
        "is-over",
        picked.length > 0 && sum >= Number(d.bundle),
      );
      label.textContent = picked.length
        ? label.dataset.picked
        : label.dataset.default;
      send.href = picked.length
        ? `https://wa.me/${d.wa}?text=${encodeURIComponent(
            [
              d.message,
              ...picked.map(
                (b) => `- ${b.value} (${money(Number(b.dataset.price))})`,
              ),
              "",
              d.end,
            ].join("\n"),
          )}`
        : send.dataset.default;
    };
    picker.addEventListener("change", update);
    update();
  }

  // Smart Home: the example conversation appears message by message when it is reached.
  const chat = document.querySelector(".chatdemo");
  if (chat && !reduced.matches && "IntersectionObserver" in window) {
    chat.querySelectorAll(".msg").forEach((m, i) => {
      m.style.animationDelay = `${200 + i * 380}ms`;
    });
    chat.classList.add("is-waiting");
    new IntersectionObserver(
      (entries, o) => {
        if (!entries[0].isIntersecting) return;
        chat.classList.replace("is-waiting", "is-playing");
        o.disconnect();
      },
      { threshold: 0.25 },
    ).observe(chat);
  }

  // The enquiry form. "Send enquiry" files it in our customer system; "Continue on WhatsApp"
  // only prepares a message on this device. If sending fails for any reason the prepared
  // WhatsApp message is offered instead, so an enquiry is never lost. A build without a
  // sending address keeps the single WhatsApp button.
  const form = document.getElementById("composer");
  if (form) {
    const d = form.dataset;
    const field = (name) => form.elements[name];
    const value = (name) => (field(name) ? field(name).value.trim() : "");
    const nameError = form.querySelector("#name-error");
    const phoneError = form.querySelector("#phone-error");
    const result = form.querySelector(".form-result");
    const status = result.querySelector("[role=status]");
    const handoff = result.querySelector("a");
    const handoffText = handoff.firstChild;
    const sendButton = form.querySelector("[data-send]");
    const waButton = form.querySelector("[data-whatsapp]");
    let enquiryId = null;
    let sending = false;
    form.hidden = false;

    const flag = (input, error, on) => {
      error.hidden = !on;
      if (on) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    };
    const needName = () => {
      if (value("name")) return false;
      flag(field("name"), nameError, true);
      field("name").focus();
      return true;
    };
    const whatsappLink = () => {
      const lines = [d.greeting, d.namePrefix + value("name")];
      if (value("area")) lines.push(d.areaPrefix + value("area"));
      lines.push(d.topicPrefix + value("topic"));
      if (value("msg")) lines.push("", value("msg"));
      return `https://wa.me/${d.wa}?text=${encodeURIComponent(lines.join("\n"))}`;
    };
    const show = (text, linkText, state) => {
      status.textContent = text;
      handoff.hidden = !linkText;
      if (linkText) {
        handoffText.textContent = `${linkText} `;
        handoff.href = whatsappLink();
      }
      result.dataset.state = state;
      result.hidden = false;
    };
    const openWhatsApp = () => {
      if (needName()) return;
      show(d.handoff || status.textContent, d.open || handoffText.textContent.trim(), "whatsapp");
      // Native link activation preserves noopener without the false "blocked"
      // result that window.open(..., 'noopener') can return on a successful open.
      handoff.click();
    };
    const newId = () =>
      crypto.randomUUID
        ? crypto.randomUUID()
        : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
            (
              Number(c) ^
              (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))
            ).toString(16),
          );
    const send = async () => {
      if (sending || needName()) return;
      if (value("phone").replace(/\D/g, "").length < 10) {
        flag(field("phone"), phoneError, true);
        field("phone").focus();
        return;
      }
      sending = true;
      enquiryId = enquiryId || newId();
      const label = sendButton.querySelector("span");
      const idle = label.textContent;
      label.textContent = d.sending;
      sendButton.disabled = true;
      result.hidden = true;
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), 12000);
      let code = 0;
      try {
        const response = await fetch(d.endpoint, {
          method: "POST",
          mode: "cors",
          credentials: "omit",
          headers: { "Content-Type": "application/json" },
          signal: stop.signal,
          body: JSON.stringify({
            id: enquiryId,
            name: value("name"),
            phone: value("phone"),
            area: value("area") || undefined,
            topic: value("topic") || undefined,
            message: value("msg") || undefined,
            page: location.pathname,
            // Sent as "website"; named otherwise in the page so no browser fills it in by itself.
            website: value("keep-empty") || undefined,
          }),
        });
        code = response.status;
      } catch {
        code = 0;
      }
      clearTimeout(timer);
      sending = false;
      label.textContent = idle;
      sendButton.disabled = false;
      if (code === 201 || code === 200) {
        enquiryId = null;
        show(d.sent, d.sentLink, "sent");
      } else if (code === 400) {
        show(d.failedPhone, "", "failed");
        flag(field("phone"), phoneError, true);
        field("phone").focus();
      } else show(d.failed, d.open, "failed");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (d.endpoint) send();
      else openWhatsApp();
    });
    if (waButton) waButton.addEventListener("click", openWhatsApp);
    form.addEventListener("input", () => {
      result.hidden = true;
    });
    field("name").addEventListener("input", () =>
      flag(field("name"), nameError, false),
    );
    if (field("phone"))
      field("phone").addEventListener("input", () =>
        flag(field("phone"), phoneError, false),
      );
    field("topic").addEventListener("change", () => {
      field("msg").placeholder =
        field("topic").selectedOptions[0].dataset.hint || "";
      result.hidden = true;
    });
  }
})();
