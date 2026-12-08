
console.log("Website MTs Raudhatul Ikhwan aktif!");

const formPPDB = document.getElementById("formPPDB");

if (formPPDB) {
  formPPDB.addEventListener("submit", async function (event) {
    event.preventDefault();

    const tombol = formPPDB.querySelector('button[type="submit"]');
    const tombolAwal = tombol.textContent;

    tombol.disabled = true;
    tombol.textContent = "Mengirim...";

    const data = Object.fromEntries(
      new FormData(formPPDB).entries()
    );

    const url = "https://script.google.com/macros/s/AKfycbyG90oTd9CdNNWbMUn0Tmz0YuhxFH46qluVP-zWqnXSfr2f3ywIwH9ZzgUzVhLSZhT6rw/exec";

    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
      });

      alert("Permintaan pendaftaran telah dikirim. Silakan periksa data di Google Spreadsheet.");
      formPPDB.reset();

    } catch (error) {
      alert("Pengiriman gagal. Silakan coba kembali.");
      console.error(error);

    } finally {
      tombol.disabled = false;
      tombol.textContent = tombolAwal;
    }
  });
}
