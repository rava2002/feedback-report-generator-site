const copyButton = document.querySelector("#copyPrompt");
const promptText = document.querySelector("#promptText");

if (copyButton && promptText) {
  copyButton.addEventListener("click", async () => {
    const text = promptText.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      copyButton.textContent = "Copied";
      setTimeout(() => {
        copyButton.textContent = "Copy Prompt";
      }, 1800);
    } catch {
      copyButton.textContent = "Select and Copy";
    }
  });
}
