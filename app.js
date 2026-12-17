(() => {
  const form = document.getElementById("waitlistForm");
  const emailInput = document.getElementById("wlEmail");
  const editorSelect = document.getElementById("wlEditor");
  const submitBtn = document.getElementById("wlSubmit");
  const statusEl = document.getElementById("wlStatus");
  const successEl = document.getElementById("wlSuccess");
  const successMsg = document.getElementById("wlSuccessMsg");
  const mailtoEl = document.getElementById("mailtoFallback");

  const ENDPOINT = "https://formsubmit.co/ajax/91aa7b55590566ca055ea6de8da76cdc";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;

    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) return;

    submitBtn.disabled = true;
    statusEl.classList.remove("hidden");
    statusEl.textContent = "Submitting your early-access request...";

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          email,
          editor: editorSelect.value,
          product: "PauseTrim Desktop ($49 Founding Waitlist)",
          _subject: "New PauseTrim Early Access Waitlist Signup",
          _captcha: "false",
          _template: "table",
        }),
      });
      clearTimeout(timer);

      const data = await res.json().catch(() => ({}));
      const msgText = String(data.message || "").toLowerCase();

      if (res.ok && data.success !== false && !msgText.includes("needs activation")) {
        statusEl.classList.add("hidden");
        successMsg.textContent = "Waitlist spot confirmed ($0 charged today). Download all 3 starter presets below:";
        mailtoEl.classList.add("hidden");
        successEl.classList.remove("hidden");
      } else {
        statusEl.classList.add("hidden");
        const bodyTxt = encodeURIComponent(`Please add ${email} (Primary editor: ${editorSelect.value}) to the PauseTrim Early Access Waitlist.`);
        mailtoEl.href = `mailto:hello.blueoceanstar@gmail.com?subject=${encodeURIComponent("PauseTrim Early Access")}&body=${bodyTxt}`;
        successMsg.textContent = "Presets unlocked below! If email delivery is busy, click Send via Email App Instead so we don't miss your spot:";
        mailtoEl.classList.remove("hidden");
        successEl.classList.remove("hidden");
      }
    } catch (_err) {
      clearTimeout(timer);
      statusEl.classList.add("hidden");
      const bodyTxt = encodeURIComponent(`Please add ${email} (Primary editor: ${editorSelect.value}) to the PauseTrim Early Access Waitlist.`);
      mailtoEl.href = `mailto:hello.blueoceanstar@gmail.com?subject=${encodeURIComponent("PauseTrim Early Access")}&body=${bodyTxt}`;
      successMsg.textContent = "Presets unlocked below! Click Send via Email App Instead to ensure your email reaches us:";
      mailtoEl.classList.remove("hidden");
      successEl.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      successEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();
