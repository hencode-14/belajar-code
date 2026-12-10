//pengaturan jumlah pilihan
const semuaMenu = document.querySelectorAll(".nama-menu");

semuaMenu.forEach(function (namaMenu) {
    const tombolKurang = namaMenu.querySelector(".kurang");
    const tombolTambah = namaMenu.querySelector(".tambah");
    const jumlah = namaMenu.querySelector(".jumlah");
    const harga = namaMenu.querySelector(".harga");
    const hargaAwal = parseInt(harga.textContent);
    const nama = namaMenu.querySelector("h3");

    let angka = 0;

    tombolTambah.addEventListener("click", function () {
        angka++;
        harga.textContent = hargaAwal * angka;
        jumlah.textContent = angka;
    });

    tombolKurang.addEventListener("click", function () {
        if (angka > 0) {
            angka--;
            harga.textContent = hargaAwal * angka;
            jumlah.textContent = angka;
        }
    });
});

const keranjang = document.querySelector(".keranjang")
const isikeranjang = document.querySelector(".isi-keranjang");

keranjang.addEventListener("click", function () {

    let pesanan = [];

    let totalSemua = 0;

    semuaMenu.forEach(function (namaMenu) {
        const nama = namaMenu.querySelector("p").textContent;
        const jumlah = parseInt(namaMenu.querySelector(".jumlah").textContent);
        const total = parseInt(namaMenu.querySelector(".harga").textContent);

        if (jumlah > 0) {
            totalSemua += total;
            pesanan.push({
                nama: nama,
                jumlah: jumlah,
                total: total
            });
        }
    });
    console.log(pesanan);
    console.log(totalSemua);

    //const isikeranjang = document.querySelector(".isi-keranjang");

    isikeranjang.style.display = "block";

    isikeranjang.innerHTML = `<button class="tutup-keranjang">X</button>`;

    const tutupkeranjang = document.querySelector(".tutup-keranjang");
    
tutupkeranjang.addEventListener("click", function () {
    isikeranjang.style.display = "none";
});

    isikeranjang.innerHTML += `<strong>Total semua pesanan</strong>`
    pesanan.forEach(function (item) {
        isikeranjang.innerHTML += `<p>${item.nama} x ${item.jumlah} = Rp${item.total}</p>`;
    });
    isikeranjang.innerHTML += `
    <hr>
    <p>total = Rp${totalSemua}</p>
    `;
});

//const tutupkeranjang = document.querySelector(".tutup-keranjang");

//tutupkeranjang.addEventListener("click", function () {
   // isikeranjang.style.display = "none";
//});