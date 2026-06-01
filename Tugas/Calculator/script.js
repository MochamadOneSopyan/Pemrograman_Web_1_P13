// Mengambil elemen layar input
const userInput = document.getElementById("user-input");
// Mengambil semua elemen tombol
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const buttonText = e.target.innerText;

    if (buttonText === "AC") {
      // Mengosongkan layar (All Clear)
      expression = "";
      userInput.innerText = "0";
    } else if (buttonText === "DEL") {
      // Menghapus satu karakter terakhir (Delete)
      expression = expression.toString().slice(0, -1);
      userInput.innerText = expression || "0";
    } else if (buttonText === "=") {
      // Melakukan kalkulasi matematika jika ekspresi tidak kosong
      if (expression !== "") {
        try {
          // Menggunakan eval untuk memproses string matematika secara instan
          const result = eval(expression);
          userInput.innerText = result;
          expression = result.toString(); // Menyimpan hasil untuk operasi berikutnya
        } catch (error) {
          userInput.innerText = "Error";
          expression = "";
        }
      }
    } else {
      // Jika layar masih bernilai "0", ganti dengan input baru (kecuali untuk operator)
      if (userInput.innerText === "0" && !isNaN(buttonText)) {
        expression = buttonText;
      } else {
        expression += buttonText;
      }
      userInput.innerText = expression;
    }
  });
});
