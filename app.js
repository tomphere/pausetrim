(() => {
  const form = document.getElementById("waitlistForm");
  const emailInput = document.getElementById("wlEmail");
  const editorSelect = document.getElementById("wlEditor");
  const submitBtn = document.getElementById("wlSubmit");
  const statusEl = document.getElementById("wlStatus");
  const successEl = document.getElementById("wlSuccess");
  const successMsg = document.getElementById("wlSuccessMsg");
  const mailtoEl = document.getElementById("mailtoFallback");

  const ENDPOINT = "https://api.web3forms.com/submit";
  const ACCESS_KEY = "a1cde480-57ec-496f-a92b-a939f1697716";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;

    const botcheckEl = form.querySelector('input[name="botcheck"]');
    if (botcheckEl && botcheckEl.checked) return;

    submitBtn.disabled = true;
    statusEl.classList.remove("hidden");
    statusEl.textContent = "Submitting your early-access request...";

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const fd = new FormData();
      fd.append("access_key", ACCESS_KEY);
      fd.append("subject", "New PauseTrim Early Access Waitlist Signup");
      fd.append("from_name", "PauseTrim Waitlist");
      fd.append("email", email);
      fd.append("editor", editorSelect.value);
      fd.append("product", "PauseTrim Desktop ($49 Founding Waitlist)");
      fd.append("botcheck", "");

      const res = await fetch(ENDPOINT, {
        method: "POST",
        signal: controller.signal,
        body: fd,
      });
      clearTimeout(timer);

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success === true) {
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
