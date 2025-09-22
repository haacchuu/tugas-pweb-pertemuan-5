// =================== AUTOSUGGEST NAMA ===================
const namaInput = document.getElementById("nama");
const suggestionsBox = document.getElementById("suggestions");

const daftarNama = [
  "Andi Wijaya", "Budi Santoso", "Citra Lestari", 
  "Dewi Kurnia", "Eko Prasetyo", "Fajar Hidayat", 
  "Gilang Ramadhan", "Hana Putri", "Indra Saputra"
];

namaInput.addEventListener("input", function() {
  const inputVal = this.value.toLowerCase();
  suggestionsBox.innerHTML = "";
  if (inputVal.length > 0) {
    const filtered = daftarNama.filter(nama => nama.toLowerCase().includes(inputVal));
    filtered.forEach(nama => {
      const div = document.createElement("div");
      div.textContent = nama;
      div.onclick = () => {
        namaInput.value = nama;
        suggestionsBox.innerHTML = "";
      };
      suggestionsBox.appendChild(div);
    });
  }
});

// =================== DROPDOWN KODE POS ===================
const dataWilayah = {
  "Jawa Barat": {
    "Bandung": {
      "Coblong": { kodepos: "40134", info: "Bandung, Jawa Barat" },
      "Sukajadi": { kodepos: "40161", info: "Bandung, Jawa Barat" }
    },
    "Bogor": {
      "Bogor Utara": { kodepos: "16152", info: "Bogor, Jawa Barat" },
      "Cibinong": { kodepos: "16911", info: "Bogor, Jawa Barat" }
    }
  },
  "DKI Jakarta": {
    "Jakarta Selatan": {
      "Kebayoran Baru": { kodepos: "12120", info: "Jakarta Selatan, DKI Jakarta" },
      "Pasar Minggu": { kodepos: "12510", info: "Jakarta Selatan, DKI Jakarta" }
    },
    "Jakarta Timur": {
      "Matraman": { kodepos: "13110", info: "Jakarta Timur, DKI Jakarta" },
      "Cakung": { kodepos: "13910", info: "Jakarta Timur, DKI Jakarta" }
    }
  }
};

const provinsiSelect = document.getElementById("provinsi");
const kabupatenSelect = document.getElementById("kabupaten");
const kecamatanSelect = document.getElementById("kecamatan");
const outputBox = document.getElementById("output");

// Isi dropdown Provinsi
Object.keys(dataWilayah).forEach(prov => {
  let opt = document.createElement("option");
  opt.value = prov;
  opt.textContent = prov;
  provinsiSelect.appendChild(opt);
});

provinsiSelect.addEventListener("change", function() {
  kabupatenSelect.innerHTML = '<option value="">-- Pilih Kabupaten/Kota --</option>';
  kecamatanSelect.innerHTML = '<option value="">-- Pilih Kecamatan --</option>';
  kabupatenSelect.disabled = true;
  kecamatanSelect.disabled = true;
  outputBox.innerHTML = "";

  if (this.value) {
    kabupatenSelect.disabled = false;
    Object.keys(dataWilayah[this.value]).forEach(kab => {
      let opt = document.createElement("option");
      opt.value = kab;
      opt.textContent = kab;
      kabupatenSelect.appendChild(opt);
    });
  }
});

kabupatenSelect.addEventListener("change", function() {
  kecamatanSelect.innerHTML = '<option value="">-- Pilih Kecamatan --</option>';
  kecamatanSelect.disabled = true;
  outputBox.innerHTML = "";

  if (this.value) {
    kecamatanSelect.disabled = false;
    const prov = provinsiSelect.value;
    Object.keys(dataWilayah[prov][this.value]).forEach(kec => {
      let opt = document.createElement("option");
      opt.value = kec;
      opt.textContent = kec;
      kecamatanSelect.appendChild(opt);
    });
  }
});

kecamatanSelect.addEventListener("change", function() {
  outputBox.innerHTML = "";
  if (this.value) {
    const prov = provinsiSelect.value;
    const kab = kabupatenSelect.value;
    const kec = this.value;
    const data = dataWilayah[prov][kab][kec];
    outputBox.innerHTML = `<b>Kode Pos:</b> ${data.kodepos} <br> <b>Info:</b> ${data.info}`;
  }
});
