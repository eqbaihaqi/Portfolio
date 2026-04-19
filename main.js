function toggleDetail(e) {
  // console.log(e); // Ini kalau mau tau functionnya udah jalan atau belum

  const target = $(e.target); // Ini untuk menangkap element yang di klik
  // console.log($(target).parents()); //Ini untuk melihat element parent terdekat dari element yang di klik

  // console.log($(target).parents(".about-exp-item"));

  // Selanjutnya kita simpan element parent yang kita butuhkan ke dalam sebuah variable
  const item = $(target).parents(".about-exp-item");

  // Lalu kita mencari element child yang akan kita tampilkan
  // console.log($(item).children(".about-exp-item-detail")); // Ini untuk melihat element child yang akan kita tampilkan

  // Selanjutnya kita simpan element child yang akan kita tampilkan ke dalam sebuah variable
  const detail = $(item).children(".about-exp-item-detail");

  $(detail).slideToggle(); // Ini untuk menampilkan atau menyembunyikan element child yang kita simpan di variable detail
  // Ini belum berpengaruh apa" karena kita masih menggunakan d-none pada <p class="about-exp-item-detail d-none"> di html, jadi kita harus menghapus d-none pada element tersebut agar bisa berfungsi dengan baik

  // Membuat transisi agar ketika more info di klik akan berubaha jadi less info dan stylenya juga beurbah
  // $(target).html("Less Info").addClass("active"); // Ini untuk mengubah text pada element yang di klik menjadi "Less Info" dan menambahkan class active pada element tersebut
  if ($(target).hasClass("active")) {
    $(target).html("More Info").removeClass("active"); // Ini untuk mengubah text pada element yang di klik menjadi "More Info" dan menghapus class active pada element tersebut
  } else {
    $(target).html("Less Info").addClass("active"); // Ini untuk mengubah text pada element yang di klik menjadi "Less Info" dan menambahkan class active pada element tersebut
  }
}

function onFormSubmit(e) {
  e.preventDefault(); // Ini untuk mencegah form submit secara default
  const email = $("#inp_email");
  const subject = $("#inp_subject");
  const message = $("#inp_message");

  // console.log($(subject).val()); // Ini untuk melihat value dari input subject di console

  if (!$(email).val()) {
    alert("Email is required");
  } else if (!$(subject).val()) {
    alert("Subject is required");
  } else if (!$(message).val()) {
    alert("Message is required");
  } else {
    alert("Form submitted successfully!");
    // Setelah submit kita kosongkan inputan
    email.val("");
    subject.val("");
    message.val("");
  }

  // Cara kedua di bawah ini berdasarkan saran ai vscode
  // if (!email.val() || !subject.val() || !message.val()) {
  //   alert("Please fill all the fields");
  //   return;
  // } else {
  //   alert("Thank you for your message!");
  //   // Setelah submit kita kosongkan inputan
  //   email.val("");
  //   subject.val("");
  //   message.val("");
  // }

  // Cara ketiga menggunakan property required pada inputan di html, jadi kita tidak perlu membuat validasi seperti di atas karena sudah otomatis akan menampilkan pesan error jika ada inputan yang kosong tapi kekurangannya jika ada orang lain yang menghapus property required pada inputan tersebut maka validasi tidak akan berfungsi, jadi cara ini kurang aman jika digunakan untuk form yang penting seperti login atau register tapi untuk form contact seperti ini masih bisa digunakan
}
