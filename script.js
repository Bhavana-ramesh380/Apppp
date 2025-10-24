
    // Dark Mode Toggle
    const themeToggle = document.getElementById("theme-toggle");
    themeToggle.addEventListener("change", () => {
      if (themeToggle.checked) {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    });

    // Gemini API Call
    const generateBtn = document.getElementById("generate-btn");
    const promptInput = document.getElementById("prompt");
    const outputContainer = document.getElementById("output-container");

    generateBtn.addEventListener("click", runGemini);
    promptInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") runGemini();
    });

    async function runGemini() {
      const prompt = promptInput.value.trim();
      if (!prompt) {
        alert("⚠️ Please enter a prompt first!");
        return;
      }

      const card = document.createElement("div");
      card.className = "output-card";
      card.innerHTML = `Prompt: <b>${prompt}</b><br>⏳ Generating response <span class="spinner"></span>`;
      outputContainer.prepend(card);

      try {
        const response = await fetch("http://localhost:5000/gemini", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
        });

        if (!response.ok) throw new Error("Server error: " + response.status);

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No text returned.";

        card.innerHTML = `
          Prompt: <b>${prompt}</b><br>
          Response: ${text}
          <button class="copy-btn">Copy</button>
        `;

        const copyBtn = card.querySelector(".copy-btn");
        copyBtn.addEventListener("click", () => copyText(card, copyBtn));
      } catch (err) {
        console.error(err);
        card.innerHTML = `Prompt: <b>${prompt}</b><br>❌ Error: ${err.message}`;
      }

      promptInput.value = "";
    }

    function copyText(card, btn) {
      const text = card.innerText.replace("Copy", "").trim();
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = "Copied!";
        btn.style.backgroundColor = "#4caf50";
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.style.backgroundColor = "#2196f3";
        }, 1500);
      });
    }
  card.innerHTML = `Prompt: <b>${prompt}</b><br>Response: ${text}<button class="copy-btn">Copy</button>`;

  
// Convert Markdown bold (**text**) to HTML <b>text</b>
let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');

// Optional: handle italics (*text*) too
formattedText = formattedText.replace(/\*(.*?)\*/g, '<i>$1</i>');

// Preserve line breaks
formattedText = formattedText.replace(/\n/g, '<br>');

// Display in card
card.innerHTML = `
  Prompt: <b>${prompt}</b><br>
  Response: <div class="response-text">${formattedText}</div>
  <button class="copy-btn" onclick="copyText(this)">Copy</button>
`;
