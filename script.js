const scriptURL = "https://script.google.com/macros/s/AKfycbwSauvDoEnL9fWnvPu6tPbAseBZr2rKo92WBfnVLyYq1-vr89c3rfAP97nwURmAqHDn/exec";
const form = document.getElementById("formPendaftaran");
const pesan = document.getElementById("pesan");

form.addEventListener("submit", e => {
  e.preventDefault();
  pesan.textContent = "Mengirim data...";

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then(response => {
      if (response.ok) {
        pesan.textContent = "✅ Pendaftaran berhasil dikirim!";
        form.reset();
      } else {
        pesan.textContent = "⚠️ Terjadi kesalahan, coba lagi.";
      }
    })
    .catch(error => {
      console.error("Error:", error);
      pesan.textContent = "❌ Gagal mengirim, periksa koneksi internet.";
    });
});
