const platforms = {
  windows: {
    command: "irm https://github.com/ItzMeShadow999/BadgeMaxxer/releases/latest/download/install.ps1 | iex",
    note: "PowerShell — não use o Prompt de Comando.",
    guide: "./docs/windows.md",
  },
  linux: {
    command: "curl -fsSL https://github.com/ItzMeShadow999/BadgeMaxxer/releases/latest/download/install.sh | sh",
    note: "Terminal Linux — instala em ~/BadgeMaxxer.",
    guide: "./docs/linux.md",
  },
  macos: {
    command: "curl -fsSL https://github.com/ItzMeShadow999/BadgeMaxxer/releases/latest/download/install.sh | sh",
    note: "Terminal macOS — Python 3.9+ recomendado.",
    guide: "./docs/macos.md",
  },
  android: {
    command: "curl -fsSL https://github.com/ItzMeShadow999/BadgeMaxxer/releases/latest/download/install.sh | sh",
    note: "Termux — streaming pode exigir proot-distro Debian.",
    guide: "./docs/android.md",
  },
};

const tabs = document.querySelectorAll(".platform-tab");
const command = document.querySelector("#install-command");
const note = document.querySelector("#platform-note");
const guide = document.querySelector("#platform-guide");
const copyButton = document.querySelector("#copy-command");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const data = platforms[tab.dataset.platform];
    command.textContent = data.command;
    note.textContent = data.note;
    guide.href = data.guide;
  });
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(command.textContent);
    copyButton.querySelector("span").textContent = "Copiado";
    setTimeout(() => {
      copyButton.querySelector("span").textContent = "Copiar";
    }, 1800);
  } catch {
    copyButton.querySelector("span").textContent = "Erro";
  }
});
