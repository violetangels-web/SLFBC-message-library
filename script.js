const searchInput = document.getElementById("searchInput");
const messageList = document.getElementById("messageList");

let allMessages = [];

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, function (character) {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return characters[character];
  });
}

function showMessages(messages) {
  messageList.innerHTML = "";

  if (messages.length === 0) {
    messageList.innerHTML = "<p>No messages found.</p>";
    return;
  }

  messages.forEach(function (message) {
    const tags = message.tags
      .split(",")
      .map(function (tag) {
        return `<span class="tag">${escapeHtml(tag.trim())}</span>`;
      })
      .join("");

    messageList.innerHTML += `
      <div class="message">
        <h3>${escapeHtml(message.title)}</h3>
        <p><strong>Pastor:</strong> ${escapeHtml(message.pastor)}</p>
        <p><strong>Date:</strong> ${escapeHtml(message.message_date)}</p>
        <p>${escapeHtml(message.description)}</p>

        <a
          href="${escapeHtml(message.media_url)}"
          target="_blank"
          class="open-button"
        >
          Open Message
        </a>

        <div class="tags">
          ${tags}
        </div>
      </div>
    `;
  });
}

async function loadMessages() {
  messageList.innerHTML = "<p>Loading messages...</p>";

  const { data, error } = await supabaseClient
    .from("messages")
    .select("*")
    .order("message_date", { ascending: false });

  if (error) {
    messageList.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
    return;
  }

  allMessages = data;
  showMessages(allMessages);
}

searchInput.addEventListener("input", function () {
  const searchWords = searchInput.value.toLowerCase();

  const matchingMessages = allMessages.filter(function (message) {
    const messageText = `
      ${message.title}
      ${message.pastor}
      ${message.message_date}
      ${message.tags}
      ${message.description || ""}
    `.toLowerCase();

    return messageText.includes(searchWords);
  });

  showMessages(matchingMessages);
});

loadMessages();