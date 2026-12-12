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

    isikeranjang.style.display = "block";

    isikeranjang.innerHTML = `<button class="tutup-keranjang">X</button>`;

    isikeranjang.innerHTML += `<strong>Total semua pesanan</strong>`

    if (pesanan.length === 0) {
        isikeranjang.innerHTML += `<p>keranjang kososng</p>`;
    } else {
        pesanan.forEach(function (item) {
        isikeranjang.innerHTML += `<p>${item.nama} x ${item.jumlah} = Rp${item.total}</p>`;
    });
    isikeranjang.innerHTML += `
    <hr>
    <p>total = Rp${totalSemua}</p>
    `;
    }
    pesanan.forEach(function (item) {
        isikeranjang.innerHTML += `<p>${item.nama} x ${item.jumlah} = Rp${item.total}</p>`;
    });
    isikeranjang.innerHTML += `
    <hr>
    <p>total = Rp${totalSemua}</p>
    `;

    isikeranjang.innerHTML += `<button class="pesan-wa">pesan via whatsapp</button>`;

    const tombolPesan = isikeranjang.querySelector(".pesan-wa");

    tombolPesan.addEventListener("click", function () {
        const nomorWA = "+6282329304517";
        let pesan = "Halo, saya ingin memesan:\n";
        pesanan.forEach(function (item) {
            pesan += `${item.nama} x ${item.jumlah} = Rp${item.total}\n`;
        });
        pesan += `Total = Rp${totalSemua}`;
        const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
        window.open(urlWA, "_blank");
    });


    const tutupkeranjang = document.querySelector(".tutup-keranjang");

    tutupkeranjang.addEventListener("click", function () {
        isikeranjang.style.display = "none";
    });
});