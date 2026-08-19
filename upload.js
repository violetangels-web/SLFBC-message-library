const uploadForm = document.getElementById("uploadForm");
const uploadMessage = document.getElementById("uploadMessage");

async function checkIfSignedIn() {
  const {
    data: { session }
  } = await supabaseClient.auth.getSession();

  if (!session) {
    window.location.href = "login.html";
  }
}

checkIfSignedIn();

uploadForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const pastor = document.getElementById("pastor").value;
  const messageDate = document.getElementById("messageDate").value;
  const tags = document.getElementById("tags").value;
  const description = document.getElementById("description").value;
  const mediaFile = document.getElementById("mediaFile").files[0];

  uploadMessage.textContent = "Uploading message. Please wait...";

  const safeFileName = mediaFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filePath = `${Date.now()}-${safeFileName}`;

  const { error: fileUploadError } = await supabaseClient.storage
    .from("sermon-files")
    .upload(filePath, mediaFile);

  if (fileUploadError) {
    uploadMessage.textContent = fileUploadError.message;
    return;
  }

  const { data: fileUrlData } = supabaseClient.storage
    .from("sermon-files")
    .getPublicUrl(filePath);

  const mediaType = mediaFile.type.startsWith("video/") ? "video" : "audio";

  const { error: databaseError } = await supabaseClient
    .from("messages")
    .insert({
      title: title,
      pastor: pastor,
      message_date: messageDate,
      tags: tags,
      description: description || null,
      media_url: fileUrlData.publicUrl,
      media_type: mediaType
    });

  if (databaseError) {
    uploadMessage.textContent = databaseError.message;
    return;
  }

  uploadMessage.textContent = "Message uploaded successfully.";
  uploadForm.reset();
});