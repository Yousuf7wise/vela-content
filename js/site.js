(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var TITLE = {
    ar: "ڤيلا كونتنت — محتوى صالونات التجميل في بغداد",
    en: "Vela Content — Social content for Baghdad beauty salons"
  };
  var DESC = {
    ar: "استوديو عن بُعد يجهّز تصاميم وريلز وتعليقات صالونات وعيادات التجميل في بغداد، وينشرها بموعد ثابت بعد الموافقة.",
    en: "A remote studio that designs, writes, and publishes social content for beauty salons and clinics in Baghdad — on a steady schedule, and only after approval."
  };

  function isEn() {
    return root.lang === "en";
  }

  function applyLang(lang) {
    var en = lang === "en";
    root.lang = en ? "en" : "ar-IQ";
    root.dir = en ? "ltr" : "rtl";
    document.title = en ? TITLE.en : TITLE.ar;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", en ? DESC.en : DESC.ar);
    var nav = document.querySelector(".nav");
    if (nav) nav.setAttribute("aria-label", en ? "Page sections" : "أقسام الصفحة");
    try {
      localStorage.setItem("vela-lang", en ? "en" : "ar");
    } catch (err) {}
  }

  document.querySelectorAll("[data-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set"));
    });
  });

  var mast = document.querySelector(".mast");
  if (mast) {
    var onScroll = function () {
      mast.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealNodes = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    revealNodes.forEach(function (node) {
      io.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("is-in");
    });
  }

  document.querySelectorAll("[data-tier]").forEach(function (link) {
    link.addEventListener("click", function () {
      var box = document.getElementById("lead-message");
      if (!box) return;
      var en = isEn();
      var line = en
        ? "About the example tier “" + link.getAttribute("data-tier-en") + "” (not a final price):"
        : "عن الباقة التوضيحية «" + link.getAttribute("data-tier") + "» (ليست سعرًا نهائيًا):";
      var current = box.value.trim();
      if (
        !current ||
        current.indexOf("عن الباقة التوضيحية") === 0 ||
        current.indexOf("About the example tier") === 0
      ) {
        box.value = line + "\n";
      }
    });
  });

  var form = document.getElementById("lead");
  if (!form) return;

  var status = document.getElementById("form-status");
  var wa = document.body.getAttribute("data-wa") || "9647700000000";

  function setError(id, message) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    if (!input || !err) return;
    if (message) {
      err.hidden = false;
      err.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      err.hidden = true;
      err.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function digitCount(value) {
    var match = String(value).match(/[0-9\u0660-\u0669]/g);
    return match ? match.length : 0;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var trap = form.querySelector('[name="company"]');
    if (trap && trap.value) return;

    var en = isEn();
    var name = document.getElementById("lead-name");
    var salon = document.getElementById("lead-salon");
    var phone = document.getElementById("lead-phone");
    var message = document.getElementById("lead-message");
    var fields = [name, salon, phone, message];
    var firstInvalid = null;

    function check(input, ok, text) {
      setError(input.id, ok ? "" : text);
      if (!ok && !firstInvalid) firstInvalid = input;
    }

    check(name, name.value.trim().length >= 2, en ? "Please add your name." : "اكتبوا الاسم.");
    check(salon, salon.value.trim().length >= 2, en ? "Please add the salon or clinic name." : "اكتبوا اسم الصالون أو العيادة.");
    check(phone, digitCount(phone.value) >= 8, en ? "Add a WhatsApp number we can reply to." : "اكتبوا رقم واتساب للرد.");
    check(message, message.value.trim().length >= 4, en ? "A line about what you need is enough." : "سطر واحد عما يلزمكم هذا الشهر يكفي.");

    if (firstInvalid) {
      firstInvalid.focus();
      if (status) {
        status.textContent = en ? "The form still needs a few lines." : "بقيت حقول قصيرة قبل إرسال الرسالة.";
      }
      return;
    }

    var text = en
      ? "Hello Vela Content,\nName: " + name.value.trim() + "\nSalon: " + salon.value.trim() + "\nWhatsApp: " + phone.value.trim() + "\nRequest: " + message.value.trim()
      : "مرحبًا ڤيلا كونتنت،\nالاسم: " + name.value.trim() + "\nالصالون: " + salon.value.trim() + "\nواتساب: " + phone.value.trim() + "\nالطلب: " + message.value.trim();

    if (text.length > 900) text = text.slice(0, 900);
    var url = "https://wa.me/" + wa + "?text=" + encodeURIComponent(text);
    var opened = window.open(url, "_blank", "noopener,noreferrer");
    if (status) {
      status.textContent = opened
        ? en
          ? "WhatsApp should be open with the message ready. Nothing was stored on a server."
          : "يُفترض أن واتساب فُتح برسالة جاهزة. لم يُحفظ شيء على خادم."
        : en
          ? "The popup was blocked. Use the WhatsApp link above."
          : "المتصفح منع النافذة. استخدموا رابط واتساب في الأعلى.";
    }
  });
})();
