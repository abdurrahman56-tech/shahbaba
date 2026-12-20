const TOKEN_KEY = "shahbaba-owner-token";

function ownerToken() {
  return sessionStorage.getItem(TOKEN_KEY) || "";
}

function setOwnerMessage(text, isError) {
  const message = document.getElementById("adminMessage");
  if (!message) return;
  message.className = isError ? "error-note" : "success-note";
  message.textContent = text;
}

function showOwnerPanels() {
  const loggedIn = Boolean(ownerToken());
  const loginForm = document.getElementById("ownerLoginForm");
  const adminForm = document.getElementById("adminForm");
  const logoutBtn = document.getElementById("ownerLogout");
  if (loginForm) loginForm.hidden = loggedIn;
  if (adminForm) adminForm.hidden = !loggedIn;
  if (logoutBtn) logoutBtn.hidden = !loggedIn;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.includes(",") ? result.split(",")[1] : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

window.setupOwnerAdmin = function setupOwnerAdmin() {
  const loginForm = document.getElementById("ownerLoginForm");
  const adminForm = document.getElementById("adminForm");
  const logoutBtn = document.getElementById("ownerLogout");
  const photoInput = document.getElementById("servicePhoto");
  const preview = document.getElementById("photoPreview");
  if (!loginForm || !adminForm) return;

  showOwnerPanels();

  fetch("/api/config")
    .then((response) => response.json())
    .then((config) => {
      if (!config.databaseReady) setOwnerMessage(t("admin.dbWait"), true);
    })
    .catch(() => {});

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        setOwnerMessage(data.error || t("admin.loginErr"), true);
        return;
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      loginForm.reset();
      setOwnerMessage("", false);
      showOwnerPanels();
    } catch {
      setOwnerMessage(t("admin.loginErr"), true);
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(TOKEN_KEY);
      showOwnerPanels();
    });
  }

  if (photoInput && preview) {
    photoInput.addEventListener("change", () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) {
        preview.hidden = true;
        preview.removeAttribute("src");
        return;
      }
      preview.src = URL.createObjectURL(file);
      preview.hidden = false;
    });
  }

  adminForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = adminForm.title.value.trim();
    const description = adminForm.description.value.trim();
    const category = adminForm.category.value;
    const file = photoInput && photoInput.files && photoInput.files[0];

    if (!title || !description) {
      setOwnerMessage(t("admin.err"), true);
      return;
    }
    if (!file) {
      setOwnerMessage(t("admin.photoErr"), true);
      return;
    }

    try {
      const imageBase64 = await fileToBase64(file);
      const response = await fetch("/api/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ownerToken()}`
        },
        body: JSON.stringify({
          title,
          description,
          category,
          imageBase64,
          imageType: file.type || "image/jpeg"
        })
      });
      const data = await response.json();
      if (!response.ok) {
        setOwnerMessage(data.error || t("admin.err"), true);
        return;
      }
      adminForm.reset();
      if (preview) preview.hidden = true;
      setOwnerMessage(t("admin.ok"), false);
      await loadRemoteServices();
    } catch {
      setOwnerMessage(t("admin.dbWait"), true);
    }
  });
};
