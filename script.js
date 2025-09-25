// Data produk awal (barang elektronik)
let produkList = [
  { id: 1, nama: "Laptop Asus ROG", harga: 15000000 },
  { id: 2, nama: "Laptop MacBook Air", harga: 18000000 },
  { id: 3, nama: "Smartphone iPhone 14", harga: 14000000 },
  { id: 4, nama: "Smartphone Samsung Galaxy S23", harga: 13000000 },
  { id: 5, nama: "Mouse Logitech Wireless", harga: 250000 },
  { id: 6, nama: "Keyboard Mechanical", harga: 750000 },
  { id: 7, nama: "Headset Gaming Razer", harga: 1200000 },
  { id: 8, nama: "Monitor LG 24 inch", harga: 2000000 },
  { id: 9, nama: "Printer Canon Pixma", harga: 1500000 },
  { id: 10, nama: "Kamera Sony Alpha", harga: 10000000 },
  { id: 11, nama: "Smartwatch Apple Watch", harga: 7000000 },
  { id: 12, nama: "Speaker Bluetooth JBL", harga: 2500000 },
  { id: 13, nama: "Tablet iPad Pro", harga: 12000000 },
  { id: 14, nama: "Powerbank Anker 20.000mAh", harga: 800000 },
  { id: 15, nama: "Harddisk External 1TB", harga: 1000000 }
];

let editId = null;

// Render produk
function renderProduk(list = produkList) {
  const ul = document.getElementById("daftarProduk");
  ul.innerHTML = "";

  list.forEach(({ id, nama, harga }) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${nama} - Rp ${harga.toLocaleString()}
      <div>
        <button onclick="editProduk(${id})">Edit</button>
        <button onclick="hapusProduk(${id})">Hapus</button>
      </div>
    `;
    ul.appendChild(li);
  });
}

// Cari produk
function cariProduk() {
  const keyword = document.getElementById("searchProduk").value.toLowerCase();
  const hasil = produkList.filter(p => p.nama.toLowerCase().includes(keyword));
  renderProduk(hasil);
}

// Tambah / Update produk
document.getElementById("formProduk").addEventListener("submit", function(e) {
  e.preventDefault();
  const nama = document.getElementById("namaProduk").value;
  const harga = parseInt(document.getElementById("hargaProduk").value);

  if (editId) {
    let p = produkList.find(p => p.id === editId);
    ({ nama: p.nama, harga: p.harga } = { nama, harga });
    editId = null;
  } else {
    produkList = [
      ...produkList,
      { id: Date.now(), nama, harga }
    ];
  }

  this.reset();
  renderProduk();
});

// Edit produk
function editProduk(id) {
  const produk = produkList.find(p => p.id === id);
  document.getElementById("namaProduk").value = produk.nama;
  document.getElementById("hargaProduk").value = produk.harga;
  editId = id;
}

// Hapus produk (pakai Rest Parameter)
function hapusProduk(...id) {
  produkList = produkList.filter(p => !id.includes(p.id));
  renderProduk();
}

// Tampilkan produk pertama kali
renderProduk();
