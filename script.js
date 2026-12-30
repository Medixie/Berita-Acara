/* =========================================================
   script.js - Generator Berita Acara
   Dipisahkan dari file HTML awal agar struktur lebih rapi.
========================================================= */

let qLatar, qTujuan, qPenutup, qKejadian, qPembukaBiaya, qPenutupBiaya;

// 🔥 TARO DI SINI (GLOBAL)
function showDraft(){
  document.getElementById("draftPanel").classList.remove("hidden");
}

function hideDraft(){
  document.getElementById("draftPanel").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", function(){

    loadDropdown(); // 🔥 INI WAJIB


  const toolbar = [
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["clean"]
  ];

  qLatar = new Quill("#latar", {
    theme: "snow",
    placeholder: "Isi Latar Belakang...",
    modules: { toolbar }
  });

  qTujuan = new Quill("#tujuan", {
    theme: "snow",
    placeholder: "Isi Maksud & Tujuan...",
    modules: { toolbar }
  });

  qPenutup = new Quill("#penutup", {
    theme: "snow",
    placeholder: "Isi Penutup...",
    modules: { toolbar }
  });

  qKejadian = new Quill("#kejadian", {
    theme: "snow",
    placeholder: "Isi Kronologi / Kejadian...",
    modules: { toolbar }
  });

  qPembukaBiaya = new Quill("#pembukaBiaya", {
  theme: "snow",
  placeholder: "Isi pembuka BA pengajuan biaya...",
  modules: { toolbar }
});

qPenutupBiaya = new Quill("#penutupBiaya", {
  theme: "snow",
  placeholder: "Isi penutup BA pengajuan biaya...",
  modules: { toolbar }
});

});

  let rowToDelete = null;

function hapusRow(btn){
  rowToDelete = btn.closest('tr');
  document.getElementById("confirmBox").style.display = "flex";
}

function confirmYes(){
  if(rowToDelete){
    rowToDelete.remove();

    // rapihin nomor
    let rows = document.querySelectorAll('#materialTable tbody tr');
    rows.forEach((r, i) => {
      r.cells[0].innerText = i + 1;
    });

    showToast("Baris berhasil dihapus!", "#7a0000"); // 🔥 merah gelap
  }

  closeConfirm();
}

function confirmNo(){
  closeConfirm();
}

function closeConfirm(){
  document.getElementById("confirmBox").style.display = "none";
  rowToDelete = null;
}

function getHariTanggalIndo() {
  const hari = [
    "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"
  ];

  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const today = new Date();

  const namaHari = hari[today.getDay()];
  const tanggal = today.getDate();
  const namaBulan = bulan[today.getMonth()];
  const tahun = today.getFullYear();

  return `${namaHari}, ${tanggal} ${namaBulan} ${tahun}`;
}

function getKalimatPembukaBA(jenis) {
  const tanggalIndo = getHariTanggalIndo();

  if (jenis === "material") {
    return `Pada hari ini, ${tanggalIndo}, kami yang bertanda tangan di bawah ini mengajukan permintaan kebutuhan material/barang untuk mendukung kebutuhan pekerjaan di lapangan.`;
  }

  if (jenis === "keterangan") {
    return `Pada hari ini, ${tanggalIndo}, kami yang bertanda tangan di bawah ini menerangkan kondisi pekerjaan sebagai dasar administrasi dan tindak lanjut pekerjaan di lapangan.`;
  }

  if (jenis === "adendum") {
    return `Pada hari ini, ${tanggalIndo}, kami yang bertanda tangan di bawah ini menyampaikan adendum/kendala pekerjaan sebagai dasar penyesuaian dan tindak lanjut pekerjaan di lapangan.`;
  }

  return `Pada hari ini, ${tanggalIndo}, kami yang bertanda tangan di bawah ini membuat berita acara sebagai dasar administrasi dan tindak lanjut pekerjaan.`;
}

function toggleTtd4() {
  const jenis = document.getElementById("jenis").value;
  const useTtd4 = document.getElementById("useTtd4").checked;

  const pihak4Box = document.getElementById("pihak4Box");
  const ttd4Box = document.getElementById("ttd4Box");

  if (pihak4Box) {
    pihak4Box.style.display = useTtd4 ? "flex" : "none";
  }

  if (ttd4Box) {
    ttd4Box.style.display = useTtd4 ? "block" : "none";
  }

  document.getElementById("roleLabel1").innerText = "DIBUAT";

  if (jenis === "biaya") {
    if (useTtd4) {
      document.getElementById("roleLabel2").innerText = "DIVERIFIKASI";
      document.getElementById("roleLabel3").innerText = "DIKETAHUI";
      document.getElementById("roleLabel4").innerText = "DISETUJUI";
    } else {
      document.getElementById("roleLabel2").innerText = "DIVERIFIKASI";
      document.getElementById("roleLabel3").innerText = "DISETUJUI";
    }

    return;
  }

  if (useTtd4) {
    document.getElementById("roleLabel2").innerText = "DIPERIKSA";
    document.getElementById("roleLabel3").innerText = "DIKETAHUI";
    document.getElementById("roleLabel4").innerText = "DISETUJUI";
  } else {
    document.getElementById("roleLabel2").innerText = "DIKETAHUI";
    document.getElementById("roleLabel3").innerText = "DISETUJUI";
  }
}

function renderTtdBox(title, ttdSrc, waktu, nama, jabatan) {
  return `
    <div class="ttd-box">

      <div class="ttd-header">
        <div class="ttd-title">${title}</div>
      </div>

      <div class="ttd-sign-area">
        ${ttdSrc ? `
          <div class="signature">
            <img src="${ttdSrc}" alt="Tanda Tangan">
          </div>
        ` : ``}
      </div>

      <div class="ttd-info">
        <div class="ttd-time">${waktu || ""}</div>
        <div class="nama-ttd">${nama || ""}</div>
        <div class="jabatan-ttd">${jabatan || ""}</div>
      </div>

    </div>
  `;
}

let opnameFiles = [];

function getValue(id, fallback = ""){
  const el = document.getElementById(id);
  return el && el.value.trim() ? el.value.trim() : fallback;
}

function getTanggalOpname(){
  const input = document.getElementById("tanggalOpname");

  let d = input && input.value ? new Date(input.value + "T00:00:00") : new Date();

  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();

  return {
    display: `${hari[d.getDay()]}, ${d.getDate()} ${bulan[d.getMonth()]} ${yyyy}`,
    angka: `${dd}-${mm}-${yyyy}`
  };
}

function getRunningNumberOpname(){
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  const key = `ba_opname_${year}_${month}`;

  let num = localStorage.getItem(key);
  num = num ? parseInt(num) + 1 : 1;

  localStorage.setItem(key, num);

  return String(num).padStart(3, "0");
}

function getNomorOpname(){
  const nomorInput = document.getElementById("nomorOpname");

  if (nomorInput && nomorInput.value.trim()) {
    return nomorInput.value.trim();
  }

  const now = new Date();
  const kode = getValue("kodeOpname", "BAO/TL/RSP/CRB");
  const nomorUrut = getRunningNumberOpname();

  const nomor = `${nomorUrut}/${kode}/${toRoman(now.getMonth() + 1)}/${now.getFullYear()}`;

  if (nomorInput) {
    nomorInput.value = nomor;
  }

  return nomor;
}

function resetNomorOpnameBulanIni(){
  const now = new Date();
  const key = `ba_opname_${now.getFullYear()}_${now.getMonth() + 1}`;

  localStorage.removeItem(key);

  const nomorInput = document.getElementById("nomorOpname");
  if (nomorInput) nomorInput.value = "";

  showToast("Nomor BA Opname bulan ini berhasil direset.", "warning");
}

function getOpnameImg(id){
  const el = document.getElementById(id);
  if (!el || !el.files || !el.files[0]) return "";
  return URL.createObjectURL(el.files[0]);
}

function renderOpnameTtdBox(title, ttdSrc, nama, jabatan) {

  // tanggal & jam saat BA dibuat
  const waktu = getTanggalJamIndo();

  return `
    <div class="opname-ttd-box">

      <div class="opname-ttd-title">
        ${title}
      </div>

      <!-- SLOT TTD SELALU ADA -->
      <div class="opname-ttd-signature">
        ${
          ttdSrc
            ? `
              <img
                src="${ttdSrc}"
                alt="Tanda Tangan"
              >
            `
            : ``
        }
      </div>

      <!-- TANGGAL / JAM -->
      <div class="opname-ttd-time">
        ${waktu}
      </div>

      <!-- NAMA -->
      <div class="opname-ttd-name">
        ${nama || ""}
      </div>

      <!-- JABATAN -->
      <div class="opname-ttd-jabatan">
        ${jabatan || ""}
      </div>

    </div>
  `;
}

function dragOpnameOver(event, el){
  event.preventDefault();
  el.classList.add("dragover");
}

function dragOpnameLeave(el){
  el.classList.remove("dragover");
}

function dropOpnameFiles(event, el){
  event.preventDefault();
  el.classList.remove("dragover");

  const files = Array.from(event.dataTransfer.files);
  tambahOpnameFiles(files);
}

function handleOpnameInputFiles(event){
  const files = Array.from(event.target.files);
  tambahOpnameFiles(files);

  event.target.value = "";
}

function tambahOpnameFiles(files){
  const imageFiles = files.filter(file => file.type.startsWith("image/"));

  opnameFiles = opnameFiles.concat(imageFiles);

  renderOpnamePreview();
}

function renderOpnamePreview(){
  const preview = document.getElementById("previewOpnameLampiran");
  if (!preview) return;

  preview.innerHTML = "";

  if (opnameFiles.length === 0) {
    preview.innerHTML = `
      <div class="opname-preview-empty">
        Belum ada foto lampiran opname
      </div>
    `;
    return;
  }

  opnameFiles.forEach((file, index) => {
    const url = URL.createObjectURL(file);

    preview.innerHTML += `
      <div class="opname-preview-item">
        <img src="${url}">
        <span>Foto ${index + 1}</span>
        <button type="button" onclick="hapusOpnameFile(${index})">×</button>
      </div>
    `;
  });
}

function hapusOpnameFile(index){
  opnameFiles.splice(index, 1);
  renderOpnamePreview();
}

function buildOpnameLampiranPages(kop, foot){
  if (!opnameFiles || opnameFiles.length === 0) return "";

  const perPage = 6;
  let html = "";

  for (let start = 0; start < opnameFiles.length; start += perPage) {
    const chunk = opnameFiles.slice(start, start + perPage);

    let fotoHTML = "";

    chunk.forEach((file, index) => {
      const url = URL.createObjectURL(file);
      const no = start + index + 1;

      fotoHTML += `
        <div class="opname-lampiran-item">
          <img src="${url}">
          <div class="opname-lampiran-caption">Foto ${no}</div>
        </div>
      `;
    });

    html += `
      <div class="page page-opname-lampiran">
        ${kop()}

        <h4 class="opname-lampiran-title">LAMPIRAN BERITA ACARA OPNAME LAPANGAN</h4>
        <div class="opname-lampiran-subtitle">
          Evidence Foto ${start + 1} - ${start + chunk.length}
        </div>

        <div class="opname-lampiran-grid">
          ${fotoHTML}
        </div>

        ${foot()}
      </div>
    `;
  }

  return html;
}

function getNamaFromDropdown(selectId, fallback = "-"){
  const select = document.getElementById(selectId);

  if (!select || select.value === "") {
    return fallback;
  }

  const index = select.value;

  if (!dataOrang[index]) {
    return fallback;
  }

  return dataOrang[index].nama || fallback;
}

function buildOpnamePages(kop, foot){
  const nomor = getNomorOpname();
  const tanggal = getTanggalOpname();

const namaPihak1 = getNamaFromDropdown("namaPihak1OpnameSelect", "-");
const jabatanPihak1 = getValue("jabatanPihak1Opname", "-");

const namaPihak2 = getNamaFromDropdown("namaPihak2OpnameSelect", "-");
const jabatanPihak2 = getValue("jabatanPihak2Opname", "-");
const perusahaanPihak2 = getValue("perusahaanPihak2Opname", "Raja Sukses Propertindo");

const pekerjaan = getValue("pekerjaanOpname", "-");
const blok = getValue("blokOpname", "-");
const waktuPelaksanaan = getValue("waktuPelaksanaanOpname", tanggal.display);
const jumlah = getValue("jumlahOpname", "-");
const progress = getValue("progressOpname", "100%");

const namaDiperiksa = getNamaFromDropdown("namaDiperiksaOpnameSelect", "-");
const jabatanDiperiksa = getValue("jabatanDiperiksaOpname", "-");

const namaDiketahui = getNamaFromDropdown("namaDiketahuiOpnameSelect", "-");
const jabatanDiketahui = getValue("jabatanDiketahuiOpname", "-");

  const ttd1 = getOpnameImg("ttdOpname1");
  const ttd2 = getOpnameImg("ttdOpname2");
  const ttd3 = getOpnameImg("ttdOpname3");
  const ttd4 = getOpnameImg("ttdOpname4");

  const page1 = `
    <div class="page page-opname">
      ${kop()}

      <h4 class="opname-title">BERITA ACARA OPNAME LAPANGAN</h4>
      <div class="opname-nomor">No. ${nomor}</div>

      <div class="opname-body">

        <p>
          Pada hari ini ${tanggal.display} (${tanggal.angka}), kami yang bertanda tangan di bawah ini:
        </p>

        <div class="opname-party">
          <div>Nama</div><div>:</div><div>${namaPihak1}</div>
          <div>Jabatan</div><div>:</div><div>${jabatanPihak1}</div>
        </div>

        <p>
          Dalam hal ini bertindak melaksanakan jabatan tersebut untuk dan atas nama ${jabatanPihak1},
          selanjutnya disebut sebagai <b>PIHAK PERTAMA</b>.
        </p>

        <div class="opname-party">
          <div>Nama</div><div>:</div><div>${namaPihak2}</div>
          <div>Jabatan</div><div>:</div><div>${jabatanPihak2}</div>
          <div>Perusahaan</div><div>:</div><div>${perusahaanPihak2}</div>
        </div>

        <p>
          Dalam hal ini bertindak melaksanakan jabatan tersebut untuk dan atas nama ${perusahaanPihak2},
          selanjutnya disebut sebagai <b>PIHAK KEDUA</b>.
        </p>

        <p>
          Dengan ini <b>PIHAK PERTAMA</b> dan <b>PIHAK KEDUA</b> menyatakan sebagai berikut:
        </p>

        <ol class="opname-list">
          <li>
            <p><b>PIHAK PERTAMA</b> telah melaksanakan pekerjaan:</p>

            <div class="opname-detail">
              <div>Nama Pekerjaan</div><div>:</div><div>${pekerjaan}</div>
              <div>Blok</div><div>:</div><div>${blok}</div>
              <div>Waktu Pelaksanaan</div><div>:</div><div>${waktuPelaksanaan}</div>
              <div>Jumlah</div><div>:</div><div>${jumlah}</div>
            </div>
          </li>

          <li>
            <p>
              <b>PIHAK KEDUA</b> menyatakan menyetujui semua pekerjaan tersebut telah mencapai
              <b>Progress ${progress}</b> sesuai yang disyaratkan.
            </p>
          </li>
        </ol>

        <p>
          Demikian Berita Acara Serah Terima ini dibuat untuk dapat dipergunakan sebagaimana mestinya.
        </p>

        <div class="opname-ttd-container">
          ${renderOpnameTtdBox("PIHAK PERTAMA", ttd1, namaPihak1, jabatanPihak1)}
          ${renderOpnameTtdBox("PIHAK KEDUA", ttd2, namaPihak2, jabatanPihak2)}
          ${renderOpnameTtdBox("DIPERIKSA", ttd3, namaDiperiksa, jabatanDiperiksa)}
          ${renderOpnameTtdBox("DIKETAHUI", ttd4, namaDiketahui, jabatanDiketahui)}
        </div>

      </div>

      ${foot()}
    </div>
  `;

  return page1 + buildOpnameLampiranPages(kop, foot);
}

  function generate(){
  let loading = document.getElementById("loadingOverlay");
  loading.style.display = "flex";

  setTimeout(()=>{
    document.getElementById('output').innerHTML = page1 + page2;
    loading.style.display = "none";
    scrollToPreview();
  }, 500);
}

function fitFirstPage() {
  const page = document.getElementById("pageSurat");
  if (!page) return;

  page.classList.remove("fit-tight", "fit-very-tight");

  const maxHeight = page.clientHeight;
  const realHeight = page.scrollHeight;

  if (realHeight > maxHeight) {
    page.classList.add("fit-tight");
  }

  setTimeout(() => {
    if (page.scrollHeight > page.clientHeight) {
      page.classList.add("fit-very-tight");
    }
  }, 50);
}

function getTanggalJamIndo(){
  let now = new Date();

  let tgl = String(now.getDate()).padStart(2,'0');
  let bln = String(now.getMonth()+1).padStart(2,'0');
  let thn = now.getFullYear();

  let jam = String(now.getHours()).padStart(2,'0');
  let menit = String(now.getMinutes()).padStart(2,'0');
  let detik = String(now.getSeconds()).padStart(2,'0');

  return `${tgl}-${bln}-${thn} ${jam}:${menit}:${detik}`;
}

/* =========================================================
   MULTI DRAFT BA
   Draft tidak saling menimpa
========================================================= */

const BA_DRAFT_KEY = "baDrafts";
let activeDraftId = null;
const DRAFT_TABLE = "DRAFTS";
const DRAFT_MIGRATION_KEY = "baDraftSheetsMigratedV1";


/* =========================================================
   GET SEMUA DRAFT
========================================================= */

function getAllDrafts() {

  try {

    const data = JSON.parse(
      localStorage.getItem(BA_DRAFT_KEY)
    );

    return Array.isArray(data) ? data : [];

  } catch (error) {

    console.error("Gagal membaca draft:", error);

    return [];

  }

}


/* =========================================================
   SIMPAN SEMUA DRAFT
========================================================= */

function setAllDrafts(drafts) {

  localStorage.setItem(
    BA_DRAFT_KEY,
    JSON.stringify(drafts)
  );

}

/* =========================================================
   DRAFT DATABASE — GOOGLE SHEETS
========================================================= */


/* =========================
   PARSE JSON AMAN
========================= */

function parseDraftJSON(value, fallback = {}) {

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return fallback;
  }

  if (typeof value === "object") {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }

}


/* =========================
   NORMALISASI DATA DRAFT
========================= */

function normalizeDraftRecord(item) {

  if (!item) return null;

  return {

    id:
      item.id || "",

    jenis:
      item.jenis || "",

    judul:
      item.judul || "",

    createdAt:
      item.createdAt || "",

    updatedAt:
      item.updatedAt || "",

    createdBy:
      parseDraftJSON(
        item.createdBy,
        {}
      ),

    data:
      parseDraftJSON(
        item.data,
        {}
      )

  };

}


/* =========================
   GET DRAFT DARI DATABASE
========================= */

async function fetchDraftsFromAPI() {

  const response = await fetch(
    DATABASE_API_URL +
    "?table=" +
    encodeURIComponent(DRAFT_TABLE),
    {
      method: "GET",
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error(
      "Gagal mengambil Draft dari database."
    );
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
      "Database Draft gagal dibaca."
    );
  }

  const rows = Array.isArray(result.data)
    ? result.data
    : [];

  return rows
    .map(normalizeDraftRecord)
    .filter(Boolean);

}


/* =========================
   POST DRAFT KE DATABASE
========================= */

async function sendDraftRequest(payload) {

  const response = await fetch(
    DATABASE_API_URL,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "text/plain;charset=utf-8"
      },

      body:
        JSON.stringify(payload)
    }
  );

  if (!response.ok) {

    throw new Error(
      "Gagal terhubung ke database Draft."
    );

  }

  const result =
    await response.json();

  if (!result.success) {

    throw new Error(
      result.message ||
      "Operasi Draft gagal."
    );

  }

  return result;

}


/* =========================
   LOAD DATABASE → CACHE
========================= */

async function loadDraftDatabase(
  showLoading = true
) {

  try {

    const drafts =
      await fetchDraftsFromAPI();


    /*
       Urutkan terbaru di atas
    */

    drafts.sort((a, b) => {

      const dateA =
        new Date(
          a.updatedAt ||
          a.createdAt ||
          0
        );

      const dateB =
        new Date(
          b.updatedAt ||
          b.createdAt ||
          0
        );

      return dateB - dateA;

    });


    /*
       Google Sheets
       menjadi sumber data utama.

       localStorage hanya cache.
    */

    setAllDrafts(drafts);


    if (
      typeof renderDraftList ===
      "function"
    ) {

      renderDraftList();

    }


    if (
      typeof updateDraftStatus ===
      "function"
    ) {

      updateDraftStatus();

    }


    if (
      typeof updateDashboardStats ===
      "function"
    ) {

      updateDashboardStats();

    }


    return drafts;

  } catch (error) {

    console.error(
      "Gagal load Draft database:",
      error
    );


    /*
       Kalau internet/API bermasalah,
       gunakan cache terakhir.
    */

    if (showLoading) {

      showToast(
        "Database Draft tidak dapat diakses. Menampilkan cache terakhir.",
        "warning"
      );

    }


    const cached =
      getAllDrafts();


    if (
      typeof renderDraftList ===
      "function"
    ) {

      renderDraftList();

    }


    return cached;

  }

}

/* =========================================================
   MIGRASI DRAFT LOCALSTORAGE → GOOGLE SHEETS
   HANYA SEKALI
========================================================= */

async function migrateLocalDraftsToDatabaseOnce() {

  if (
    localStorage.getItem(
      DRAFT_MIGRATION_KEY
    ) === "1"
  ) {

    return;

  }


  /*
     Ambil draft lokal SEBELUM
     database menimpa cache.
  */

  const localDrafts =
    getAllDrafts();


  try {

    const remoteDrafts =
      await fetchDraftsFromAPI();


    const remoteIds =
      new Set(
        remoteDrafts.map(
          item => String(item.id)
        )
      );


    /*
       Upload draft lokal
       yang belum ada di Sheets.
    */

    for (
      const draft of localDrafts
    ) {

      if (
        !draft ||
        !draft.id ||
        remoteIds.has(
          String(draft.id)
        )
      ) {

        continue;

      }


      await sendDraftRequest({

        action: "create",

        table: DRAFT_TABLE,

        data: {

          id:
            draft.id,

          jenis:
            draft.jenis || "",

          judul:
            draft.judul || "",

          status:
            "draft",

          createdAt:
            draft.createdAt ||
            new Date().toISOString(),

          updatedAt:
            draft.updatedAt ||
            new Date().toISOString(),

          createdBy:
            draft.createdBy || {},

          data:
            draft.data || {}

        }

      });


      remoteIds.add(
        String(draft.id)
      );

    }


    localStorage.setItem(
      DRAFT_MIGRATION_KEY,
      "1"
    );


    console.log(
      "Migrasi Draft ke Google Sheets selesai."
    );


    await loadDraftDatabase(false);


  } catch (error) {

    /*
       Jangan tandai migrasi selesai
       kalau database gagal.
       Supaya bisa dicoba lagi.
    */

    console.error(
      "Migrasi Draft gagal:",
      error
    );

  }

}


/* =========================================================
   BUAT ID DRAFT
========================================================= */

function createDraftId() {

  return (
    "DRAFT-" +
    Date.now() +
    "-" +
    Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()
  );

}


/* =========================================================
   NAMA JENIS BA
========================================================= */

function getNamaJenisBA(jenis) {

  const nama = {

    material: "BA Pengajuan Material",

    keterangan: "BA Keterangan Pekerjaan",

    adendum: "BA Adendum",

    biaya: "BA Pengajuan Biaya",

    lembur: "BA Lembur Pekerjaan",

    urugan: "BA Urugan",

    opname: "BA Opname Lapangan",

    form_opname: "Form Opname Housing",

    form_retensi: "Form Retensi Opname Housing",

    form_infra: "Form Opname Infra"

  };

  return Object.prototype.hasOwnProperty.call(nama, jenis)
    ? nama[jenis]
    : "Berita Acara";

}




/* =========================================================
   AMBIL DATA FORM
========================================================= */
function getDraftValue(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

function setDraftValue(id, value) {
  const el = document.getElementById(id);

  if (!el) return;

  el.value = value ?? "";

  // khusus select/select2
  if (el.tagName === "SELECT" && typeof $ !== "undefined") {
    $("#" + id).val(value ?? "").trigger("change");
  }
}


function collectDraftData() {

  const getElValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : "";
  };

const getSelectValue = (id) => {

  const el =
    document.getElementById(id);

  if (!el) {
    return "";
  }


  /* =========================
     PRIORITAS SELECT2
  ========================= */

  if (
    typeof $ !== "undefined" &&
    $("#" + id).length
  ) {

    const jqueryValue =
      $("#" + id).val();

    if (
      jqueryValue !== undefined &&
      jqueryValue !== null &&
      String(jqueryValue).trim() !== ""
    ) {

      return jqueryValue;

    }

  }


  /* =========================
     SELECT NORMAL
  ========================= */

  if (
    el.value !== undefined &&
    el.value !== null &&
    String(el.value).trim() !== ""
  ) {

    return el.value;

  }


  /* =========================
     FALLBACK OPTION TERPILIH
  ========================= */

  if (
    el.selectedOptions &&
    el.selectedOptions.length
  ) {

    const option =
      el.selectedOptions[0];

    return (
      option.value ||
      option.textContent ||
      ""
    ).trim();

  }


  return "";

};

  const jenisElement =
    document.getElementById("jenis");

  const useTtd4Element =
    document.getElementById("useTtd4");


  const data = {

    jenis:
      jenisElement
        ? jenisElement.value
        : "",

    useTtd4:
      useTtd4Element
        ? useTtd4Element.checked
        : false,


    /* =========================
       PENANDATANGAN UMUM
    ========================= */

    nama1:
      $("#nama1").length
        ? $("#nama1").val()
        : "",

    nama2:
      $("#nama2").length
        ? $("#nama2").val()
        : "",

    nama3:
      $("#nama3").length
        ? $("#nama3").val()
        : "",

    nama4:
      $("#nama4").length
        ? $("#nama4").val()
        : "",


    /* =========================
       EDITOR
    ========================= */

    latar:
      typeof qLatar !== "undefined" && qLatar
        ? qLatar.root.innerHTML
        : "",

    tujuan:
      typeof qTujuan !== "undefined" && qTujuan
        ? qTujuan.root.innerHTML
        : "",

    kejadian:
      typeof qKejadian !== "undefined" && qKejadian
        ? qKejadian.root.innerHTML
        : "",

    penutup:
      typeof qPenutup !== "undefined" && qPenutup
        ? qPenutup.root.innerHTML
        : "",


    /* =========================
       TABEL MATERIAL
    ========================= */

    materialRows:
      typeof getMaterialRowsData === "function"
        ? getMaterialRowsData()
        : [],


    /* =========================
       BA OPNAME
    ========================= */

    opname: {

      nomor:
        getElValue("nomorOpname"),

      kode:
        getElValue("kodeNomorOpname"),

      tanggal:
        getElValue("tanggalOpname"),


      /* PIHAK PERTAMA */

      pihak1:
        getSelectValue(
          "namaPihak1OpnameSelect"
        ),

      jabatanPihak1:
        getElValue(
          "jabatanPihak1Opname"
        ),


      /* PIHAK KEDUA */

      pihak2:
        getSelectValue(
          "namaPihak2OpnameSelect"
        ),

      jabatanPihak2:
        getElValue(
          "jabatanPihak2Opname"
        ),

      perusahaanPihak2:
        getElValue(
          "perusahaanPihak2Opname"
        ),


      /* DETAIL PEKERJAAN */

      pekerjaan:
        getElValue(
          "pekerjaanOpname"
        ),

      blok:
        getElValue(
          "blokOpname"
        ),

      waktuPelaksanaan:
        getElValue(
          "waktuPelaksanaanOpname"
        ),

      jumlah:
        getElValue(
          "jumlahOpname"
        ),

      progress:
        getElValue(
          "progressOpname"
        ),


      /* DIPERIKSA */

      diperiksa:
        getSelectValue(
          "namaDiperiksaOpnameSelect"
        ),

      jabatanDiperiksa:
        getElValue(
          "jabatanDiperiksaOpname"
        ),


      /* DIKETAHUI */

      diketahui:
        getSelectValue(
          "namaDiketahuiOpnameSelect"
        ),

      jabatanDiketahui:
        getElValue(
          "jabatanDiketahuiOpname"
        )

    }

  };

  data.nomorBA = nomorBAAktif;

  data.nomorBiaya = getValue("nomorBiaya");

  data.nomorUrugan = getValue("nomorUrugan");


  return data;

}

function restoreMaterialDraft(rows) {
  const tbody = document.querySelector("#materialTable tbody");

  if (!tbody) return;

  tbody.innerHTML = "";

  if (!Array.isArray(rows) || rows.length === 0) {
    return;
  }

  rows.forEach((item, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>

      <td>
        <input
          class="form-control"
          value="${escapeDraftValue(item.nama)}"
        >
      </td>

      <td>
        <input
          class="form-control"
          value="${escapeDraftValue(item.spesifikasi)}"
        >
      </td>

      <td>
        <input
          class="form-control"
          value="${escapeDraftValue(item.qty)}"
        >
      </td>

      <td>
        <input
          class="form-control"
          value="${escapeDraftValue(item.satuan)}"
        >
      </td>

      <td style="text-align:center;">
        <button
          type="button"
          onclick="hapusRow(this)"
          class="btn btn-sm btn-danger"
        >
          ✕
        </button>
      </td>
    `;

    tbody.appendChild(row);
  });
}


function escapeDraftValue(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function restoreOpnameDraft(opname) {

  if (!opname) return;


  /* =========================
     PIHAK PERTAMA
  ========================= */

  setDraftValue(
    "namaPihak1OpnameSelect",
    opname.pihak1
  );

  setDraftValue(
    "jabatanPihak1Opname",
    opname.jabatanPihak1
  );


  /* =========================
     PIHAK KEDUA
  ========================= */

  setDraftValue(
    "namaPihak2OpnameSelect",
    opname.pihak2
  );

  setDraftValue(
    "jabatanPihak2Opname",
    opname.jabatanPihak2
  );

  setDraftValue(
    "perusahaanPihak2Opname",
    opname.perusahaanPihak2
  );


  /* =========================
     DETAIL PEKERJAAN
  ========================= */

  setDraftValue(
    "pekerjaanOpname",
    opname.pekerjaan
  );

  setDraftValue(
    "blokOpname",
    opname.blok
  );

  setDraftValue(
    "waktuPelaksanaanOpname",
    opname.waktuPelaksanaan
  );

  setDraftValue(
    "jumlahOpname",
    opname.jumlah
  );

  setDraftValue(
    "progressOpname",
    opname.progress
  );


  /* =========================
     DIPERIKSA
  ========================= */

  setDraftValue(
    "namaDiperiksaOpnameSelect",
    opname.diperiksa
  );

  setDraftValue(
    "jabatanDiperiksaOpname",
    opname.jabatanDiperiksa
  );


  /* =========================
     DIKETAHUI
  ========================= */

  setDraftValue(
    "namaDiketahuiOpnameSelect",
    opname.diketahui
  );

  setDraftValue(
    "jabatanDiketahuiOpname",
    opname.jabatanDiketahui
  );

}


/* =========================================================
   SAVE DRAFT
========================================================= */

/* =========================================================
   SAVE DRAFT
   GOOGLE SHEETS + LOCAL CACHE
========================================================= */

async function saveDraft() {

  if (getValue("jenis") === "lembur") {

  alert("Penyimpanan draft BA Lembur belum diaktifkan.");

  return;

}

  const data =
    collectDraftData();


  if (!data.jenis) {

    showToast(
      "Pilih jenis BA terlebih dahulu.",
      "warning"
    );

    return;
  }


  /* =========================
     LOADING SIMPAN DRAFT
  ========================= */

  showGlobalLoading(
    "Menyimpan draft..."
  );


  const now =
    new Date().toISOString();


  const currentUser =
    getCurrentBAUser();


  try {

    /* =====================================================
       UPDATE DRAFT YANG SEDANG DIEDIT
    ===================================================== */

    if (activeDraftId) {

      const drafts =
        getAllDrafts();


      const existingDraft =
        drafts.find(
          item =>
            item.id === activeDraftId
        );


      if (existingDraft) {

        const updatedDraft = {

          ...existingDraft,

          jenis:
            data.jenis,

          judul:
            getNamaJenisBA(
              data.jenis
            ),

          updatedAt:
            now,

          data:
            data

        };


        /* =========================
           UPDATE KE GOOGLE SHEETS
        ========================= */

        await sendDraftRequest({

          action:
            "update",

          table:
            DRAFT_TABLE,

          id:
            activeDraftId,

          data: {

            jenis:
              updatedDraft.jenis,

            judul:
              updatedDraft.judul,

            status:
              "draft",

            updatedAt:
              updatedDraft.updatedAt,

            createdBy:
              updatedDraft.createdBy ||
              {
                id:
                  currentUser.id,

                nama:
                  currentUser.nama,

                username:
                  currentUser.username,

                department:
                  currentUser.department
              },

            data:
              updatedDraft.data

          }

        });


        /* =========================
           REFRESH CACHE DARI SERVER
        ========================= */

        await loadDraftDatabase(false);


        /* =========================
           REFRESH TAMPILAN
        ========================= */

        if (
          typeof updateDraftStatus ===
          "function"
        ) {
          updateDraftStatus();
        }


        if (
          typeof updateDashboardStats ===
          "function"
        ) {
          updateDashboardStats();
        }


        if (
          typeof renderDraftList ===
          "function"
        ) {
          renderDraftList();
        }

        logActivityBA(
          "DRAFT_UPDATE",
          "Draft BA berhasil diperbarui.",
          existingDraft.id
        );


        showToast(
          "Draft berhasil diperbarui!",
          "success"
        );


        return;

      }

    }


    /* =====================================================
       DRAFT BARU
    ===================================================== */

    const id =
      createDraftId();


    const draftBaru = {

      id:
        id,

      createdBy: {

        id:
          currentUser.id,

        nama:
          currentUser.nama,

        username:
          currentUser.username,

        department:
          currentUser.department

      },

      jenis:
        data.jenis,

      judul:
        getNamaJenisBA(
          data.jenis
        ),

      createdAt:
        now,

      updatedAt:
        now,

      data:
        data

    };


    /* =========================
       SIMPAN KE GOOGLE SHEETS
    ========================= */

    await sendDraftRequest({

      action:
        "create",

      table:
        DRAFT_TABLE,

      data: {

        id:
          draftBaru.id,

        jenis:
          draftBaru.jenis,

        judul:
          draftBaru.judul,

        status:
          "draft",

        createdAt:
          draftBaru.createdAt,

        updatedAt:
          draftBaru.updatedAt,

        createdBy:
          draftBaru.createdBy,

        data:
          draftBaru.data

      }

    });


    /* =========================
       SET DRAFT AKTIF
    ========================= */

    activeDraftId =
      id;


    /* =========================
       REFRESH DATABASE → CACHE
    ========================= */

    await loadDraftDatabase(false);


    /* =========================
       REFRESH TAMPILAN
    ========================= */

    if (
      typeof updateDraftStatus ===
      "function"
    ) {
      updateDraftStatus();
    }


    if (
      typeof updateDashboardStats ===
      "function"
    ) {
      updateDashboardStats();
    }


    if (
      typeof renderDraftList ===
      "function"
    ) {
      renderDraftList();
    }

    logActivityBA(
      "DRAFT_CREATE",
      "Draft BA berhasil dibuat.",
      id
    );


    showToast(
      "Draft baru berhasil disimpan!",
      "success"
    );


  } catch (error) {

    console.error(
      "Gagal menyimpan Draft:",
      error
    );


    showToast(
      "Draft gagal disimpan ke database.",
      "error"
    );


  } finally {

    /* =====================================================
       LOADING SELALU DITUTUP
       BERHASIL / GAGAL / UPDATE
    ===================================================== */

    hideGlobalLoading();

  }

}


/* =========================================================
   LOAD / EDIT DRAFT
========================================================= */

function escapeDraftValue(value) {

  return String(
    value ?? ""
  )
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

}

function loadDraft(id) { baFormDirty = true;

  const drafts = getAllDrafts();

  const draft = drafts.find(item => item.id === id);

  if (!draft) {
    showToast("Draft tidak ditemukan!", "error");
    return;
  }

  const data = draft.data || {};

  nomorBAAktif = data.nomorBA || "";

  nomorBAArsipLama =
    id === "__RIWAYAT_PREVIEW__";

  setDraftValue(
    "nomorBiaya",
    data.nomorBiaya || ""
  );

  setDraftValue(
    "nomorUrugan",
    data.nomorUrugan || ""
  );

  // tandai bahwa kita sedang edit draft ini
  activeDraftId = draft.id;


  // ==========================================
  // 1. RESTORE JENIS BA
  // ==========================================

  const jenis = data.jenis || "";

  const jenisHidden =
    document.getElementById("jenis");

  if (jenisHidden) {
    jenisHidden.value = jenis;
  }


  const jenisSelect =
    document.getElementById("jenisSelect");

  if (jenisSelect) {
    jenisSelect.value = jenis;
  }


  if (typeof setJenisDropdown === "function") {
    setJenisDropdown(jenis);
  }

  if (isValidSidebarBAType(jenis)) {

  lockSidebarBAType(jenis);

}

  if (typeof toggleJenis === "function") {
    toggleJenis();
  }


  // ==========================================
  // 2. RESTORE TTD STANDAR
  // ==========================================

  const useTtd4 =
    document.getElementById("useTtd4");

  if (useTtd4) {
    useTtd4.checked = !!data.useTtd4;
  }

  if (typeof toggleTtd4 === "function") {
    toggleTtd4();
  }


  // ==========================================
  // 3. RESTORE PIHAK BA STANDAR
  // ==========================================

  if ($("#nama1").length) {
    $("#nama1")
      .val(data.nama1 || "")
      .trigger("change");
  }

  if ($("#nama2").length) {
    $("#nama2")
      .val(data.nama2 || "")
      .trigger("change");
  }

  if ($("#nama3").length) {
    $("#nama3")
      .val(data.nama3 || "")
      .trigger("change");
  }

  if ($("#nama4").length) {
    $("#nama4")
      .val(data.nama4 || "")
      .trigger("change");
  }


  // ==========================================
  // 4. RESTORE EDITOR
  // ==========================================

  if (
    typeof qLatar !== "undefined" &&
    qLatar
  ) {
    qLatar.root.innerHTML =
      data.latar || "";
  }

  if (
    typeof qTujuan !== "undefined" &&
    qTujuan
  ) {
    qTujuan.root.innerHTML =
      data.tujuan || "";
  }

  if (
    typeof qKejadian !== "undefined" &&
    qKejadian
  ) {
    qKejadian.root.innerHTML =
      data.kejadian || "";
  }

  if (
    typeof qPenutup !== "undefined" &&
    qPenutup
  ) {
    qPenutup.root.innerHTML =
      data.penutup || "";
  }

    /* =====================================================
     RESTORE TABEL MATERIAL
  ===================================================== */

  if (
    Array.isArray(data.materialRows)
  ) {

    const tbody =
      document.querySelector(
        "#materialTable tbody"
      );


    if (tbody) {

      tbody.innerHTML = "";


      data.materialRows.forEach(
        (item, index) => {

          const row =
            document.createElement("tr");


          row.innerHTML = `
            <td>
              ${index + 1}
            </td>

            <td>
              <input
                type="text"
                class="form-control"
                value="${escapeDraftValue(item.nama)}"
              >
            </td>

            <td>
              <input
                type="text"
                class="form-control"
                value="${escapeDraftValue(item.spesifikasi)}"
              >
            </td>

            <td>
              <input
                type="text"
                class="form-control"
                value="${escapeDraftValue(item.qty)}"
              >
            </td>

            <td>
              <input
                type="text"
                class="form-control"
                value="${escapeDraftValue(item.satuan)}"
              >
            </td>
          `;


          tbody.appendChild(row);

        }
      );

    }

  }


  /* =====================================================
     RESTORE BA OPNAME
  ===================================================== */

  const opname =
    data.opname || {};


  function restoreInput(id, value) {

    const el =
      document.getElementById(id);

    if (el) {
      el.value =
        value !== undefined &&
        value !== null
          ? value
          : "";
    }

  }


  function restoreSelect(id, value) {

  const el =
    document.getElementById(id);


  if (!el) {
    return;
  }


  const safeValue =
    value !== undefined &&
    value !== null
      ? String(value)
      : "";


  /* =========================
     CEK OPTION
  ========================= */

  let optionExists =
    Array.from(
      el.options || []
    ).some(
      option =>
        String(option.value) ===
        safeValue
    );


  /*
    Jika value dari Riwayat belum
    terdapat pada option select,
    buat option temporary.
  */

  if (
    safeValue &&
    !optionExists
  ) {

    const newOption =
      new Option(
        safeValue,
        safeValue,
        true,
        true
      );


    el.add(
      newOption
    );

  }


  /* =========================
     SET VALUE NORMAL
  ========================= */

  el.value =
    safeValue;


  /* =========================
     SYNC SELECT2
  ========================= */

  if (
    typeof $ !== "undefined" &&
    $("#" + id).length
  ) {

    $("#" + id)
      .val(safeValue)
      .trigger("change");

  }

}


  restoreInput(
    "nomorOpname",
    opname.nomor
  );

  restoreInput(
    "kodeNomorOpname",
    opname.kode
  );

  restoreInput(
    "tanggalOpname",
    opname.tanggal
  );


  /* PIHAK PERTAMA */

  restoreSelect(
    "namaPihak1OpnameSelect",
    opname.pihak1
  );

  restoreInput(
    "jabatanPihak1Opname",
    opname.jabatanPihak1
  );


  /* PIHAK KEDUA */

  restoreSelect(
    "namaPihak2OpnameSelect",
    opname.pihak2
  );

  restoreInput(
    "jabatanPihak2Opname",
    opname.jabatanPihak2
  );

  restoreInput(
    "perusahaanPihak2Opname",
    opname.perusahaanPihak2
  );


  /* DETAIL PEKERJAAN */

  restoreInput(
    "pekerjaanOpname",
    opname.pekerjaan
  );

  restoreInput(
    "blokOpname",
    opname.blok
  );

  restoreInput(
    "waktuPelaksanaanOpname",
    opname.waktuPelaksanaan
  );

  restoreInput(
    "jumlahOpname",
    opname.jumlah
  );

  restoreInput(
    "progressOpname",
    opname.progress
  );


  /* DIPERIKSA */

  restoreSelect(
    "namaDiperiksaOpnameSelect",
    opname.diperiksa
  );

  restoreInput(
    "jabatanDiperiksaOpname",
    opname.jabatanDiperiksa
  );


  /* DIKETAHUI */

  restoreSelect(
    "namaDiketahuiOpnameSelect",
    opname.diketahui
  );

  restoreInput(
    "jabatanDiketahuiOpname",
    opname.jabatanDiketahui
  );


  /* =====================================================
     REFRESH PREVIEW SETELAH SEMUA DATA MASUK
  ===================================================== */

  setTimeout(() => {

    if (
      typeof generate === "function"
    ) {
      generate();
    }

  }, 150);


  // ==========================================
  // 5. RESTORE BA MATERIAL
  // ==========================================

  if (jenis === "material") {
    restoreMaterialDraft(
      data.materialRows || []
    );
  }


  // ==========================================
  // 6. RESTORE BA OPNAME
  // ==========================================

  if (jenis === "opname") {
    restoreOpnameDraft(
      data.opname || {}
    );
  }

  /* =========================================================
   FORM OPNAME BARU
========================================================= */

if (isJenisFormOpname(jenis)) {
  const pageFormOpname =
    buildFormOpnamePages(
      kop,
      foot
    );

  document
    .getElementById("output")
    .innerHTML =
      pageFormOpname;


  requestAnimationFrame(
    () => {

      if (
        typeof applyPreviewZoom ===
        "function"
      ) {

        applyPreviewZoom();

      }

    }
  );


  scrollToPreview();

  return;

}


  // ==========================================
  // 7. BUKA HALAMAN EDIT
  // ==========================================

  if (typeof openPage === "function") {
    openPage("buatBA");
  }

  if (typeof showBAStep === "function") {
    showBAStep(1);
  }

  if (typeof syncStepByJenis === "function") {
    syncStepByJenis();
  }


  // ==========================================
  // 8. GENERATE PREVIEW OTOMATIS
  // ==========================================

  setTimeout(() => {

    if (typeof generate === "function") {
      generate();
    }

    if (typeof updateDraftStatus === "function") {
      updateDraftStatus();
    }

  }, 250);


  showToast(
    "Draft berhasil dimuat.",
    "success"
  );
}


/* =========================================================
   HAPUS SATU DRAFT
========================================================= */

/* =========================================================
   HAPUS SATU DRAFT
   GOOGLE SHEETS + CACHE
========================================================= */

/* =========================================================
   HAPUS SATU DRAFT
   GOOGLE SHEETS + CACHE + LOADING
========================================================= */

async function deleteDraft(id) {

  const drafts =
    getAllDrafts();


  const draft =
    drafts.find(
      item =>
        item.id === id
    );


  /* =====================================================
     CEK DRAFT
  ===================================================== */

  if (!draft) {

    showToast(
      "Draft tidak ditemukan.",
      "error"
    );

    return;

  }


  /* =====================================================
     KONFIRMASI HAPUS
  ===================================================== */

const yakin =
  await showConfirm({
    title: "Hapus Draft?",
    message: `Yakin ingin menghapus "${draft.judul}"?`,
    description: "Draft yang dihapus tidak dapat dikembalikan.",
    confirmText: "Hapus Draft",
    type: "danger"
  });


  if (!yakin) {
    return;
  }


  /* =====================================================
     MULAI LOADING
  ===================================================== */

  showGlobalLoading(
    "Menghapus draft..."
  );


  try {

    /* =====================================================
       HAPUS DARI GOOGLE SHEETS
    ===================================================== */

    await sendDraftRequest({

      action:
        "delete",

      table:
        DRAFT_TABLE,

      id:
        id

    });


    /* =====================================================
       RESET ACTIVE DRAFT
       JIKA DRAFT YANG DIHAPUS SEDANG DIBUKA
    ===================================================== */

    if (
      activeDraftId === id
    ) {

      activeDraftId = null;

    }


    /* =====================================================
       REFRESH DATABASE → CACHE
    ===================================================== */

    await loadDraftDatabase(false);


    /* =====================================================
       REFRESH TAMPILAN
    ===================================================== */

    if (
      typeof renderDraftList ===
      "function"
    ) {

      renderDraftList();

    }


    if (
      typeof updateDraftStatus ===
      "function"
    ) {

      updateDraftStatus();

    }


    if (
      typeof updateDashboardStats ===
      "function"
    ) {

      updateDashboardStats();

    }


    /* =====================================================
       BERHASIL
    ===================================================== */

    logActivityBA(
      "DRAFT_DELETE",
      "Draft BA berhasil dihapus.",
      id
    );


    showToast(
      "Draft berhasil dihapus.",
      "warning"
    );


  } catch (error) {

    /* =====================================================
       GAGAL
    ===================================================== */

    console.error(
      "Gagal menghapus Draft:",
      error
    );


    showToast(
      "Draft gagal dihapus dari database.",
      "error"
    );


  } finally {

    /* =====================================================
       LOADING SELALU DITUTUP
    ===================================================== */

    hideGlobalLoading();

  }

}


/* =========================================================
   CLEAR SEMUA DRAFT
========================================================= */

async function clearDraft() {

  const drafts = getAllDrafts();


  if (!drafts.length) {

    showToast(
      "Tidak ada draft.",
      "warning"
    );

    return;

  }


  const yakin =
    await showConfirm({
      title: "Hapus Semua Draft?",
      message: "Yakin ingin menghapus seluruh Draft BA?",
      description: "Seluruh draft yang tersimpan akan dihapus.",
      confirmText: "Hapus Semua",
      type: "danger"
    });


  if (!yakin) {

    return;

  }


  localStorage.removeItem(
    BA_DRAFT_KEY
  );


  activeDraftId = null;


  showToast(
    "Semua draft berhasil dihapus.",
    "warning"
  );


  if (
    typeof renderDraftList ===
    "function"
  ) {

    renderDraftList();

  }


  if (
    typeof updateDraftStatus ===
    "function"
  ) {

    updateDraftStatus();

  }


  if (
    typeof updateDashboardStats ===
    "function"
  ) {

    updateDashboardStats();

  }

}


/* =========================================================
   BUAT DRAFT BARU / RESET ACTIVE ID
========================================================= */

function newDraft() {

  activeDraftId = null;

}


/* =========================================================
   JUMLAH DRAFT
========================================================= */

function getDraftCount() {

  return getAllDrafts().length;

}



function toggleSidebar(){
  let sidebar = document.getElementById("sidebar");
  let main = document.getElementById("mainPage");

  sidebar.classList.toggle("collapsed");
  main.classList.toggle("full");
}

function setJenisDropdown(value){
  const jenisHidden = document.getElementById("jenis");

  if (jenisHidden) {
    jenisHidden.value = value;
  }

  const desc = document.getElementById("jenisDesc");

  const deskripsi = {

    material:
      "Untuk permintaan barang/material project.",

    keterangan:
      "Untuk membuat keterangan kondisi pekerjaan di lapangan.",

    adendum:
      "Untuk perubahan, kendala, atau penyesuaian pekerjaan.",

    biaya:
      "BA pengajuan biaya dengan nomor, pembuka, penutup, dan tabel biaya manual.",

    urugan:
      "BA urugan dengan rincian rit, nota, rekening, dan dokumentasi foto per rit.",

    opname:
      "BA opname lapangan dengan data pekerjaan, progress, tanda tangan, dan lampiran foto.",

    form_opname:
    "Form pencairan opname dengan perhitungan nominal, retensi 5%, progress 95%, dan EAF.",

    form_retensi:
      "Form pencairan retensi 5% dari nilai opname pekerjaan, dilengkapi EAF.",

    form_infra:
      "Form pencairan opname progres dan retensi infrastruktur berdasarkan volume MC100, harga satuan, termin pembayaran dan EAF."

  };

  if (desc) {
    desc.innerText = deskripsi[value] || "";
  }

  toggleJenis();
}

/* scroll helper */
function scrollToForm(){
  document.querySelector(".form-panel").scrollIntoView({behavior:"smooth"});
}

function scrollToPreview(){
  document.querySelector(".preview-panel").scrollIntoView({behavior:"smooth"});
}

function showToast(msg, type="danger"){
  let toast = document.getElementById("toast");
  toast.innerText = msg;

  // warna berdasarkan type
  let bg = {
    danger: "linear-gradient(135deg, #ff6b6b, #d62828)",
    success: "linear-gradient(135deg, #4CAF50, #2e7d32)",
    warning: "linear-gradient(135deg, #ffb74d, #f57c00)"
  };

  toast.style.background = bg[type] || bg.danger;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  }, 10);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-12px)";
    setTimeout(() => {
      toast.style.display = "none";
    }, 300);
  }, 2000);
}

 document.addEventListener("DOMContentLoaded", function() {

  const loginForm = document.getElementById("loginForm");
  const loginPage = document.getElementById("loginPage");
  const mainPage = document.getElementById("mainPage");

loginForm.addEventListener("submit", async function(e){

  e.preventDefault();

  const loginButton =
    loginForm.querySelector(".login-submit");

  if (loginButton?.disabled) return;

  if (loginButton) {
    loginButton.disabled = true;
  }

  showGlobalLoading("Memverifikasi akun...");

  try {

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

let masterUsers = [];
let loginUser = null;




/* =========================================================
   LOGIN MASTER USER - GOOGLE SHEETS
========================================================= */

if (!loginUser) {

  try {

    /*
      Ambil user terbaru langsung
      dari Google Sheets USERS.
    */

    masterUsers =
      await fetchMasterUsersFromAPI();


    /*
      Update cache lokal.

      Cache ini tetap berguna untuk
      tampilan Master User.
    */

    setMasterUsers(
      masterUsers
    );


    /*
      Cari username + password +
      status harus aktif.
    */

    loginUser =
      masterUsers.find(
        item =>

          String(
            item.username || ""
          )
            .trim()
            .toLowerCase()
          ===
          user
            .trim()
            .toLowerCase()

          &&

          String(
            item.password || ""
          ) ===
          String(pass)

          &&

          String(
            item.status || ""
          )
            .trim()
            .toLowerCase()
          ===
          "aktif"
      );


  } catch (error) {

    console.error(
      "LOGIN DATABASE ERROR:",
      error
    );


    /*
      Jika Google Sheets gagal diakses,
      jangan membuat user baru.

      Gunakan cache terakhir yang
      pernah berhasil diambil.
    */

    masterUsers =
      getMasterUsers();


    loginUser =
      masterUsers.find(
        item =>

          String(
            item.username || ""
          )
            .trim()
            .toLowerCase()
          ===
          user
            .trim()
            .toLowerCase()

          &&

          String(
            item.password || ""
          ) ===
          String(pass)

          &&

          String(
            item.status || ""
          )
            .trim()
            .toLowerCase()
          ===
          "aktif"
      );

  }

}


    if (loginUser) {

      setCurrentBAUser(loginUser);

      loginPage.style.display = "none";
      mainPage.style.display = "block";

      document.getElementById("sidebar")
        .style.display = "block";

      updateLoggedInUserUI();

      showDraft();

      openPage("dashboard");

          document.querySelectorAll("#sidebar .sidebar-group")
      .forEach(group => {

        group.open = false;

      });

      logActivityBA(
        "LOGIN",
        "Pengguna berhasil login."
      );

      showToast(
        "Login berhasil!",
        "success"
      );

    } else {

      showToast(
        "Username / Password salah!",
        "#dc3545"
      );

    }

  } catch (error) {

    console.error("LOGIN ERROR:", error);

    showToast(
      "Login tidak dapat diproses. Silakan coba kembali.",
      "warning"
    );

  } finally {

    hideGlobalLoading();

    if (loginButton) {
      loginButton.disabled = false;
    }

  }

});

const jenisSelect = document.getElementById("jenisSelect");
if (jenisSelect) {
  setJenisDropdown(jenisSelect.value);
}

});

function logout(){

  logActivityBA(
  "LOGOUT",
  "Pengguna keluar dari sistem."
);

  sessionStorage.removeItem(CURRENT_USER_KEY);
  sessionStorage.removeItem("BA_REFRESH_MODE");
  sessionStorage.removeItem("BA_ACTIVE_PAGE");
  sessionStorage.removeItem("BA_PENDING_SIDEBAR_TYPE");

  let loading = document.getElementById("loadingOverlay");
  loading.style.display = "flex";

  setTimeout(() => {
    document.getElementById("mainPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    // sidebar hilang
    document.getElementById("sidebar").style.display = "none";

    // 🔥 sembunyikan draft panel
    hideDraft();

    loading.style.display = "none";
    showToast("Berhasil logout!", "success");
  }, 1000);

  // reset input login
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

function toggleJenis() {

  const jenisHidden =
    document.getElementById("jenis");

  const jenisSelect =
    document.getElementById("jenisSelect");


  const j =
    jenisHidden && jenisHidden.value
      ? jenisHidden.value
      : (
          jenisSelect
            ? jenisSelect.value
            : "material"
        );


  /* =====================================================
     AMBIL SEMUA BOX
  ===================================================== */

  const standardContentBox =
    document.getElementById(
      "standardContentBox"
    );

  const materialBox =
    document.getElementById(
      "materialBox"
    );

  const adendumBox =
    document.getElementById(
      "adendumBox"
    );

  const biayaBox =
    document.getElementById(
      "biayaBox"
    );

  const uruganBox =
    document.getElementById(
      "uruganBox"
    );

  const opnameBox =
    document.getElementById(
      "opnameBox"
    );

  const formOpnameBox =
    document.getElementById(
      "formOpnameBox"
    );

  const pihakCard =
    document.getElementById(
      "pihakCard"
    );

  const standardTtdLampiranBox =
    document.getElementById(
      "standardTtdLampiranBox"
    );

  const opnameLampiranStep =
    document.getElementById(
      "opnameLampiranStep"
    );


  /* =====================================================
     IDENTIFIKASI JENIS
  ===================================================== */

const isFormOpname =
  isJenisFormOpname(j);

  const isFormInfra =
    isJenisFormInfra(j);

  const isUrugan =
    j === "urugan";

  const isOpname =
    j === "opname";

  const isBiaya =
    j === "biaya";

  const isLembur = j === "lembur";

  const lemburBox =
    document.getElementById("lemburBox");

  if (lemburBox) {

    lemburBox.style.display =
      isLembur ? "block" : "none";

  }

  const isMaterial =
    j === "material";

  const isAdendum =
    j === "adendum";

  const isKeterangan =
    j === "keterangan";

  const isStandard =
    isMaterial ||
    isKeterangan ||
    isAdendum ||
    isBiaya ||
    isLembur;


  /* =====================================================
     ISI BERITA ACARA STANDARD

     material
     keterangan
     adendum

     biaya punya box sendiri
     urugan punya box sendiri
     opname punya box sendiri
     form opname punya box sendiri
  ===================================================== */

  if (standardContentBox) {

    standardContentBox.style.display =
      (
        isBiaya ||
        isUrugan ||
        isOpname ||
        isFormOpname ||
        isFormInfra ||
        isLembur
      )
        ? "none"
        : "block";

  }


  /* =====================================================
     MATERIAL
  ===================================================== */

  if (materialBox) {

    materialBox.style.display =
      isMaterial
        ? "block"
        : "none";

  }


  /* =====================================================
     ADENDUM
  ===================================================== */

  if (adendumBox) {

    adendumBox.style.display =
      isAdendum
        ? "block"
        : "none";

  }


  /* =====================================================
     PENGAJUAN BIAYA
  ===================================================== */

  if (biayaBox) {

    biayaBox.style.display =
      isBiaya
        ? "block"
        : "none";

  }


    /* =====================================================
      BA URUGAN

      Step 2 tetap menampilkan form Urugan.
      Yang dihilangkan hanya:
      - Pihak Terkait
      - Lampiran step terpisah
    ===================================================== */

    if (uruganBox) {

      uruganBox.style.display =
        isUrugan
          ? "block"
          : "none";

    }


    if (isUrugan) {

      if (pihakCard) {
        pihakCard.style.display = "none";
      }

      if (standardTtdLampiranBox) {
        standardTtdLampiranBox.style.display = "none";
      }

      if (opnameLampiranStep) {
        opnameLampiranStep.style.display = "none";
      }

    }


  /* =====================================================
     BA OPNAME LAPANGAN
     JANGAN DIGABUNG DENGAN FORM OPNAME
  ===================================================== */

  if (opnameBox) {

    opnameBox.style.display =
      isOpname
        ? "block"
        : "none";

  }

  /* =====================================================
     FORM INFRA
  ===================================================== */

  const formInfraBox =
    document.getElementById("formInfraBox");

  if (formInfraBox) {

    formInfraBox.style.display =
      isFormInfra
        ? "block"
        : "none";

  }


  /* =====================================================
     FORM OPNAME BARU
  ===================================================== */

  if (formOpnameBox) {

    formOpnameBox.style.display =
      isFormOpname
        ? "block"
        : "none";

  }

  if (!isFormOpname) {

  hideHousingWizardBA();

}


  /* =====================================================
     PIHAK TERKAIT

     ADA:
     - Material
     - Keterangan
     - Adendum
     - Pengajuan Biaya

     TIDAK ADA:
     - Urugan
     - Opname Lapangan
     - Form Opname
  ===================================================== */

  if (pihakCard) {

    pihakCard.style.display =
      isStandard
        ? "block"
        : "none";

  }


  /* =====================================================
     LAMPIRAN STANDARD

     Hanya BA standard yang menggunakan
     standardTtdLampiranBox.

     Urugan = upload sendiri
     Opname = opnameLampiranStep
     Form Opname = tidak ada lampiran
  ===================================================== */

  if (standardTtdLampiranBox) {

    standardTtdLampiranBox.style.display =
      isStandard
        ? "block"
        : "none";

  }


  /* =====================================================
     LAMPIRAN KHUSUS BA OPNAME LAPANGAN
  ===================================================== */

  if (opnameLampiranStep) {

    opnameLampiranStep.style.display =
      isOpname
        ? "block"
        : "none";

  }


  /* =====================================================
     TTD STANDARD

     Jangan jalankan untuk:
     - Urugan
     - Opname Lapangan
     - Form Opname
  ===================================================== */

  if (isStandard) {

    if (
      typeof toggleTtd4 ===
      "function"
    ) {

      toggleTtd4();

    }

  }


  /* =====================================================
     FORM OPNAME
     REALTIME PREVIEW
  ===================================================== */

  if (isFormOpname) {

    if (
      typeof syncFormOpnameFinal ===
      "function"
    ) {

      syncFormOpnameFinal();

    }

    

  }

  syncLemburUI();

}

function addRow(){
  let tbody = document.querySelector('#materialTable tbody');
  let rows = tbody.querySelectorAll('tr').length;

  if(rows >= 30){
    showToast("Maksimal 30 material!", "warning");
    return;
  }

  let count = rows + 1;

  let row = `
  <tr>
    <td>${count}</td>
    <td><input class='form-control'></td>
    <td><input class='form-control'></td>
    <td><input class='form-control'></td>
    <td><input class='form-control'></td>
    <td style="text-align:center;">
      <button onclick="hapusRow(this)" class="btn btn-sm btn-danger">✕</button>
    </td>
  </tr>`;

  tbody.insertAdjacentHTML('beforeend', row);
}

function addBiayaRow(){
  let tbody = document.querySelector('#biayaTable tbody');
  let rows = tbody.querySelectorAll('tr').length;
  let count = rows + 1;

  let row = `
    <tr>
      <td class="center">${count}</td>
      <td><input class="form-control biaya-item"></td>
      <td><input class="form-control biaya-qty" type="number" oninput="hitungBiayaRow(this)"></td>
      <td><input class="form-control biaya-satuan"></td>
      <td><input class="form-control biaya-harga" type="number" oninput="hitungBiayaRow(this)"></td>
      <td><input class="form-control biaya-total" readonly></td>
      <td style="text-align:center;">
        <button onclick="hapusBiayaRow(this)" class="btn btn-sm btn-danger">✕</button>
      </td>
    </tr>
  `;

  tbody.insertAdjacentHTML('beforeend', row);
}

function hapusBiayaRow(btn){
  btn.closest('tr').remove();

  let rows = document.querySelectorAll('#biayaTable tbody tr');
  rows.forEach((r, i) => {
    r.cells[0].innerText = i + 1;
  });
}

function hitungBiayaRow(el){
  let row = el.closest('tr');

  let qty = Number(row.querySelector('.biaya-qty').value || 0);
  let harga = Number(row.querySelector('.biaya-harga').value || 0);
  let total = qty * harga;

  row.querySelector('.biaya-total').value = total;
}

function formatRupiah(angka){
  angka = Number(angka || 0);
  return "Rp. " + angka.toLocaleString("id-ID");
}



function buildBiayaTable(){
  let rows = document.querySelectorAll('#biayaTable tbody tr');
  let totalAll = 0;

  let html = `
    <table class="table table-bordered tabel-biaya-ba">
      <thead>
        <tr>
          <th style="width:45px;">No</th>
          <th>Item</th>
          <th style="width:70px;">Qty</th>
          <th style="width:90px;">Satuan</th>
          <th style="width:130px;">Harga Satuan</th>
          <th style="width:130px;">Harga Total</th>
        </tr>
      </thead>
      <tbody>
  `;

  rows.forEach((r, i) => {
    let item = r.querySelector('.biaya-item').value || "";
    let qty = Number(r.querySelector('.biaya-qty').value || 0);
    let satuan = r.querySelector('.biaya-satuan').value || "";
    let harga = Number(r.querySelector('.biaya-harga').value || 0);
    let total = qty * harga;

    totalAll += total;

    html += `
      <tr>
        <td class="center">${i + 1}</td>
        <td>${item}</td>
        <td class="center">${qty}</td>
        <td class="center">${satuan}</td>
        <td class="right">${formatRupiah(harga)}</td>
        <td class="right">${formatRupiah(total)}</td>
      </tr>
    `;
  });

  html += `
      <tr class="grand-total-row">
        <td colspan="5" class="center"><b>Grand Total</b></td>
        <td class="right"><b>${formatRupiah(totalAll)}</b></td>
      </tr>
    </tbody>
  </table>
  `;

  return html;
}

let uruganRitFiles = [];
let uruganNotaFiles = [];

function addBlokUrugan(){
  const tbody = document.querySelector("#blokUruganTable tbody");
  const count = tbody.querySelectorAll("tr").length + 1;

  const row = `
    <tr>
      <td class="center">${count}</td>
      <td>
        <input class="form-control blok-urugan-input" placeholder="Contoh: D21">
      </td>
      <td style="text-align:center;">
        <button type="button" onclick="hapusBlokUrugan(this)" class="btn btn-sm btn-danger">✕</button>
      </td>
    </tr>
  `;

  tbody.insertAdjacentHTML("beforeend", row);
}

function hapusBlokUrugan(btn){
  btn.closest("tr").remove();

  document.querySelectorAll("#blokUruganTable tbody tr").forEach((row, i) => {
    row.cells[0].innerText = i + 1;
  });
}

function getBlokUruganText(){
  const inputs = document.querySelectorAll(".blok-urugan-input");
  const list = [];

  inputs.forEach(input => {
    if (input.value.trim()) {
      list.push(input.value.trim());
    }
  });

  return list.join(", ");
}

function hitungTotalUrugan(){
  const jumlah = Number(document.getElementById("jumlahRitUrugan").value || 0);
  const harga = Number(document.getElementById("hargaRitUrugan").value || 0);
  const total = jumlah * harga;

  document.getElementById("totalUrugan").value = formatRupiah(total);

  renderNotaUruganPreview();
}

function formatAngkaUrugan(angka){
  angka = Number(angka || 0);
  return angka.toLocaleString("id-ID");
}

function addRitUrugan(){
  uruganRitFiles.push([]);

  renderRitUruganForm();

  const jumlahRit = document.getElementById("jumlahRitUrugan");

  if (!jumlahRit.value || Number(jumlahRit.value) < uruganRitFiles.length) {
    jumlahRit.value = uruganRitFiles.length;
  }

  hitungTotalUrugan();
  renderNotaUruganPreview();

  showToast("Dokumentasi rit berhasil ditambahkan!", "success");
}

function hapusRitUrugan(index){
  uruganRitFiles.splice(index, 1);

  renderRitUruganForm();

  const jumlahRit = document.getElementById("jumlahRitUrugan");

  if (Number(jumlahRit.value) > uruganRitFiles.length) {
    jumlahRit.value = uruganRitFiles.length;
  }

  hitungTotalUrugan();
  renderNotaUruganPreview();

  showToast("Dokumentasi rit berhasil dihapus!", "warning");
}

function renderRitUruganForm(){
  const container = document.getElementById("ritUruganContainer");
  container.innerHTML = "";

  uruganRitFiles.forEach((files, index) => {
    const no = index + 1;

    let previewHTML = "";

    files.forEach((file, i) => {
      const url = URL.createObjectURL(file);

      previewHTML += `
        <div class="urugan-preview-item">
          <img src="${url}">
          <span>Foto ${i + 1}</span>
          <button type="button" onclick="hapusFotoUrugan(${index}, ${i})" class="urugan-remove-photo">×</button>
        </div>
      `;
    });

    container.innerHTML += `
      <div class="urugan-rit-card">
        <div class="urugan-rit-head">
          <strong>Dokumentasi Rit ${no}</strong>
          <button type="button" onclick="hapusRitUrugan(${index})" class="btn btn-sm btn-danger">Hapus Rit</button>
        </div>

        <div class="urugan-drop-area"
          onclick="document.getElementById('inputRitUrugan${index}').click()"
          ondragover="dragUruganOver(event, this)"
          ondragleave="dragUruganLeave(this)"
          ondrop="dropUruganFiles(event, ${index}, this)">

          <div class="urugan-drop-icon">📷</div>
          <div class="urugan-drop-title">Drag & Drop Foto Rit ${no}</div>
          <div class="urugan-drop-desc">atau klik untuk upload dokumentasi</div>
          <div class="urugan-drop-note">Maksimal 6 foto per rit</div>

          <input type="file" id="inputRitUrugan${index}" hidden multiple accept="image/*"
            onchange="handleUruganRitFiles(event, ${index})">
        </div>

        <div class="urugan-preview-grid">
          ${previewHTML || `<div class="urugan-preview-empty">Belum ada foto untuk Rit ${no}</div>`}
        </div>
      </div>
    `;
  });
}

function handleUruganRitFiles(event, index){
  const files = Array.from(event.target.files);
  tambahFotoUrugan(index, files);

  // reset input supaya file yang sama bisa dipilih ulang
  event.target.value = "";
}

function tambahFotoUrugan(index, files){
  let imageFiles = files.filter(file => file.type.startsWith("image/"));

  if (!uruganRitFiles[index]) {
    uruganRitFiles[index] = [];
  }

  let currentFiles = uruganRitFiles[index];
  let availableSlot = 6 - currentFiles.length;

  if (availableSlot <= 0) {
    showToast("Foto Rit ini sudah maksimal 6 foto!", "warning");
    return;
  }

  if (imageFiles.length > availableSlot) {
    showToast(`Maksimal 6 foto per rit. Hanya ${availableSlot} foto yang ditambahkan.`, "warning");
    imageFiles = imageFiles.slice(0, availableSlot);
  }

  uruganRitFiles[index] = currentFiles.concat(imageFiles);
  renderRitUruganForm();
}

function dragUruganOver(event, el){
  event.preventDefault();
  el.classList.add("dragover");
}

function dragUruganLeave(el){
  el.classList.remove("dragover");
}

function dropUruganFiles(event, index, el){
  event.preventDefault();
  el.classList.remove("dragover");

  const files = Array.from(event.dataTransfer.files);
  tambahFotoUrugan(index, files);
}

function hapusFotoUrugan(ritIndex, fotoIndex){
  if (!uruganRitFiles[ritIndex]) return;

  uruganRitFiles[ritIndex].splice(fotoIndex, 1);
  renderRitUruganForm();
}

function formatTanggalUrugan(){
  const hari = ["MINGGU", "SENIN", "SELASA", "RABU", "KAMIS", "JUMAT", "SABTU"];
  const bulan = [
    "JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI",
    "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"
  ];

  const d = new Date();

  return `${hari[d.getDay()]}, ${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

function buildUruganPhotoGrid(files, ritNumber){
  if (!files || files.length === 0) {
    return `
      <div class="urugan-empty-photo">
        Belum ada dokumentasi untuk Rit ${ritNumber}
      </div>
    `;
  }

  let html = `<div class="urugan-photo-grid">`;

  files.slice(0, 6).forEach((file, i) => {
    const url = URL.createObjectURL(file);

    html += `
      <div class="urugan-photo-item">
        <img src="${url}">
        <div class="urugan-photo-caption">Rit ${ritNumber} - Foto ${i + 1}</div>
      </div>
    `;
  });

  html += `</div>`;

  return html;
}


/* =========================================================
   BA URUGAN — DYNAMIC NOTA GRID
   Maksimal 6 nota per halaman
========================================================= */

function buildUruganNotaGrid(files, startIndex = 0) {

  if (!Array.isArray(files) || files.length === 0) {
    return `
      <div class="urugan-empty-photo">
        Belum ada dokumentasi nota urugan
      </div>
    `;
  }

  const foto = files.slice(0, 6);
  const count = foto.length;

  let html = `
    <div class="urugan-photo-grid urugan-nota-grid nota-count-${count}">
  `;

  foto.forEach((file, index) => {

    const url = URL.createObjectURL(file);
    const nomorNota = startIndex + index + 1;

    html += `
      <div class="urugan-photo-item">
        <img
          src="${url}"
          alt="Nota Rit ${nomorNota}"
        >

        <div class="urugan-photo-caption">
          Nota Rit ${nomorNota}
        </div>
      </div>
    `;
  });

  html += `</div>`;

  return html;
}


function buildUruganPages(kop, foot){
  const nomor = document.getElementById("nomorUrugan").value || "";
  const project = document.getElementById("projectUrugan").value || "";
  const blok = getBlokUruganText();

  const jumlahRit = Number(document.getElementById("jumlahRitUrugan").value || 0);
  const hargaRit = Number(document.getElementById("hargaRitUrugan").value || 0);
  const total = jumlahRit * hargaRit;

  const atasNama = document.getElementById("atasNamaUrugan").value || "";
  const bank = document.getElementById("bankUrugan").value || "";
  const rekening = document.getElementById("rekeningUrugan").value || "";

  const title = `URUGAN ${project} ${blok}`.trim();

  function headerUrugan(sectionTitle){
    return `
      ${kop()}

      <div class="urugan-header">
        <h4 class="urugan-title">${title || "URUGAN"}</h4>

        ${nomor ? `<div class="urugan-nomor">Nomor : ${nomor}</div>` : ""}

        <div class="urugan-date">${formatTanggalUrugan()}</div>

        <div class="urugan-price">
          ${jumlahRit || 0} RIT
          ${formatAngkaUrugan(hargaRit)} x ${jumlahRit || 0}
          = ${formatAngkaUrugan(total)}
        </div>

        <div class="urugan-rekening">
          ${atasNama || "-"} ${bank ? `- ${bank}` : ""} ${rekening ? `- ${rekening}` : ""}
        </div>

        <div class="urugan-rit-title">
          ${sectionTitle}
        </div>
      </div>
    `;
  }

  let html = "";

  // ===== HALAMAN NOTA DI ATAS SEBELUM FOTO RIT =====
  if (uruganNotaFiles.length > 0) {
    for (let start = 0; start < uruganNotaFiles.length; start += 6) {
      const chunkNota = uruganNotaFiles.slice(start, start + 6);

      html += `
        <div class="page page-urugan page-urugan-nota">
          ${headerUrugan("DOKUMENTASI NOTA URUGAN")}

          <div class="urugan-body">
            ${buildUruganNotaGrid(chunkNota, start)}
          </div>

          ${foot()}
        </div>
      `;
    }
  }

  // ===== HALAMAN FOTO RIT SETELAH NOTA =====
  let ritList = uruganRitFiles.length > 0 ? uruganRitFiles : [[]];

  ritList.forEach((files, index) => {
    const ritNumber = index + 1;

    html += `
      <div class="page page-urugan">
        ${headerUrugan(`DOKUMENTASI RIT ${ritNumber}`)}

        <div class="urugan-body">
          ${buildUruganPhotoGrid(files, ritNumber)}
        </div>

        ${foot()}
      </div>
    `;
  });

  return html;
}

const MATERIAL_MAX_PAGE1 = 13;
const MATERIAL_PAGE_LIMIT = 30;

function getMaterialRowsData() {
  const rows = document.querySelectorAll('#materialTable tbody tr');
  const data = [];

  rows.forEach((row) => {
    const inputs = row.querySelectorAll('input');

    data.push({
      no: row.cells[0] ? row.cells[0].innerText : "",
      nama: inputs[0] ? inputs[0].value : "",
      spesifikasi: inputs[1] ? inputs[1].value : "",
      qty: inputs[2] ? inputs[2].value : "",
      satuan: inputs[3] ? inputs[3].value : ""
    });
  });

  return data;
}

function buildMaterialTable(rowsData) {
  if (!rowsData || rowsData.length === 0) return "";

  let table = `
    <table class='table table-bordered tabel-material'>
      <thead>
        <tr>
          <th style="width:40px;">No</th>
          <th>Nama Material/Barang</th>
          <th style="width:170px;">Spesifikasi / Ukuran</th>
          <th style="width:80px;">Qty</th>
          <th style="width:80px;">Satuan</th>
        </tr>
      </thead>
      <tbody>
  `;

  rowsData.forEach((item) => {
    table += `
      <tr>
        <td class="center">${item.no}</td>
        <td>${item.nama}</td>
        <td class="center">${item.spesifikasi}</td>
        <td class="center">${item.qty}</td>
        <td class="center">${item.satuan}</td>
      </tr>
    `;
  });

  table += `
      </tbody>
    </table>
  `;

  return table;
}

function buildMaterialSeparatePages(rowsData, kop, foot, nomor) {
  if (!rowsData || rowsData.length === 0) return "";

  let html = "";

  for (let start = 0; start < rowsData.length; start += MATERIAL_PAGE_LIMIT) {
    const chunk = rowsData.slice(start, start + MATERIAL_PAGE_LIMIT);

    html += `
      <div class="page page-material-rincian">
        ${kop()}

        <h4 class="title-ba">BERITA ACARA</h4>
        <p class="nomor-ba">${nomor}</p>

        <div class="ba-body">
          <div class="content-flex content-area">
            <h5 class="material-page-title">Rincian Kebutuhan Material / Barang</h5>
            ${buildMaterialTable(chunk)}
          </div>
        </div>

        ${foot()}
      </div>
    `;
  }

  return html;
}

function addBiayaRow(){
  let tbody = document.querySelector('#biayaTable tbody');
  let rows = tbody.querySelectorAll('tr').length;

  let count = rows + 1;

  let row = `
    <tr>
      <td class="center">${count}</td>
      <td><input class="form-control biaya-item"></td>
      <td><input class="form-control biaya-qty" type="number" oninput="hitungBiayaRow(this)"></td>
      <td><input class="form-control biaya-satuan"></td>
      <td><input class="form-control biaya-harga" type="number" oninput="hitungBiayaRow(this)"></td>
      <td><input class="form-control biaya-total" readonly></td>
      <td style="text-align:center;">
        <button onclick="hapusBiayaRow(this)" class="btn btn-sm btn-danger">✕</button>
      </td>
    </tr>
  `;

  tbody.insertAdjacentHTML('beforeend', row);
}

function hapusBiayaRow(btn){
  btn.closest('tr').remove();

  let rows = document.querySelectorAll('#biayaTable tbody tr');
  rows.forEach((r, i) => {
    r.cells[0].innerText = i + 1;
  });
}

function hitungBiayaRow(el){
  let row = el.closest('tr');

  let qty = Number(row.querySelector('.biaya-qty').value || 0);
  let harga = Number(row.querySelector('.biaya-harga').value || 0);
  let total = qty * harga;

  row.querySelector('.biaya-total').value = total;
}

function formatRupiah(angka){
  angka = Number(angka || 0);
  return "Rp. " + angka.toLocaleString("id-ID");
}

function buildBiayaTable(){
  let rows = document.querySelectorAll('#biayaTable tbody tr');
  let totalAll = 0;

  let html = `
    <table class="table table-bordered tabel-biaya-ba">
      <thead>
        <tr>
          <th style="width:45px;">No</th>
          <th>Item</th>
          <th style="width:70px;">Qty</th>
          <th style="width:90px;">Satuan</th>
          <th style="width:130px;">Harga Satuan</th>
          <th style="width:130px;">Harga Total</th>
        </tr>
      </thead>
      <tbody>
  `;

  rows.forEach((r, i) => {
    let item = r.querySelector('.biaya-item').value || "";
    let qty = Number(r.querySelector('.biaya-qty').value || 0);
    let satuan = r.querySelector('.biaya-satuan').value || "";
    let harga = Number(r.querySelector('.biaya-harga').value || 0);
    let total = qty * harga;

    totalAll += total;

    html += `
      <tr>
        <td class="center">${i + 1}</td>
        <td>${item}</td>
        <td class="center">${qty}</td>
        <td class="center">${satuan}</td>
        <td class="right">${formatRupiah(harga)}</td>
        <td class="right">${formatRupiah(total)}</td>
      </tr>
    `;
  });

  html += `
      <tr class="grand-total-row">
        <td colspan="5" class="center"><b>Grand Total</b></td>
        <td class="right"><b>${formatRupiah(totalAll)}</b></td>
      </tr>
    </tbody>
  </table>
  `;

  return html;
}


function confirmYes(){
  if(rowToDelete){
    rowToDelete.remove();

    let rows = document.querySelectorAll('#materialTable tbody tr');
    rows.forEach((r, i) => {
      r.cells[0].innerText = i + 1;
    });

    showToast("Baris berhasil dihapus!", "#7a0000");
  }

  closeConfirm();
}

function confirmNo(){
  closeConfirm();
}

function closeConfirm(){
  document.getElementById("confirmBox").style.display = "none";
  rowToDelete = null;
}

function toRoman(num){
const r=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
let res=''; for(let [v,s] of r){while(num>=v){res+=s;num-=v;}} return res;
}

function img(id){
let f=document.getElementById(id).files[0];
return f?URL.createObjectURL(f):'';
}

/* =========================================================
   NOMOR BA TETAP SELAMA FORM AKTIF
========================================================= */

let nomorBAAktif = "";
let nomorBAArsipLama = false;

function getNomorBAProject() {

  // Gunakan kembali nomor yang sudah dibuat
  if (nomorBAAktif) {
    return nomorBAAktif;
  }

  // Jangan membuat nomor baru untuk riwayat lama
  if (nomorBAArsipLama) {
    return "Tidak tersedia pada data lama";
  }

  const now = new Date();

  const nomorUrut = getRunningNumber();

  nomorBAAktif =
    `${nomorUrut}/BA/RSP/PROJECT/${toRoman(now.getMonth() + 1)}/${now.getFullYear()}`;

  return nomorBAAktif;

}

function getRunningNumber(){
  let now = new Date();

  let year = now.getFullYear();
  let month = now.getMonth() + 1; // 1–12

  // key unik per bulan
  let key = `ba_${year}_${month}`;

  let num = localStorage.getItem(key);

  num = num ? parseInt(num) + 1 : 1;

  localStorage.setItem(key, num);

  // format jadi 3 digit: 001, 002, dst
  return String(num).padStart(3, '0');
}

/* ===== TAMBAHKAN DI SINI ===== */
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
    .replace(/[xy]/g, function(c) {
      let r = Math.random() * 16 | 0;
      let v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    }).toUpperCase();
}



function generate(){

const jenisHidden = document.getElementById("jenis");
const jenisSelect = document.getElementById("jenisSelect");

let jenis = jenisHidden
  ? jenisHidden.value
  : (jenisSelect ? jenisSelect.value : "material");

  if (jenis === "lembur") {
  return generateLemburBA();
}

  if (jenis === "biaya") {
  if (!document.getElementById("nomorBiaya")) {
    alert("Field nomorBiaya tidak ditemukan. Cek HTML biayaBox.");
    return;
  }

  if (!document.getElementById("keteranganBiaya")) {
    alert("Field keteranganBiaya tidak ditemukan. Cek HTML biayaBox.");
    return;
  }

  if (!document.getElementById("biayaTable")) {
    alert("Tabel biayaTable tidak ditemukan. Cek HTML biayaBox.");
    return;
  }
}
let logo = "Asset/kop.png";
let footer = "Asset/fot.jpeg";

let kalimatPembuka = (jenis === "biaya" || jenis === "urugan" || jenis === "opname")
  ? ""
  : getKalimatPembukaBA(jenis);

let useTtd4 = document.getElementById("useTtd4").checked;

let i1 = document.getElementById("nama1").value;
let i2 = document.getElementById("nama2").value;
let i3 = document.getElementById("nama3").value;
let i4 = document.getElementById("nama4") ? document.getElementById("nama4").value : "";

let nama1 = i1 !== "" ? dataOrang[i1].nama : "";
let jabatan1 = i1 !== "" ? dataOrang[i1].jabatan : "";

let nama2 = i2 !== "" ? dataOrang[i2].nama : "";
let jabatan2 = i2 !== "" ? dataOrang[i2].jabatan : "";

let nama3 = i3 !== "" ? dataOrang[i3].nama : "";
let jabatan3 = i3 !== "" ? dataOrang[i3].jabatan : "";

let nama4 = i4 !== "" ? dataOrang[i4].nama : "";
let jabatan4 = i4 !== "" ? dataOrang[i4].jabatan : "";

let latar = qLatar.root.innerHTML;
let latarText = qLatar.getText().trim();let tujuan = qTujuan.root.innerHTML;
let kejadian = qKejadian ? qKejadian.root.innerHTML : '';
let penutup = qPenutup.root.innerHTML;

// ===== SECTION DINAMIS =====
let latarHTML = latarText ? `
<h5>Latar Belakang</h5>
<div class='justify'>${latar}</div>
` : "";

let tujuanText = qTujuan.getText().trim();

let tujuanHTML = tujuanText ? `
<h5>Maksud dan Tujuan</h5>
<p class='justify'>${tujuan}</p>
` : "";

let penutupText = qPenutup.getText().trim();

let penutupHTML = penutupText ? `
<h5>Penutup</h5>
<p class='justify'>${penutup}</p>
` : "";

let kejadianText = qKejadian.getText().trim();


let ttd1 = img("ttd1");
let ttd2 = img("ttd2");
let ttd3 = img("ttd3");
let ttd4 = useTtd4 ? img("ttd4") : "";

let today=new Date();
let waktu = getTanggalJamIndo();
let nomor = "";

if (jenis === "biaya") {
  nomor = `Nomor : ${document.getElementById("nomorBiaya").value || "-"}`;
} else if (jenis === "urugan") {
  nomor = document.getElementById("nomorUrugan").value
    ? `Nomor : ${document.getElementById("nomorUrugan").value}`
    : "";
} else if (jenis !== "opname") {

  nomor = `Nomor : ${getNomorBAProject()}`;

}

let ttdContainerClass = useTtd4
  ? "ttd-container ttd-4"
  : "ttd-container ttd-3";

let ttdHTML = "";

if (jenis === "biaya" && useTtd4) {
  ttdHTML = `
    ${renderTtdBox("DIBUAT", ttd1, waktu, nama1, jabatan1)}
    ${renderTtdBox("DIVERIFIKASI", ttd2, waktu, nama2, jabatan2)}
    ${renderTtdBox("DIKETAHUI", ttd3, waktu, nama3, jabatan3)}
    ${renderTtdBox("DISETUJUI", ttd4, waktu, nama4, jabatan4)}
  `;
} else if (jenis === "biaya") {
  ttdHTML = `
    ${renderTtdBox("DIBUAT", ttd1, waktu, nama1, jabatan1)}
    ${renderTtdBox("DIVERIFIKASI", ttd2, waktu, nama2, jabatan2)}
    ${renderTtdBox("DISETUJUI", ttd3, waktu, nama3, jabatan3)}
  `;
} else if (useTtd4) {
  ttdHTML = `
    ${renderTtdBox("DIBUAT", ttd1, waktu, nama1, jabatan1)}
    ${renderTtdBox("DIPERIKSA", ttd2, waktu, nama2, jabatan2)}
    ${renderTtdBox("DIKETAHUI", ttd3, waktu, nama3, jabatan3)}
    ${renderTtdBox("DISETUJUI", ttd4, waktu, nama4, jabatan4)}
  `;
} else {
  ttdHTML = `
    ${renderTtdBox("DIBUAT", ttd1, waktu, nama1, jabatan1)}
    ${renderTtdBox("DIKETAHUI", ttd2, waktu, nama2, jabatan2)}
    ${renderTtdBox("DISETUJUI", ttd3, waktu, nama3, jabatan3)}
  `;
}

function resetNomor(){
  let now = new Date();
  let key = `ba_${now.getFullYear()}_${now.getMonth()+1}`;
  localStorage.removeItem(key);
  alert("Nomor bulan ini direset!");
}

/* ===== AUTO SCALE BARU =====
   Jangan kecilkan font hanya berdasarkan jumlah karakter.
   Font baru dikecilkan hanya kalau halaman benar-benar overflow.
*/
let compactClass = "";
let contentClass = "";

/* ===== MATERIAL / ADENDUM ===== */
let tambahan = '';
let materialSeparatePages = "";

if (jenis === 'biaya') {
  let pembukaManual = qPembukaBiaya ? qPembukaBiaya.root.innerHTML.trim() : "";
let pembukaText = qPembukaBiaya ? qPembukaBiaya.getText().trim() : "";

let penutupManual = qPenutupBiaya ? qPenutupBiaya.root.innerHTML.trim() : "";
let penutupText = qPenutupBiaya ? qPenutupBiaya.getText().trim() : "";

  let pekerjaanBiaya = document.getElementById("pekerjaanBiaya").value || "";
  let projectBiaya = document.getElementById("projectBiaya").value || "";
  let unitBiaya = document.getElementById("unitBiaya").value || "";

  let pembukaDefault = `
    Pada hari ini, ${getHariTanggalIndo()}, berkaitan dengan adanya pelaksanaan pekerjaan
    <b><i>${pekerjaanBiaya}</i></b> pada Project <b><i>${projectBiaya}</i></b>,
    guna menunjang pekerjaan tersebut maka dilakukan pengajuan Rencana Anggaran Biaya pekerjaan
    <b><i>${pekerjaanBiaya}</i></b> <b><i>${unitBiaya}</i></b> dengan rincian sebagai berikut:
  `;

  let penutupDefault = `
    Demikian Berita Acara ini dibuat untuk dilaksanakan dan apabila di kemudian hari terdapat kesalahan
    maka akan ditinjau kembali.
  `;

  latarHTML = "";
  tujuanHTML = "";
  penutupHTML = "";

  tambahan = `
  <div class="ba4-content">

    <div class="ba4-paragraph">
      ${pembukaText ? pembukaManual : `<p>${pembukaDefault}</p>`}
    </div>

    ${buildBiayaTable()}

    <div class="ba4-paragraph">
      ${penutupText ? penutupManual : `<p>${penutupDefault}</p>`}
    </div>

  </div>
`;
}

// ===== MATERIAL =====
// ===== MATERIAL DENGAN LOGIKA HALAMAN =====
if (jenis === 'material') {
  const materialRowsData = getMaterialRowsData();

  if (materialRowsData.length > 0) {

    // Jika material maksimal 10, tabel tetap tampil di halaman 1
    if (materialRowsData.length <= MATERIAL_MAX_PAGE1) {
      tambahan = buildMaterialTable(materialRowsData);
    }

    // Jika material lebih dari 10, tabel pindah ke halaman berikutnya
    else {
      tambahan = `
        <div class="material-info-box">
          <p>
            Rincian kebutuhan material/barang tidak ditampilkan pada halaman ini karena jumlah item
            lebih dari 13. Seluruh rincian material/barang tercantum pada halaman berikutnya sebagai
            bagian yang tidak terpisahkan dari Berita Acara ini.
          </p>
        </div>
      `;

      materialSeparatePages = buildMaterialSeparatePages(
        materialRowsData,
        kop,
        foot,
        nomor
      );
    }
  }
}

// ===== ADENDUM =====
else if (jenis === 'adendum' && kejadianText.trim() !== '') {
  tambahan = `
    <h5>Keterangan Kejadian</h5>
    <div class='justify'>${kejadian}</div>
  `;
}

/* ===== LAMPIRAN FIX (TIDAK KE-CROP) ===== */
let lampiranFiles = filesArray;
let total = lampiranFiles.length;

// tentukan kolom
let kolom = 1;
if(total == 1) kolom = 1;
else if(total == 2) kolom = 2;
else if(total <= 4) kolom = 2;
else kolom = 3;

// mulai HTML
let lampiranHTML = `
<div style="
  display:grid;
  grid-template-columns: repeat(${kolom}, 1fr);
  gap:10px;
  height:100%;
">
`;

// isi gambar
for(let i=0; i<total; i++){
  let url = URL.createObjectURL(lampiranFiles[i]);

  lampiranHTML += `
    <div style="
      display:flex;
      align-items:center;
      justify-content:center;
      border:1px solid #ccc;
      padding:5px;
    ">
      <img src="${url}" style="
        max-width:100%;
        max-height:240mm;
        object-fit:contain;
      ">
    </div>
  `;
}

lampiranHTML += `</div>`;

/* ===== KOP ===== */
function kop(){
return `
<div class='kop'>
  <div class='kop-left'>
    <img src='${logo}'>
  </div>

  <div class='kop-right'>
    <div class='kop-title'>RAJA SUKSES PROPERTINDO</div>
    <div>Jl. Trusmi Kulon No. 148</div>
    <div>Telp. (0231) 321416 Plered - Cirebon</div>
  </div>
</div>

<!-- GARIS KOP -->
<div class="kop-line"></div>
`;
}

/* ===== FOOTER ===== */
function foot(){
return `
<div class='surat-footer'>
  <img src='${footer}'>
</div>
`;
}

if (jenis === "urugan") {
  const pageUrugan = buildUruganPages(kop, foot);

  document.getElementById("output").innerHTML = pageUrugan;

  requestAnimationFrame(() => {

  fitFirstPage();

  applyPreviewZoom();


  setTimeout(() => {

    fitFirstPage();

    applyPreviewZoom();

  }, 250);

});

  scrollToPreview();
  return;
}

if (jenis === "opname") {
  const pageOpname = buildOpnamePages(kop, foot);

  document.getElementById("output").innerHTML = pageOpname;

  requestAnimationFrame(() => {
    fitFirstPage();
    setTimeout(fitFirstPage, 250);
  });

  scrollToPreview();
  return;
}

/* ===== PAGE 1 ===== */
let page1 = `
<div class="page ${compactClass}" id="pageSurat">
${kop()}

<h4 class="title-ba">BERITA ACARA</h4>
<p class="nomor-ba">${nomor}</p>

${jenis === "biaya" ? `
  <p class="subjudul-ba4">
    ${document.getElementById("keteranganBiaya").value || "Pengajuan Biaya"}
  </p>
` : ""}

<div class="ba-body">

  ${kalimatPembuka ? `
  <p class="identitas-ba">
    ${kalimatPembuka}
  </p>
` : ""}

  <div class="content-flex content-area ${contentClass}">
    ${latarHTML}
    ${tujuanHTML}
    ${tambahan}
    ${penutupHTML}
  </div>

<div class="${ttdContainerClass}">
  ${ttdHTML}
</div>

</div>

${foot()}

</div>`;

/* ===== PAGE 2 DST KHUSUS LAMPIRAN ===== */
let page2 = buildLampiranPages(lampiranFiles, kop, foot);

document.getElementById("output").innerHTML = page1 + materialSeparatePages + page2;

/* Cek tinggi aktual halaman.
   Font hanya dipadatkan jika benar-benar overflow.
*/
requestAnimationFrame(() => {
  fitFirstPage();
  setTimeout(fitFirstPage, 250);
});
}


function buildLampiranPages(lampiranFiles, kop, foot) {
  if (!lampiranFiles || lampiranFiles.length === 0) {
    return "";
  }

  const perPage = 4;
  let html = "";

  for (let start = 0; start < lampiranFiles.length; start += perPage) {
    const chunk = lampiranFiles.slice(start, start + perPage);
    const jumlah = chunk.length;

    let gridClass = "lampiran-grid-1";

    if (jumlah === 2) {
      gridClass = "lampiran-grid-2";
    } else if (jumlah === 3) {
      gridClass = "lampiran-grid-3";
    } else if (jumlah >= 4) {
      gridClass = "lampiran-grid-4";
    }

    let itemsHTML = "";

    chunk.forEach((file, index) => {
      const url = URL.createObjectURL(file);
      const nomorFoto = start + index + 1;

      itemsHTML += `
        <div class="lampiran-item">
          <img src="${url}" alt="Lampiran ${nomorFoto}">
        </div>
      `;
    });

    html += `
      <div class="page page-lampiran">
        ${kop()}

        <h4 class="title-ba">LAMPIRAN</h4>
        <p class="nomor-ba">Evidence Foto ${start + 1} - ${start + jumlah}</p>

        <div class="lampiran-body">
          <div class="lampiran-grid-page ${gridClass}">
            ${itemsHTML}
          </div>
        </div>

        ${foot()}
      </div>
    `;
  }

  return html;
}

const dropArea = document.getElementById("dropArea");
const inputFile = document.getElementById("lampiran");
const previewBox = document.getElementById("previewLampiran");

let filesArray = [];

// klik = buka file
dropArea.addEventListener("click", () => inputFile.click());

// drag over
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("dragover");
});

// drag leave
dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("dragover");
});

// drop file
dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("dragover");

  const files = Array.from(e.dataTransfer.files);
  handleFiles(files);
});

// pilih manual
inputFile.addEventListener("change", () => {
  handleFiles(Array.from(inputFile.files));
});

// proses file
function handleFiles(files){
  files.forEach(file => {
    if(file.type.startsWith("image/")){
      filesArray.push(file);
    }
  });

  renderPreview();
}

// tampilkan preview
function renderPreview(){
  previewBox.innerHTML = "";

  filesArray.forEach((file, index) => {
    let url = URL.createObjectURL(file);

    previewBox.innerHTML += `
      <div style="position:relative">
        <img src="${url}">
        <button onclick="removeFile(${index})" style="
          position:absolute;
          top:2px;
          right:2px;
          background:red;
          color:white;
          border:none;
          border-radius:50%;
          width:20px;
          height:20px;
          font-size:12px;
        ">×</button>
      </div>
    `;
  });
}

function getJumlahRitTargetUrugan(){
  const jumlahInput = Number(document.getElementById("jumlahRitUrugan").value || 0);
  const jumlahRitCard = uruganRitFiles.length || 0;

  return Math.max(jumlahInput, jumlahRitCard);
}

function handleNotaUruganFiles(event){
  const files = Array.from(event.target.files);
  tambahNotaUrugan(files);

  event.target.value = "";
}

function dropNotaUruganFiles(event, el){
  event.preventDefault();
  el.classList.remove("dragover");

  const files = Array.from(event.dataTransfer.files);
  tambahNotaUrugan(files);
}

function tambahNotaUrugan(files){
  let imageFiles = files.filter(file => file.type.startsWith("image/"));
  const maxNota = getJumlahRitTargetUrugan();

  if (maxNota <= 0) {
    showToast("Isi jumlah rit atau tambahkan dokumentasi rit terlebih dahulu.", "warning");
    return;
  }

  let slotTersedia = maxNota - uruganNotaFiles.length;

  if (slotTersedia <= 0) {
    showToast(`Foto nota sudah maksimal ${maxNota} sesuai jumlah rit.`, "warning");
    return;
  }

  if (imageFiles.length > slotTersedia) {
    showToast(`Maksimal ${maxNota} foto nota. Hanya ${slotTersedia} foto yang ditambahkan.`, "warning");
    imageFiles = imageFiles.slice(0, slotTersedia);
  }

  uruganNotaFiles = uruganNotaFiles.concat(imageFiles);
  renderNotaUruganPreview();
}

function renderNotaUruganPreview(){
  const container = document.getElementById("previewNotaUrugan");
  if (!container) return;

  const maxNota = getJumlahRitTargetUrugan();

  if (maxNota > 0 && uruganNotaFiles.length > maxNota) {
    uruganNotaFiles = uruganNotaFiles.slice(0, maxNota);
  }

  let html = `
    <div class="nota-urugan-status">
      Foto nota: ${uruganNotaFiles.length}/${maxNota || 0}
    </div>
  `;

  if (uruganNotaFiles.length === 0) {
    html += `
      <div class="urugan-preview-empty">
        Belum ada foto nota
      </div>
    `;
  } else {
    uruganNotaFiles.forEach((file, index) => {
      const url = URL.createObjectURL(file);

      html += `
        <div class="urugan-preview-item">
          <img src="${url}">
          <span>Nota Rit ${index + 1}</span>
          <button type="button" onclick="hapusNotaUrugan(${index})" class="urugan-remove-photo">×</button>
        </div>
      `;
    });
  }

  container.innerHTML = html;
}

function hapusNotaUrugan(index){
  uruganNotaFiles.splice(index, 1);
  renderNotaUruganPreview();
}

// hapus file
function removeFile(index){
  filesArray.splice(index,1);
  renderPreview();
}

/* =========================================================
   MASTER PIHAK
========================================================= */

const MASTER_PIHAK_KEY = "masterPihak";


/* =========================================================
   GOOGLE SHEETS DATABASE API
========================================================= */

const DATABASE_API_URL =
  "https://script.google.com/macros/s/AKfycbyCN712Er-X-YO9ucdEsUbLOODWQ2dOKxwRmEfJ2wOuq1913btHpaQZav3NCe4AXAZ5/exec";

const MASTER_PIHAK_TABLE = "PIHAK";

const MASTER_PROJECT_TABLE = "PROJECTS";

const MASTER_USER_TABLE = "USERS";

/* =========================================================
   GET PIHAK DARI GOOGLE SHEETS
========================================================= */

async function fetchMasterPihakFromAPI() {

  const response =
    await fetch(
      DATABASE_API_URL +
      "?table=" +
      MASTER_PIHAK_TABLE,
      {
        method: "GET",
        cache: "no-store"
      }
    );


  if (!response.ok) {

    throw new Error(
      "Gagal terhubung ke database."
    );

  }


  const result =
    await response.json();


  if (!result.success) {

    throw new Error(
      result.message ||
      "Gagal mengambil Master Pihak."
    );

  }


  return Array.isArray(result.data)
    ? result.data
    : [];

}


/* =========================================================
   POST REQUEST
========================================================= */

async function sendMasterPihakRequest(
  payload
) {

  const response =
    await fetch(
      DATABASE_API_URL,
      {
        method: "POST",

        /*
          Sengaja memakai text/plain.

          Ini membantu penggunaan Apps Script
          dari GitHub Pages tanpa preflight
          CORS application/json.
        */

        headers: {
          "Content-Type":
            "text/plain;charset=utf-8"
        },

        body:
          JSON.stringify(payload)
      }
    );


  if (!response.ok) {

    throw new Error(
      "Database tidak merespons."
    );

  }


  const result =
    await response.json();


  if (!result.success) {

    throw new Error(
      result.message ||
      "Operasi database gagal."
    );

  }


  return result;

}

/* =========================================================
   GET / SET DATA
========================================================= */

function getMasterPihak() {

  try {

    const data =
      JSON.parse(
        localStorage.getItem(
          MASTER_PIHAK_KEY
        )
      );

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    return [];

  }

}


function setMasterPihak(data) {

  localStorage.setItem(
    MASTER_PIHAK_KEY,
    JSON.stringify(data)
  );

}


/* =========================================================
   CREATE ID
========================================================= */

function createMasterPihakId() {

  return (
    "PHK-" +
    Date.now() +
    "-" +
    Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()
  );

}


/* =========================================================
   INITIALIZE / MIGRATION
========================================================= */

function initializeMasterPihak() {

  const existing =
    getMasterPihak();


  /*
    Jika Master Pihak sudah pernah dibuat,
    jangan isi ulang data default.
  */

  if (existing.length) {
    return;
  }


  /*
    Cek dataOrang lama.
    Jika sebelumnya user sudah pernah
    menambah pihak dari BA, datanya
    otomatis dimigrasikan.
  */

  let oldData = [];

  try {

    oldData =
      JSON.parse(
        localStorage.getItem(
          "dataOrang"
        )
      ) || [];

  } catch (error) {

    oldData = [];

  }


  /*
    Default lama jika dataOrang
    belum pernah tersimpan.
  */

  if (!oldData.length) {

    oldData = [

      {
        nama:
          "Khalid Rizky Pratama",

        jabatan:
          "Pelaksana Project"
      },

      {
        nama:
          "Tedi Yanuar",

        jabatan:
          "Project Manager"
      },

      {
        nama:
          "Teuku Raja Sri Mustika",

        jabatan:
          "GM Production"
      }

    ];

  }


  const now =
    new Date().toISOString();


  const migrated =
    oldData.map(item => ({

      id:
        createMasterPihakId(),

      nama:
        item.nama || "",

      jabatan:
        item.jabatan || "",

      department:
        item.department || "",

      status:
        "aktif",

      createdAt:
        now,

      updatedAt:
        now

    }));


  setMasterPihak(
    migrated
  );

}


/* =========================================================
   COMPATIBILITY DATA ORANG
========================================================= */

/*
  Beberapa fungsi BA lama masih menggunakan
  variable dataOrang.

  Variable ini tetap dipertahankan supaya
  fungsi BA existing tidak rusak.
*/

let dataOrang = [];


function syncDataOrangFromMaster() {

  const master =
    getMasterPihak();


  dataOrang =
    master
      .filter(
        item =>
          item.status === "aktif"
      )
      .map(item => ({

        id:
          item.id,

        nama:
          item.nama,

        jabatan:
          item.jabatan,

        department:
          item.department || ""

      }));


  /*
    Cache localStorage.

    Ini bukan database utama lagi.
    Hanya fallback jika internet/API bermasalah.
  */

  localStorage.setItem(
    "dataOrang",
    JSON.stringify(dataOrang)
  );

}

/* =========================================================
   LOAD MASTER PIHAK DATABASE
========================================================= */

async function loadMasterPihakDatabase(
  showLoading = true
) {

  const tbody =
    document.getElementById(
      "masterPihakList"
    );


  try {

    if (
      showLoading &&
      tbody
    ) {

      tbody.innerHTML = `

        <tr>

          <td
            colspan="5"
            class="master-pihak-empty"
          >
            Mengambil data database...
          </td>

        </tr>

      `;

    }


    const data =
      await fetchMasterPihakFromAPI();


    /*
      Google Sheets sekarang menjadi
      sumber data utama.
    */

    setMasterPihak(
      data
    );


    syncDataOrangFromMaster();

    loadDropdown();

    renderMasterPihak();


    return data;


  } catch (error) {

    console.error(
      "MASTER PIHAK API:",
      error
    );


    /*
      Jika database tidak dapat diakses,
      gunakan cache terakhir.
    */

    syncDataOrangFromMaster();

    loadDropdown();

    renderMasterPihak();


    if (showLoading) {

      showToast(
        "Database online tidak dapat diakses. Menggunakan data terakhir.",
        "#f79009"
      );

    }


    return getMasterPihak();

  }

}


/* =========================================================
   LOAD DROPDOWN SELURUH BA
========================================================= */

function loadDropdown() {

  syncDataOrangFromMaster();

    if (
    typeof refreshPemborongInfra === "function"
  ) {

    refreshPemborongInfra();

  }


  const dropdownIds = [

    /* BA MATERIAL */

    "nama1",
    "nama2",
    "nama3",
    "nama4",


    /* BA OPNAME */

    "namaPihak1OpnameSelect",
    "namaPihak2OpnameSelect",
    "namaDiperiksaOpnameSelect",
    "namaDiketahuiOpnameSelect"

  ];


  dropdownIds.forEach(id => {

    const select =
      document.getElementById(id);


    if (!select) {
      return;
    }


    /*
      Simpan ID pihak yang sedang dipilih
      sebelum dropdown dirender ulang.
    */

    let selectedId = "";

    const oldIndex =
      select.value;


    if (
      oldIndex !== "" &&
      dataOrang[oldIndex]
    ) {

      selectedId =
        dataOrang[oldIndex].id;

    }


    select.innerHTML =
      `<option value="">
        -- Pilih Pihak --
      </option>`;


    dataOrang.forEach(
      (item, index) => {

        const option =
          document.createElement(
            "option"
          );


        /*
          Kita tetap menggunakan index
          sebagai value supaya setJabatan()
          dan sistem BA existing tetap aman.
        */

        option.value =
          index;


        option.textContent =
          item.nama;


        option.dataset.pihakId =
          item.id;


        select.appendChild(
          option
        );

      }
    );


    /*
      Restore pilihan jika masih tersedia.
    */

    if (selectedId) {

      const options =
        Array.from(
          select.options
        );


      const target =
        options.find(
          option =>
            option.dataset.pihakId ===
            selectedId
        );


      if (target) {

        select.value =
          target.value;

      }

    }

  });

}


/* =========================================================
   AUTO ISI JABATAN
========================================================= */

function setJabatan(
  select,
  targetId
) {

  const index =
    select.value;


  const input =
    document.getElementById(
      targetId
    );


  if (!input) {
    return;
  }


  if (
    index !== "" &&
    dataOrang[index]
  ) {

    input.value =
      dataOrang[index].jabatan;

  } else {

    input.value = "";

  }


  /*
    Trigger event supaya live preview BA
    ikut membaca perubahan jabatan.
  */

  input.dispatchEvent(
    new Event(
      "input",
      {
        bubbles: true
      }
    )
  );

}


/* =========================================================
   OPEN MODAL
========================================================= */

function openPihakModal(id = null) {

  const modal =
    document.getElementById(
      "pihakModal"
    );


  if (!modal) {
    return;
  }


  document.getElementById(
    "pihakEditId"
  ).value = "";


  document.getElementById(
    "pihakNama"
  ).value = "";


  document.getElementById(
    "pihakJabatan"
  ).value = "";


  document.getElementById(
    "pihakDepartemen"
  ).value = "";


  document.getElementById(
    "pihakStatus"
  ).value = "aktif";


  document.getElementById(
    "pihakModalTitle"
  ).textContent =
    "Tambah Pihak";


  /*
    MODE EDIT
  */

  if (id) {

    const pihak =
      getMasterPihak()
        .find(
          item =>
            item.id === id
        );


    if (!pihak) {
      return;
    }


    document.getElementById(
      "pihakEditId"
    ).value =
      pihak.id;


    document.getElementById(
      "pihakNama"
    ).value =
      pihak.nama || "";


    document.getElementById(
      "pihakJabatan"
    ).value =
      pihak.jabatan || "";


    document.getElementById(
      "pihakDepartemen"
    ).value =
      pihak.department || "";


    document.getElementById(
      "pihakStatus"
    ).value =
      pihak.status || "aktif";


    document.getElementById(
      "pihakModalTitle"
    ).textContent =
      "Edit Pihak";

  }


  modal.classList.add(
    "active"
  );


  setTimeout(() => {

    document.getElementById(
      "pihakNama"
    )?.focus();

  }, 100);

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closePihakModal() {

  const modal =
    document.getElementById(
      "pihakModal"
    );


  if (!modal) {
    return;
  }


  modal.classList.remove(
    "active"
  );

}


/* =========================================================
   SAVE MASTER PIHAK
========================================================= */

async function saveMasterPihak() {

  const saveButton =
    document.querySelector(
      ".pihak-save-btn"
    );

  const id =
    document.getElementById(
      "pihakEditId"
    ).value;

  const nama =
    document.getElementById(
      "pihakNama"
    ).value.trim();

  const jabatan =
    document.getElementById(
      "pihakJabatan"
    ).value.trim();

  const department =
    document.getElementById(
      "pihakDepartemen"
    ).value.trim();

  const status =
    document.getElementById(
      "pihakStatus"
    ).value;


  /* =========================
     VALIDASI
  ========================= */

  if (!nama) {

    showToast(
      "Nama pihak wajib diisi.",
      "#dc3545"
    );

    return;
  }


  if (!jabatan) {

    showToast(
      "Jabatan wajib diisi.",
      "#dc3545"
    );

    return;
  }


  /* =========================
     CEK DUPLIKAT
  ========================= */

  const existing =
    getMasterPihak();

  const duplicate =
    existing.find(item =>

      String(item.nama || "")
        .trim()
        .toLowerCase()
        ===
      nama.toLowerCase()

      &&

      String(item.id) !==
      String(id)

    );


  if (duplicate) {

    showToast(
      "Nama pihak sudah tersedia.",
      "#dc3545"
    );

    return;
  }


  const data = {

    nama: nama,

    jabatan: jabatan,

    department: department,

    status: status

  };


  /* =========================
     MULAI LOADING
  ========================= */

  showGlobalLoading(
    id
      ? "Memperbarui pihak..."
      : "Menyimpan pihak..."
  );


  try {

    if (saveButton) {

      saveButton.disabled = true;

      saveButton.textContent =
        "Menyimpan...";

    }


    /* =========================
       UPDATE
    ========================= */

    if (id) {

      await sendMasterPihakRequest({

        action: "update",

        table:
          MASTER_PIHAK_TABLE,

        id: id,

        data: data

      });

    }


    /* =========================
       CREATE
    ========================= */

    else {

      await sendMasterPihakRequest({

        action: "create",

        table:
          MASTER_PIHAK_TABLE,

        data: data

      });

    }


    updateGlobalLoading(
      "Memperbarui data pihak..."
    );


    /*
      Ambil ulang data dari
      Google Sheets
    */

    await loadMasterPihakDatabase(
      false
    );


    closePihakModal();

    logActivityBA(

      id ? "PIHAK_UPDATE" : "PIHAK_CREATE",

      id
        ? "Data pihak diperbarui."
        : "Pihak baru ditambahkan."

    );


    showToast(

      id
        ? "Data pihak berhasil diperbarui."
        : "Pihak berhasil ditambahkan.",

      "success"

    );


  } catch (error) {

    console.error(
      "Gagal menyimpan pihak:",
      error
    );


    showToast(
      "Gagal menyimpan ke database: " +
      error.message,
      "#dc3545"
    );


  } finally {

    /* =========================
       MATIKAN LOADING
    ========================= */

    hideGlobalLoading();


    if (saveButton) {

      saveButton.disabled =
        false;

      saveButton.textContent =
        "Simpan Pihak";

    }

  }

}


/* =========================================================
   DELETE MASTER PIHAK
========================================================= */

async function deleteMasterPihak(id) {

  const pihak =
    getMasterPihak();


  const target =
    pihak.find(
      item =>
        String(item.id) ===
        String(id)
    );


  if (!target) {

    showToast(
      "Data pihak tidak ditemukan.",
      "#dc3545"
    );

    return;
  }


  /* =========================
     KONFIRMASI DULU
  ========================= */

const confirmDelete =
  await showConfirm({
    title: "Hapus Pihak?",
    message: `Yakin ingin menghapus "${target.nama}"?`,
    description: "Pihak ini tidak akan tersedia lagi pada dropdown BA.",
    confirmText: "Hapus Pihak",
    type: "danger"
  });


  if (!confirmDelete) {
    return;
  }


  /* =========================
     MULAI LOADING
  ========================= */

  showGlobalLoading(
    "Menghapus pihak..."
  );


  try {

    await sendMasterPihakRequest({

      action: "delete",

      table:
        MASTER_PIHAK_TABLE,

      id: id

    });


    updateGlobalLoading(
      "Memperbarui data pihak..."
    );


    /*
      Ambil ulang database
      Google Sheets
    */

    await loadMasterPihakDatabase(
      false
    );

    logActivityBA(
      "PIHAK_DELETE",
      "Data pihak berhasil dihapus.",
      id
    );


    showToast(
      "Pihak berhasil dihapus.",
      "success"
    );


  } catch (error) {

    console.error(
      "Gagal menghapus pihak:",
      error
    );


    showToast(
      "Gagal menghapus data: " +
      error.message,
      "#dc3545"
    );


  } finally {

    /* =========================
       MATIKAN LOADING
    ========================= */

    hideGlobalLoading();

  }

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapePihakHTML(value) {

  return String(
    value ?? ""
  )

    .replaceAll(
      "&",
      "&amp;"
    )

    .replaceAll(
      "<",
      "&lt;"
    )

    .replaceAll(
      ">",
      "&gt;"
    )

    .replaceAll(
      '"',
      "&quot;"
    )

    .replaceAll(
      "'",
      "&#039;"
    );

}


/* =========================================================
   RENDER MASTER PIHAK
========================================================= */

/* =========================================================
   HELPER AVATAR MASTER PIHAK
========================================================= */

function getPihakInitial(nama) {

  const words = String(nama || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return words
    .slice(0, 2)
    .map(word => word.charAt(0))
    .join("")
    .toUpperCase() || "?";

}

function renderMasterPihak() {

  initializeMasterPihak();


  const pihak =
    getMasterPihak();


  const search =
    (
      document.getElementById(
        "pihakSearch"
      )?.value || ""
    )
      .trim()
      .toLowerCase();


  const status =
    document.getElementById(
      "pihakStatusFilter"
    )?.value || "";


  const filtered =
    pihak.filter(item => {


      /* STATUS */

      if (
        status &&
        item.status !== status
      ) {

        return false;

      }


      /* SEARCH */

      if (search) {

        const text =
          (
            (item.nama || "") +
            " " +
            (item.jabatan || "") +
            " " +
            (item.department || "")
          )
            .toLowerCase();


        if (
          !text.includes(search)
        ) {

          return false;

        }

      }


      return true;

    });


  /* SUMMARY */

  const total =
    document.getElementById(
      "pihakTotal"
    );


  const aktif =
    document.getElementById(
      "pihakAktif"
    );


  if (total) {

    total.textContent =
      pihak.length;

  }


  if (aktif) {

    aktif.textContent =
      pihak.filter(
        item =>
          item.status === "aktif"
      ).length;

  }


  /* TABLE */

  const tbody =
    document.getElementById(
      "masterPihakList"
    );


  if (!tbody) {
    return;
  }


  if (!filtered.length) {

    tbody.innerHTML = `

      <tr>

        <td
          colspan="5"
          class="master-pihak-empty"
        >

          Data pihak tidak ditemukan.

        </td>

      </tr>

    `;

    return;

  }


  tbody.innerHTML =
    filtered.map(item => `

      <tr>

        <td>

          <div class="pihak-person">

            <span class="pihak-avatar" aria-hidden="true">
              ${escapePihakHTML(
                getPihakInitial(item.nama)
              )}
            </span>

            <strong>
              ${escapePihakHTML(item.nama)}
            </strong>

          </div>

        </td>


        <td>

          ${escapePihakHTML(
            item.jabatan
          )}

        </td>


        <td>

          <span class="pihak-department">

            ${escapePihakHTML(
              item.department || "-"
            )}

          </span>

        </td>


        <td>

          <span
            class="pihak-status
            ${item.status}"
          >

            ${
              item.status === "aktif"
                ? "Aktif"
                : "Nonaktif"
            }

          </span>

        </td>


        <td>

          <div class="pihak-action-group">

            <button
              type="button"
              class="pihak-edit-btn"
              onclick="openPihakModal('${item.id}')"
            >
              Edit
            </button>


            <button
              type="button"
              class="pihak-delete-btn"
              onclick="deleteMasterPihak('${item.id}')"
            >
              Hapus
            </button>

          </div>

        </td>

      </tr>

    `).join("");

}


/* =========================================================
   INITIAL LOAD
========================================================= */

/* =========================================================
   MASTER PIHAK INITIAL CACHE
========================================================= */

syncDataOrangFromMaster();


document.addEventListener(
  "DOMContentLoaded",
  function() {

    loadMasterPihakDatabase(
      false
    );

  }
);

$(document).ready(function() {
  $("#nama1, #nama2, #nama3, #nama4, #namaPihak1OpnameSelect, #namaPihak2OpnameSelect, #namaDiperiksaOpnameSelect, #namaDiketahuiOpnameSelect").select2({
    placeholder: "Cari nama...",
    width: "100%"
  });
});


/* =========================================================
   Fungsi tambahan agar tombol export tidak error
========================================================= */


function exportToWord() {
  generate();

  const output = document.getElementById("output").innerHTML;
  const html = `
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Berita Acara</title>
        <style>
          body {
            font-family: "Times New Roman", Times, serif;
            font-size: 12pt;
            line-height: 1.45;
          }
          h4 {
            text-align: center;
            font-size: 14pt;
            font-weight: bold;
            text-decoration: underline;
          }
          h5 {
            font-size: 12pt;
            font-weight: bold;
          }
          p {
            text-align: justify;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10.5pt;
          }
          th, td {
            border: 1px solid #000;
            padding: 4px;
          }
          th {
            text-align: center;
            font-weight: bold;
          }
          .center {
            text-align: center;
          }
          .ttd-container {
            display: flex;
            justify-content: space-between;
            text-align: center;
            margin-top: 40px;
          }
          .ttd-box {
            width: 31%;
          }
          .nama-ttd {
            font-weight: bold;
            text-decoration: underline;
          }
          .jabatan-ttd {
            font-style: italic;
          }
        </style>
      </head>
      <body>${output}</body>
    </html>
  `;

  const blob = new Blob(["\ufeff", html], {
    type: "application/msword"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Berita_Acara.doc";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/* =========================================================
   =========================================================
   BA GENERATOR — DESIGN B CONTROLLER
   VERSION 1.0
   =========================================================
   ========================================================= */


/* =========================================================
   01. STATE
========================================================= */

let currentBAStep = 1;
let previewZoom = 1;
let previewManualZoom = false;

function applyPreviewZoom() {
  const output = document.getElementById("output");

  if (!output) return;

  output.style.transformOrigin = "top left";
  output.style.transform = `scale(${previewZoom})`;
}


/* =========================================================
   AUTO FIT PREVIEW SESUAI LEBAR PANEL
========================================================= */

function fitPreviewToContainer() {

  // kalau user sudah menekan + / -, jangan auto reset
  if (previewManualZoom) return;

  const output = document.getElementById("output");

  const previewBody =
    document.querySelector(".preview-modern-body") ||
    document.querySelector(".preview-workspace-card") ||
    document.querySelector(".workspace-preview");

  if (!output || !previewBody) return;

  const page = output.querySelector(".page");

  if (!page) return;


  /*
    Ambil lebar asli halaman A4.
    offsetWidth tidak terpengaruh transform scale.
  */
  const pageWidth = page.offsetWidth;

  /*
    Lebar panel yang tersedia.
    Dikurangi sedikit supaya ada margin kiri-kanan.
  */
  const availableWidth =
    previewBody.clientWidth - 32;


  if (!pageWidth || !availableWidth) return;


  let scale = availableWidth / pageWidth;


  /*
    Jangan otomatis memperbesar lebih dari 100%.
    Tapi boleh mengecil mengikuti layar.
  */
  scale = Math.min(scale, 1);


  /*
    Batas minimum supaya tidak terlalu kecil.
  */
  scale = Math.max(scale, 0.35);


  previewZoom = scale;

  applyPreviewZoom();
}




/* =========================================================
   02. PAGE NAVIGATION
========================================================= */

function openPage(pageName) {

/* GLOBAL MENU ACCESS CONTROL */

if (!canAccessBAMenu(pageName)) {

  showToast(
    "Akses ditolak! Anda tidak memiliki izin membuka menu ini.",
    "danger"
  );

  return false;

}

  sessionStorage.setItem("BA_ACTIVE_PAGE", pageName);

  /* TRACK BA FORM USAGE */

if (pageName === "buatBA") {

  window.baFormVisited = true;

}

  /* RESET HALAMAN PENGATURAN */

  if (pageName === "pengaturan") {

    closeSettingsBA();

  }

  const pages =
    document.querySelectorAll(".app-page");

  const menus =
    document.querySelectorAll(".sidebar-item");


  /* -----------------------------------------
     Hide seluruh page
  ----------------------------------------- */

  pages.forEach(page => {

    page.classList.remove("active");

  });


  /* -----------------------------------------
     Show target page
  ----------------------------------------- */

  const targetPage =
    document.getElementById(
      "page-" + pageName
    );


  if (targetPage) {

    targetPage.classList.add("active");

  }


  /* -----------------------------------------
     Reset menu sidebar
  ----------------------------------------- */

  menus.forEach(menu => {

    menu.classList.remove("active");

  });


  /* -----------------------------------------
     Active menu
  ----------------------------------------- */

  const targetMenu =
    document.querySelector(
      `.sidebar-item[data-page="${pageName}"]`
    );


  if (targetMenu) {

    targetMenu.classList.add("active");

  }


  /* -----------------------------------------
     Scroll page ke atas
  ----------------------------------------- */

window.scrollTo({
  top: 0,
  behavior: "instant"
});

  /* -----------------------------------------
     Tutup sidebar mobile
  ----------------------------------------- */

  if (window.innerWidth <= 768) {

    const sidebar =
      document.getElementById("sidebar");


    if (sidebar) {

      sidebar.classList.remove(
        "mobile-open"
      );

    }

  }


    /* -----------------------------------------
      Refresh dashboard jika dibuka
    ----------------------------------------- */

    if (pageName === "dashboard") {

      renderDashboard();

      updateLoggedInUserUI();

    }

    if (pageName === "draft") {

      loadDraftDatabase();

    }

    if (pageName === "riwayat") {

      loadBARecordDatabase();

    }

    if (pageName === "laporan") {

      renderLaporan();

    }

    if (pageName === "project") {

      loadMasterProjectDatabase();

    }

    if (pageName === "buatBA") {

      loadMasterProjectDatabase(
        false
      );

    }

    if (pageName === "user") {

      loadMasterUserDatabase();

    }

    if (pageName === "pihak") {

      loadMasterPihakDatabase();

    }

  

}


/* =========================================================
   03. SIDEBAR TOGGLE
   Override fungsi lama
========================================================= */

function toggleSidebar() {

  const sidebar =
    document.getElementById("sidebar");


  if (!sidebar) {

    return;

  }


  /* MOBILE */

  if (window.innerWidth <= 768) {

    sidebar.classList.toggle(
      "mobile-open"
    );

    return;

  }


  /* DESKTOP */

  sidebar.classList.toggle(
    "collapsed"
  );


  /* Simpan preference */

  try {

    localStorage.setItem(

      "baSidebarCollapsed",

      sidebar.classList.contains(
        "collapsed"
      )
        ? "1"
        : "0"

    );

  } catch (error) {

    console.warn(
      "Sidebar preference gagal disimpan.",
      error
    );

  }

}


/* =========================================================
   04. RESTORE SIDEBAR
========================================================= */

function restoreSidebarState() {

  const sidebar =
    document.getElementById("sidebar");


  if (!sidebar) {

    return;

  }


  if (window.innerWidth <= 768) {

    sidebar.classList.remove(
      "collapsed"
    );

    return;

  }


  try {

    const collapsed =
      localStorage.getItem(
        "baSidebarCollapsed"
      );


    if (collapsed === "1") {

      sidebar.classList.add(
        "collapsed"
      );

    } else {

      sidebar.classList.remove(
        "collapsed"
      );

    }

  } catch (error) {

    console.warn(
      "Sidebar preference tidak dapat dibaca.",
      error
    );

  }

}


/* =========================================================
   05. HELPER FLOW STEP BA
========================================================= */

function getBAJenisStepper() {

  const jenisSelect =
    document.getElementById("jenisSelect");

  const jenisHidden =
    document.getElementById("jenis");

  return (
    jenisSelect?.value ||
    jenisHidden?.value ||
    "material"
  );

}


function getBAStepsAktif() {

  const jenis = getBAJenisStepper();

  const page =
    document.getElementById("page-buatBA");

  const jenisDipilih =
    page?.classList.contains("sidebar-type-locked");


  /* FORM HOUSING & INFRA */

  if (

    isJenisFormOpname(jenis) ||

    isJenisFormInfra(jenis)

  ) {

    return [1];

  }


  /* BA STANDARD */

  if (

    jenis === "material" ||

    jenis === "keterangan" ||

    jenis === "adendum" ||

    jenis === "biaya" ||
    jenis === "lembur"

  ) {

    return jenisDipilih

      ? [2, 3, 4]

      : [1, 2, 3, 4];

  }


  /* BA URUGAN */

  if (jenis === "urugan") {

    return jenisDipilih

      ? [2]

      : [1, 2];

  }


  /* BA OPNAME LAPANGAN */

  if (jenis === "opname") {

    return jenisDipilih

      ? [2, 4]

      : [1, 2, 4];

  }


  return jenisDipilih

    ? [2, 3, 4]

    : [1, 2, 3, 4];

}


/* =========================================================
   06. STEP NAVIGATION
========================================================= */

function showBAStep(stepNumber) {

  const jenis =
    getBAJenisStepper();

  const activeSteps =
    getBAStepsAktif();

/* SKIP INFORMATION STEP */

if (

  stepNumber === 1 &&

  !activeSteps.includes(1)

) {

  stepNumber = activeSteps[0];

}

    /* =====================================================
     FORM INFRA - SINGLE PROCESS
  ===================================================== */

  if (isJenisFormInfra(jenis)) {

    currentBAStep = 1;

    setupFormInfraUI();

    return;

  }


  /*
    FORM OPNAME tidak menggunakan
    stepper BA normal.
  */
  if (isJenisFormOpname(jenis)) {

    currentBAStep = 1;

    document
      .querySelectorAll(".ba-step")
      .forEach(step => {

        step.style.display = "none";

      });


    if (
      typeof setupFormOpnameSingleProcess === "function"
    ) {

      setupFormOpnameSingleProcess();

    }


    if (
      typeof syncFormOpnameFinal === "function"
    ) {

      syncFormOpnameFinal();

    }

    return;

  }


  /*
    Jika step yang diminta tidak termasuk
    flow BA aktif, jangan masuk ke step itu.
  */
  if (!activeSteps.includes(stepNumber)) {

    return;

  }


  currentBAStep = stepNumber;


  /* =========================================
     CONTENT STEP
  ========================================= */

  document
    .querySelectorAll(".ba-step-content")
    .forEach(content => {

      content.classList.remove("active");

    });


  const activeContent =
    document.querySelector(
      `[data-step-content="${currentBAStep}"]`
    );


  if (activeContent) {

    activeContent.classList.add("active");

  }


  /* =========================================
     STEPPER INDICATOR
  ========================================= */

  document
    .querySelectorAll(".ba-step")
    .forEach(step => {

      const number =
        Number(step.dataset.step);


      /*
        Step yang tidak dipakai
        benar-benar disembunyikan.
      */
      if (!activeSteps.includes(number)) {

        step.style.display = "none";

        step.classList.remove(
          "active",
          "completed"
        );

        return;

      }


      /*
        Step yang dipakai ditampilkan kembali.
      */
      step.style.display = "";

      /* RENUMBER VISIBLE STEPPER */

        const numberBadge =
          step.querySelector(".ba-step-number");

        if (numberBadge) {

          numberBadge.textContent =
            activeSteps.indexOf(number) + 1;

        }


      step.classList.remove(
        "active",
        "completed"
      );


      const currentIndex =
        activeSteps.indexOf(
          currentBAStep
        );

      const stepIndex =
        activeSteps.indexOf(
          number
        );


      if (
        stepIndex !== -1 &&
        stepIndex < currentIndex
      ) {

        step.classList.add(
          "completed"
        );

      }


      if (
        number === currentBAStep
      ) {

        step.classList.add(
          "active"
        );

      }

    });


  /* =========================================
     PREVIOUS BUTTON
  ========================================= */

  const previousButton =
    document.getElementById(
      "btnPreviousStep"
    );


  if (previousButton) {

    const currentIndex =
      activeSteps.indexOf(
        currentBAStep
      );

    previousButton.disabled =
      currentIndex <= 0;

  }


  /* =========================================
     SYNC FIELD
  ========================================= */

  syncStepByJenis();


  /* =========================================
     NEXT BUTTON
  ========================================= */

  updateNextButton();


  /* =========================================
     SCROLL
  ========================================= */

  const page =
    document.getElementById(
      "page-buatBA"
    );


  if (page) {

    const header =
      page.querySelector(
        ".ba-stepper"
      );


    if (header) {

      const top =
        header.getBoundingClientRect().top +
        window.pageYOffset -
        80;


      window.scrollTo({
        top: top,
        behavior: "instant"
      });

    }

  }

}


/* =========================================================
   07. UPDATE NEXT BUTTON
========================================================= */

function updateNextButton() {

  const button =
    document.getElementById(
      "btnNextStep"
    );


  if (!button) {

    return;

  }


  const jenis =
    getBAJenisStepper();


  if (jenis === "form_opname") {

    button.style.display = "none";

    return;

  }


  button.style.display = "";


  const activeSteps =
    getBAStepsAktif();


  const lastStep =
    activeSteps[
      activeSteps.length - 1
    ];


  /*
    Jika sudah berada di step terakhir,
    tombol berubah menjadi Generate.
  */
  if (
    currentBAStep === lastStep
  ) {

    button.innerHTML =
      "Generate Dokumen";

  } else {

    button.innerHTML =
      `Lanjutkan <span>→</span>`;

  }

}


/* =========================================================
   08. NEXT STEP
========================================================= */

function nextBAStep() {

  const jenis =
    getBAJenisStepper();


  /*
    FORM OPNAME
    Tidak menggunakan tombol lanjut normal.
  */
  if (jenis === "form_opname") {

    if (
      typeof syncFormOpnameFinal === "function"
    ) {

      syncFormOpnameFinal();

    }

    return;

  }


  /*
    Validasi step aktif.
  */
  if (!validateCurrentStep()) {

    return;

  }


  const activeSteps =
    getBAStepsAktif();


  const currentIndex =
    activeSteps.indexOf(
      currentBAStep
    );


  /*
    Safety apabila currentBAStep
    tidak ditemukan.
  */
  if (currentIndex === -1) {

    showBAStep(
      activeSteps[0]
    );

    return;

  }


  /*
    Jika sekarang sudah berada
    di step terakhir = GENERATE.
  */
  if (
    currentIndex ===
    activeSteps.length - 1
  ) {

    if (
      typeof generate === "function"
    ) {

      generate();


      setTimeout(() => {

        if (
          typeof scrollPreviewIntoView === "function"
        ) {

          scrollPreviewIntoView();

        }

      }, 650);

    } else {

      showToast(
        "Fungsi generate tidak ditemukan.",
        "danger"
      );

    }

    return;

  }


  /*
    Masuk ke step berikutnya
    berdasarkan flow BA aktif.
  */
  const nextStep =
    activeSteps[
      currentIndex + 1
    ];


  showBAStep(
    nextStep
  );

}


/* =========================================================
   09. PREVIOUS STEP
========================================================= */

function previousBAStep() {

  const jenis =
    getBAJenisStepper();


  if (jenis === "form_opname") {

    return;

  }


  const activeSteps =
    getBAStepsAktif();


  const currentIndex =
    activeSteps.indexOf(
      currentBAStep
    );


  if (currentIndex <= 0) {

    return;

  }


  const previousStep =
    activeSteps[
      currentIndex - 1
    ];


  showBAStep(
    previousStep
  );

}


/* =========================================================
   10. STEPPER CLICKABLE
========================================================= */

function initStepperClick() {

  document
    .querySelectorAll(".ba-step")
    .forEach(step => {

      step.style.cursor =
        "pointer";


      step.addEventListener(
        "click",
        function () {

          const number =
            Number(
              this.dataset.step
            );


          const activeSteps =
            getBAStepsAktif();


          /*
            Hanya step yang memang
            digunakan yang boleh diklik.
          */
          if (
            !activeSteps.includes(number)
          ) {

            return;

          }


          showBAStep(
            number
          );

        }
      );

    });

}


/* =========================================================
   11. VALIDATION
========================================================= */

function validateCurrentStep() {

  if (getBAJenisStepper() === "lembur") {

  if (currentBAStep === 2) {
    return validateLemburDetails();
  }

  if (currentBAStep === 3) {
    return validateLemburPihak();
  }

  if (currentBAStep === 4) {
    return validateLemburFoto();
  }

}

  if (
    currentBAStep === 1
  ) {

    const jenis =
      document.getElementById(
        "jenisSelect"
      );


    if (
      !jenis ||
      !jenis.value
    ) {

      showToast(
        "Pilih jenis Berita Acara terlebih dahulu.",
        "warning"
      );

      return false;

    }

  }


  return true;

}


/* =========================================================
   12. SYNC STEP BERDASARKAN JENIS BA
========================================================= */

function syncStepByJenis() {

  const jenis =
    getBAJenisStepper();


  const pihakCard =
    document.getElementById(
      "pihakCard"
    );


  const standardTtd =
    document.getElementById(
      "standardTtdLampiranBox"
    );


  const opnameLampiran =
    document.getElementById(
      "opnameLampiranStep"
    );


  const isStandard = [
    "material",
    "keterangan",
    "adendum",
    "biaya",
    "lembur"
  ].includes(jenis);


  const isUrugan =
    jenis === "urugan";


  const isOpname =
    jenis === "opname";


  const isFormOpname =
    isJenisFormOpname(jenis);


  /* =========================================
     PIHAK TERKAIT

     Hanya BA standard.
  ========================================= */

  if (pihakCard) {

    pihakCard.style.display =
      isStandard
        ? "block"
        : "none";

  }


  /* =========================================
     LAMPIRAN STANDARD

     Hanya BA standard.

     URUGAN TIDAK PAKAI LAMPIRAN.
  ========================================= */

  if (standardTtd) {

    standardTtd.style.display =
      isStandard
        ? "block"
        : "none";

  }


  /* =========================================
     LAMPIRAN KHUSUS OPNAME LAPANGAN
  ========================================= */

  if (opnameLampiran) {

    opnameLampiran.style.display =
      isOpname
        ? "block"
        : "none";

  }


  /*
    FORM OPNAME tetap ditangani
    sistem Form Opname yang sudah ada.
  */

  if (
    isFormOpname &&
    typeof setupFormOpnameSingleProcess === "function"
  ) {

    setupFormOpnameSingleProcess();

  }

}


/* =========================================================
   13. WATCH JENIS BA
========================================================= */

function initJenisWatcher() {

  const select =
    document.getElementById(
      "jenisSelect"
    );


  if (!select) {

    return;

  }


  select.addEventListener(
    "change",
    function () {

      setTimeout(() => {

        const jenis =
          getBAJenisStepper();


        /*
          FORM OPNAME
        */
          if (isJenisFormOpname(jenis)) {

          syncStepByJenis();

          if (
            typeof setupFormOpnameSingleProcess ===
            "function"
          ) {

            setupFormOpnameSingleProcess();

          }

          return;

        }


        /*
          Setiap ganti jenis BA,
          kembali ke Step 1.
        */
        showBAStep(1);

      }, 20);

    }
  );

}

/* =====================================================
   RESPONSIVE PREVIEW ZOOM ENGINE
===================================================== */

function applyPreviewZoom() {

  const output = document.getElementById("output");
  const panel = output?.closest(".preview-modern-body");

  if (!output || !panel) return;

  const mobile = window.matchMedia(
    "screen and (max-width: 992px)"
  ).matches;

  const page = output.querySelector(".page");

  /* MOBILE AUTO FIT */

  if (mobile && page) {

    let frame = output.parentElement;

    if (frame.id !== "previewFitFrame") {

      frame = document.createElement("div");
      frame.id = "previewFitFrame";

      output.before(frame);
      frame.appendChild(output);

    }

    const style = getComputedStyle(panel);

    const availableWidth =
      panel.clientWidth
      - parseFloat(style.paddingLeft)
      - parseFloat(style.paddingRight);

    const width = output.offsetWidth;
    const height = output.offsetHeight;

    if (availableWidth <= 0 || !width || !height) return;

    if (!previewManualZoom) {

      previewZoom = Math.min(
        1,
        availableWidth / width
      );

    }

    output.style.transformOrigin = "top left";
    output.style.transform = `scale(${previewZoom})`;
    output.style.marginBottom = "0";

    frame.style.setProperty(
      "--preview-width",
      `${width * previewZoom}px`
    );

    frame.style.setProperty(
      "--preview-height",
      `${height * previewZoom}px`
    );

    return;

  }

  /* EMPTY PREVIEW */

  if (mobile && !page) {

    output.style.transform = "none";
    output.style.marginBottom = "0";

    return;

  }

  /* DESKTOP PREVIEW */

  output.style.transformOrigin = "top center";
  output.style.transform = `scale(${previewZoom})`;

  const height = output.scrollHeight;

  output.style.marginBottom =
    `${height * previewZoom - height}px`;

}


/* ZOOM IN */

function previewZoomIn() {

  previewManualZoom = true;

  previewZoom = Math.min(
    1.4,
    previewZoom + 0.1
  );

  applyPreviewZoom();

}


/* ZOOM OUT */

function previewZoomOut() {

  previewManualZoom = true;

  previewZoom = Math.max(
    0.15,
    previewZoom - 0.1
  );

  applyPreviewZoom();

}


/* RESET — AUTO FIT */

function previewZoomReset() {

  previewManualZoom = false;
  previewZoom = 1;

  applyPreviewZoom();

}


/* AUTOMATIC MOBILE PREVIEW REFRESH */

document.addEventListener("DOMContentLoaded", () => {

  const output = document.getElementById("output");
  const panel = output?.closest(".preview-modern-body");

  if (!output || !panel) return;

  let pending = 0;

  function refreshMobilePreview() {

    if (!matchMedia(
      "screen and (max-width: 992px)"
    ).matches) return;

    cancelAnimationFrame(pending);

    pending = requestAnimationFrame(
      applyPreviewZoom
    );

  }

  new MutationObserver(refreshMobilePreview)
    .observe(output, {
      childList: true
    });

  let lastWidth = -1;

  new ResizeObserver(() => {

    if (panel.clientWidth === lastWidth) return;

    lastWidth = panel.clientWidth;

    refreshMobilePreview();

  }).observe(panel);

  refreshMobilePreview();

});

/* =========================================================
   17. SCROLL PREVIEW
========================================================= */

function scrollPreviewIntoView() {

  const preview =
    document.querySelector(
      ".workspace-preview"
    );


  if (!preview) {

    return;

  }


  /*
    Desktop preview selalu terlihat.
    Scroll hanya penting di tablet/mobile.
  */

  if (window.innerWidth <= 992) {

    preview.scrollIntoView({

      behavior: "smooth",

      block: "start"

    });

  }

}


/* ========================================================= 
   18. DASHBOARD STATS 
========================================================= */ 

function updateDashboardStats() {

  /* =========================
     AMBIL DATA DRAFT
  ========================= */

  let drafts = [];

  if (typeof getAllDrafts === "function") {
    drafts = getAllDrafts();
  } else {
    try {
      drafts =
        JSON.parse(
          localStorage.getItem("baDrafts")
        ) || [];
    } catch (error) {
      drafts = [];
    }
  }

  const totalDraft = drafts.length;


  /* =========================
     UPDATE KPI DRAFT
  ========================= */

  const draftElements = [
    document.getElementById("dashboardDraftCount"),
    document.getElementById("dashboardDraft"),
    document.getElementById("totalDraftDashboard"),
    document.getElementById("statDraft")
  ];

  draftElements.forEach(element => {
    if (element) {
      element.textContent = totalDraft;
    }
  });


  /* =========================
     UPDATE DRAFT SAYA
  ========================= */

  const draftTotal =
    document.getElementById("draftTotal");

  if (draftTotal) {
    draftTotal.textContent = totalDraft;
  }


  /* =========================
     DEBUG
  ========================= */

  console.log(
    "Dashboard Draft:",
    totalDraft
  );

}


/* =========================================================
   19. SET STAT VALUE
========================================================= */

function setStatValue(
  elementId,
  value
) {

  const element =
    document.getElementById(
      elementId
    );


  if (element) {

    element.textContent =
      value;

  }

}


/* =========================================================
   20. GLOBAL SEARCH
========================================================= */

function initGlobalSearch() {

  const input =
    document.getElementById(
      "globalSearch"
    );


  if (!input) {

    return;

  }


  input.addEventListener(
    "keydown",
    function (event) {

      if (event.key !== "Enter") {

        return;

      }


      const keyword =
        input.value
          .trim()
          .toLowerCase();


      if (!keyword) {

        return;

      }


      /*
        Untuk sekarang search berfungsi
        sebagai pencarian menu.
      */


      const routes = [

        {
          keywords: [
            "lampiran",
            "dokumentasi",
            "eaf"
          ],

          page: "lampiran"
        },

        {
          keywords:
            [
              "dashboard",
              "home",
              "beranda"
            ],

          page:
            "dashboard"
        },


        {
          keywords:
            [
              "buat",
              "berita acara",
              "ba",
              "dokumen"
            ],

          page:
            "buatBA"
        },


        {
          keywords:
            [
              "draft"
            ],

          page:
            "draft"
        },


        {
          keywords:
            [
              "riwayat",
              "history"
            ],

          page:
            "riwayat"
        },


        {
          keywords:
            [
              "approval",
              "persetujuan"
            ],

          page:
            "approval"
        },


        {
          keywords:
            [
              "laporan",
              "report"
            ],

          page:
            "laporan"
        },


        {
          keywords:
            [
              "project",
              "proyek"
            ],

          page:
            "project"
        },


        {
          keywords:
            [
              "user",
              "pengguna"
            ],

          page:
            "user"
        },


        {
          keywords:
            [
              "setting",
              "pengaturan"
            ],

          page:
            "pengaturan"
        }

      ];


      const result =
        routes.find(route =>

          route.keywords.some(
            keywordItem =>

              keyword.includes(
                keywordItem
              )

          )

        );


      if (result) {

        openPage(
          result.page
        );


        input.value = "";

      } else {

        showToast(
          "Menu tidak ditemukan.",
          "warning"
        );

      }

    }
  );

}


/* =========================================================
   21. DRAFT STATUS
========================================================= */

function updateDraftStatus() {

  const status =
    document.getElementById("draftStatus");

  if (!status) {
    return;
  }


  const drafts = getAllDrafts();

  const jumlahDraft = drafts.length;


  /* =========================
     SEDANG EDIT DRAFT
  ========================= */

  if (activeDraftId) {

    const activeDraft =
      drafts.find(
        item => item.id === activeDraftId
      );


    if (activeDraft) {

      status.innerHTML = `
        <span class="draft-status-icon">
          ✓
        </span>

        <span>
          Sedang edit draft
        </span>
      `;

      return;

    }

  }


  /* =========================
     ADA DRAFT TERSIMPAN
  ========================= */

  if (jumlahDraft > 0) {

    status.innerHTML = `
      <span class="draft-status-icon">
        ✓
      </span>

      <span>
        ${jumlahDraft} draft tersimpan
      </span>
    `;

  }


  /* =========================
     BELUM ADA DRAFT
  ========================= */

  else {

    status.innerHTML = `
      <span class="draft-status-icon">
        ✓
      </span>

      <span>
        Siap digunakan
      </span>
    `;

  }

}



/* =========================================================
   25. RESIZE
========================================================= */

window.addEventListener(
  "resize",
  function () {

    const sidebar =
      document.getElementById(
        "sidebar"
      );


    if (!sidebar) {

      return;

    }


    if (window.innerWidth > 768) {

      sidebar.classList.remove(
        "mobile-open"
      );


      restoreSidebarState();

    }

  }
);


/* =========================================================
   26. INITIALIZE DESIGN B
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {


    /* Sidebar */

    restoreSidebarState();


    /* Step */

    showBAStep(1);


    /* Step clickable */

    initStepperClick();


    /* Jenis BA */

    initJenisWatcher();


    /* Search */

    initGlobalSearch();


    /* Dashboard */

    updateDashboardStats();


    /* Draft */

    updateDraftStatus();


    /* Zoom */

    applyPreviewZoom();


    /*
      Pastikan halaman awal
      setelah login = Buat BA
    */

    openPage(
      "buatBA"
    );


    /*
      Sync jenis BA setelah seluruh
      script lama selesai init.
    */

    setTimeout(() => {

      syncStepByJenis();

    }, 150);


  }
);

/* =========================================================
   27. LEGACY COMPATIBILITY
========================================================= */

/*
  HTML Design B sudah tidak menggunakan
  floating draftPanel lama.

  Fungsi ini dipertahankan sebagai
  compatibility layer agar login/logout
  lama tidak error.
*/

function showDraft() {

  const panel =
    document.getElementById(
      "draftPanel"
    );


  if (panel) {

    panel.style.display =
      "block";

  }

}


function hideDraft() {

  const panel =
    document.getElementById(
      "draftPanel"
    );


  if (panel) {

    panel.style.display =
      "none";

  }

}


/*
  scrollToForm lama memakai .form-panel,
  sedangkan Design B memakai
  .workspace-form.
*/

function scrollToForm() {

  const form =
    document.querySelector(
      ".workspace-form"
    );


  if (form) {

    form.scrollIntoView({

      behavior: "smooth",

      block: "start"

    });

  }

}


/*
  scrollToPreview lama memakai
  .preview-panel.

  Design B memakai .workspace-preview.
*/

function scrollToPreview() {

  const preview =
    document.querySelector(
      ".workspace-preview"
    );


  if (preview) {

    preview.scrollIntoView({

      behavior: "smooth",

      block: "start"

    });

  }

}

/* =========================================================
   FINAL PRINT HANDLER
========================================================= */

function printBA() {

  const output =
    document.getElementById("output");

  if (!output) {
    return;
  }


  /* Simpan style preview */

  const oldTransform =
    output.style.transform;

  const oldTransformOrigin =
    output.style.transformOrigin;

  const oldMarginBottom =
    output.style.marginBottom;


  /* Hilangkan seluruh zoom preview */

  output.style.transform =
    "none";

  output.style.transformOrigin =
    "top left";

  output.style.marginBottom =
    "0";


  /*
    Tunggu browser menghitung ulang
    ukuran A4 dan seluruh halaman lampiran.
  */

  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      window.print();

    });

  });


  /*
    Setelah print dialog ditutup,
    kembalikan preview.
  */

  const restorePreview = () => {

    output.style.transform =
      oldTransform;

    output.style.transformOrigin =
      oldTransformOrigin;

    output.style.marginBottom =
      oldMarginBottom;


    window.removeEventListener(
      "afterprint",
      restorePreview
    );

  };


  window.addEventListener(
    "afterprint",
    restorePreview
  );

}

/* =========================================================
   FINAL PRINT BA
========================================================= */

function printBA() {

  const output = document.getElementById("output");

  if (!output) {
    return;
  }


  /* Simpan kondisi preview */

  const oldTransform =
    output.style.transform;

  const oldTransformOrigin =
    output.style.transformOrigin;

  const oldWidth =
    output.style.width;

  const oldMinWidth =
    output.style.minWidth;

  const oldHeight =
    output.style.height;

  const oldMargin =
    output.style.margin;


  /* Lepaskan zoom preview */

  output.style.transform =
    "none";

  output.style.transformOrigin =
    "top left";

  output.style.width =
    "210mm";

  output.style.minWidth =
    "210mm";

  output.style.height =
    "auto";

  output.style.margin =
    "0";


  /*
    Paksa browser menghitung ulang:
    page 1 + page lampiran
  */

  void output.offsetHeight;


  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      window.print();

    });

  });


  /* Kembalikan preview setelah dialog print ditutup */

  function restorePreview() {

    output.style.transform =
      oldTransform;

    output.style.transformOrigin =
      oldTransformOrigin;

    output.style.width =
      oldWidth;

    output.style.minWidth =
      oldMinWidth;

    output.style.height =
      oldHeight;

    output.style.margin =
      oldMargin;


    window.removeEventListener(
      "afterprint",
      restorePreview
    );

  }


  window.addEventListener(
    "afterprint",
    restorePreview
  );

}

window.addEventListener("resize", () => {

  if (previewManualZoom) return;

  clearTimeout(window.previewResizeTimer);

  window.previewResizeTimer = setTimeout(() => {
    fitPreviewToContainer();
  }, 100);

});

/* =========================================================
   RUMAH NINGRAT
   BORDER DRAW ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const box =
        document.querySelector(".rn-motion-box");

    if (!box) return;


    const content =
        box.querySelector(".rn-motion-content");

    const slogan =
        box.querySelector(".rn-motion-slogan");

    const top =
        box.querySelector(".rn-border-top");

    const right =
        box.querySelector(".rn-border-right");

    const bottom =
        box.querySelector(".rn-border-bottom");

    const left =
        box.querySelector(".rn-border-left");


    const slogans = [

        "UNTUK HIDUP LEBIH BAIK",

        "SEMUA BISA PUNYA RUMAH"

    ];


    let sloganIndex = 0;


    /* =====================================================
       HELPER
    ===================================================== */

    function wait(ms) {

        return new Promise(resolve =>
            setTimeout(resolve, ms)
        );

    }


    function setTransition(
        element,
        property,
        duration,
        easing = "ease"
    ) {

        element.style.transition =
            `${property} ${duration}ms ${easing}`;

    }


    /* =====================================================
       RESET
    ===================================================== */

    function resetAnimation() {

        content.style.transition = "none";

        content.style.opacity = "0";

        content.style.transform =
            "translateX(-5px)";


        top.style.transition = "none";
        right.style.transition = "none";
        bottom.style.transition = "none";
        left.style.transition = "none";


        top.style.width = "0";

        right.style.height = "0";

        bottom.style.width = "0";

        left.style.height = "0";

    }


    /* =====================================================
       BORDER MASUK
    ===================================================== */

    async function drawBorder() {

        /*
         FASE 1
         GARIS KIRI NAIK
        */

        setTransition(
            left,
            "height",
            220,
            "linear"
        );

        left.style.height = "100%";

        await wait(180);


        /*
         FASE 2
         GARIS ATAS BERGERAK KE KANAN
        */

        setTransition(
            top,
            "width",
            420,
            "linear"
        );

        top.style.width = "100%";

        await wait(330);


        /*
         FASE 3
         GARIS KANAN TURUN
        */

        setTransition(
            right,
            "height",
            200,
            "linear"
        );

        right.style.height = "100%";

        await wait(160);


        /*
         FASE 4
         GARIS BAWAH KE KIRI
        */

        setTransition(
            bottom,
            "width",
            420,
            "linear"
        );

        bottom.style.width = "100%";

        await wait(320);

    }


    /* =====================================================
       TEXT MASUK
    ===================================================== */

    async function showText() {

        content.style.transition =
            "opacity 320ms ease, transform 400ms ease";

        content.style.opacity = "1";

        content.style.transform =
            "translateX(0)";

        await wait(420);

    }


    /* =====================================================
       TEXT KELUAR
    ===================================================== */

    async function hideText() {

        content.style.transition =
            "opacity 260ms ease, transform 320ms ease";

        content.style.opacity = "0";

        content.style.transform =
            "translateX(-7px)";

        await wait(300);

    }


    /* =====================================================
       BORDER KELUAR
    ===================================================== */

    async function eraseBorder() {

        /*
         BAWAH MENDEK KE KANAN
        */

        setTransition(
            bottom,
            "width",
            350,
            "linear"
        );

        bottom.style.width = "0";

        await wait(260);


        /*
         KANAN NAIK
        */

        setTransition(
            right,
            "height",
            180,
            "linear"
        );

        right.style.height = "0";

        await wait(140);


        /*
         ATAS MENDEK
        */

        setTransition(
            top,
            "width",
            350,
            "linear"
        );

        top.style.width = "0";

        await wait(270);


        /*
         KIRI HILANG
        */

        setTransition(
            left,
            "height",
            180,
            "linear"
        );

        left.style.height = "0";

        await wait(200);

    }


    /* =====================================================
       MAIN LOOP
    ===================================================== */

    async function runAnimation() {

        while (true) {

            resetAnimation();


            /*
             GANTI JARGON
            */

            slogan.textContent =
                slogans[sloganIndex];


            /*
             JEDA SEBELUM BORDER MULAI
            */

            await wait(200);


            /*
             BORDER MENGGAMBAR KOTAK
            */

            await drawBorder();


            /*
             RUMAH NINGRAT + JARGON MASUK
            */

            await showText();


            /*
             TAHAN
            */

            await wait(2200);


            /*
             SEMUA TEKS KELUAR
            */

            await hideText();


            /*
             BORDER IKUT TERURAI
            */

            await eraseBorder();


            /*
             GANTI JARGON
            */

            sloganIndex =
                (sloganIndex + 1)
                % slogans.length;


            /*
             JEDA SEBELUM LOOP BERIKUTNYA
            */

            await wait(200);

        }

    }


    runAnimation();

});

function toggleLoginPassword() {

    const input =
        document.getElementById("password");

    if (!input) return;


    if (input.type === "password") {

        input.type = "text";

    } else {

        input.type = "password";

    }

}

/* =========================================================
   DASHBOARD SYSTEM
   PASTE PALING BAWAH script.js
========================================================= */


/* =========================================================
   AMBIL DATA BA
========================================================= */

function getDashboardRecords() {

    let records = [];

    try {

        /*
          Nanti modul Riwayat akan menggunakan penyimpanan ini.
          Dashboard sudah kita siapkan dari sekarang.
        */

        const raw =
            localStorage.getItem("baRecords");

        if (!raw) {
            return [];
        }


        const parsed =
            JSON.parse(raw);


        if (Array.isArray(parsed)) {
            records = parsed;
        }

    } catch (error) {

        console.warn(
            "Dashboard gagal membaca data BA:",
            error
        );

    }


    return records;
}



/* =========================================================
   HELPER SET TEXT
========================================================= */

function dashboardSetText(id, value) {

    const el =
        document.getElementById(id);


    if (el) {
        el.textContent = value;
    }

}



/* =========================================================
   RENDER DASHBOARD
========================================================= */

function renderDashboard() {

    const records =
        getDashboardRecords();


    /* TOTAL */

    const total =
        records.length;



    /* DRAFT
   Draft aktif disimpan terpisah di baDrafts,
   bukan di baRecords.
      */

      let draft = 0;

      try {

          draft =
              typeof getAllDrafts === "function"
                  ? getAllDrafts().length
                  : 0;

      } catch (error) {

          console.warn(
              "Dashboard gagal membaca draft:",
              error
          );

          draft = 0;

      }

      /* =========================================================
        BA BULAN INI
      ========================================================= */

      const sekarang = new Date();

      const bulanSekarang =
          sekarang.getMonth();

      const tahunSekarang =
          sekarang.getFullYear();


      const bulanIni =
          records.filter(item => {

              if (!item.tanggal) {
                  return false;
              }


              const tanggal =
                  new Date(item.tanggal);


              if (isNaN(tanggal.getTime())) {
                  return false;
              }


              return (
                  tanggal.getMonth() === bulanSekarang &&
                  tanggal.getFullYear() === tahunSekarang
              );

          }).length;

/* =========================================================
   BA SELESAI
========================================================= */

const selesai =
    records.filter(item => {

        const status =
            String(
                item.status || ""
            )
            .toLowerCase()
            .trim();


        return (
            status === "selesai" ||
            status === "final"
        );

    }).length;



    /* UPDATE KPI */

    dashboardSetText(
        "statTotalDokumen",
        total
    );


    dashboardSetText(
        "statDraft",
        draft
    );


    dashboardSetText(
        "statBulanIni",
        bulanIni
    );


    dashboardSetText(
    "statSelesai",
        selesai
    );



    dashboardSetText(
        "dashboardDonutTotal",
        total
    );



    /* STATISTIK JENIS */

    const stats = {

        material: 0,

        biaya: 0,

        urugan: 0,

        opname: 0

    };


    records.forEach(item => {

        const jenis =
            String(
                item.jenis ||
                item.jenisBA ||
                ""
            )
            .toLowerCase();


        if (
            jenis.includes("material")
        ) {

            stats.material++;

        }

        else if (
            jenis.includes("biaya")
        ) {

            stats.biaya++;

        }

        else if (
            jenis.includes("urugan")
        ) {

            stats.urugan++;

        }

        else if (
            jenis.includes("opname")
        ) {

            stats.opname++;

        }

    });



    updateDashboardStat(
        "Material",
        stats.material,
        total
    );


    updateDashboardStat(
        "Biaya",
        stats.biaya,
        total
    );


    updateDashboardStat(
        "Urugan",
        stats.urugan,
        total
    );


    updateDashboardStat(
        "Opname",
        stats.opname,
        total
    );



    updateDashboardDonut(
        stats,
        total
    );


    renderDashboardRecent(
        records
    );

}



/* =========================================================
   UPDATE STAT
========================================================= */

function updateDashboardStat(
    name,
    value,
    total
) {

    const percentage =
        total > 0
            ? Math.round(
                (value / total) * 100
              )
            : 0;


    dashboardSetText(
        "stat" + name,
        value
    );


    dashboardSetText(
        "stat" +
        name +
        "Percent",
        percentage + "%"
    );

}



/* =========================================================
   DONUT CHART
========================================================= */

function updateDashboardDonut(
    stats,
    total
) {

    const donut =
        document.querySelector(
            ".dashboard-donut"
        );


    if (!donut) {
        return;
    }


    if (total <= 0) {

        donut.style.background =
            "#e5e7eb";

        return;
    }


    const material =
        (stats.material / total) * 100;


    const biaya =
        (stats.biaya / total) * 100;


    const urugan =
        (stats.urugan / total) * 100;


    const p1 =
        material;


    const p2 =
        p1 + biaya;


    const p3 =
        p2 + urugan;


    donut.style.background = `
        conic-gradient(
            #dc2626 0% ${p1}%,
            #fb7185 ${p1}% ${p2}%,
            #f97316 ${p2}% ${p3}%,
            #fbbf24 ${p3}% 100%
        )
    `;

}



/* =========================================================
   BA TERBARU
========================================================= */

function renderDashboardRecent(records) {

    const tbody =
        document.getElementById(
            "dashboardRecentBA"
        );


    if (!tbody) {
        return;
    }


    if (!records.length) {

        tbody.innerHTML = `

            <tr class="dashboard-empty">

                <td colspan="5">

                    Belum ada Berita Acara.

                </td>

            </tr>

        `;

        return;
    }



    const recent =
        [...records]
        .reverse()
        .slice(0, 5);



    tbody.innerHTML =
        recent.map(item => {


            const status =
                item.status ||
                "Draft";


            const statusClass =
                getDashboardStatusClass(
                    status
                );


            return `

                <tr>

                    <td>

                        ${dashboardEscape(
                            item.nomor ||
                            item.noBA ||
                            "-"
                        )}

                    </td>


                    <td>

                        ${dashboardEscape(
                            item.tanggal ||
                            "-"
                        )}

                    </td>


                    <td>

                        ${dashboardEscape(
                            item.jenis ||
                            item.jenisBA ||
                            "-"
                        )}

                    </td>


                    <td>

                        ${dashboardEscape(
                            item.project ||
                            "-"
                        )}

                    </td>


                    <td>

                        <span
                            class="
                                dashboard-status
                                ${statusClass}
                            "
                        >

                            ${dashboardEscape(
                                status
                            )}

                        </span>

                    </td>

                </tr>

            `;

        })
        .join("");

}



/* =========================================================
   STATUS
========================================================= */

function getDashboardStatusClass(status) {

    const value =
        String(status)
        .toLowerCase();


    if (
        value === "approved" ||
        value === "selesai"
    ) {

        return "approved";

    }


    if (
        value === "pending" ||
        value.includes("menunggu")
    ) {

        return "pending";

    }


    return "draft";

}



/* =========================================================
   ESCAPE HTML
========================================================= */

function dashboardEscape(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}



/* =========================================================
   INITIAL DASHBOARD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderDashboard();

    }
);

/* =========================================================
   DRAFT SAYA — UI
========================================================= */


/* =========================================================
   FORMAT TANGGAL DRAFT
========================================================= */

function formatDraftDate(value) {

  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (isNaN(date.getTime())) {
    return "-";
  }

  return date.toLocaleString(
    "id-ID",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }
  );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeDraftHTML(value) {

  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}


/* =========================================================
   BUAT BA BARU
========================================================= */

function createNewBADraft() {

resetLemburFotoSistem();

nomorBAAktif = "";

nomorBAArsipLama = false;

setDraftValue("nomorOpname", "");
setDraftValue("nomorBiaya", "");
setDraftValue("nomorUrugan", "");

  unlockSidebarBAType();

sessionStorage.removeItem("BA_PENDING_SIDEBAR_TYPE");

  /* Lepaskan draft yang sedang diedit */
  activeDraftId = null;

  /* Keluar dari mode Riwayat */

window.activeBARecordId =
  null;

window.isViewingBARecord =
  false;


/* Aktifkan kembali Finalisasi */

const finalButton =
  document.querySelector(
    ".btn-final-ba"
  );


if (finalButton) {

  finalButton.disabled =
    false;

  finalButton.innerHTML = `

    <span>✓</span>

    Finalisasi BA

  `;

  finalButton.classList.remove(
    "ba-final-disabled"
  );

}

  /* Reset jenis BA */
  const jenis = document.getElementById("jenis");

  if (jenis) {
    jenis.value = "";
  }


  /* Reset custom dropdown jenis */
  const jenisSelect =
    document.getElementById("jenisSelect");

  if (jenisSelect) {
    jenisSelect.value = "";
  }


  /* Reset penandatangan */
  const useTtd4 =
    document.getElementById("useTtd4");

  if (useTtd4) {
    useTtd4.checked = false;
  }


  /* Reset nama */
  if ($("#nama1").length) {
    $("#nama1").val("").trigger("change");
  }

  if ($("#nama2").length) {
    $("#nama2").val("").trigger("change");
  }

  if ($("#nama3").length) {
    $("#nama3").val("").trigger("change");
  }

  if ($("#nama4").length) {
    $("#nama4").val("").trigger("change");
  }


  /* Reset editor */
  if (
    typeof qLatar !== "undefined" &&
    qLatar
  ) {
    qLatar.root.innerHTML = "";
  }

  if (
    typeof qTujuan !== "undefined" &&
    qTujuan
  ) {
    qTujuan.root.innerHTML = "";
  }

  if (
    typeof qKejadian !== "undefined" &&
    qKejadian
  ) {
    qKejadian.root.innerHTML = "";
  }

  if (
    typeof qPenutup !== "undefined" &&
    qPenutup
  ) {
    qPenutup.root.innerHTML = "";
  }


  /* Sinkronisasi tampilan jenis BA */
  if (
    typeof toggleJenis === "function"
  ) {
    toggleJenis();
  }

  if (
    typeof toggleTtd4 === "function"
  ) {
    toggleTtd4();
  }


  /* Buka halaman BA */
  if (
    typeof openPage === "function"
  ) {
    openPage("buatBA");
  }
  


  /* Kembali ke step pertama */
  if (
    typeof showBAStep === "function"
  ) {
    showBAStep(1);
  }


  /* Update status */
  if (
    typeof updateDraftStatus === "function"
  ) {
    updateDraftStatus();
  }

}


/* =========================================================
   RENDER DRAFT LIST
========================================================= */

function renderDraftList() {

  const container =
    document.getElementById(
      "draftList"
    );


  if (!container) {
    return;
  }


  let drafts = getAllDrafts();


  /* =========================
     SEARCH
  ========================= */

  const searchElement =
    document.getElementById(
      "draftSearch"
    );


  const keyword =
    searchElement
      ? searchElement.value
          .toLowerCase()
          .trim()
      : "";


  /* =========================
     FILTER
  ========================= */

  const filterElement =
    document.getElementById(
      "draftFilterJenis"
    );


  const filterJenis =
    filterElement
      ? filterElement.value
      : "";


  /* =========================
     TOTAL
  ========================= */

  const totalElement =
    document.getElementById(
      "draftTotal"
    );


  if (totalElement) {

    totalElement.textContent =
      drafts.length;

  }


  /* =========================
     SORT TERBARU
  ========================= */

  drafts.sort((a, b) => {

    return new Date(
      b.updatedAt || b.createdAt || 0
    ) - new Date(
      a.updatedAt || a.createdAt || 0
    );

  });


  /* =========================
     APPLY FILTER
  ========================= */

  drafts = drafts.filter(
    draft => {

      const jenis =
        String(
          draft.jenis || ""
        ).toLowerCase();


      const judul =
        String(
          draft.judul || ""
        ).toLowerCase();


      const cocokSearch =
        !keyword ||
        judul.includes(keyword) ||
        jenis.includes(keyword);


      const cocokJenis =
        !filterJenis ||
        jenis === filterJenis;


      return (
        cocokSearch &&
        cocokJenis
      );

    }
  );


  /* =========================
     EMPTY STATE
  ========================= */

  if (!drafts.length) {

    container.innerHTML = `

      <div class="draft-empty">

        <div class="draft-empty-icon">
          ▤
        </div>

        <h3>
          Belum ada draft
        </h3>

        <p>
          Berita Acara yang Anda simpan
          sebagai draft akan muncul di sini.
        </p>

        <button
          type="button"
          onclick="createNewBADraft()"
        >
          ＋ Buat Berita Acara
        </button>

      </div>

    `;


    return;

  }


  /* =========================
     RENDER CARD
  ========================= */

  container.innerHTML =
    drafts.map(
      draft => {

        const id =
          escapeDraftHTML(
            draft.id
          );


        const jenis =
          escapeDraftHTML(
            draft.jenis || "-"
          );


        const judul =
          escapeDraftHTML(
            getBADisplayTitle(
              draft.jenis,
              draft.judul
            )
          );


        const tanggal =
          formatDraftDate(
            draft.updatedAt ||
            draft.createdAt
          );

        const createdByUsername =
          escapeDraftHTML(
            draft.createdBy?.username ||
            "admin"
          );


        return `

          <div
            class="draft-card"
            data-draft-id="${id}"
          >

            <div class="draft-card-main">

              <div class="draft-card-icon">
                ▤
              </div>


              <div class="draft-card-info">

                <div class="draft-card-top">

                  <span class="draft-badge">
                    DRAFT
                  </span>

                  <span class="draft-type">
                    ${escapeDraftHTML(getNamaJenisBA(draft.jenis))}
                  </span>

                </div>


                <h3>
                  ${judul}
                </h3>


                <p>
                  Terakhir diperbarui
                  ${tanggal}
                  · Dibuat oleh
                  <strong>@${createdByUsername}</strong>
                </p>

              </div>

            </div>


            <div class="draft-card-actions">

              <button
                type="button"
                class="draft-action-primary"
                onclick="loadDraft('${id}')"
              >
                Lanjut Edit
              </button>


              <button
                type="button"
                class="draft-action-delete"
                onclick="deleteDraft('${id}')"
                title="Hapus Draft"
              >
                Hapus
              </button>

            </div>

          </div>

        `;

      }

    ).join("");

}


/* =========================================================
   REFRESH DRAFT SAAT MENU DIBUKA
========================================================= */

function refreshDraftPage() {

  if (
    document
      .getElementById("page-draft")
      ?.classList.contains("active")
  ) {

    renderDraftList();

  }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    renderDraftList();

  }
);

/* =========================================================
   RIWAYAT BERITA ACARA
========================================================= */

const BA_RECORD_KEY = "baRecords";
const BA_RECORD_TABLE = "BA_RECORDS";


/* =========================================================
   AMBIL SEMUA RIWAYAT
========================================================= */

function getAllBARecords() {

  try {

    const data =
      JSON.parse(
        localStorage.getItem(
          BA_RECORD_KEY
        )
      );

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    console.error(
      "Gagal membaca Riwayat BA:",
      error
    );

    return [];

  }

}


/* =========================================================
   SIMPAN SEMUA RIWAYAT
========================================================= */

function setAllBARecords(records) {

  localStorage.setItem(
    BA_RECORD_KEY,
    JSON.stringify(records)
  );

}


/* =========================================================
   BA RECORD DATABASE
   GOOGLE SHEETS = PRIMARY
   LOCALSTORAGE = CACHE
========================================================= */

function normalizeBARecord(item) {

  if (!item) {
    return null;
  }


  let createdBy =
    item.createdBy || {};


  let data =
    item.data || {};


  if (
    typeof createdBy === "string"
  ) {

    try {
      createdBy =
        JSON.parse(createdBy);
    } catch (error) {
      createdBy = {};
    }

  }


  if (
    typeof data === "string"
  ) {

    try {
      data =
        JSON.parse(data);
    } catch (error) {
      data = {};
    }

  }


  return {

    ...item,

    createdBy:
      createdBy,

    data:
      data,

    pdfFileId:
      item.pdfFileId || "",

    pdfUrl:
      item.pdfUrl || ""

  };

}


/* =========================================================
   FETCH BA RECORD
========================================================= */

async function fetchBARecordsFromAPI() {

  const response =
    await fetch(

      DATABASE_API_URL +
      "?table=" +
      encodeURIComponent(
        BA_RECORD_TABLE
      ) +
      "&t=" +
      Date.now(),

      {
        method: "GET",
        cache: "no-store"
      }

    );


  if (!response.ok) {

    throw new Error(
      "Gagal mengambil Riwayat BA."
    );

  }


  const result =
    await response.json();


  if (!result.success) {

    throw new Error(
      result.message ||
      "Database Riwayat BA gagal dibaca."
    );

  }


  return (
    Array.isArray(result.data)
      ? result.data
      : []
  )

  .map(
    normalizeBARecord
  )

  .filter(Boolean);

}


/* =========================================================
   POST BA RECORD
========================================================= */

async function sendBARecordRequest(
  payload
) {

  const response =
    await fetch(

      DATABASE_API_URL,

      {

        method: "POST",

        headers: {

          "Content-Type":
            "text/plain;charset=utf-8"

        },

        body:
          JSON.stringify(
            payload
          )

      }

    );


  if (!response.ok) {

    throw new Error(
      "Database BA tidak merespons."
    );

  }


  const result =
    await response.json();


  if (!result.success) {

    throw new Error(
      result.message ||
      "Operasi BA gagal."
    );

  }


  return result;

}


/* =========================================================
   LOAD BA RECORD DATABASE
========================================================= */

async function loadBARecordDatabase(
  showLoading = true
) {

  try {

    const records =
      await fetchBARecordsFromAPI();


    records.sort(
      (a, b) => {

        return (

          new Date(
            b.tanggal ||
            b.createdAt ||
            0
          ) -

          new Date(
            a.tanggal ||
            a.createdAt ||
            0
          )

        );

      }
    );


    /*
      Cache lokal
    */

    setAllBARecords(
      records
    );


    if (
      typeof renderRiwayat ===
      "function"
    ) {

      renderRiwayat();

    }


    if (
      typeof renderDashboard ===
      "function"
    ) {

      renderDashboard();

    }


    return records;


  } catch (error) {

    console.error(
      "BA RECORD DATABASE:",
      error
    );


    if (showLoading) {

      showToast(
        "Database Riwayat tidak dapat diakses. Menggunakan cache terakhir.",
        "warning"
      );

    }


    if (
      typeof renderRiwayat ===
      "function"
    ) {

      renderRiwayat();

    }


    return getAllBARecords();

  }

}

/* =========================================================
   GENERATE PDF BA
========================================================= */

async function generateBAPDFBase64(
  fileName
) {

  const output =
    document.getElementById(
      "output"
    );


  if (!output) {

    throw new Error(
      "Preview BA tidak ditemukan."
    );

  }


  if (
    typeof html2pdf ===
    "undefined"
  ) {

    throw new Error(
      "Library PDF belum tersedia."
    );

  }


  /*
    Simpan kondisi preview.
  */

  const oldTransform =
    output.style.transform;

  const oldTransformOrigin =
    output.style.transformOrigin;

  const oldWidth =
    output.style.width;

  const oldMinWidth =
    output.style.minWidth;

  const oldHeight =
    output.style.height;

  const oldMargin =
    output.style.margin;


  /*
    Lepaskan zoom preview supaya
    PDF mengikuti ukuran A4 asli.
  */

  output.style.transform =
    "none";

  output.style.transformOrigin =
    "top left";

  output.style.width =
    "210mm";

  output.style.minWidth =
    "210mm";

  output.style.height =
    "auto";

  output.style.margin =
    "0";


  /*
    Paksa browser render ulang.
  */

  void output.offsetHeight;


  try {

    const options = {

      margin:
        0,

      filename:
        fileName,

      image: {

        type:
          "jpeg",

        quality:
          0.98

      },

      html2canvas: {

        scale:
          2,

        useCORS:
          true,

        logging:
          false

      },

      jsPDF: {

        unit:
          "mm",

        format:
          "a4",

        orientation:
          "portrait"

      },

      pagebreak: {

        mode: [
          "css",
          "legacy"
        ]

      }

    };


    const pdfBlob =

      await html2pdf()

        .set(options)

        .from(output)

        .outputPdf(
          "blob"
        );


    return await blobToBase64(
      pdfBlob
    );


  } finally {

    /*
      Kembalikan preview seperti semula.
    */

    output.style.transform =
      oldTransform;

    output.style.transformOrigin =
      oldTransformOrigin;

    output.style.width =
      oldWidth;

    output.style.minWidth =
      oldMinWidth;

    output.style.height =
      oldHeight;

    output.style.margin =
      oldMargin;

  }

}


/* =========================================================
   BLOB → BASE64
========================================================= */

function blobToBase64(blob) {

  return new Promise(
    (resolve, reject) => {

      const reader =
        new FileReader();


      reader.onloadend =
        function () {

          resolve(
            reader.result
          );

        };


      reader.onerror =
        function () {

          reject(
            new Error(
              "Gagal membaca file PDF."
            )
          );

        };


      reader.readAsDataURL(
        blob
      );

    }
  );

}

/* =========================================================
   FORMAT TANGGAL
========================================================= */

function formatRiwayatDate(value) {

  if (!value) {
    return "-";
  }

  const date =
    new Date(value);


  if (
    isNaN(
      date.getTime()
    )
  ) {

    return "-";

  }


  return date.toLocaleString(
    "id-ID",
    {

      day: "2-digit",

      month: "short",

      year: "numeric",

      hour: "2-digit",

      minute: "2-digit"

    }
  );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeRiwayatHTML(value) {

  return String(
    value || ""
  )

  .replace(
    /&/g,
    "&amp;"
  )

  .replace(
    /</g,
    "&lt;"
  )

  .replace(
    />/g,
    "&gt;"
  )

  .replace(
    /"/g,
    "&quot;"
  )

  .replace(
    /'/g,
    "&#039;"
  );

}


/* =========================================================
   NAMA JENIS BA
========================================================= */

function getRiwayatJenisName(jenis) {

  if (
    typeof getNamaJenisBA ===
    "function"
  ) {

    return getNamaJenisBA(
      jenis
    );

  }


  const nama = {

    material:
      "BA Material",

    keterangan:
      "BA Keterangan",

    adendum:
      "BA Adendum",

    biaya:
      "BA Pengajuan Biaya",

    urugan:
      "BA Urugan",

    opname:
      "BA Opname"

  };


  return (
    nama[jenis] ||
    "Berita Acara"
  );

}


/* =========================================================
   GENERATE ID RECORD
========================================================= */

function createBARecordId() {

  return (

    "BA-" +

    Date.now() +

    "-" +

    Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()

  );

}


/* =========================================================
   SIMPAN BA FINAL
========================================================= */

/* =========================================================
   SIMPAN BA FINAL
   PDF + GOOGLE DRIVE + BA_RECORDS
========================================================= */

async function saveBAFinal() {

  const jenisElement =
    document.getElementById(
      "jenis"
    );


  const jenis =
    jenisElement
      ? jenisElement.value
      : "";


  if (!jenis) {

    alert(
      "Pilih jenis Berita Acara terlebih dahulu."
    );

    return;

  }


  let data = {};


  /* =========================
     AMBIL DATA FORM
  ========================= */

  try {

    if (
      typeof getDraftData ===
      "function"
    ) {

      data =
        getDraftData();

    }

    else if (
      typeof collectDraftData ===
      "function"
    ) {

      data =
        collectDraftData();

    }

    else if (
      typeof activeDraftId !==
        "undefined" &&
      activeDraftId &&
      typeof getAllDrafts ===
        "function"
    ) {

      const activeDraft =
        getAllDrafts().find(
          item =>
            item.id ===
            activeDraftId
        );


      if (
        activeDraft &&
        activeDraft.data
      ) {

        data =
          activeDraft.data;

      }

    }

  } catch (error) {

    console.error(
      "Gagal mengambil data BA:",
      error
    );

  }


  const now =
    new Date();


  const currentUser =
    getCurrentBAUser();


  /*
    ID dibuat browser agar ID record
    dan nama PDF sama.
  */

  const recordId =
    createBARecordId();


  const judul =
    getRiwayatJenisName(
      jenis
    );


  /*
    Nama file aman untuk Drive.
  */

  const safeTitle =
    String(judul)

      .replace(
        /[\\/:*?"<>|]/g,
        "-"
      )

      .replace(
        /\s+/g,
        " "
      )

      .trim();


  const fileName =

    recordId +
    " - " +
    safeTitle +
    ".pdf";


  /*
    Simpan ID Draft sebelum
    activeDraftId direset.
  */

  const draftId =
  (
    typeof activeDraftId !==
      "undefined"
  )
    ? activeDraftId
    : null;


/* =====================================================
   MULAI LOADING FINALISASI BA
===================================================== */

showGlobalLoading(
  "Menyiapkan finalisasi BA..."
);


try {

  /* =========================
     1. GENERATE PDF
  ========================= */

  updateGlobalLoading(
    "Membuat PDF final..."
  );


  showToast(
    "Membuat PDF final...",
    "info"
  );


  const pdfBase64 =
    await generateBAPDFBase64(
      fileName
    );


  /* =========================
     2. UPLOAD GOOGLE DRIVE
  ========================= */

  updateGlobalLoading(
    "Mengunggah PDF ke Google Drive..."
  );


  showToast(
    "Mengunggah PDF...",
    "info"
  );


  const pdfResponse =
    await sendBARecordRequest({

      action:
        "upload_pdf",

      table:
        BA_RECORD_TABLE,

      data: {

        fileName:
          fileName,

        base64:
          pdfBase64

      }

    });


  const pdfData =
    pdfResponse.data || {};


  if (
    !pdfData.fileId ||
    !pdfData.url
  ) {

    throw new Error(
      "PDF berhasil diproses tetapi data file Drive tidak lengkap."
    );

  }


  /* =========================
     3. RECORD FINAL
  ========================= */

  updateGlobalLoading(
    "Menyiapkan data BA..."
  );


  const record = {

    id:
      recordId,

    jenis:
      jenis,

    judul:
      judul,

    status:
      "selesai",

    tanggal:
      now.toISOString(),

    createdAt:
      now.toISOString(),

    updatedAt:
      now.toISOString(),

    createdBy: {

      id:
        currentUser.id,

      nama:
        currentUser.nama,

      username:
        currentUser.username,

      department:
        currentUser.department

    },

    pdfFileId:
      pdfData.fileId,

    pdfUrl:
      pdfData.url,

    data:
      data

  };


  /* =========================
     4. SIMPAN BA_RECORDS
  ========================= */

  updateGlobalLoading(
    "Menyimpan Riwayat BA..."
  );


  showToast(
    "Menyimpan Riwayat BA...",
    "info"
  );


  await sendBARecordRequest({

    action:
      "create",

    table:
      BA_RECORD_TABLE,

    data:
      record

  });


  /* =========================
     5. REFRESH DATABASE
  ========================= */

  updateGlobalLoading(
    "Memperbarui data BA..."
  );


  await loadBARecordDatabase(
    false
  );


  /* =========================
     6. HAPUS DRAFT SERVER
  ========================= */

  if (
    draftId &&
    typeof sendDraftRequest ===
      "function"
  ) {

    try {

      updateGlobalLoading(
        "Menyelesaikan finalisasi BA..."
      );


      await sendDraftRequest({

        action:
          "delete",

        table:
          DRAFT_TABLE,

        id:
          draftId

      });


      if (
        typeof activeDraftId !==
          "undefined"
      ) {

        activeDraftId =
          null;

      }


      if (
        typeof loadDraftDatabase ===
          "function"
      ) {

        await loadDraftDatabase(
          false
        );

      }


    } catch (draftError) {

      /*
        BA tetap dianggap final karena
        record + PDF sudah berhasil.

        Draft hanya gagal dibersihkan.
      */

      console.error(
        "Draft final gagal dihapus:",
        draftError
      );

    }

  }


    /* =========================
       7. REFRESH UI
    ========================= */

    if (
      typeof renderDraftList ===
      "function"
    ) {

      renderDraftList();

    }


    if (
      typeof renderDashboard ===
      "function"
    ) {

      renderDashboard();

    }


    if (
      typeof updateDraftStatus ===
      "function"
    ) {

      updateDraftStatus();

    }

    logActivityBA(
      "BA_FINAL",
      "Berita Acara berhasil difinalisasi.",
      recordId
    );


    showToast(
      "Berita Acara berhasil difinalisasi dan PDF tersimpan.",
      "success"
    );


    openPage(
      "riwayat"
    );


  } catch (error) {

    console.error(
      "FINAL BA ERROR:",
      error
    );


    alert(
      "Finalisasi BA gagal.\n\n" +
      error.message +
      "\n\n" +
      "Draft tidak dihapus."
    );

    

  }


  finally {

  hideGlobalLoading();

}

}


/* =========================================================
   HAPUS RIWAYAT
========================================================= */

async function deleteBARecord(id) {

const yakin =
  await showConfirm({
    title: "Hapus Riwayat?",
    message: "Yakin ingin menghapus dokumen ini dari Riwayat?",
    description: "Data dokumen akan dihapus dari daftar Riwayat BA.",
    confirmText: "Hapus",
    type: "danger"
  });


  if (!yakin) {
    return;
  }


  let records =
    getAllBARecords();


  records =
    records.filter(
      record =>
        record.id !== id
    );


  setAllBARecords(
    records
  );


  renderRiwayat();


  if (
    typeof renderDashboard ===
    "function"
  ) {

    renderDashboard();

  }

}


/* =========================================================
   RENDER RIWAYAT
========================================================= */

function renderRiwayat() {

  const tbody =
    document.getElementById(
      "riwayatList"
    );

  if (!tbody) {
    return;
  }


  let records =
    getAllBARecords();


  /* =========================
     SUMMARY
  ========================= */

  const totalElement =
    document.getElementById(
      "riwayatTotal"
    );

  if (totalElement) {
    totalElement.textContent =
      records.length;
  }


  /* =========================
     BULAN INI
  ========================= */

  const sekarang =
    new Date();

  const bulanSekarang =
    sekarang.getMonth();

  const tahunSekarang =
    sekarang.getFullYear();


  const bulanIni =
    records.filter(
      record => {

        const value =
          record.tanggal ||
          record.createdAt;

        if (!value) {
          return false;
        }

        const tanggal =
          new Date(value);

        if (
          isNaN(
            tanggal.getTime()
          )
        ) {
          return false;
        }

        return (
          tanggal.getMonth() ===
            bulanSekarang &&
          tanggal.getFullYear() ===
            tahunSekarang
        );

      }
    ).length;


  const bulanElement =
    document.getElementById(
      "riwayatBulanIni"
    );

  if (bulanElement) {
    bulanElement.textContent =
      bulanIni;
  }


  /* =========================
     SEARCH
  ========================= */

  const searchElement =
    document.getElementById(
      "riwayatSearch"
    );

  const keyword =
    searchElement
      ? searchElement.value
          .trim()
          .toLowerCase()
      : "";


  /* =========================
     FILTER JENIS
  ========================= */

  const filterElement =
    document.getElementById(
      "riwayatFilterJenis"
    );

  const filterJenis =
    filterElement
      ? filterElement.value
      : "";


  /* =========================
     SORT TERBARU
  ========================= */

  records.sort(
    (a, b) =>
      new Date(
        b.tanggal ||
        b.createdAt ||
        0
      ) -
      new Date(
        a.tanggal ||
        a.createdAt ||
        0
      )
  );


  /* =========================
     FILTER
  ========================= */

  records =
    records.filter(
      record => {

        const jenis =
          String(
            record.jenis || ""
          ).toLowerCase();

        const judul =
          String(
            record.judul || ""
          ).toLowerCase();

        const id =
          String(
            record.id || ""
          ).toLowerCase();

        const username =
          String(
            record.createdBy?.username ||
            ""
          ).toLowerCase();


        const cocokSearch =
          !keyword ||
          judul.includes(keyword) ||
          jenis.includes(keyword) ||
          id.includes(keyword) ||
          username.includes(keyword);


        const cocokJenis =
          !filterJenis ||
          jenis === filterJenis;


        return (
          cocokSearch &&
          cocokJenis
        );

      }
    );


  /* =========================
     EMPTY
  ========================= */

  if (!records.length) {

    tbody.innerHTML = `

      <tr>

        <td
          colspan="6"
          class="table-empty"
        >

          <div class="table-empty-title">
            Belum ada Riwayat
          </div>

          <div class="table-empty-description">
            Berita Acara yang sudah
            difinalisasi akan muncul di sini.
          </div>

        </td>

      </tr>

    `;

    return;

  }


  /* =========================
     RENDER
  ========================= */

  tbody.innerHTML =

    records.map(
      record => {

        const id =
          escapeRiwayatHTML(
            record.id || "-"
          );


        const judul =
          escapeRiwayatHTML(
            getBADisplayTitle(
              record.jenis,
              record.judul
            )
          );


        const namaJenis =
          escapeRiwayatHTML(
            getRiwayatJenisName(
              record.jenis
            )
          );


        const tanggal =
          formatRiwayatDate(
            record.tanggal ||
            record.createdAt
          );


        const username =
          escapeRiwayatHTML(
            record.createdBy?.username ||
            "admin"
          );


        const department =
          escapeRiwayatHTML(
            record.createdBy?.department ||
            "-"
          );


        const pdfUrl =
          record.pdfUrl
            ? escapeRiwayatHTML(
                record.pdfUrl
              )
            : "";


        return `

          <tr>

            <!-- NO BA -->

            <td>

              <span class="table-id">
                ${id}
              </span>

            </td>


            <!-- JENIS / DOKUMEN -->

            <td>

          <span class="table-primary">
            ${judul}
          </span>

          ${
            judul !== namaJenis
              ? `
                <span class="table-secondary">
                  ${namaJenis}
                </span>
              `
              : ""
          }

            </td>


            <!-- TANGGAL -->

            <td>

              <span class="table-primary">
                ${tanggal}
              </span>

            </td>


            <!-- DIBUAT OLEH -->

            <td>

              <span class="table-primary">
                @${username}
              </span>

              <span class="table-secondary">
                ${department}
              </span>

            </td>


            <!-- STATUS -->

            <td>

              <span
                class="
                  status-badge
                  status-final
                "
              >
                ● Final
              </span>

            </td>


            <!-- AKSI -->

            <td>

              <div class="table-actions">

                <button
                  type="button"
                  class="
                    table-action-btn
                    btn-detail
                  "
                  onclick="
                    viewBARecord(
                      '${id}'
                    )
                  "
                >
                  Detail
                </button>


                ${
                  pdfUrl
                    ? `
                      <button
                        type="button"
                        class="
                          table-action-btn
                          btn-pdf
                        "
                        onclick="
                          window.open(
                            '${pdfUrl}',
                            '_blank',
                            'noopener,noreferrer'
                          )
                        "
                      >
                        PDF
                      </button>
                    `
                    : ""
                }


                <button
                  type="button"
                  class="
                    table-action-btn
                    btn-delete
                  "
                  title="Hapus"
                  onclick="
                    deleteBARecord(
                      '${id}'
                    )
                  "
                >
                  Hapus
                </button>

              </div>

            </td>

          </tr>

        `;

      }

    ).join("");

}


/* =========================================================
   LIHAT RECORD
   tahap berikutnya akan membuka preview BA
========================================================= */

/* =========================================================
   LIHAT DOKUMEN DARI RIWAYAT
========================================================= */

function viewBARecord(id) { baFormDirty = true;

  /* =========================
     CARI RECORD
  ========================= */

  const records =
    getAllBARecords();


  const record =
    records.find(
      item =>
        item.id === id
    );


  if (!record) {

    alert(
      "Dokumen tidak ditemukan."
    );

    return;

  }


  /* =========================
     AMBIL DATA DOKUMEN
  ========================= */

  const data =
    record.data || {};


  if (
    !data ||
    Object.keys(data).length === 0
  ) {

    alert(
      "Data dokumen ini kosong dan tidak dapat ditampilkan."
    );

    return;

  }


  /*
    PENTING:
    dokumen Riwayat bukan Draft aktif.
  */

  activeDraftId = null;


  /* =========================
     BUAT DRAFT TEMPORARY
     HANYA DI MEMORY
  ========================= */

  const tempId =
    "__RIWAYAT_PREVIEW__";


  const draftsAsli =
    getAllDrafts();


  /*
    Jangan simpan temporary record
    ke localStorage.

    Kita override getAllDrafts
    sebentar agar loadDraft()
    dapat memakai mesin restore
    yang sudah ada.
  */

  const originalGetAllDrafts =
    getAllDrafts;


  window.getAllDrafts =
    function () {

      return [

        {
          id: tempId,

          jenis:
            record.jenis,

          judul:
            record.judul,

          data:
            data
        }

      ];

    };


  try {

    /*
      Mesin restore existing:
      - jenis BA
      - editor
      - TTD
      - material
      - opname
      - preview
    */

    loadDraft(
      tempId
    );


    /*
      loadDraft() menganggap data
      sebagai Draft aktif.

      Kita lepaskan kembali karena
      ini dokumen Riwayat.
    */

    activeDraftId =
      null;


    /*
      Tandai mode Riwayat.
    */

    window.activeBARecordId =
      record.id;


    window.isViewingBARecord =
      true;


    /*
      Status bagian atas.
    */

    setTimeout(
      function () {

        updateRiwayatViewMode(
          record
        );

      },
      300
    );


  } catch (error) {

    console.error(
      "Gagal membuka Riwayat BA:",
      error
    );


    alert(
      "Dokumen gagal ditampilkan."
    );

  } finally {

    /*
      Kembalikan fungsi Draft asli.
    */

    window.getAllDrafts =
      originalGetAllDrafts;

  }

}

/* =========================================================
   MODE LIHAT DOKUMEN RIWAYAT
========================================================= */

function updateRiwayatViewMode(
  record
) {

  /*
    Pastikan bukan Draft aktif.
  */

  activeDraftId = null;


  /* =========================
     STATUS TOPBAR
  ========================= */

  const status =
    document.getElementById(
      "draftStatus"
    );


  if (status) {

    status.innerHTML = `

      <span
        class="draft-status-icon"
      >
        ✓
      </span>

      <span>
        Dokumen Selesai
      </span>

    `;

  }


  /* =========================
     FINALISASI BUTTON
  ========================= */

  const finalButton =
    document.querySelector(
      ".btn-final-ba"
    );


  if (finalButton) {

    finalButton.disabled =
      true;


    finalButton.innerHTML = `

      <span>✓</span>

      Sudah Final

    `;


    finalButton.classList.add(
      "ba-final-disabled"
    );

  }

}


/* =========================================================
   INIT RIWAYAT
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    renderRiwayat();

  }
);

/* =========================================================
   FINALISASI BERITA ACARA
========================================================= */

async function finalizeBA() {

  if (getValue("jenis") === "lembur") {

  alert("Finalisasi BA Lembur belum diaktifkan.");

  return;

}

  /* Jangan finalisasi ulang dokumen Riwayat */

if (
  window.isViewingBARecord
) {

  alert(
    "Dokumen ini sudah difinalisasi dan tersimpan di Riwayat."
  );

  return;

}

  /* =========================
     CEK JENIS BA
  ========================= */

  const jenisElement =
    document.getElementById("jenis");


  const jenis =
    jenisElement
      ? jenisElement.value.trim()
      : "";


  if (!jenis) {

    alert(
      "Pilih jenis Berita Acara terlebih dahulu."
    );

    return;

  }


  /* =========================
     KONFIRMASI
  ========================= */

  const namaJenis =
    typeof getNamaJenisBA === "function"
      ? getNamaJenisBA(jenis)
      : "Berita Acara";


const yakin =
  await showConfirm({
    title: "Finalisasi BA?",
    message: `Finalisasi ${namaJenis}?`,
    description:
      "Dokumen akan disimpan ke Riwayat dan tidak lagi berstatus Draft.",
    confirmText: "Finalisasi",
    type: "danger"
  });


  if (!yakin) {
    return;
  }


  /* =========================
     GENERATE PREVIEW TERBARU
  ========================= */

  try {

    if (
      typeof generate ===
      "function"
    ) {

      generate();

    }

  } catch (error) {

    console.error(
      "Generate preview gagal:",
      error
    );

  }


  /* =========================
     SIMPAN KE RIWAYAT
  ========================= */

  await saveBAFinal();

}

/* =========================================================
   LAPORAN BERITA ACARA
========================================================= */

function getLaporanRecords() {

  if (
    typeof getAllBARecords === "function"
  ) {
    return getAllBARecords();
  }

  try {

    const data =
      JSON.parse(
        localStorage.getItem("baRecords")
      );

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    console.error(
      "Gagal membaca data laporan:",
      error
    );

    return [];

  }

}


function getLaporanJenisName(jenis) {

  if (jenis === "lainnya") {

    return "Lainnya";

  }

  const nama = getNamaJenisBA(jenis);

  return nama === "Berita Acara"
    ? String(jenis || "-")
    : nama;

}


function formatLaporanDate(value) {

  if (!value) return "-";

  const date =
    new Date(value);

  if (isNaN(date.getTime())) {
    return "-";
  }

  return date.toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );

}


function getLaporanFilteredRecords() {

  const records =
    getLaporanRecords();


  const bulan =
    document.getElementById(
      "laporanFilterBulan"
    )?.value || "";


  const jenis =
    document.getElementById(
      "laporanFilterJenis"
    )?.value || "";


  return records.filter(
    record => {

      const recordJenis =
        record.jenis || "";


      if (
        jenis &&
        recordJenis !== jenis
      ) {
        return false;
      }


      if (bulan) {

        const date =
          new Date(
            record.tanggal ||
            record.createdAt
          );


        if (
          isNaN(date.getTime())
        ) {
          return false;
        }


        const recordBulan =
          date.getFullYear() +
          "-" +
          String(
            date.getMonth() + 1
          ).padStart(2, "0");


        if (
          recordBulan !== bulan
        ) {
          return false;
        }

      }


      return true;

    }
  );

}


/* =========================================================
   REPORT ANALYTICS ENGINE
========================================================= */

function renderLaporan() {

  const allRecords = getLaporanRecords();

  const records = getLaporanFilteredRecords();

  const el = id => document.getElementById(id);

  const esc = escapeRiwayatHTML;

  const selectedJenis =
    el("laporanFilterJenis")?.value || "";

  const selectedMonth =
    el("laporanFilterBulan")?.value || "";

  const currentMonth =
    laporanMonthKey(new Date());


  /* =====================================================
     SUMMARY - SELURUH DATA
  ====================================================== */

  const allJenis = countLaporanBy(
    allRecords,
    r => r.jenis || "lainnya"
  ).sort((a, b) => b[1] - a[1]);

  const monthTotal = allRecords.filter(

    r => laporanMonthKey(
      r.tanggal || r.createdAt
    ) === currentMonth

  ).length;

  function setText(id, value) {

    const target = el(id);

    if (target) {
      target.textContent = value;
    }

  }

  setText(
    "laporanTotalBA",
    allRecords.length
  );

  setText(
    "laporanBulanIni",
    monthTotal
  );

  setText(
    "laporanTotalJenis",
    allJenis.length
  );

  setText(
    "laporanJenisTerbanyak",
    allJenis.length
      ? getLaporanJenisName(allJenis[0][0])
      : "-"
  );


 /* RENDER INTERACTIVE CHART */

renderLaporanChartsBA(

  allRecords,

  selectedJenis,

  selectedMonth

);


  /* =====================================================
     DETAIL TABLE
  ====================================================== */

  setText(
    "laporanFilteredCount",
    records.length + " Dokumen"
  );

  const tbody = el("laporanTableBody");

  if (!tbody) return;

  const sorted = [...records].sort(

    (a, b) =>

      (Date.parse(b.tanggal || b.createdAt) || 0) -

      (Date.parse(a.tanggal || a.createdAt) || 0)

  );

  tbody.innerHTML = sorted.length

    ? sorted.map(record => `

        <tr>

          <td>

            <strong>
              ${esc(
                getBADisplayTitle(
                  record.jenis,
                  record.judul
                )
              )}
            </strong>

            <small>
              ${esc(record.id || "-")}
            </small>

          </td>

          <td>
            ${esc(getLaporanJenisName(record.jenis))}
          </td>

          <td>
            ${esc(formatLaporanDate(
              record.tanggal || record.createdAt
            ))}
          </td>

          <td>
            <span class="laporan-status">
              Selesai
            </span>
          </td>

        </tr>

      `).join("")

    : `<tr>
         <td colspan="4" class="laporan-empty">
           Belum ada dokumen pada filter ini.
         </td>
       </tr>`;

}


/* =========================================================
   RESET FILTER
========================================================= */

function resetLaporanFilter() {

  const bulan =
    document.getElementById(
      "laporanFilterBulan"
    );


  const jenis =
    document.getElementById(
      "laporanFilterJenis"
    );


  if (bulan) {
    bulan.value = "";
  }


  if (jenis) {
    jenis.value = "";
  }


  renderLaporan();

}


/* =========================================================
   EXPORT CSV
========================================================= */

function exportLaporanCSV() {

  const records =
    getLaporanFilteredRecords();


  if (!records.length) {

    alert(
      "Tidak ada data untuk diexport."
    );

    return;

  }


  const rows = [

    [
      "ID Dokumen",
      "Jenis BA",
      "Tanggal",
      "Status"
    ],

    ...records.map(
      record => [

        record.id || "",

        getLaporanJenisName(
          record.jenis
        ),

        formatLaporanDate(
          record.tanggal ||
          record.createdAt
        ),

        "Selesai"

      ]
    )

  ];


  const csv =
    rows.map(
      row =>
        row.map(
          value =>
            `"${String(value)
              .replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");


  const blob =
    new Blob(
      ["\uFEFF" + csv],
      {
        type:
          "text/csv;charset=utf-8;"
      }
    );


  const url =
    URL.createObjectURL(blob);


  const link =
    document.createElement("a");


  link.href = url;

  link.download =
    "Laporan_Berita_Acara.csv";


  document.body.appendChild(
    link
  );


  link.click();

  link.remove();

  URL.revokeObjectURL(url);

}

/* =========================================================
   MASTER PROJECT
========================================================= */

const MASTER_PROJECT_KEY =
  "masterProjects";

  /* =========================================================
   MASTER PROJECT - GOOGLE SHEETS API
========================================================= */

async function fetchMasterProjectsFromAPI() {

  const response =
    await fetch(
      DATABASE_API_URL +
      "?table=" +
      MASTER_PROJECT_TABLE,
      {
        method: "GET",
        cache: "no-store"
      }
    );

  if (!response.ok) {
    throw new Error(
      "Gagal terhubung ke database Project."
    );
  }

  const result =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
      "Gagal mengambil Master Project."
    );
  }

  return Array.isArray(result.data)
    ? result.data
    : [];
}


async function sendMasterProjectRequest(
  payload
) {

  const response =
    await fetch(
      DATABASE_API_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "text/plain;charset=utf-8"
        },

        body:
          JSON.stringify(payload)
      }
    );

  if (!response.ok) {
    throw new Error(
      "Database Project tidak merespons."
    );
  }

  const result =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
      "Operasi Project gagal."
    );
  }

  return result;
}


/* =========================================================
   LOAD PROJECT DARI DATABASE
========================================================= */

async function loadMasterProjectDatabase(
  showLoading = true
) {

  const tbody =
    document.getElementById(
      "masterProjectList"
    );

  try {

    if (
      showLoading &&
      tbody
    ) {

      tbody.innerHTML = `
        <tr>
          <td
            colspan="5"
            class="master-project-empty"
          >
            Mengambil data project...
          </td>
        </tr>
      `;

    }

    const data =
      await fetchMasterProjectsFromAPI();

    /*
      Google Sheets = database utama.
      localStorage = cache.
    */

    setMasterProjects(data);

    renderMasterProject();

    refreshProjectDropdowns();

    return data;

  } catch (error) {

    console.error(
      "MASTER PROJECT API:",
      error
    );

    /*
      Jika API bermasalah,
      gunakan cache localStorage.
    */

    renderMasterProject();

    refreshProjectDropdowns();

    if (showLoading) {

      showToast(
        "Database Project tidak dapat diakses. Menggunakan data terakhir.",
        "#f79009"
      );

    }

    return getMasterProjects();

  }

}


function getMasterProjects() {

  try {

    const data =
      JSON.parse(
        localStorage.getItem(
          MASTER_PROJECT_KEY
        )
      );

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    console.error(
      "Gagal membaca Master Project:",
      error
    );

    return [];

  }

}


function setMasterProjects(data) {

  localStorage.setItem(
    MASTER_PROJECT_KEY,
    JSON.stringify(data)
  );

}


function createProjectId() {

  return (
    "PRJ-" +
    Date.now().toString(36).toUpperCase()
  );

}


function openProjectModal(id = null) {

  const modal =
    document.getElementById(
      "projectModal"
    );

  if (!modal) return;


  document.getElementById(
    "projectEditId"
  ).value = "";


  document.getElementById(
    "projectKode"
  ).value = "";


  document.getElementById(
    "projectNama"
  ).value = "";


  document.getElementById(
    "projectArea"
  ).value = "";


  document.getElementById(
    "projectStatus"
  ).value = "aktif";


  document.getElementById(
    "projectModalTitle"
  ).textContent =
    "Tambah Project";


  if (id) {

    const project =
      getMasterProjects().find(
        item => item.id === id
      );


    if (project) {

      document.getElementById(
        "projectEditId"
      ).value =
        project.id;


      document.getElementById(
        "projectKode"
      ).value =
        project.kode || "";


      document.getElementById(
        "projectNama"
      ).value =
        project.nama || "";


      document.getElementById(
        "projectArea"
      ).value =
        project.area || "";


      document.getElementById(
        "projectStatus"
      ).value =
        project.status || "aktif";


      document.getElementById(
        "projectModalTitle"
      ).textContent =
        "Edit Project";

    }

  }


  modal.classList.add(
    "show"
  );

}


function closeProjectModal() {

  const modal =
    document.getElementById(
      "projectModal"
    );

  if (modal) {
    modal.classList.remove(
      "show"
    );
  }

}

/* =========================================================
   AUTO GENERATE KODE PROJECT
========================================================= */

/* =========================================================
   GENERATE PREFIX PROJECT
========================================================= */

function getProjectPrefix(nama) {

  if (!nama) {
    return "";
  }

  const clean =
    String(nama)
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9\s]/g, "")
      .replace(/\s+/g, " ");

  if (!clean) {
    return "";
  }


  const words =
    clean.split(" ");


  /* RN */

  if (words[0] === "RN") {
    return "RN";
  }


  /* TRUSMILAND */

  if (
    words[0] === "TRUSMILAND" ||
    words[0] === "TL"
  ) {
    return "TL";
  }


  /*
    Project lainnya:
    gunakan maksimal 3 huruf
    dari kata pertama.
  */

  return words[0]
    .replace(/[^A-Z]/g, "")
    .substring(0, 3);

}


/* =========================================================
   GENERATE KODE PROJECT BERIKUTNYA
========================================================= */

function generateProjectCode(nama) {

  const prefix =
    getProjectPrefix(nama);


  if (!prefix) {
    return "";
  }


  const projects =
    getMasterProjects();


  let nomorTerbesar = 0;


  projects.forEach(
    project => {

      const kode =
        String(
          project.kode || ""
        ).toUpperCase();


      /*
        Contoh:
        RN001
        RN002
        TL001
      */

      if (
        kode.startsWith(prefix)
      ) {

        const nomor =
          parseInt(
            kode.substring(
              prefix.length
            ),
            10
          );


        if (
          !isNaN(nomor) &&
          nomor > nomorTerbesar
        ) {

          nomorTerbesar =
            nomor;

        }

      }

    }
  );


  const nomorBaru =
    nomorTerbesar + 1;


  return (
    prefix +
    String(nomorBaru)
      .padStart(3, "0")
  );

}


/* =========================================================
   AUTO GENERATE SAAT NAMA PROJECT DIKETIK
========================================================= */

function autoGenerateProjectCode() {

  const namaEl =
    document.getElementById(
      "projectNama"
    );


  const kodeEl =
    document.getElementById(
      "projectKode"
    );


  const editId =
    document.getElementById(
      "projectEditId"
    )?.value || "";


  if (
    !namaEl ||
    !kodeEl
  ) {
    return;
  }


  /*
    Saat EDIT:
    kode existing jangan berubah otomatis.
  */

  if (editId) {
    return;
  }


  const nama =
    namaEl.value.trim();


  if (!nama) {

    kodeEl.value = "";

    return;

  }


  kodeEl.value =
    generateProjectCode(nama);

}


/* =========================================================
   SAVE MASTER PROJECT
========================================================= */

async function saveMasterProject() {

  const saveButton =
    document.querySelector(
      ".project-save-btn"
    );

  const id =
    document.getElementById(
      "projectEditId"
    ).value;

  const kode =
    document.getElementById(
      "projectKode"
    ).value.trim();

  const nama =
    document.getElementById(
      "projectNama"
    ).value.trim();

  const area =
    document.getElementById(
      "projectArea"
    ).value.trim();

  const status =
    document.getElementById(
      "projectStatus"
    ).value;


  /* =========================
     VALIDASI
  ========================= */

  if (!kode || !nama) {

    alert(
      "Kode Project dan Nama Project wajib diisi."
    );

    return;
  }


  /* =========================
     CEK DUPLIKAT
  ========================= */

  const projects =
    getMasterProjects();


  const kodeDipakai =
    projects.some(
      item =>
        String(item.kode || "")
          .toLowerCase() ===
        kode.toLowerCase()

        &&

        String(item.id) !==
        String(id)
    );


  if (kodeDipakai) {

    alert(
      "Kode Project sudah digunakan."
    );

    return;
  }


  const data = {

    kode,
    nama,
    area,
    status

  };


  /* =========================
     MULAI LOADING
  ========================= */

  showGlobalLoading(
    id
      ? "Memperbarui project..."
      : "Menyimpan project..."
  );


  try {

    if (saveButton) {

      saveButton.disabled =
        true;

      saveButton.textContent =
        "Menyimpan...";

    }


    /* =========================
       EDIT PROJECT
    ========================= */

    if (id) {

      await sendMasterProjectRequest({

        action:
          "update",

        table:
          MASTER_PROJECT_TABLE,

        id:
          id,

        data:
          data

      });

    }


    /* =========================
       TAMBAH PROJECT
    ========================= */

    else {

      await sendMasterProjectRequest({

        action:
          "create",

        table:
          MASTER_PROJECT_TABLE,

        data:
          data

      });

    }


    /* =========================
       REFRESH DATABASE
    ========================= */

    updateGlobalLoading(
      "Memperbarui data project..."
    );


    await loadMasterProjectDatabase(
      false
    );


    closeProjectModal();


    logActivityBA(

      id ? "PROJECT_UPDATE" : "PROJECT_CREATE",

      id
        ? "Data project diperbarui."
        : "Project baru ditambahkan."

    );


    showToast(

      id
        ? "Project berhasil diperbarui."
        : "Project berhasil ditambahkan.",

      "success"

    );


  } catch (error) {

    console.error(
      "SAVE PROJECT:",
      error
    );


    showToast(
      "Gagal menyimpan Project: " +
      error.message,
      "#dc3545"
    );


  } finally {

    /* =========================
       MATIKAN LOADING
    ========================= */

    hideGlobalLoading();


    if (saveButton) {

      saveButton.disabled =
        false;

      saveButton.textContent =
        "Simpan Project";

    }

  }

}


/* =========================================================
   DELETE MASTER PROJECT
========================================================= */

async function deleteMasterProject(id) {

  const projects =
    getMasterProjects();


  const project =
    projects.find(
      item =>
        String(item.id) ===
        String(id)
    );


  if (!project) {

    showToast(
      "Data Project tidak ditemukan.",
      "#dc3545"
    );

    return;
  }


  /* =========================
     KONFIRMASI DULU
  ========================= */

const yakin =
  await showConfirm({
    title: "Hapus Project?",
    message: `Yakin ingin menghapus "${project.nama}"?`,
    description:
      "Project ini tidak akan tersedia lagi pada dropdown BA.",
    confirmText: "Hapus Project",
    type: "danger"
  });


  if (!yakin) {
    return;
  }


  /* =========================
     MULAI LOADING
  ========================= */

  showGlobalLoading(
    "Menghapus project..."
  );


  try {

    await sendMasterProjectRequest({

      action:
        "delete",

      table:
        MASTER_PROJECT_TABLE,

      id:
        id

    });


    /* =========================
       REFRESH DATABASE
    ========================= */

    updateGlobalLoading(
      "Memperbarui data project..."
    );


    await loadMasterProjectDatabase(
      false
    );

    logActivityBA(
      "PROJECT_DELETE",
      "Data project berhasil dihapus.",
      id
    );

    showToast(
      "Project berhasil dihapus.",
      "success"
    );


  } catch (error) {

    console.error(
      "DELETE PROJECT:",
      error
    );


    showToast(
      "Gagal menghapus Project: " +
      error.message,
      "#dc3545"
    );


  } finally {

    /* =========================
       MATIKAN LOADING
    ========================= */

    hideGlobalLoading();

  }

}


function renderMasterProject() {

  const projects =
    getMasterProjects();


  /* SUMMARY */

  const aktif =
    projects.filter(
      item =>
        item.status === "aktif"
    ).length;


  const nonaktif =
    projects.length - aktif;


  const totalEl =
    document.getElementById(
      "projectTotal"
    );

  const aktifEl =
    document.getElementById(
      "projectAktif"
    );

  const nonaktifEl =
    document.getElementById(
      "projectNonaktif"
    );


  if (totalEl) {
    totalEl.textContent =
      projects.length;
  }


  if (aktifEl) {
    aktifEl.textContent =
      aktif;
  }


  if (nonaktifEl) {
    nonaktifEl.textContent =
      nonaktif;
  }


  /* FILTER */

  const search =
    (
      document.getElementById(
        "projectSearch"
      )?.value || ""
    )
      .trim()
      .toLowerCase();


  const status =
    document.getElementById(
      "projectStatusFilter"
    )?.value || "";


  const filtered =
    projects.filter(
      item => {

        if (
          status &&
          item.status !== status
        ) {
          return false;
        }


        if (search) {

          const text =
            [
              item.kode,
              item.nama,
              item.area
            ]
              .join(" ")
              .toLowerCase();


          if (
            !text.includes(search)
          ) {
            return false;
          }

        }


        return true;

      }
    );


  const tbody =
    document.getElementById(
      "masterProjectList"
    );


  if (!tbody) return;


  if (!filtered.length) {

    tbody.innerHTML = `

      <tr>

        <td
          colspan="5"
          class="master-project-empty"
        >
          ${
            projects.length
              ? "Project tidak ditemukan."
              : "Belum ada data project."
          }
        </td>

      </tr>

    `;

    return;

  }


  tbody.innerHTML =
    filtered.map(
      project => `

        <tr>

          <td>
            <strong>
              ${escapeProjectHTML(
                project.kode
              )}
            </strong>
          </td>


          <td>
            <strong>
              ${escapeProjectHTML(
                project.nama
              )}
            </strong>
          </td>


          <td>
            ${escapeProjectHTML(
              project.area || "-"
            )}
          </td>


          <td>

            <span
              class="project-status
              ${project.status}"
            >
              ${
                project.status ===
                "aktif"
                  ? "Aktif"
                  : "Nonaktif"
              }
            </span>

          </td>


          <td>

            <button
              class="project-action edit"
              onclick="openProjectModal('${project.id}')"
            >
              Edit
            </button>


            <button
              class="project-action delete"
              onclick="deleteMasterProject('${project.id}')"
            >
              Hapus
            </button>

          </td>

        </tr>

      `
    ).join("");

}


function escapeProjectHTML(value) {

  return String(
    value ?? ""
  )
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}

/* =========================================================
   MASTER PROJECT → FORM BERITA ACARA
========================================================= */

function refreshProjectDropdowns() {

  if (
    typeof getMasterProjects !== "function"
  ) {
    return;
  }


  /*
    Hanya project AKTIF yang boleh
    digunakan untuk BA baru.
  */

  const projects =
    getMasterProjects()
      .filter(
        project =>
          project.status === "aktif"
      )
      .sort(
        (a, b) =>
          String(a.nama || "")
            .localeCompare(
              String(b.nama || ""),
              "id"
            )
      );


    const dropdownIds = [
      "projectBiaya",
      "projectUrugan",
      "infraProyek",
      "lemburProject"
    ];


  dropdownIds.forEach(
    id => {

      const select =
        document.getElementById(id);


      if (!select) {
        return;
      }


      /*
        Simpan value saat ini agar
        tidak hilang ketika refresh.
      */

      const currentValue =
        select.value;


      select.innerHTML = `

        <option value="">
          Pilih Project
        </option>

      `;


      projects.forEach(
        project => {

          const option =
            document.createElement(
              "option"
            );


          /*
            VALUE = nama project.

            Ini sengaja supaya fungsi
            generate BA lama tidak perlu
            kita ubah.

            Contoh:
            value = "RN Sumber"
          */

          option.value =
            project.nama;


          option.textContent =
            `${project.kode} — ${project.nama}`;


          option.dataset.projectId =
            project.id;


          option.dataset.projectKode =
            project.kode;


          option.dataset.projectArea =
            project.area || "";


          select.appendChild(
            option
          );

        }
      );


      /*
        Kembalikan pilihan sebelumnya
        bila masih tersedia.
      */

     if (currentValue) {

  const exists =
    Array.from(
      select.options
    ).some(
      option =>
        option.value ===
        currentValue
    );


  /*
    Project sudah nonaktif / terhapus,
    tetapi pernah digunakan pada BA lama.
  */

      if (!exists) {

        const historicalOption =
          document.createElement(
            "option"
          );


        historicalOption.value =
          currentValue;


        historicalOption.textContent =
          currentValue +
          " (Data Lama)";


        historicalOption.dataset.historical =
          "true";


        select.appendChild(
          historicalOption
        );

      }


      select.value =
        currentValue;

      }

    }
  );

}

/* =========================================================
   MASTER USER
========================================================= */

const MASTER_USER_KEY = "masterUsers";
const CURRENT_USER_KEY = "currentBAUser";

/* =========================================================
   MASTER USER - GOOGLE SHEETS API
========================================================= */

async function fetchMasterUsersFromAPI() {

  const response = await fetch(
    DATABASE_API_URL +
    "?table=" +
    MASTER_USER_TABLE +
    "&t=" +
    Date.now(),
    {
      method: "GET",
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error(
      "Gagal terhubung ke database User."
    );
  }

  const result =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
      "Gagal mengambil Master User."
    );
  }

  return Array.isArray(result.data)
    ? result.data
    : [];
}


async function sendMasterUserRequest(payload) {

  const response = await fetch(
    DATABASE_API_URL,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "text/plain;charset=utf-8"
      },

      body:
        JSON.stringify(payload)
    }
  );

  if (!response.ok) {
    throw new Error(
      "Database User tidak merespons."
    );
  }

  const result =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
      "Operasi User gagal."
    );
  }

  return result;
}


/* =========================================================
   LOAD MASTER USER
========================================================= */

async function loadMasterUserDatabase(
  showLoading = true
) {

  const tbody =
    document.getElementById(
      "masterUserList"
    );

  try {

    if (
      showLoading &&
      tbody
    ) {

      tbody.innerHTML = `
        <tr>
          <td
            colspan="6"
            class="master-user-empty"
          >
            Mengambil data user...
          </td>
        </tr>
      `;

    }

    const users =
      await fetchMasterUsersFromAPI();

    /*
      Google Sheets = database utama
      localStorage = cache
    */

    setMasterUsers(users);

    renderMasterUser();

    return users;

  } catch (error) {

    console.error(
      "MASTER USER API:",
      error
    );

    renderMasterUser();

    if (showLoading) {

      showToast(
        "Database User tidak dapat diakses. Menggunakan data terakhir.",
        "warning"
      );

    }

    return getMasterUsers();

  }

}


function getMasterUsers() {

  try {

    const data =
      JSON.parse(
        localStorage.getItem(
          MASTER_USER_KEY
        )
      );

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    console.error(
      "Gagal membaca Master User:",
      error
    );

    return [];

  }

}


function setMasterUsers(users) {

  localStorage.setItem(
    MASTER_USER_KEY,
    JSON.stringify(users)
  );

}


/* =========================================================
   SEED USER AWAL
========================================================= */

function initializeMasterUsers() {

  const users =
    getMasterUsers();


  if (users.length) {
    return;
  }


  const now =
    new Date().toISOString();


  const defaultUsers = [

    {
      id: "USR-WAHYU",
      nama: "Wahyu Aji Pangestika",
      username: "wahyu247"
    },

    {
      id: "USR-SITI",
      nama: "Siti Amalia",
      username: "siti583"
    },

    {
      id: "USR-JESY",
      nama: "Jesy Ambarwati",
      username: "jesy316"
    },

    {
      id: "USR-RINI",
      nama: "Rini Purwanti",
      username: "rini742"
    },

    {
      id: "USR-ADYAS",
      nama: "Adyas Adnan Wiguna",
      username: "adyas428"
    },

    {
      id: "USR-MAEDI",
      nama: "Maedi",
      username: "maedi651"
    }

  ].map(
    user => ({

      ...user,

      password: "admin123",

      department:
        "Purchasing",

      role:
        "full_access",

      status:
        "aktif",

      createdAt:
        now,

      updatedAt:
        now

    })
  );


  setMasterUsers(
    defaultUsers
  );

}


function createMasterUserId() {

  return (
    "USR-" +
    Date.now()
      .toString(36)
      .toUpperCase()
  );

}


/* =========================================================
   USERNAME
========================================================= */

function generateRandomUsername(nama) {

  if (!nama) {
    return "";
  }


  const firstName =
    nama
      .trim()
      .toLowerCase()
      .split(/\s+/)[0]
      .replace(
        /[^a-z0-9]/g,
        ""
      );


  if (!firstName) {
    return "";
  }


  const users =
    getMasterUsers();


  let username = "";
  let attempts = 0;


  do {

    const randomNumber =
      Math.floor(
        100 +
        Math.random() * 900
      );


    username =
      firstName +
      randomNumber;


    attempts++;

  } while (

    users.some(
      user =>
        user.username
          .toLowerCase() ===
        username.toLowerCase()
    ) &&

    attempts < 1000

  );


  return username;

}


function autoGenerateUsername() {

  const editId =
    document.getElementById(
      "userEditId"
    )?.value || "";


  /*
    Username existing tidak berubah
    ketika user diedit.
  */

  if (editId) {
    return;
  }


  const nama =
    document.getElementById(
      "userNama"
    )?.value.trim() || "";


  const usernameEl =
    document.getElementById(
      "userUsername"
    );


  if (!usernameEl) {
    return;
  }


  if (!nama) {

    usernameEl.value = "";

    return;

  }


  /*
    Generate setelah nama depan
    sudah mulai terbentuk.
  */

  usernameEl.value =
    generateRandomUsername(
      nama
    );

}


/* =========================================================
   MODAL
========================================================= */

function openUserModal(id = null) {

  const modal =
    document.getElementById(
      "userModal"
    );


  if (!modal) {
    return;
  }


  document.getElementById(
    "userEditId"
  ).value = "";


  document.getElementById(
    "userNama"
  ).value = "";


  document.getElementById(
    "userUsername"
  ).value = "";


  document.getElementById(
    "userPassword"
  ).value =
    "admin123";


  document.getElementById(
    "userStatus"
  ).value =
    "aktif";


  document.getElementById(
    "userModalTitle"
  ).textContent =
    "Tambah User";


  if (id) {

    const user =
      getMasterUsers()
        .find(
          item =>
            item.id === id
        );


    if (user) {

      document.getElementById(
        "userEditId"
      ).value =
        user.id;


      document.getElementById(
        "userNama"
      ).value =
        user.nama || "";


      document.getElementById(
        "userUsername"
      ).value =
        user.username || "";


      document.getElementById(
        "userPassword"
      ).value =
        user.password || "";


      document.getElementById(
        "userStatus"
      ).value =
        user.status || "aktif";


      document.getElementById(
        "userModalTitle"
      ).textContent =
        "Edit User";

    }

  }


  modal.classList.add(
    "show"
  );

}


function closeUserModal() {

  document.getElementById(
    "userModal"
  )?.classList.remove(
    "show"
  );

}


function toggleMasterUserPassword() {

  const input =
    document.getElementById(
      "userPassword"
    );


  if (!input) {
    return;
  }


  input.type =
    input.type === "password"
      ? "text"
      : "password";

}


/* =========================================================
   SAVE
========================================================= */

/* =========================================================
   SAVE MASTER USER
========================================================= */

async function saveMasterUser() {

  const id =
    document.getElementById(
      "userEditId"
    ).value;

  const nama =
    document.getElementById(
      "userNama"
    ).value.trim();

  let username =
    document.getElementById(
      "userUsername"
    ).value.trim();

  const password =
    document.getElementById(
      "userPassword"
    ).value;

  const status =
    document.getElementById(
      "userStatus"
    ).value;


  /* =========================
     VALIDASI
  ========================= */

  if (!nama) {

    alert(
      "Nama Lengkap wajib diisi."
    );

    return;
  }


  if (!username) {

    username =
      generateRandomUsername(
        nama
      );

  }


  if (!password) {

    alert(
      "Password tidak boleh kosong."
    );

    return;
  }


  const users =
    getMasterUsers();


  const usernameDipakai =
    users.some(
      user =>
        String(user.id) !==
          String(id)

        &&

        String(
          user.username || ""
        ).toLowerCase() ===
        username.toLowerCase()
    );


  if (usernameDipakai) {

    alert(
      "Username sudah digunakan."
    );

    return;
  }


  /* =========================
     DATA USER
  ========================= */

  const data = {

    nama:
      nama,

    username:
      username,

    password:
      password,

    department:
      "Purchasing",

    role:
      "full_access",

    status:
      status

  };


  /* =========================
     MULAI LOADING
  ========================= */

  showGlobalLoading(
    id
      ? "Memperbarui user..."
      : "Menyimpan user..."
  );


  try {

    /* =========================
       EDIT USER
    ========================= */

    if (id) {

      await sendMasterUserRequest({

        action:
          "update",

        table:
          MASTER_USER_TABLE,

        id:
          id,

        data:
          data

      });

    }


    /* =========================
       TAMBAH USER
    ========================= */

    else {

      await sendMasterUserRequest({

        action:
          "create",

        table:
          MASTER_USER_TABLE,

        data:
          data

      });

    }


    /* =========================
       REFRESH DATABASE
    ========================= */

    updateGlobalLoading(
      "Memperbarui data user..."
    );


    await loadMasterUserDatabase(
      false
    );


    closeUserModal();

    logActivityBA(

      id ? "USER_UPDATE" : "USER_CREATE",

      id
        ? "Data user diperbarui."
        : "User baru ditambahkan."

    );


    showToast(

      id
        ? "User berhasil diperbarui."
        : "User berhasil ditambahkan.",

      "success"

    );


  } catch (error) {

    console.error(
      "SAVE USER:",
      error
    );


    showToast(
      "Gagal menyimpan User: " +
      error.message,
      "danger"
    );


  } finally {

    /* =========================
       MATIKAN LOADING
    ========================= */

    hideGlobalLoading();

  }

}


/* =========================================================
   DELETE MASTER USER
========================================================= */

async function deleteMasterUser(id) {

  const users = getMasterUsers();

  const user = users.find(
    item =>
      String(item.id) === String(id)
  );


  /* =========================
     VALIDASI
  ========================= */

  if (!user) {

    showToast(
      "Data User tidak ditemukan.",
      "danger"
    );

    return;
  }

  if (isBAAdminUsername(user.username)) {

  showToast(
    "Akun Administrator utama tidak dapat dihapus.",
    "warning"
  );

  return;

}


  /* =========================
     KONFIRMASI
  ========================= */

  const yakin = await showConfirm({

    title:
      "Hapus User?",

    message:
      `Yakin ingin menghapus "${user.nama}"?\n\n` +
      `User ini tidak dapat login lagi.`,

    confirmText:
      "Hapus User",

    type:
      "danger"

  });


  if (!yakin) {
    return;
  }


  /* =========================
     LOADING
  ========================= */

  showGlobalLoading(
    "Menghapus user..."
  );


  try {

    /* =========================
       DELETE DATABASE
    ========================= */

    await sendMasterUserRequest({

      action:
        "delete",

      table:
        MASTER_USER_TABLE,

      id:
        id

    });


    /* =========================
       REFRESH DATABASE
    ========================= */

    updateGlobalLoading(
      "Memperbarui data user..."
    );


    await loadMasterUserDatabase(
      false
    );


    /* =========================
       SUCCESS
    ========================= */

    logActivityBA(
      "USER_DELETE",
      "Data user berhasil dihapus.",
      id
    );

    showToast(
      "User berhasil dihapus.",
      "success"
    );


  } catch (error) {

    console.error(
      "DELETE USER:",
      error
    );


    showToast(
      "Gagal menghapus User: " +
      error.message,
      "danger"
    );


  } finally {

    /* =========================
       STOP LOADING
    ========================= */

    hideGlobalLoading();

  }

}

/* =========================================================
   RENDER
========================================================= */

/* =========================================================
   MASTER USER - VISUAL DECORATION
========================================================= */

function decorateMasterUserTable() {

  const rows = document.querySelectorAll(
    "#masterUserList tr"
  );

  rows.forEach(row => {

    if (row.cells.length !== 6) return;

    const nameCell = row.cells[1];
    const roleCell = row.cells[3];

    // Mencegah dekorasi ganda
    if (nameCell.querySelector(".mu-person")) return;

    const nama = nameCell.textContent.trim();
    const role = roleCell.textContent.trim();

    const isAdmin =
      role.toLowerCase() === "administrator";


    /* =========================
       AVATAR INITIAL
    ========================= */

    const initial = nama
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(word => word.charAt(0))
      .join("")
      .toUpperCase() || "?";


    /* =========================
       PERSON CONTAINER
    ========================= */

    const person = document.createElement("div");

    person.className = "mu-person";

    const avatar = document.createElement("span");

    avatar.className = "mu-avatar";
    avatar.textContent = initial;
    avatar.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");

    name.className = "mu-person-name";
    name.textContent = nama;

    person.append(avatar, name);

    nameCell.replaceChildren(person);


    /* =========================
       ROLE BADGE
    ========================= */

    const badge = document.createElement("span");

    badge.className = "mu-role-badge";
    badge.textContent = role;

    if (isAdmin) {

      badge.classList.add("is-admin");
      row.classList.add("mu-admin-row");

    }

    roleCell.replaceChildren(badge);

  });

}

function renderMasterUser() {


  const users =
    getMasterUsers();


  const search =
    (
      document.getElementById(
        "userSearch"
      )?.value || ""
    )
      .trim()
      .toLowerCase();


  const status =
    document.getElementById(
      "userStatusFilter"
    )?.value || "";


  const filtered =
    users.filter(
      user => {

        if (
          status &&
          user.status !== status
        ) {
          return false;
        }


        if (search) {

          const text =
            (
              user.nama +
              " " +
              user.username
            ).toLowerCase();


          if (
            !text.includes(
              search
            )
          ) {
            return false;
          }

        }


        return true;

      }
    );


  const total =
    document.getElementById(
      "userTotal"
    );


  const aktif =
    document.getElementById(
      "userAktif"
    );


  if (total) {
    total.textContent =
      users.length;
  }


  if (aktif) {

    aktif.textContent =
      users.filter(
        user =>
          user.status === "aktif"
      ).length;

  }


  const tbody =
    document.getElementById(
      "masterUserList"
    );


  if (!tbody) {
    return;
  }


  if (!filtered.length) {

    tbody.innerHTML = `

      <tr>

        <td
          colspan="6"
          class="master-user-empty"
        >
          User tidak ditemukan.
        </td>

      </tr>

    `;

    return;

  }


  tbody.innerHTML =
    filtered.map(
      user => `

        <tr>

          <td>
            <strong>
              ${escapeUserHTML(
                user.username
              )}
            </strong>
          </td>


          <td>
            ${escapeUserHTML(
              user.nama
            )}
          </td>


          <td>
            Purchasing
          </td>


          <td>
            ${
              isBAAdminUsername(user.username)
                ? "Administrator"
                : "User"
            }
          </td>


          <td>

            <span
              class="user-status
              ${user.status}"
            >

              ${
                user.status ===
                "aktif"
                  ? "Aktif"
                  : "Nonaktif"
              }

            </span>

          </td>


          <td>

            <button
              class="user-action edit"
              onclick="openUserModal('${user.id}')"
            >
              Edit
            </button>


            <button
              class="user-action delete"
              onclick="deleteMasterUser('${user.id}')"
            >
              Hapus
            </button>

          </td>

        </tr>

      `
    ).join("");

  decorateMasterUserTable();

}


function escapeUserHTML(value) {

  return String(
    value ?? ""
  )
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}


/* =========================================================
   CURRENT LOGIN USER
========================================================= */

function setCurrentBAUser(user) {

  sessionStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({

      id:
        user.id || "ADMIN",

      nama:
        user.nama || "Administrator",

      username:
        user.username || "admin",

      department:
        user.department || "Purchasing",

      role:
        user.role || "full_access"

    })
  );

}


function getCurrentBAUser() {

  try {

    const data =
      JSON.parse(
        sessionStorage.getItem(
          CURRENT_USER_KEY
        )
      );


    if (data) {
      return data;
    }

  } catch (error) {}


  return {

    id: "ADMIN",

    nama:
      "Administrator",

    username:
      "admin",

    department:
      "Purchasing",

    role:
      "full_access"

  };

}

/* =========================================================
   UPDATE IDENTITAS USER LOGIN
========================================================= */

function updateLoggedInUserUI() {

  const user = getCurrentBAUser();

  if (!user) {
    return;
  }


  /* =========================
     USERNAME
  ========================= */

  const username =
    user.username || "admin";


  /* =========================
     LABEL / DEPARTMENT
  ========================= */

const userLabel =
  isAdministratorBA()
    ? "Administrator"
    : (user.department || "Purchasing");


  /* =========================
     INITIAL AVATAR
  ========================= */

  const initial =
    username
      .charAt(0)
      .toUpperCase();


  /* =========================
     DASHBOARD WELCOME
  ========================= */

  const dashboardName =
    document.getElementById(
      "dashboardUserName"
    );

  if (dashboardName) {

    dashboardName.textContent =
      username;

  }


  /* =========================
     TOPBAR USER
  ========================= */

  const topbarName =
    document.querySelector(
      ".topbar-user-text strong"
    );

  const topbarRole =
    document.querySelector(
      ".topbar-user-text span"
    );

  const topbarAvatar =
    document.querySelector(
      ".topbar-avatar"
    );


  if (topbarName) {
    topbarName.textContent =
      username;
  }

  if (topbarRole) {
    topbarRole.textContent =
      userLabel;
  }

  if (topbarAvatar) {
    topbarAvatar.textContent =
      initial;
  }


  /* =========================
     SIDEBAR USER
  ========================= */

  const sidebarName =
    document.querySelector(
      ".sidebar-user-info strong"
    );

  const sidebarRole =
    document.querySelector(
      ".sidebar-user-info span"
    );

  const sidebarAvatar =
    document.querySelector(
      ".sidebar-avatar"
    );


  if (sidebarName) {
    sidebarName.textContent =
      username;
  }

  if (sidebarRole) {
    sidebarRole.textContent =
      userLabel;
  }

  if (sidebarAvatar) {
    sidebarAvatar.textContent =
      initial;
  }

}


/*
   Jalankan seed sejak aplikasi dibuka.
*/

// initializeMasterUsers();

/* =========================================================
   STARTUP DRAFT DATABASE
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  async function() {

    await migrateLocalDraftsToDatabaseOnce();

  }
);

/* =========================================================
   GLOBAL ACTION LOADING
   BA GENERATOR
========================================================= */

let globalLoadingCount = 0;


/* =========================================================
   SHOW LOADING
========================================================= */

function showGlobalLoading(message = "Memproses...") {

    const overlay =
        document.getElementById("loadingOverlay");

    if (!overlay) return;


    globalLoadingCount++;


    /* buat text jika belum ada */

    let text =
        overlay.querySelector(".loading-text");

    if (!text) {

        text =
            document.createElement("div");

        text.className =
            "loading-text";

        overlay.appendChild(text);

    }


    text.textContent =
        message;


    overlay.style.display =
        "flex";

    document.body.classList.add(
        "is-loading"
    );

}


/* =========================================================
   HIDE LOADING
========================================================= */

function hideGlobalLoading(force = false) {

    const overlay =
        document.getElementById("loadingOverlay");

    if (!overlay) return;


    if (force) {

        globalLoadingCount = 0;

    } else {

        globalLoadingCount =
            Math.max(
                0,
                globalLoadingCount - 1
            );

    }


    if (globalLoadingCount > 0) {
        return;
    }


    overlay.style.display =
        "none";

    document.body.classList.remove(
        "is-loading"
    );

}


/* =========================================================
   UPDATE TEXT
========================================================= */

function updateGlobalLoading(message) {

    const overlay =
        document.getElementById(
            "loadingOverlay"
        );

    if (!overlay) return;


    const text =
        overlay.querySelector(
            ".loading-text"
        );


    if (text) {

        text.textContent =
            message || "Memproses...";

    }

}


/* =========================================================
   HELPER ASYNC
========================================================= */

async function withGlobalLoading(
    callback,
    message = "Memproses..."
) {

    showGlobalLoading(message);

    try {

        return await callback();

    }

    finally {

        hideGlobalLoading();

    }

}

/* =========================================================
   GLOBAL CONFIRMATION SYSTEM
========================================================= */

let globalConfirmResolver = null;


function showConfirm(options = {}) {

  const overlay =
    document.getElementById(
      "globalConfirmOverlay"
    );

  const modal =
    overlay?.querySelector(
      ".erp-confirm-modal"
    );

  const titleEl =
    document.getElementById(
      "globalConfirmTitle"
    );

  const messageEl =
    document.getElementById(
      "globalConfirmMessage"
    );

  const actionButton =
    document.getElementById(
      "globalConfirmAction"
    );


  if (
    !overlay ||
    !modal ||
    !titleEl ||
    !messageEl ||
    !actionButton
  ) {

    console.error(
      "Global Confirmation HTML tidak ditemukan."
    );

    return Promise.resolve(false);
  }


  const {

    title = "Konfirmasi",

    message =
      "Apakah Anda yakin ingin melanjutkan?",

    confirmText =
      "Lanjutkan",

    type =
      "danger"

  } = options;


  titleEl.textContent =
    title;

  messageEl.textContent =
    message;

  actionButton.textContent =
    confirmText;


  /* RESET TYPE */

  modal.classList.remove(
    "confirm-danger",
    "confirm-primary"
  );


  modal.classList.add(
    type === "primary"
      ? "confirm-primary"
      : "confirm-danger"
  );


  overlay.classList.add(
    "active"
  );


  document.body.classList.add(
    "confirm-open"
  );


  setTimeout(() => {

    actionButton.focus();

  }, 50);


  return new Promise(resolve => {

    /*
      Jika ada confirmation sebelumnya
      yang belum selesai, tutup dulu.
    */

    if (globalConfirmResolver) {

      globalConfirmResolver(false);

    }


    globalConfirmResolver =
      resolve;

  });

}


/* =========================================================
   CLOSE CONFIRMATION
========================================================= */

function closeGlobalConfirm(result = false) {

  const overlay =
    document.getElementById(
      "globalConfirmOverlay"
    );


  if (overlay) {

    overlay.classList.remove(
      "active"
    );

  }


  document.body.classList.remove(
    "confirm-open"
  );


  if (globalConfirmResolver) {

    const resolve =
      globalConfirmResolver;

    globalConfirmResolver =
      null;

    resolve(result);

  }

}


/* =========================================================
   GLOBAL CONFIRM EVENT
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const overlay =
      document.getElementById(
        "globalConfirmOverlay"
      );

    const cancelButton =
      document.getElementById(
        "globalConfirmCancel"
      );

    const actionButton =
      document.getElementById(
        "globalConfirmAction"
      );

    const closeButton =
      document.getElementById(
        "globalConfirmClose"
      );


    cancelButton?.addEventListener(
      "click",
      function () {

        closeGlobalConfirm(false);

      }
    );


    closeButton?.addEventListener(
      "click",
      function () {

        closeGlobalConfirm(false);

      }
    );


    actionButton?.addEventListener(
      "click",
      function () {

        closeGlobalConfirm(true);

      }
    );


    /*
      Klik area gelap = batal
    */

    overlay?.addEventListener(
      "click",
      function (event) {

        if (
          event.target === overlay
        ) {

          closeGlobalConfirm(false);

        }

      }
    );


    /*
      ESC = batal
    */

    document.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Escape" &&
          overlay?.classList.contains(
            "active"
          )
        ) {

          closeGlobalConfirm(false);

        }

      }
    );

  }
);


/* =========================================================
   FORM OPNAME BARU
   ADDITIVE ONLY
========================================================= */

function syncFormOpnameVisibility() {

  const jenis =
    document.getElementById("jenis")?.value ||
    document.getElementById("jenisSelect")?.value ||
    "";

  const box =
    document.getElementById("formOpnameBox");

  if (!box) {
    return;
  }

  box.style.display =
    isJenisFormOpname(jenis)
      ? "block"
      : "none";

}


/* =========================================================
   WATCH JENIS BA
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const select =
      document.getElementById(
        "jenisSelect"
      );

    if (select) {

      select.addEventListener(
        "change",
        function () {

          setTimeout(
            syncFormOpnameVisibility,
            20
          );

        }
      );

    }

    syncFormOpnameVisibility();

  }
);

/* =========================================================
   FORM OPNAME — UTILITIES
========================================================= */

function getFormOpnameNumber() {

  const value =
    document.getElementById(
      "formOpnameNilai"
    )?.value || "";

  return (
    Number(
      String(value)
        .replace(/[^\d]/g, "")
    ) || 0
  );

}


function formatRupiahFormOpname(
  value
) {

  return (
    "Rp " +
    Number(value || 0)
      .toLocaleString("id-ID")
  );

}


function formatInputFormOpname(
  input
) {

  const angka =
    String(input.value)
      .replace(/[^\d]/g, "");

  if (!angka) {

    input.value = "";

  } else {

    input.value =
      Number(angka)
        .toLocaleString("id-ID");

  }

  syncFormOpnameBaru();

}


function formatTanggalFormOpnameBaru(
  value
) {

  if (!value) {
    return "-";
  }

  const date =
    new Date(
      value + "T00:00:00"
    );

  if (
    isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  return date.toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }
  );

}


function escapeFormOpname(
  value
) {

  return String(
    value ?? ""
  )
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}

/* =========================================================
   GET DATA FORM OPNAME BARU
========================================================= */

function getFormOpnameBaruData() {

  const proyek =
    document.getElementById(
      "formOpnameProyek"
    )?.value.trim() || "";

  const pekerjaan =
    document.getElementById(
      "formOpnamePekerjaan"
    )?.value.trim() || "";

  const blok =
    document.getElementById(
      "formOpnameBlok"
    )?.value.trim() || "";

  const pemborong =
    document.getElementById(
      "formOpnamePemborong"
    )?.value.trim() || "";

  const tanggalRaw =
    document.getElementById(
      "formOpnameTanggal"
    )?.value || "";

  const nilai =
    getFormOpnameNumber();


  /* =========================
     PERHITUNGAN
  ========================= */

  const retensi =
    Math.round(
      nilai * 0.05
    );

  const progress =
    nilai - retensi;


  return {

    proyek:
      proyek,

    pekerjaan:
      pekerjaan,

    blok:
      blok,

    pemborong:
      pemborong,

    tanggalRaw:
      tanggalRaw,

    tanggal:
      formatTanggalFormOpnameBaru(
        tanggalRaw
      ),

    nilai:
      nilai,

    retensi:
      retensi,

    progress:
      progress,

    totalPengajuan:
      progress

  };

}


/* =========================================================
   LIVE CALCULATION
========================================================= */

function syncFormOpnameBaru() {

  const data =
    getFormOpnameBaruData();


  const total =
    document.getElementById(
      "formOpnameTotal"
    );

  const retensi =
    document.getElementById(
      "formOpnameRetensi"
    );

  const progress =
    document.getElementById(
      "formOpnameProgress"
    );

  const pengajuan =
    document.getElementById(
      "formOpnamePengajuan"
    );


  if (total) {

    total.textContent =
      formatRupiahFormOpname(
        data.nilai
      );

  }


  if (retensi) {

    retensi.textContent =
      formatRupiahFormOpname(
        data.retensi
      );

  }


  if (progress) {

    progress.textContent =
      formatRupiahFormOpname(
        data.progress
      );

  }


  if (pengajuan) {

    pengajuan.textContent =
      formatRupiahFormOpname(
        data.totalPengajuan
      );

  }

}

/* =========================================================
   BUILD FORM OPNAME BARU
========================================================= */

function buildFormOpnamePages(
  kop,
  foot
) {

  const data =
    getFormOpnameBaruData();


  const proyek =
    escapeFormOpname(
      data.proyek || "-"
    );

  const pekerjaan =
    escapeFormOpname(
      data.pekerjaan || "-"
    );

  const blok =
    escapeFormOpname(
      data.blok || "-"
    );

  const pemborong =
    escapeFormOpname(
      data.pemborong || "-"
    );

  const tanggal =
    escapeFormOpname(
      data.tanggal
    );


  const kopAtas =
    typeof kop === "function"
      ? kop()
      : "";


  /*
    LOGO KEDUA:
    Sementara menggunakan KOP yang sama.
  */

  const kopEaf =
    typeof kop === "function"
      ? kop()
      : "";


  return `

    <div
      class="page page-form-opname-baru"
      id="pageSurat"
    >

      ${kopAtas}


      <div class="fob-title">

        FORM PENCAIRAN OPNAME

      </div>


      <!-- =====================================
           DATA UTAMA / D5-D9
      ====================================== -->

      <table class="fob-identitas">

        <tr>

          <td class="fob-label">
            Nama Proyek
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${proyek}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Nama Pekerjaan
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${pekerjaan}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Blok / Unit
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${blok}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Nama Pemborong
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${pemborong}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Tanggal
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${tanggal}
          </td>

        </tr>

      </table>


      <!-- =====================================
           URAIAN PEMBAYARAN
      ====================================== -->

      <table class="fob-payment">

        <thead>

          <tr>

            <th>
              NO
            </th>

            <th>
              URAIAN PEMBAYARAN
            </th>

            <th>
              NILAI
            </th>

          </tr>

        </thead>


        <tbody>

          <tr>

            <td class="fob-center">
              1
            </td>


            <!-- DATA D5-D9 DUPLIKASI -->

            <td class="fob-green">

              <strong>
                ${proyek}
              </strong>

              <br>

              ${pekerjaan}

              <br>

              ${blok}

              <br>

              Pemborong:
              ${pemborong}

              <br>

              Tanggal:
              ${tanggal}

            </td>


            <!-- INPUT G13 -->

            <td class="fob-money fob-yellow">

              ${formatRupiahFormOpname(
                data.nilai
              )}

            </td>

          </tr>


          <!-- DUPLIKASI I15 -->

          <tr class="fob-bold">

            <td></td>

            <td>
              TOTAL
            </td>

            <td class="fob-money fob-yellow">

              ${formatRupiahFormOpname(
                data.nilai
              )}

            </td>

          </tr>


          <!-- ORANGE = 5% I15 -->

          <tr>

            <td></td>

            <td>
              RETENSI 5%
            </td>

            <td class="fob-money fob-orange">

              ${formatRupiahFormOpname(
                data.retensi
              )}

            </td>

          </tr>


          <!-- BIRU = 95% I15 -->

          <tr>

            <td></td>

            <td>
              PROGRESS 100%
            </td>

            <td class="fob-money fob-blue">

              ${formatRupiahFormOpname(
                data.progress
              )}

            </td>

          </tr>


          <tr class="fob-grand-total">

            <td></td>

            <td>
              TOTAL YANG DIAJUKAN
            </td>

            <td class="fob-money">

              ${formatRupiahFormOpname(
                data.totalPengajuan
              )}

            </td>

          </tr>

        </tbody>

      </table>


      <!-- =====================================
           PIHAK FIXED
      ====================================== -->

      <table class="fob-signatures">

        <tr>

          <td>

            <strong>
              Diperiksa Oleh
            </strong>

            <div class="fob-sign-space">
            </div>

            <strong>
              Kiki
            </strong>

            <br>

            Accounting

          </td>


          <td>
            <strong>
              Mengetahui
            </strong>

            <div class="fob-sign-space">
            </div>

            <strong>
              <u>
                ${document.getElementById("formOpnameKepalaCabang")?.value || "Teuku Raja Sri Mustika"}
              </u>
            </strong>

            <br>

            Kepala Cabang Project
          </td>


          <td>

            <strong>
              Disetujui Oleh
            </strong>

            <div class="fob-sign-space">
            </div>

            <strong>
              H. Ibnu Riyanto
            </strong>

            <br>

            Direktur

          </td>

        </tr>

      </table>


      <!-- =====================================
           EAF
      ====================================== -->

      <div class="fob-eaf">

        <div class="fob-eaf-kop">

          ${kopEaf}

        </div>


        <div class="fob-eaf-title">

          EXPENSES APPROVAL FORM (EAF)

        </div>


        <table class="fob-eaf-table">

          <thead>

            <tr>

              <th>
                DESCRIPTION
              </th>

              <th>
                AMOUNT
              </th>

            </tr>

          </thead>


          <tbody>

            <tr>

              <!-- D5-D9 DUPLIKASI LAGI -->

              <td class="fob-green">

                ${proyek}

                <br>

                ${pekerjaan}

                <br>

                ${blok}

                <br>

                ${pemborong}

                <br>

                ${tanggal}

              </td>


              <td class="fob-money">

                ${formatRupiahFormOpname(
                  data.totalPengajuan
                )}

              </td>

            </tr>


            <tr class="fob-bold">

              <td>
                TOTAL
              </td>

              <td class="fob-money">

                ${formatRupiahFormOpname(
                  data.totalPengajuan
                )}

              </td>

            </tr>

          </tbody>

        </table>


        <table class="fob-eaf-signatures">

          <tr>

            <td>
              Prepared By
            </td>

            <td>
              Verified By
            </td>

            <td>
              Approved By
            </td>

          </tr>


          <tr>

            <td class="fob-eaf-sign-space">
            </td>

            <td class="fob-eaf-sign-space">
            </td>

            <td class="fob-eaf-sign-space">
            </td>

          </tr>

        </table>

      </div>


      ${
        typeof foot === "function"
          ? foot()
          : ""
      }

    </div>

  `;

}

/* =========================================================
   BUILD FORM OPNAME BARU
========================================================= */

function buildFormOpnamePages(
  kop,
  foot
) {

  const data =
    getFormOpnameBaruData();


  const proyek =
    escapeFormOpname(
      data.proyek || "-"
    );

  const pekerjaan =
    escapeFormOpname(
      data.pekerjaan || "-"
    );

  const blok =
    escapeFormOpname(
      data.blok || "-"
    );

  const pemborong =
    escapeFormOpname(
      data.pemborong || "-"
    );

  const tanggal =
    escapeFormOpname(
      data.tanggal
    );


  const kopAtas =
    typeof kop === "function"
      ? kop()
      : "";


  /*
    LOGO KEDUA:
    Sementara menggunakan KOP yang sama.
  */

  const kopEaf =
    typeof kop === "function"
      ? kop()
      : "";


  return `

    <div
      class="page page-form-opname-baru"
      id="pageSurat"
    >

      ${kopAtas}


      <div class="fob-title">

        FORM PENCAIRAN OPNAME

      </div>


      <!-- =====================================
           DATA UTAMA / D5-D9
      ====================================== -->

      <table class="fob-identitas">

        <tr>

          <td class="fob-label">
            Nama Proyek
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${proyek}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Nama Pekerjaan
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${pekerjaan}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Blok / Unit
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${blok}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Nama Pemborong
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${pemborong}
          </td>

        </tr>


        <tr>

          <td class="fob-label">
            Tanggal
          </td>

          <td class="fob-colon">
            :
          </td>

          <td class="fob-green">
            ${tanggal}
          </td>

        </tr>

      </table>


      <!-- =====================================
           URAIAN PEMBAYARAN
      ====================================== -->

      <table class="fob-payment">

        <thead>

          <tr>

            <th>
              NO
            </th>

            <th>
              URAIAN PEMBAYARAN
            </th>

            <th>
              NILAI
            </th>

          </tr>

        </thead>


        <tbody>

          <tr>

            <td class="fob-center">
              1
            </td>


            <!-- DATA D5-D9 DUPLIKASI -->

            <td class="fob-green">

              <strong>
                ${proyek}
              </strong>

              <br>

              ${pekerjaan}

              <br>

              ${blok}

              <br>

              Pemborong:
              ${pemborong}

              <br>

              Tanggal:
              ${tanggal}

            </td>


            <!-- INPUT G13 -->

            <td class="fob-money fob-yellow">

              ${formatRupiahFormOpname(
                data.nilai
              )}

            </td>

          </tr>


          <!-- DUPLIKASI I15 -->

          <tr class="fob-bold">

            <td></td>

            <td>
              TOTAL
            </td>

            <td class="fob-money fob-yellow">

              ${formatRupiahFormOpname(
                data.nilai
              )}

            </td>

          </tr>


          <!-- ORANGE = 5% I15 -->

          <tr>

            <td></td>

            <td>
              RETENSI 5%
            </td>

            <td class="fob-money fob-orange">

              ${formatRupiahFormOpname(
                data.retensi
              )}

            </td>

          </tr>


          <!-- BIRU = 95% I15 -->

          <tr>

            <td></td>

            <td>
              PROGRESS 100%
            </td>

            <td class="fob-money fob-blue">

              ${formatRupiahFormOpname(
                data.progress
              )}

            </td>

          </tr>


          <tr class="fob-grand-total">

            <td></td>

            <td>
              TOTAL YANG DIAJUKAN
            </td>

            <td class="fob-money">

              ${formatRupiahFormOpname(
                data.totalPengajuan
              )}

            </td>

          </tr>

        </tbody>

      </table>


      <!-- =====================================
           PIHAK FIXED
      ====================================== -->

      <table class="fob-signatures">

        <tr>

          <td>

            <strong>
              Diperiksa Oleh
            </strong>

            <div class="fob-sign-space">
            </div>

            <strong>
              Kiki
            </strong>

            <br>

            Accounting

          </td>


          <td>
            <strong>
              <u>
                ${document.getElementById("formOpnameKepalaCabang")?.value || "Teuku Raja Sri Mustika"}
              </u>
            </strong>
            <br>
            Kepala Cabang Project
          </td>


          <td>

            <strong>
              Disetujui Oleh
            </strong>

            <div class="fob-sign-space">
            </div>

            <strong>
              H. Ibnu Riyanto
            </strong>

            <br>

            Direktur

          </td>

        </tr>

      </table>


      <!-- =====================================
           EAF
      ====================================== -->

      <div class="fob-eaf">

        <div class="fob-eaf-kop">

          ${kopEaf}

        </div>


        <div class="fob-eaf-title">

          EXPENSES APPROVAL FORM (EAF)

        </div>


        <table class="fob-eaf-table">

          <thead>

            <tr>

              <th>
                DESCRIPTION
              </th>

              <th>
                AMOUNT
              </th>

            </tr>

          </thead>


          <tbody>

            <tr>

              <!-- D5-D9 DUPLIKASI LAGI -->

              <td class="fob-green">

                ${proyek}

                <br>

                ${pekerjaan}

                <br>

                ${blok}

                <br>

                ${pemborong}

                <br>

                ${tanggal}

              </td>


              <td class="fob-money">

                ${formatRupiahFormOpname(
                  data.totalPengajuan
                )}

              </td>

            </tr>


            <tr class="fob-bold">

              <td>
                TOTAL
              </td>

              <td class="fob-money">

                ${formatRupiahFormOpname(
                  data.totalPengajuan
                )}

              </td>

            </tr>

          </tbody>

        </table>


        <table class="fob-eaf-signatures">

          <tr>

            <td>
              Prepared By
            </td>

            <td>
              Verified By
            </td>

            <td>
              Approved By
            </td>

          </tr>


          <tr>

            <td class="fob-eaf-sign-space">
            </td>

            <td class="fob-eaf-sign-space">
            </td>

            <td class="fob-eaf-sign-space">
            </td>

          </tr>

        </table>

      </div>


      ${
        typeof foot === "function"
          ? foot()
          : ""
      }

    </div>

  `;

}

/* =========================================================
   FORM OPNAME — FINAL VISIBILITY WATCHER
========================================================= */

function updateFormOpnameBaruUI() {

  const jenis =
    document.getElementById(
      "jenisSelect"
    )?.value || "";


  const box =
    document.getElementById(
      "formOpnameBox"
    );


  if (box) {

    box.style.display =
      isJenisFormOpname(jenis)
        ? "block"
        : "none";

  }


  /*
    Jika Form Opname dipilih,
    pastikan box BA existing tidak muncul.
  */

if (isJenisFormOpname(jenis)) {

    const existingBoxes = [

      "materialBox",
      "keteranganBox",
      "adendumBox",
      "biayaBox",
      "uruganBox",
      "opnameBox"

    ];


    existingBoxes.forEach(
      id => {

        const el =
          document.getElementById(
            id
          );

        if (el) {

          el.style.display =
            "none";

        }

      }
    );

  }

}


document.addEventListener(
  "DOMContentLoaded",
  function () {

    const jenisSelect =
      document.getElementById(
        "jenisSelect"
      );


    jenisSelect?.addEventListener(
      "change",
      function () {

        setTimeout(
          updateFormOpnameBaruUI,
          30
        );

      }
    );


    updateFormOpnameBaruUI();

  }
);

/* =========================================================
   FORM OPNAME FINAL OVERRIDE
   - 1 PROSES SAJA
   - TANPA PIHAK TERKAIT
   - TANPA LAMPIRAN
   - PREVIEW KHUSUS FORM OPNAME + EAF
========================================================= */

function getJenisBAAktif() {
  return (
    document.getElementById("jenisSelect")?.value ||
    document.getElementById("jenis")?.value ||
    ""
  );
}

/* =========================================================
   HELPER JENIS FORM OPNAME
========================================================= */

function isJenisFormOpname(jenis) {
  return [
    "form_opname",
    "form_retensi"
  ].includes(jenis);
}

/* =========================================================
   HELPER JENIS FORM OPNAME
========================================================= */

function isJenisFormOpname(jenis) {
  return [
    "form_opname",
    "form_retensi"
  ].includes(jenis);
}


/* =========================================================
   HELPER JENIS FORM INFRA
========================================================= */

function isJenisFormInfra(jenis) {
  return jenis === "form_infra";
}

/* =========================================================
   FORMAT ANGKA
========================================================= */

function getAngkaFormOpname(value) {

  return Number(
    String(value || "")
      .replace(/[^\d]/g, "")
  ) || 0;

}


function rupiahFormOpname(value) {

  return "Rp " +
    Number(value || 0)
      .toLocaleString("id-ID");

}


function escapeFormOpname(value) {

  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}


/* =========================================================
   FORMAT TANGGAL
========================================================= */

function tanggalFormOpname(value) {

  if (!value) return "-";

  const parts =
    String(value).split("-");

  if (parts.length !== 3) {
    return value;
  }

  return (
    parts[2] + "-" +
    parts[1] + "-" +
    parts[0]
  );

}


/* =========================================================
   AMBIL DATA
========================================================= */

function getDataFormOpnameFinal() {
  const ambil = (id) =>
    document.getElementById(id)?.value?.trim() || "";

  const proyek = ambil("formOpnameProyek");
  const pekerjaan = ambil("formOpnamePekerjaan");
  const blok = ambil("formOpnameBlok");
  const pemborong = ambil("formOpnamePemborong");
  const tanggal = ambil("formOpnameTanggal");

  const nilai = getAngkaFormOpname(
    ambil("formOpnameNilai")
  );

  const retensi = Math.round(nilai * 0.05);
  const pembayaran = nilai - retensi;

  const jenis = getJenisBAAktif();

  const totalPengajuan =
    jenis === "form_retensi"
      ? retensi
      : pembayaran;

  return {
    proyek,
    pekerjaan,
    blok,
    pemborong,
    tanggal,
    nilai,
    retensi,
    pembayaran,
    totalPengajuan
  };
}


/* =========================================================
   SYNC NILAI DI FORM INPUT
========================================================= */

function syncFormOpnameFinal() {
  const jenis = getJenisBAAktif();

  if (!isJenisFormOpname(jenis)) {
    return;
  }

  const data = getDataFormOpnameFinal();

  const setNilai = (id, nominal) => {
    const elemen = document.getElementById(id);

    if (elemen) {
      elemen.textContent = rupiahFormOpname(nominal);
    }
  };

  setNilai("formOpnameTotal", data.nilai);
  setNilai("formOpnameRetensi", data.retensi);
  setNilai("formOpnameProgress", data.pembayaran);
  setNilai("formOpnamePengajuan", data.totalPengajuan);

  renderFormOpnameFinal();
}


/* =========================================================
   FORMAT INPUT NILAI
========================================================= */

function formatInputFormOpname(input) {

  const angka =
    getAngkaFormOpname(
      input.value
    );

  input.value =
    angka
      ? angka.toLocaleString("id-ID")
      : "";

  syncFormOpnameFinal();

}


/* =========================================================
   COMPATIBILITY DENGAN HTML SEKARANG
========================================================= */

function syncFormOpnameBaru() {

  syncFormOpnameFinal();

}

/* =========================================================
   ASSET LOGO FORM OPNAME
========================================================= */

/* =========================================================
   LOGO FORM OPNAME
========================================================= */

const FORM_OPNAME_LOGO_RAJA = "Asset/kop.png";
const FORM_OPNAME_LOGO_TRUSMI = "Asset/tg.png";


function getLogoRajaFormOpname() {

  return `
    <img
      src="${FORM_OPNAME_LOGO_RAJA}"
      class="fo-kop-img fo-kop-raja"
      alt=""
    >
  `;

}


function getLogoTrusmiFormOpname() {

  return `
    <img
      src="${FORM_OPNAME_LOGO_TRUSMI}"
      class="fo-kop-img fo-kop-trusmi"
      alt=""
    >
  `;

}


/* =========================
   LOGO HEADER ATAS
========================= */

function getLogoRajaFormOpname() {

  return `
    <img
      src="${FORM_OPNAME_LOGO_RAJA}"
      class="fo-kop-img fo-kop-raja"
      alt="Raja Sukses Propertindo"
    >
  `;

}


/* =========================
   LOGO EAF BAWAH
========================= */

function getLogoTrusmiFormOpname() {

  return `
    <img
      src="${FORM_OPNAME_LOGO_TRUSMI}"
      class="fo-kop-img fo-kop-trusmi"
      alt="Trusmi Group"
    >
  `;

}


/* =========================================================
   RENDER PREVIEW FINAL
========================================================= */

function renderFormOpnameFinal() {

if (!isJenisFormOpname(getJenisBAAktif())) {
  return;
}


  const output =
    document.getElementById(
      "output"
    );

  if (!output) {
    return;
  }


  const data =
    getDataFormOpnameFinal();


  const proyek =
    escapeFormOpname(
      data.proyek
    );

  const pekerjaan =
    escapeFormOpname(
      data.pekerjaan
    );

  const blok =
    escapeFormOpname(
      data.blok
    );

  const pemborong =
    escapeFormOpname(
      data.pemborong
    );

  const tanggal =
    tanggalFormOpname(
      data.tanggal
    );


  const logoRaja =
  getLogoRajaFormOpname();

const logoTrusmi =
  getLogoTrusmiFormOpname();


  output.innerHTML = `

    <div class="page form-opname-page">

      <div class="fo-document">


        <!-- ==========================================
             HEADER FORM PENCAIRAN OPNAME
        =========================================== -->

        <table class="fo-header-table">

          <tr>

            <td
              class="fo-logo-cell fo-logo-raja-cell"
              rowspan="3"
            >
              ${logoRaja}
            </td>

            <td class="fo-company-title">
              TRUSMI GROUP
            </td>

            <td class="fo-doc-info">
              No. Doc
            </td>

            <td class="fo-doc-value">
              : FM/RK-PRC/TG/001
            </td>

          </tr>


          <tr>

            <td class="fo-company-title">
              RAJA SUKSES PROPERTINDO
            </td>

            <td class="fo-doc-info">
              Tanggal Terbit
            </td>

            <td class="fo-doc-value">
              : 01 September 2016
            </td>

          </tr>


          <tr>

            <td class="fo-main-title">
              FORM PENCAIRAN OPNAME
            </td>

            <td class="fo-doc-info">
              Revisi
            </td>

            <td class="fo-doc-value">
              : 00
            </td>

          </tr>

        </table>



        <!-- ==========================================
             IDENTITAS
        =========================================== -->

        <div class="fo-info-section">

          <div class="fo-info-left">

            <div class="fo-info-row">
              <strong>Nama Proyek</strong>
              <span>:</span>
              <span>${proyek || "-"}</span>
            </div>

            <div class="fo-info-row">
              <strong>Nama Pekerjaan</strong>
              <span>:</span>
              <span>${pekerjaan || "-"}</span>
            </div>

            <div class="fo-info-row fo-info-detail">
              <strong></strong>
              <span></span>
              <span>${blok || "-"}</span>
            </div>

            <div class="fo-info-row">
              <strong>Nama Pemborong</strong>
              <span>:</span>
              <span>${pemborong || "-"}</span>
            </div>

            <div class="fo-info-row">
              <strong>Tanggal</strong>
              <span>:</span>
              <span>${tanggal}</span>
            </div>

          </div>


          <div class="fo-payment-type">

            <label>
              <span class="fo-checkbox"></span>
              Cash/Mingguan
            </label>

            <label>
              <span class="fo-checkbox"></span>
              Tempo
            </label>

          </div>

        </div>



        <!-- ==========================================
             TABEL PEMBAYARAN
        =========================================== -->

        <table class="fo-payment-table">

          <colgroup>
            <col style="width:8%">
            <col style="width:49%">
            <col style="width:17%">
            <col style="width:26%">
          </colgroup>

          <thead>

            <tr>
              <th>No</th>
              <th>Uraian Pembayaran</th>
              <th>Jumlah</th>
              <th>Total</th>
            </tr>

          </thead>


          <tbody>

            <tr class="fo-main-payment-row">

              <td
                rowspan="5"
                class="fo-center"
              >
                1
              </td>

              <td class="fo-description-cell">

                <div>
                  ${proyek || "-"}
                </div>

                <div>
                  ${pekerjaan || "-"}
                </div>

                <div>
                  ${blok || "-"}
                </div>

              </td>

              <td class="fo-money">
                ${rupiahFormOpname(
                  data.nilai
                )}
              </td>

              <td></td>

            </tr>


            <tr class="fo-total-row">

              <td
                colspan="2"
                class="fo-center fo-bold"
              >
                Total
              </td>

              <td class="fo-money fo-bold">
                ${rupiahFormOpname(
                  data.nilai
                )}
              </td>

            </tr>


            <tr>

              <td colspan="2">
                Yang telah dibayarkan:
              </td>

              <td></td>

            </tr>


            <tr>

              <td>
                Pembayaran Retensi
              </td>

              <td class="fo-money">
                ${rupiahFormOpname(
                  data.retensi
                )}
              </td>

              <td></td>

            </tr>


            <tr>

              <td colspan="2">
                <strong>
                  Pembayaran progress 100%
                </strong>
              </td>

              <td class="fo-money fo-bold">
                ${rupiahFormOpname(
                  data.pembayaran
                )}
              </td>

            </tr>


            <tr class="fo-grand-total">

              <td></td>

              <td class="fo-center fo-bold">
                Total Yang Diajukan
              </td>

              <td
                colspan="2"
                class="fo-money fo-bold"
              >
                ${rupiahFormOpname(
                  data.totalPengajuan
                )}
              </td>

            </tr>

          </tbody>

        </table>



        <!-- ==========================================
             TANDA TANGAN FIX
        =========================================== -->

        <table class="fo-sign-table">

          <tr>

            <td>
              Diperiksa Oleh
            </td>

            <td>
              Mengetahui
            </td>

            <td>
              Disetujui Oleh
            </td>

          </tr>


          <tr>

            <td class="fo-sign-space"></td>
            <td class="fo-sign-space"></td>
            <td class="fo-sign-space"></td>

          </tr>


          <tr>

            <td>
              <strong>
                <u>Kiki</u>
              </strong>
              <br>
              Accounting
            </td>

            <td>
              <strong>
                <u>
                  ${document.getElementById("formOpnameKepalaCabang")?.value || "Teuku Raja Sri Mustika"}
                </u>
              </strong>
              <br>
              Kepala Cabang Project
            </td>

            <td>
              <strong>
                <u>H.Ibnu Riyanto</u>
              </strong>
              <br>
              Direktur
            </td>

          </tr>

        </table>



        <!-- ==========================================
             EAF
        =========================================== -->

        <table class="fo-header-table fo-eaf-header">

          <tr>

            <td
              class="fo-logo-cell fo-logo-trusmi-cell"
              rowspan="3"
            >
              ${logoTrusmi}
            </td>

            <td class="fo-company-title">
              TRUSMI GROUP
            </td>

            <td class="fo-doc-info">
              No. Doc
            </td>

            <td class="fo-doc-value">
              : FM/HO-FAC/TG/001
            </td>

          </tr>


          <tr>

            <td class="fo-company-title">
              FINANCE &amp; ACCOUNTING
            </td>

            <td class="fo-doc-info">
              Tanggal Terbit
            </td>

            <td class="fo-doc-value">
              : 01 September 2016
            </td>

          </tr>


          <tr>

            <td class="fo-main-title">
              EXPENSES APPROVAL FORM (EAF)
            </td>

            <td class="fo-doc-info">
              Rev
            </td>

            <td class="fo-doc-value">
              : 00
            </td>

          </tr>

        </table>



        <div class="fo-eaf-info">

          <div class="fo-eaf-line">
            <span>No</span>
            <span>........................................</span>
          </div>

          <div class="fo-eaf-check">
            <span class="fo-checkbox"></span>
            Receipt Verification
          </div>


          <div class="fo-eaf-line">
            <span>Date</span>
            <span>........................................</span>
          </div>

          <div class="fo-eaf-check">
            <span class="fo-checkbox"></span>
            Cash Advance
          </div>

        </div>



        <div class="fo-payment-method">

          <span>
            <span class="fo-method-box"></span>
            Cash
          </span>

          <span>
            <span class="fo-method-box"></span>
            Bank Transfer
          </span>

          <span>
            <span class="fo-method-box"></span>
            Giro
          </span>

        </div>



        <!-- ==========================================
             EAF DESCRIPTION
        =========================================== -->

        <table class="fo-eaf-table">

          <colgroup>
            <col style="width:7%">
            <col style="width:50%">
            <col style="width:17%">
            <col style="width:26%">
          </colgroup>


          <thead>

            <tr>
              <th>No</th>
              <th>Description</th>
              <th>Total</th>
              <th>Remark</th>
            </tr>

          </thead>


          <tbody>

            <tr>

              <td></td>

              <td class="fo-eaf-description">

                <div>
                  ${proyek || "-"}
                </div>

                <div>
                  ${pekerjaan || "-"}
                </div>

                <div>
                  ${blok || "-"}
                </div>

                <div>
                  ${pemborong || "-"}
                </div>

                <div>
                  ${tanggal}
                </div>

              </td>


            <td class="fo-money">
              ${rupiahFormOpname(
                data.totalPengajuan
              )}
            </td>

              <td></td>

            </tr>

          </tbody>

        </table>



        <div class="fo-budget-section">

          <div>
            Budget Total :
            .............................................................
          </div>

          <div>
            Cash Back :
            .............................................................
          </div>

          <div>
            Budget Remain :
            .............................................................
          </div>

          <div>
            Received By :
            .............................................................
          </div>

        </div>



        <table class="fo-eaf-sign-table">

          <tr>

            <td>Prepared By</td>
            <td>Verified By</td>
            <td>Approved By</td>

          </tr>

          <tr>

            <td></td>
            <td></td>
            <td></td>

          </tr>

        </table>


      </div>

    </div>

  `;


  if (
    typeof applyPreviewZoom ===
    "function"
  ) {

    requestAnimationFrame(
      () => {
        applyPreviewZoom();
      }
    );

  }

}


/* =========================================================
   FORM OPNAME = 1 PROSES
========================================================= */

function setupFormOpnameSingleProcess() {

  const jenis =
    getJenisBAAktif();

  const isFormOpname =
  isJenisFormOpname(jenis);

  if (!isFormOpname) {

  hideHousingWizardBA();

}


  /*
    STEPPER
    Form Opname tidak memakai:
    Informasi / Isi BA / Pihak / Lampiran
  */

  document
    .querySelectorAll(
      ".ba-step"
    )
    .forEach(step => {

      step.style.display =
        isFormOpname
          ? "none"
          : "";

    });


  /*
    HIDE STEP 3 & 4
  */

  document
    .querySelectorAll(
      '[data-step-content="3"], [data-step-content="4"]'
    )
    .forEach(el => {

      if (isFormOpname) {
        el.style.display = "none";
      }

    });


  const pihakCard =
    document.getElementById(
      "pihakCard"
    );

  const standardLampiran =
    document.getElementById(
      "standardTtdLampiranBox"
    );

  const opnameLampiran =
    document.getElementById(
      "opnameLampiranStep"
    );


  if (isFormOpname) {

    if (pihakCard) {
      pihakCard.style.display =
        "none";
    }

    if (standardLampiran) {
      standardLampiran.style.display =
        "none";
    }

    if (opnameLampiran) {
      opnameLampiran.style.display =
        "none";
    }


    /*
      Pastikan Form Opname tampil.
    */

    const formBox =
      document.getElementById(
        "formOpnameBox"
      );

      if (formBox) {

        formBox.style.display =
          "block";

        initHousingWizardBA();

      }


    /*
      Sembunyikan form BA lain.
    */

    [
      "materialBox",
      "keteranganBox",
      "adendumBox",
      "biayaBox",
      "uruganBox",
      "opnameBox"
    ].forEach(id => {

      const el =
        document.getElementById(id);

      if (el) {
        el.style.display =
          "none";
      }

    });


    syncFormOpnameFinal();

  }

}


/* =========================================================
   LISTENER FINAL
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const jenisSelect =
      document.getElementById(
        "jenisSelect"
      );

    const jenis =
      document.getElementById(
        "jenis"
      );


    function handleJenisFormOpname() {

      setTimeout(
        () => {

          setupFormOpnameSingleProcess();

          if (isJenisFormOpname(getJenisBAAktif())) {
            syncFormOpnameFinal();
          }

        },
        50
      );

    }


    jenisSelect?.addEventListener(
      "change",
      handleJenisFormOpname
    );

    jenis?.addEventListener(
      "change",
      handleJenisFormOpname
    );


    [
      "formOpnameProyek",
      "formOpnamePekerjaan",
      "formOpnameBlok",
      "formOpnamePemborong",
      "formOpnameTanggal"
    ].forEach(id => {

      const input =
        document.getElementById(id);

      input?.addEventListener(
        "input",
        syncFormOpnameFinal
      );

      input?.addEventListener(
        "change",
        syncFormOpnameFinal
      );

    });


    handleJenisFormOpname();

  }
);


/* =========================================================
   PATCH GENERATE()
   Tangkap Form Opname sebelum generate BA standar
========================================================= */

const generateBAExisting =
  typeof generate === "function"
    ? generate
    : null;


generate = function () {

  const jenis = getJenisBAAktif();


  /* ==========================================
     GENERATE FORM INFRA
  =========================================== */

  if (isJenisFormInfra(jenis)) {

    if (
      typeof renderFormInfra === "function"
    ) {

      renderFormInfra();

    } else {

      showToast(
        "Form Infra aktif. Preview belum diintegrasikan.",
        "warning"
      );

    }

    return;

  }


  /* ==========================================
     GENERATE FORM OPNAME EXISTING
  =========================================== */

  if (jenis === "form_opname") {

    syncFormOpnameFinal();

    return;

  }


  /* ==========================================
     GENERATE BA EXISTING
  =========================================== */

  if (generateBAExisting) {

    return generateBAExisting
      .apply(this, arguments);

  }

};


/* =========================================================
   PROFESSIONAL DASHBOARD WORKFLOW
========================================================= */

function openBAFromDashboard(jenis) {

  if (typeof openPage === "function") {
    openPage("buatBA");
  }

  setTimeout(() => {

    const select =
      document.getElementById("jenisSelect") ||
      document.getElementById("jenis");

    if (!select) {
      return;
    }

    select.value = jenis;

    select.dispatchEvent(
      new Event("change", {
        bubbles: true
      })
    );

    if (
      typeof window.jQuery !== "undefined" &&
      window.jQuery.fn &&
      window.jQuery.fn.select2
    ) {

      try {

        window.jQuery(select)
          .val(jenis)
          .trigger("change");

      } catch (error) {

        console.warn(
          "Dashboard BA select sync:",
          error
        );

      }

    }

    if (
      jenis !== "form_opname" &&
      typeof showBAStep === "function"
    ) {

      showBAStep(1);

    }

    if (
      jenis === "form_opname" &&
      typeof setupFormOpnameSingleProcess ===
      "function"
    ) {

      setupFormOpnameSingleProcess();

    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 120);

}


/* =========================================================
   PROCESS ANIMATION CONTROLLER
========================================================= */

function initProfessionalBAWorkflow() {

  const process =
    document.querySelector(
      ".ba-process-canvas"
    );

  if (!process) {
    return;
  }

  const nodes = [
    ...process.querySelectorAll(
      "[data-flow-index]"
    )
  ];

  if (!nodes.length) {
    return;
  }

  nodes.sort(
    (a, b) =>
      Number(a.dataset.flowIndex) -
      Number(b.dataset.flowIndex)
  );


  function resetFlow() {

    nodes.forEach(node => {

      node.classList.remove(
        "process-active",
        "process-done"
      );

    });

  }


  let current = 0;


  function animateFlow() {

    nodes.forEach(
      (node, index) => {

        node.classList.remove(
          "process-active"
        );

        if (index < current) {

          node.classList.add(
            "process-done"
          );

        }

      }
    );


    if (nodes[current]) {

      nodes[current].classList.add(
        "process-active"
      );

    }


    current++;


    if (current >= nodes.length) {

      setTimeout(() => {

        resetFlow();

        current = 0;

      }, 1400);

    }

  }


  resetFlow();

  animateFlow();


  if (
    window.baProfessionalFlowTimer
  ) {

    clearInterval(
      window.baProfessionalFlowTimer
    );

  }


  window.baProfessionalFlowTimer =
    setInterval(
      animateFlow,
      1150
    );

}


/* =========================================================
   START
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    setTimeout(
      initProfessionalBAWorkflow,
      700
    );

  }
);

/* =========================================================
   DASHBOARD INTERACTIVE WORKFLOW V4
========================================================= */

function initDashboardWorkflowV3() {

  const dashboard =
    document.getElementById("page-dashboard");

  if (!dashboard) return;

  const canvas =
    dashboard.querySelector(".db3-flow-canvas");

  if (!canvas) return;

  if (canvas.dataset.interactiveReady === "true") {
    return;
  }

  canvas.dataset.interactiveReady = "true";


  /* INFORMASI WORKFLOW */

  const details = {

    1: [
      "Buat Berita Acara",
      "Mulai pembuatan dokumen BA baru."
    ],

    2: [
      "Pilih Jenis BA",
      "Tentukan jenis berita acara sesuai kebutuhan."
    ],

    3: [
      "Isi Form BA",
      "Lengkapi informasi dan data pekerjaan."
    ],

    4: [
      "Data Pendukung",
      "Lengkapi pihak terkait dan lampiran jika diperlukan."
    ],

    5: [
      "Validasi Data",
      "Periksa kelengkapan dan kesesuaian dokumen."
    ],

    6: [
      "Data Lengkap?",
      "Jika lengkap, lanjut Generate. Jika belum, kembali ke form."
    ],

    7: [
      "Kembali ke Form",
      "Perbaiki data sebelum melakukan validasi ulang."
    ],

    8: [
      "Generate Dokumen",
      "Sistem membentuk preview berdasarkan data form."
    ],

    9: [
      "Preview & Finalisasi",
      "Periksa hasil dokumen sebelum finalisasi."
    ],

    10: [
      "Simpan ke Database",
      "Dokumen final dicatat di Google Sheets."
    ],

    11: [
      "Output System",
      "Dokumen dapat dilihat melalui riwayat dan laporan."
    ]

  };


  /* AMBIL NODE EXISTING */

  const nodes = Array.from(

    canvas.querySelectorAll("[data-flow-index]")

  );


  /* TOOLBAR */

  const toolbar =
    document.createElement("div");

  toolbar.className =
    "db3-interactive-toolbar";

  toolbar.innerHTML = `

    <button
      type="button"
      class="db3-control db3-control-primary"
      data-action="normal"
    >
      ▶ Simulasi Alur
    </button>

    <button
      type="button"
      class="db3-control"
      data-action="revision"
    >
      ↻ Simulasi Revisi
    </button>

    <button
      type="button"
      class="db3-control"
      data-action="pause"
      disabled
    >
      Jeda
    </button>

  `;

  const workflowHeader =
  dashboard.querySelector(".db3-workflow-header");

if (workflowHeader) {

  workflowHeader.insertBefore(

    toolbar,

    workflowHeader.querySelector(".db3-system-status")

  );

} else {

  canvas.before(toolbar);

}


  /* DETAIL PANEL */

  const detail =
    document.createElement("div");

  detail.className =
    "db3-interactive-detail";

  detail.innerHTML = `

    <div aria-live="polite">

      <div class="db3-detail-title">
        Panduan Workflow
      </div>

      <div class="db3-detail-description">
        Klik salah satu tahapan untuk melihat informasi.
      </div>

    </div>

    <button
      type="button"
      class="db3-control db3-control-primary"
      data-action="open"
    >
      Buka Form BA →
    </button>

  `;

  canvas.after(detail);


  /* STATUS PANDUAN */

  const status =
    dashboard.querySelector(".db3-system-status");

  if (status) {

    status.innerHTML =
      "<span></span> PANDUAN INTERAKTIF";

  }


  /* SIMULATION STATE */

  let timer = null;

  let position = 0;

  let sequence = [];

  const pauseButton =
    toolbar.querySelector('[data-action="pause"]');


  /* PILIH NODE */

  function selectNode(index, description = "") {

    nodes.forEach(node => {

      const active =
        Number(node.dataset.flowIndex) === index;

      node.classList.remove("db3-flow-active");

      node.classList.toggle(
        "db3-node-selected",
        active
      );

      if (
        node.matches(".db3-node, .db3-decision")
      ) {

        node.setAttribute(
          "aria-pressed",
          String(active)
        );

      }

    });

    const info = details[index];

    if (!info) return;

    detail.querySelector(
      ".db3-detail-title"
    ).textContent = info[0];

    detail.querySelector(
      ".db3-detail-description"
    ).textContent = description || info[1];

  }


  /* STOP SIMULATION */

  function stopSimulation() {

    clearInterval(timer);

    timer = null;

    canvas.classList.remove(
      "workflow-running"
    );

    pauseButton.disabled = true;

  }


  /* SIMULATION STEP */

  function nextStep() {

    if (
      document.hidden ||
      !dashboard.getClientRects().length
    ) {

      stopSimulation();

      return;

    }

    if (position >= sequence.length) {

      stopSimulation();

      return;

    }

    const current = sequence[position];

    const next = sequence[position + 1];

    let note = "";

    if (current === 6) {

      note = next === 7

        ? "Simulasi: data belum lengkap. Kembali ke form."

        : "Simulasi: data lengkap. Lanjut Generate dokumen.";

    }

    selectNode(current, note);

    position++;

    if (position >= sequence.length) {

      stopSimulation();

    }

  }


  /* START SIMULATION */

  function startSimulation(revision = false) {

    stopSimulation();

    sequence = revision

      ? [

          1, 2, 3, 4, 5, 6, 7,

          3, 4, 5, 6, 8, 9, 10, 11

        ]

      : [

          1, 2, 3, 4, 5, 6, 8, 9, 10, 11

        ];

    position = 0;

    canvas.dataset.workflowMode =
      revision ? "revision" : "normal";

    canvas.classList.add(
      "workflow-running"
    );

    pauseButton.disabled = false;

    timer = setInterval(nextStep, 1300);

    nextStep();

  }


  /* INTERAKSI SETIAP NODE */

  nodes.forEach(node => {

    if (
      !node.matches(".db3-node, .db3-decision")
    ) {
      return;
    }

    node.tabIndex = 0;

    node.setAttribute("role", "button");

    function activateNode() {

      stopSimulation();

      selectNode(
        Number(node.dataset.flowIndex)
      );

    }

    node.addEventListener(
      "click",
      activateNode
    );

    node.addEventListener(
      "keydown",
      event => {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {

          event.preventDefault();

          activateNode();

        }

      }
    );

  });


  /* CONTROL BUTTON */

  toolbar.querySelector(
    '[data-action="normal"]'
  ).addEventListener("click", () => {

    startSimulation(false);

  });

  toolbar.querySelector(
    '[data-action="revision"]'
  ).addEventListener("click", () => {

    startSimulation(true);

  });

  pauseButton.addEventListener(
    "click",
    stopSimulation
  );

  detail.querySelector(
    '[data-action="open"]'
  ).addEventListener("click", () => {

    stopSimulation();

    db3OpenPage("buatBA");

  });


  /* PAUSE KETIKA TAB TIDAK AKTIF */

  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        stopSimulation();

      }

    }
  );

}


/* INITIALIZATION */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initDashboardWorkflowV3
  );

} else {

  initDashboardWorkflowV3();

}


/* =========================================================
   QUICK ACCESS
========================================================= */

function openBAFromDashboard(jenis) {

  return openSidebarBA(jenis);

}


/* =========================================================
   OUTPUT SYSTEM NAVIGATION
========================================================= */

function db3OpenPage(pageName) {

  if (
    typeof openPage === "function"
  ) {

    openPage(pageName);

  }

}


/* =========================================================
   EXPORT / PRINT
========================================================= */

function db3DashboardPrint() {

  /*
    Dashboard tidak langsung mem-print,
    karena print aplikasi diarahkan ke
    dokumen BA pada #page-buatBA.

    Maka tombol ini membuka halaman BA.
  */

  if (
    typeof openPage === "function"
  ) {

    openPage("buatBA");

  }

}


/* =========================================================
   OPTIONAL:
   RESTART ANIMATION SETELAH openPage("dashboard")
========================================================= */

function db3RefreshDashboardAnimation() {

  setTimeout(function () {

    if (
      typeof initDashboardWorkflowV3 ===
        "function"
    ) {

      initDashboardWorkflowV3();

    }

  }, 120);

}

/* =========================================================
   DASHBOARD WORKFLOW — DYNAMIC CONNECTORS FIX
   MATCHING CURRENT db3-* NODES
========================================================= */

function initBAWorkflowConnectors() {

  const dashboard =
    document.getElementById("page-dashboard");

  if (!dashboard) return;


  const canvas =
    dashboard.querySelector(".db3-flow-canvas");

  const svg =
    document.getElementById("baWorkflowLines");

  const routes =
    document.getElementById("baWorkflowRoutes");


  if (!canvas || !svg || !routes) {

    console.warn(
      "Workflow connector: canvas / svg / routes tidak ditemukan."
    );

    return;
  }


  /* =====================================================
     GET NODE
  ====================================================== */

  function getNode(selector) {

    return canvas.querySelector(selector);

  }


  /* =====================================================
     GET CONNECTION POINT
  ====================================================== */

  function point(element, side, gap = 8) {

    if (!element) return null;


    const canvasRect =
      canvas.getBoundingClientRect();

    const rect =
      element.getBoundingClientRect();


    const left =
      rect.left - canvasRect.left;

    const top =
      rect.top - canvasRect.top;

    const right =
      left + rect.width;

    const bottom =
      top + rect.height;

    const centerX =
      left + rect.width / 2;

    const centerY =
      top + rect.height / 2;


    switch (side) {

      case "left":

        return {
          x: left - gap,
          y: centerY
        };


      case "right":

        return {
          x: right + gap,
          y: centerY
        };


      case "top":

        return {
          x: centerX,
          y: top - gap
        };


      case "bottom":

        return {
          x: centerX,
          y: bottom + gap
        };


      default:

        return {
          x: centerX,
          y: centerY
        };

    }

  }


  /* =====================================================
     CREATE SVG PATH
  ====================================================== */

  function addPath(
  d,
  className = "",
  flowStep = ""
) {

  if (!d) return;


  const path =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );


  path.setAttribute(
    "d",
    d
      .replace(/\s+/g, " ")
      .trim()
  );


  path.setAttribute(
    "class",
    `ba-dynamic-route ${className}`.trim()
  );


  if (flowStep) {

    path.dataset.flowStep =
      flowStep;

  }


  routes.appendChild(path);

  return path;

}


  /* =====================================================
     HORIZONTAL CONNECTION
  ====================================================== */

  function horizontal(
    start,
    end,
    className = ""
  ) {

    if (!start || !end) return;


    /*
      Bila Y hampir sama:
      buat benar-benar lurus.
    */

    if (
      Math.abs(start.y - end.y) < 8
    ) {

      addPath(
        `
        M ${start.x} ${start.y}
        H ${end.x}
        `,
        className
      );

      return;

    }


    const middleX =
      start.x +
      (end.x - start.x) / 2;


    addPath(
      `
      M ${start.x} ${start.y}
      H ${middleX}
      V ${end.y}
      H ${end.x}
      `,
      className
    );

  }


  /* =====================================================
     VERTICAL CONNECTION
  ====================================================== */

  function vertical(
    start,
    end,
    className = ""
  ) {

    if (!start || !end) return;


    if (
      Math.abs(start.x - end.x) < 8
    ) {

      addPath(
        `
        M ${start.x} ${start.y}
        V ${end.y}
        `,
        className
      );

      return;

    }


    const middleY =
      start.y +
      (end.y - start.y) / 2;


    addPath(
      `
      M ${start.x} ${start.y}
      V ${middleY}
      H ${end.x}
      V ${end.y}
      `,
      className
    );

  }


  /* =====================================================
     LABEL
  ====================================================== */

  function createLabel(
    text,
    x,
    y,
    className
  ) {

    const label =
      document.createElement("span");


    label.className =
      `ba-route-label ${className}`;


    label.textContent =
      text;


    label.style.left =
      `${x}px`;

    label.style.top =
      `${y}px`;


    canvas.appendChild(label);

  }


  /* =====================================================
     DRAW
  ====================================================== */

  function drawBAWorkflow() {

    routes.innerHTML = "";


    canvas
      .querySelectorAll(".ba-route-label")
      .forEach(el => el.remove());


    const width =
      canvas.clientWidth;

    const height =
      canvas.clientHeight;


    if (!width || !height) {
      return;
    }


    svg.setAttribute(
      "viewBox",
      `0 0 ${width} ${height}`
    );


    svg.setAttribute(
      "preserveAspectRatio",
      "none"
    );


    /* ===================================================
       SELECTOR SESUAI DASHBOARD AKTUAL
    ==================================================== */

    const start =
      getNode(".db3-start");

    const documentType =
      getNode(".db3-document");

    const input =
      getNode(".db3-input");

    const support =
      getNode(".db3-support");

    const validation =
      getNode(".db3-validation");

    const decision =
      getNode(".db3-decision");

    const revision =
      getNode(".db3-revision");

    const generate =
      getNode(".db3-generate");

    const preview =
      getNode(".db3-preview");

    const database =
      getNode(".db3-database");

    const output =
      getNode(".db3-output");


    /*
      Safety check.
    */

    const requiredNodes = {
      start,
      documentType,
      input,
      support,
      validation,
      decision,
      revision,
      generate,
      preview,
      database,
      output
    };


    const missing =
      Object.entries(requiredNodes)
        .filter(([, node]) => !node)
        .map(([name]) => name);


    if (missing.length) {

      console.warn(
        "Workflow nodes tidak ditemukan:",
        missing
      );

      return;
    }


    /* ===================================================
       01 → 02
       START → DOCUMENT TYPE
    ==================================================== */

    horizontal(
      point(start, "right", 7),
      point(documentType, "left", 7)
    );


    /* ===================================================
       02 → 03
       DOCUMENT TYPE → INPUT
    ==================================================== */

    horizontal(
      point(documentType, "right", 7),
      point(input, "left", 7)
    );


    /* ===================================================
       03 → 04
       INPUT → SUPPORT
    ==================================================== */

    horizontal(
      point(input, "right", 7),
      point(support, "left", 7)
    );


    /* ===================================================
       04 → 05
       SUPPORT → VALIDATION
    ==================================================== */

    const supportBottom =
      point(support, "bottom", 8);

    const validationRight =
      point(validation, "right", 8);


    if (
      supportBottom &&
      validationRight
    ) {

      const turnY =
        validationRight.y;


      addPath(
        `
        M ${supportBottom.x} ${supportBottom.y}
        V ${turnY}
        H ${validationRight.x}
        `
      );

    }


    /* ===================================================
       05 → DECISION
       VALIDATION → DATA LENGKAP?
    ==================================================== */

    horizontal(
      point(validation, "left", 8),
      point(decision, "right", 8)
    );


    /* ===================================================
       DECISION → GENERATE
       YA
    ==================================================== */

    const decisionLeft =
      point(decision, "left", 8);

    const generateRight =
      point(generate, "right", 8);


    horizontal(
      decisionLeft,
      generateRight,
      "is-success"
    );



/* ===================================================
   DECISION → REVISION
   TIDAK — FULL BOTTOM ROUTE
   Tidak bertabrakan dengan jalur abu-abu
=================================================== */

if (
  decision &&
  revision &&
  validation
) {

  const canvasRect =
    canvas.getBoundingClientRect();

  const dRect =
    decision.getBoundingClientRect();

  const rRect =
    revision.getBoundingClientRect();

  const vRect =
    validation.getBoundingClientRect();


  /* =================================================
     START
     Keluar dari bawah diamond
  ================================================= */

  const startX =
    dRect.left -
    canvasRect.left +
    (dRect.width / 2);

  const startY =
    dRect.bottom -
    canvasRect.top +
    2;


  /* =================================================
     END
     Masuk dari bawah card Kembali ke Form
  ================================================= */

  const endX =
    rRect.left -
    canvasRect.left +
    (rRect.width / 2);

  const endY =
    rRect.bottom -
    canvasRect.top +
    2;


  /* =================================================
     POSISI JALUR BAWAH

     Jalur dipaksa berada di bawah:
     - Diamond
     - Validation
     - Revision

     supaya tidak menabrak connector utama.
  ================================================= */

  const validationBottom =
    vRect.bottom -
    canvasRect.top;

  const revisionBottom =
    rRect.bottom -
    canvasRect.top;

  const decisionBottom =
    dRect.bottom -
    canvasRect.top;


  const routeY =
    Math.max(
      validationBottom,
      revisionBottom,
      decisionBottom
    ) + 30;


  const radius = 10;


  /* =================================================
     DRAW TIDAK

     Diamond
        ↓
        ╰──────────────╮
                       ↑
                  Kembali ke Form
  ================================================= */

  addPath(
    `
      M ${startX} ${startY}

      V ${routeY - radius}

      Q ${startX} ${routeY}
        ${startX + radius} ${routeY}

      H ${endX - radius}

      Q ${endX} ${routeY}
        ${endX} ${routeY - radius}

      V ${endY}
    `,
    "is-return"
  );

}


/* ===================================================
   REVISION → INPUT FORM
   LOOP KEMBALI

   Jalur:
   atas Revision
   ↑
   naik ke jalur bawah Input Form
   ←
   masuk ke bawah Input Form
=================================================== */

const revisionTop =
  point(revision, "top", 8);

const inputBottom =
  point(input, "bottom", 8);


if (
  revisionTop &&
  inputBottom
) {

  /*
    Jalur horizontal ditempatkan di tengah
    ruang kosong antara row atas dan row tengah.
  */

  const returnY =
    inputBottom.y + 22;


  addPath(
    `
    M ${revisionTop.x} ${revisionTop.y}
    V ${returnY}
    H ${inputBottom.x}
    V ${inputBottom.y}
    `,
    "is-return"
  );

}


    /* ===================================================
       GENERATE → PREVIEW
    ==================================================== */

    vertical(
      point(generate, "bottom", 8),
      point(preview, "top", 8)
    );


    /* ===================================================
       PREVIEW → DATABASE
    ==================================================== */

    horizontal(
      point(preview, "right", 8),
      point(database, "left", 8)
    );


    /* ===================================================
       DATABASE → OUTPUT
    ==================================================== */

    horizontal(
      point(database, "right", 8),
      point(output, "left", 8)
    );

  }


  /* =====================================================
     EXPOSE REDRAW
  ====================================================== */

  window.redrawBAWorkflow =
    drawBAWorkflow;


  /* =====================================================
     INITIAL DRAW
  ====================================================== */

  setTimeout(
    drawBAWorkflow,
    100
  );


  setTimeout(
    drawBAWorkflow,
    400
  );


  /* =====================================================
     RESIZE
  ====================================================== */

  let resizeTimer = null;


  window.addEventListener(
    "resize",
    function () {

      clearTimeout(
        resizeTimer
      );


      resizeTimer =
        setTimeout(
          drawBAWorkflow,
          80
        );

    }
  );


  /* =====================================================
     RESIZE OBSERVER
  ====================================================== */

  if (
    typeof ResizeObserver !==
    "undefined"
  ) {

    const observer =
      new ResizeObserver(
        function () {

          clearTimeout(
            resizeTimer
          );


          resizeTimer =
            setTimeout(
              drawBAWorkflow,
              60
            );

        }
      );


    observer.observe(
      canvas
    );

  }

}


/* =========================================================
   INIT
========================================================= */

if (
  document.readyState ===
  "loading"
) {

  document.addEventListener(
    "DOMContentLoaded",
    initBAWorkflowConnectors
  );

} else {

  initBAWorkflowConnectors();

}


/* =========================================================
   FORM INFRA V1.0
   TAHAP 2 - UI INTEGRATION CONTROLLER
========================================================= */


/* =========================================================
   01. STATUS UI
========================================================= */

const infraUIState = {
  active: false,
  previousStyles: new Map()
};


/* =========================================================
   02. HELPER ELEMENT
========================================================= */

function getInfraElement(id) {

  return document.getElementById(id);

}


/* =========================================================
   03. HELPER VISIBILITY
========================================================= */

function setInfraElementVisibility(element, display) {

  if (!element) return;

  if (!infraUIState.previousStyles.has(element)) {

    infraUIState.previousStyles.set(
      element,
      element.style.display
    );

  }

  element.style.display = display;

}


/* =========================================================
   04. SETUP FORM INFRA UI
========================================================= */

function setupFormInfraUI() {

  const jenis = getJenisBAAktif();

  if (!isJenisFormInfra(jenis)) {

    restoreFormInfraUI();

    return;

  }


  const formInfraBox =
    getInfraElement("formInfraBox");

  if (!formInfraBox) {

    console.error(
      "Form Infra: HTML formInfraBox tidak ditemukan."
    );

    return;

  }


  infraUIState.active = true;


  /* ==========================================
     TAMPILKAN FORM INFRA
  =========================================== */

  formInfraBox.style.display = "block";

  initInfraModernStepper();


  /* ==========================================
     SEMBUNYIKAN FORM EXISTING
  =========================================== */

  const existingBoxes = [

    "standardContentBox",

    "materialBox",

    "keteranganBox",

    "adendumBox",

    "biayaBox",

    "uruganBox",

    "opnameBox",

    "formOpnameBox",

    "pihakCard",

    "standardTtdLampiranBox",

    "opnameLampiranStep"

  ];


  existingBoxes.forEach(id => {

    setInfraElementVisibility(
      getInfraElement(id),
      "none"
    );

  });


  /* ==========================================
     SEMBUNYIKAN STEPPER
  =========================================== */

  document
    .querySelectorAll(".ba-step")
    .forEach(element => {

      setInfraElementVisibility(
        element,
        "none"
      );

    });


  /* ==========================================
     TAMPILKAN PILIHAN JENIS BA
  =========================================== */

  const step1 =
    document.querySelector(
      '[data-step-content="1"]'
    );

  if (step1) {

    setInfraElementVisibility(
      step1,
      "block"
    );

  }


  /* ==========================================
     STEP 2 HANYA DITAMPILKAN
     JIKA MENJADI PARENT FORM INFRA
  =========================================== */

  const step2 =
    document.querySelector(
      '[data-step-content="2"]'
    );

  if (step2) {

    setInfraElementVisibility(
      step2,
      step2.contains(formInfraBox)
        ? "block"
        : "none"
    );

  }


  /* ==========================================
     SEMBUNYIKAN PIHAK DAN LAMPIRAN
  =========================================== */

  document
    .querySelectorAll(
      '[data-step-content="3"], ' +
      '[data-step-content="4"]'
    )
    .forEach(element => {

      setInfraElementVisibility(
        element,
        "none"
      );

    });


  /* ==========================================
     SEMBUNYIKAN NAVIGASI STEP
  =========================================== */

  [
    "btnPreviousStep",
    "btnNextStep"
  ].forEach(id => {

    setInfraElementVisibility(
      getInfraElement(id),
      "none"
    );

  });


  /* ==========================================
     DEFAULT TANGGAL HARI INI
  =========================================== */

  const tanggal =
    getInfraElement("infraTanggal");

  if (tanggal && !tanggal.value) {

    const now = new Date();

    const year =
      now.getFullYear();

    const month =
      String(now.getMonth() + 1)
        .padStart(2, "0");

    const day =
      String(now.getDate())
        .padStart(2, "0");

    tanggal.value =
      `${year}-${month}-${day}`;

  }


  /* ==========================================
     SYNC JENIS PENGAJUAN
  =========================================== */

  updateInfraJenisPengajuan();


  /* ==========================================
     UPDATE KALKULASI
     AKTIF PADA TAHAP 3
  =========================================== */

  if (
    typeof hitungFormInfra === "function"
  ) {

    hitungFormInfra();

  }

}


/* =========================================================
   05. RESTORE UI EXISTING
========================================================= */

function restoreFormInfraUI() {

  hideInfraWizardBA();

  const formInfraBox =
    getInfraElement("formInfraBox");

  if (formInfraBox) {

    formInfraBox.style.display = "none";

  }


  if (!infraUIState.active) {

    return;

  }


  infraUIState.previousStyles.forEach(
    (display, element) => {

      element.style.display = display;

    }
  );


  infraUIState.previousStyles.clear();

  infraUIState.active = false;

}


/* =========================================================
   06. JENIS PENGAJUAN INFRA
========================================================= */

function updateInfraJenisPengajuan() {

  const jenisPengajuan =
    getInfraElement(
      "infraJenisPengajuan"
    )?.value || "opname";


  const pilihanProgres =
    getInfraElement(
      "infraPilihanProgresBox"
    );


  if (pilihanProgres) {

    pilihanProgres.style.display =
      jenisPengajuan === "retensi"
        ? "none"
        : "block";

  }

}


/* =========================================================
   07. WATCHER FORM INFRA
========================================================= */

function initFormInfraUI() {

  const jenisSelect =
    getInfraElement("jenisSelect");

  const formInfraBox =
    getInfraElement("formInfraBox");

  const jenisPengajuan =
    getInfraElement(
      "infraJenisPengajuan"
    );


  if (!jenisSelect || !formInfraBox) {

    console.warn(
      "Form Infra: elemen HTML belum lengkap."
    );

    return;

  }


  if (
    formInfraBox.dataset.infraInitialized === "true"
  ) {

    return;

  }

  formInfraBox.dataset.infraInitialized =
    "true";


  /* ==========================================
     RESTORE UI SEBELUM HANDLER EXISTING
     BERJALAN SAAT PINDAH JENIS BA
  =========================================== */

  document.addEventListener(
    "change",
    function(event) {

      if (
        event.target === jenisSelect &&
        !isJenisFormInfra(jenisSelect.value)
      ) {

        restoreFormInfraUI();

      }

    },
    true
  );


  /* ==========================================
     CHANGE JENIS BA
  =========================================== */

  jenisSelect.addEventListener(
    "change",
    function() {

      setTimeout(() => {

        if (
          isJenisFormInfra(
            getJenisBAAktif()
          )
        ) {

          setupFormInfraUI();

        } else {

          restoreFormInfraUI();

        }

      }, 100);

    }
  );


  /* ==========================================
     CHANGE OPNAME / RETENSI
  =========================================== */

  jenisPengajuan?.addEventListener(
    "change",
    function() {

      updateInfraJenisPengajuan();

      if (
        typeof hitungFormInfra === "function"
      ) {

        hitungFormInfra();

      }

    }
  );


  /* ==========================================
     INITIAL CHECK
  =========================================== */

  if (
    isJenisFormInfra(
      getJenisBAAktif()
    )
  ) {

    setupFormInfraUI();

  } else {

    restoreFormInfraUI();

  }

}


/* =========================================================
   08. INITIALIZE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initFormInfraUI
  );

} else {

  initFormInfraUI();

}


/* =========================================================
   END FORM INFRA
   TAHAP 2 - UI INTEGRATION
========================================================= */


/* =========================================================
   FORM INFRA V1.0
   TAHAP 3 - CALCULATION ENGINE & DYNAMIC TERMIN
========================================================= */


/* =========================================================
   01. DEFAULT CONFIGURATION
========================================================= */

const INFRA_CONFIG = {

  defaultRetensi: 15,

  minProgres: 5,

  maxProgres: 100,

  intervalProgres: 5,

  maxTermin: 20,

  defaultTermin: [

    { progres: 10, pembayaran: 10 },

    { progres: 30, pembayaran: 15 },

    { progres: 50, pembayaran: 20 },

    { progres: 80, pembayaran: 20 },

    { progres: 100, pembayaran: 20 }

  ]

};


/* =========================================================
   02. HELPER AMBIL VALUE
========================================================= */

function getInfraValue(id) {

  return getInfraElement(id)
    ?.value?.trim() || "";

}


/* =========================================================
   03. HELPER KONVERSI ANGKA INDONESIA

   Contoh:
   92.500        = 92500
   16.000.789    = 16000789
   92.500,50     = 92500.50
========================================================= */

function parseAngkaInfra(value) {

  const text = String(value ?? "")
    .replace(/Rp/gi, "")
    .replace(/\s/g, "")
    .replace(/\./g, "")
    .replace(",", ".");

  const angka = Number(text);

  return Number.isFinite(angka)
    ? Math.max(0, angka)
    : 0;

}


/* =========================================================
   04. HELPER FORMAT RUPIAH
========================================================= */

function formatRupiahInfra(value) {

  const angka = Number(value) || 0;

  return "Rp " +
    Math.round(angka)
      .toLocaleString("id-ID");

}


/* =========================================================
   05. HELPER FORMAT ANGKA
========================================================= */

function formatAngkaInfra(value) {

  return Number(value || 0)
    .toLocaleString("id-ID", {

      minimumFractionDigits: 0,

      maximumFractionDigits: 6

    });

}


/* =========================================================
   06. HELPER SET TEXT
========================================================= */

function setTextInfra(id, value) {

  const element = getInfraElement(id);

  if (element) {

    element.textContent = value;

  }

}


/* =========================================================
   07. DROPDOWN PERSENTASE PROGRES

   5%, 10%, 15%, 20% ... 100%
========================================================= */

function getOptionsPersenInfra(selected = 5) {

  let html = "";

  for (

    let i = INFRA_CONFIG.minProgres;

    i <= INFRA_CONFIG.maxProgres;

    i += INFRA_CONFIG.intervalProgres

  ) {

    html += `

      <option
        value="${i}"
        ${Number(selected) === i ? "selected" : ""}
      >
        ${i}%
      </option>

    `;

  }

  return html;

}


/* =========================================================
   08. DROPDOWN RETENSI

   0%, 1%, 2%, 3% ... 100%
   Default 15%
========================================================= */

function initDropdownRetensiInfra() {

  const select =
    getInfraElement("infraPersenRetensi");

  if (!select) return;


  if (
    select.dataset.infraOptionsReady === "true"
  ) {

    return;

  }


  const selected = select.value !== ""
    ? Number(select.value)
    : INFRA_CONFIG.defaultRetensi;


  let html = "";

  for (let i = 0; i <= 100; i++) {

    html += `

      <option
        value="${i}"
        ${i === selected ? "selected" : ""}
      >
        ${i}%
      </option>

    `;

  }


  select.innerHTML = html;

  select.dataset.infraOptionsReady =
    "true";

}


/* =========================================================
   09. AMBIL SELURUH BARIS TERMIN
========================================================= */

function getInfraTerminRows() {

  const tbody =
    getInfraElement("infraTerminBody");

  if (!tbody) return [];

  return Array.from(

    tbody.querySelectorAll(
      ".infra-termin-row"
    )

  );

}


/* =========================================================
   10. TAMBAH BARIS TERMIN
========================================================= */

function tambahTerminInfra(

  progres = 5,

  pembayaran = 5,

  recalculate = true

) {

  const tbody =
    getInfraElement("infraTerminBody");

  if (!tbody) return;


  const rows = getInfraTerminRows();


  if (rows.length >= INFRA_CONFIG.maxTermin) {

    showToast(

      "Maksimal 20 termin pembayaran.",

      "warning"

    );

    return;

  }


  const row =
    document.createElement("tr");


  row.className =
    "infra-termin-row";


  row.innerHTML = `

    <td class="infra-termin-no">

      ${rows.length + 1}

    </td>


    <td>

      <select
        class="form-control infra-termin-progres"
      >

        ${getOptionsPersenInfra(progres)}

      </select>

    </td>


    <td>

      <select
        class="form-control infra-termin-pembayaran"
      >

        ${getOptionsPersenInfra(pembayaran)}

      </select>

    </td>


    <td
      class="infra-termin-nominal"
      style="
        text-align:right;
        white-space:nowrap;
        font-weight:600;
      "
    >

      Rp 0

    </td>


    <td style="text-align:center;">

      <button
        type="button"
        class="btn btn-sm btn-danger infra-hapus-termin"
        title="Hapus Termin"
      >

        ✕

      </button>

    </td>

  `;


  tbody.appendChild(row);


  if (recalculate) {

    hitungFormInfra();

  }

}


/* =========================================================
   11. TAMBAH TERMIN OTOMATIS

   Progres berikutnya +5%
   Pembayaran awal 5%
========================================================= */

function tambahTerminInfraBaru() {

  const rows = getInfraTerminRows();


  const progresTerpakai = rows.map(row =>

    Number(

      row.querySelector(
        ".infra-termin-progres"
      )?.value || 0

    )

  );


  const progresTersedia = [];


  for (let i = 5; i <= 100; i += 5) {

    if (!progresTerpakai.includes(i)) {

      progresTersedia.push(i);

    }

  }


  if (!progresTersedia.length) {

    showToast(

      "Seluruh pilihan progres sudah digunakan.",

      "warning"

    );

    return;

  }


  const progresTerakhir =
    progresTerpakai.length

      ? Math.max(...progresTerpakai)

      : 0;


  const progresBaru =

    progresTersedia.find(

      value => value > progresTerakhir

    ) ?? progresTersedia[0];


  tambahTerminInfra(

    progresBaru,

    5,

    true

  );

}


/* =========================================================
   12. HAPUS TERMIN
========================================================= */

function hapusTerminInfra(button) {

  const row = button.closest(
    ".infra-termin-row"
  );

  if (!row) return;


  row.remove();


  updateNomorTerminInfra();

  hitungFormInfra();

}


/* =========================================================
   13. UPDATE NOMOR URUT TERMIN
========================================================= */

function updateNomorTerminInfra() {

  getInfraTerminRows()
    .forEach((row, index) => {

      const no = row.querySelector(
        ".infra-termin-no"
      );

      if (no) {

        no.textContent = index + 1;

      }

    });

}


/* =========================================================
   14. INITIALIZE DEFAULT TERMIN

   Progres 10%  = pembayaran 10%
   Progres 30%  = pembayaran 15%
   Progres 50%  = pembayaran 20%
   Progres 80%  = pembayaran 20%
   Progres 100% = pembayaran 20%

   Total Pembayaran = 85%
   Retensi = 15%
========================================================= */

function initDefaultTerminInfra() {

  const tbody =
    getInfraElement("infraTerminBody");

  if (!tbody) return;


  if (
    tbody.dataset.infraTerminReady === "true"
  ) {

    return;

  }


  tbody.dataset.infraTerminReady =
    "true";


  if (getInfraTerminRows().length) {

    return;

  }


  INFRA_CONFIG.defaultTermin
    .forEach(item => {

      tambahTerminInfra(

        item.progres,

        item.pembayaran,

        false

      );

    });

}


/* =========================================================
   15. AMBIL DATA TERMIN
========================================================= */

function getDataTerminInfra(totalKontrak) {

  return getInfraTerminRows().map(

    (row, index) => {

      const progres = Number(

        row.querySelector(
          ".infra-termin-progres"
        )?.value || 0

      );


      const pembayaran = Number(

        row.querySelector(
          ".infra-termin-pembayaran"
        )?.value || 0

      );


      const nominal = Math.round(

        totalKontrak *
        pembayaran / 100

      );


      const nominalElement =
        row.querySelector(
          ".infra-termin-nominal"
        );


      if (nominalElement) {

        nominalElement.textContent =
          formatRupiahInfra(nominal);

      }


      return {

        no: index + 1,

        progres,

        pembayaran,

        nominal

      };

    }

  );

}


/* =========================================================
   16. UPDATE DROPDOWN PROGRES YANG DIAJUKAN

   Pilihan berdasarkan termin yang tersedia.
   Pilihan sebelumnya tetap dipertahankan.
========================================================= */

function updateDropdownPengajuanInfra(termin) {

  const select =
    getInfraElement(
      "infraProgresDiajukan"
    );

  if (!select) return;


  const previousValue =
    select.value;


  const uniqueProgres = [

    ...new Set(

      termin.map(item => item.progres)

    )

  ].sort((a, b) => a - b);


  let html = `

    <option value="">
      Pilih Progres
    </option>

  `;


  uniqueProgres.forEach(progres => {

    html += `

      <option value="${progres}">

        Progres ${progres}%

      </option>

    `;

  });


  if (select.innerHTML !== html) {

    select.innerHTML = html;

  }


  if (

    uniqueProgres.includes(
      Number(previousValue)
    )

  ) {

    select.value = previousValue;

  } else {

    select.value = "";

  }

}


/* =========================================================
   17. HELPER VALIDASI
========================================================= */

function tampilkanValidasiInfra(

  id,

  messages = [],

  type = "warning"

) {

  const element = getInfraElement(id);

  if (!element) return;


  element.replaceChildren();


  if (!messages.length) {

    element.style.display = "none";

    return;

  }


  element.style.display = "block";

  element.style.padding = "12px";

  element.style.marginTop = "10px";

  element.style.borderRadius = "8px";

  element.style.fontSize = "12px";

  element.style.fontWeight = "500";


  const colors = {

    warning: {

      background: "#fff7ed",

      color: "#9a3412",

      border: "#fdba74"

    },

    danger: {

      background: "#fef2f2",

      color: "#b91c1c",

      border: "#fca5a5"

    },

    success: {

      background: "#f0fdf4",

      color: "#166534",

      border: "#86efac"

    }

  };


  const theme =
    colors[type] || colors.warning;


  element.style.background =
    theme.background;

  element.style.color =
    theme.color;

  element.style.border =
    `1px solid ${theme.border}`;


  messages.forEach(message => {

    const div = document.createElement("div");

    div.textContent = message;

    element.appendChild(div);

  });

}


/* =========================================================
   18. VALIDASI TERMIN

   - Total pembayaran + retensi = 100%
   - Tidak boleh ada progres duplikat
   - Minimal satu termin
   - Harus tersedia progres 100%
========================================================= */

function validasiTerminInfra(data) {

  const messages = [];


  if (!data.termin.length) {

    messages.push(

      "Tambahkan minimal satu termin pembayaran."

    );

  }


  if (data.totalPersenKeseluruhan !== 100) {

    messages.push(

      "Total pembayaran + retensi saat ini " +

      data.totalPersenKeseluruhan +

      "%. Seharusnya 100%."

    );

  }


  const progresList =

    data.termin.map(

      item => item.progres

    );


  if (

    new Set(progresList).size !==
    progresList.length

  ) {

    messages.push(

      "Terdapat progres yang sama. " +

      "Setiap progres harus unik."

    );

  }


  if (

    data.termin.length &&

    !progresList.includes(100)

  ) {

    messages.push(

      "Tambahkan termin progres 100%."

    );

  }


  const valid = messages.length === 0;


  if (valid) {

    tampilkanValidasiInfra(

      "infraValidasiTermin",

      [

        "Termin valid. Total pembayaran " +

        data.totalPersenBayar +

        "% + retensi " +

        data.persenRetensi +

        "% = 100%."

      ],

      "success"

    );

  } else {

    tampilkanValidasiInfra(

      "infraValidasiTermin",

      messages,

      "danger"

    );

  }


  return valid;

}


/* =========================================================
   19. GENERATE DESCRIPTION EAF

   OPNAME:
   Pembayaran [Nama Pekerjaan] Progres 30%

   RETENSI:
   Pembayaran [Nama Pekerjaan] Retensi 15%
========================================================= */

function getDescriptionInfra(data) {

  const pekerjaan =

    data.pekerjaan ||

    "Pekerjaan Infrastruktur";


  const namaPekerjaan =

    pekerjaan.replace(

      /^pembayaran\s+/i,

      ""

    );


  if (data.jenisPengajuan === "retensi") {

    return (

      "Pembayaran " +

      namaPekerjaan +

      " Retensi " +

      data.persenRetensi +

      "%"

    );

  }


  if (data.progresDiajukan > 0) {

    return (

      "Pembayaran " +

      namaPekerjaan +

      " Progres " +

      data.progresDiajukan +

      "%"

    );

  }


  return (

    "Pembayaran " +

    namaPekerjaan +

    " Progres"

  );

}


/* =========================================================
   20. AMBIL DATA FORM INFRA

   DATA MASTER UNTUK:
   - Kalkulasi
   - Preview Tahap 4
   - Save Draft Tahap 6
   - Print PDF
========================================================= */

function getDataFormInfra() {

  const jenisPengajuan =

    getInfraValue("infraJenisPengajuan") ||

    "opname";


  const proyek =
    getInfraValue("infraProyek");


  const pekerjaan =
    getInfraValue("infraPekerjaan");


  const nomorSPK =
    getInfraValue("infraNomorSPK");


  const pemborong =
    getInfraValue("infraPemborong");


  const tanggal =
    getInfraValue("infraTanggal");


  const metodePembayaran =
    getInfraValue(
      "infraMetodePembayaran"
    );


  /* ==========================================
     VOLUME MC100
     Input type number, mendukung desimal.
  =========================================== */

  const volume = Math.max(

    0,

    Number(
      getInfraValue("infraVolume")
    ) || 0

  );


  const satuan =
    getInfraValue("infraSatuan");


  /* ==========================================
     HARGA SATUAN
  =========================================== */

  const harga = parseAngkaInfra(

    getInfraValue("infraHarga")

  );


  /* ==========================================
     NILAI PEKERJAAN
  =========================================== */

  const nilaiPekerjaan = Math.round(

    volume * harga

  );


  const totalKontrak =
    nilaiPekerjaan;


  /* ==========================================
     TERMIN PEMBAYARAN
  =========================================== */

  const termin =
    getDataTerminInfra(totalKontrak);


  const totalPersenBayar =

    termin.reduce(

      (total, item) =>

        total + item.pembayaran,

      0

    );


  const totalNominalBayar =

    termin.reduce(

      (total, item) =>

        total + item.nominal,

      0

    );


  /* ==========================================
     RETENSI
  =========================================== */

  const persenRetensi = Number(

    getInfraValue(
      "infraPersenRetensi"
    ) || 0

  );


  const nominalRetensi = Math.round(

    totalKontrak *
    persenRetensi / 100

  );


  const totalPersenKeseluruhan =

    totalPersenBayar +
    persenRetensi;


  const totalNominalKeseluruhan =

    totalNominalBayar +
    nominalRetensi;


  /* ==========================================
     PILIHAN PROGRES EAF
  =========================================== */

  updateDropdownPengajuanInfra(termin);


  const progresDiajukan = Number(

    getInfraValue(
      "infraProgresDiajukan"
    ) || 0

  );


  /* ==========================================
     NOMINAL REFERENSI PENGAJUAN
  =========================================== */

  const terminTerpilih = termin.find(

    item =>

      item.progres === progresDiajukan

  );


  const nominalReferensi =

    jenisPengajuan === "retensi"

      ? nominalRetensi

      : terminTerpilih?.nominal || 0;


  /* ==========================================
     TOTAL PENGAJUAN EAF

     WAJIB INPUT MANUAL.
     TIDAK DITIMPA HASIL KALKULASI.
  =========================================== */

  const totalPengajuan = parseAngkaInfra(

    getInfraValue(
      "infraTotalPengajuan"
    )

  );


  const data = {

    jenis: "form_infra",

    jenisPengajuan,

    proyek,

    pekerjaan,

    nomorSPK,

    pemborong,

    tanggal,

    metodePembayaran,

    volume,

    satuan,

    harga,

    nilaiPekerjaan,

    totalKontrak,

    termin,

    totalPersenBayar,

    totalNominalBayar,

    persenRetensi,

    nominalRetensi,

    totalPersenKeseluruhan,

    totalNominalKeseluruhan,

    progresDiajukan,

    nominalReferensi,

    totalPengajuan

  };


  data.descriptionEAF =
    getDescriptionInfra(data);


  return data;

}


/* =========================================================
   21. VALIDASI PENGAJUAN EAF

   Nominal tetap manual.
   Sistem memberikan peringatan,
   tidak mengubah nilai input.
========================================================= */

function validasiPengajuanInfra(data) {

  const messages = [];


  if (

    data.jenisPengajuan === "opname" &&

    !data.progresDiajukan

  ) {

    messages.push(

      "Pilih progres yang akan diajukan."

    );

  }


  if (

    data.jenisPengajuan === "retensi" &&

    data.persenRetensi === 0

  ) {

    messages.push(

      "Persentase retensi masih 0%."

    );

  }


  if (

    getInfraValue(
      "infraTotalPengajuan"
    ) === ""

  ) {

    messages.push(

      "Total pengajuan EAF belum diisi."

    );

  } else if (

    data.totalPengajuan <= 0

  ) {

    messages.push(

      "Total pengajuan harus lebih dari Rp 0."

    );

  }


  if (

    data.totalPengajuan > 0 &&

    data.totalPengajuan >
    data.nominalReferensi

  ) {

    messages.push(

      "Nominal pengajuan melebihi nominal referensi."

    );


    messages.push(

      "Selisih: " +

      formatRupiahInfra(

        data.totalPengajuan -
        data.nominalReferensi

      )

    );

  }


  tampilkanValidasiInfra(

    "infraValidasiPengajuan",

    messages,

    "warning"

  );


  return messages.length === 0;

}


/* =========================================================
   22. CALCULATION ENGINE UTAMA
========================================================= */

function hitungFormInfra() {

  const formBox =
    getInfraElement("formInfraBox");

  if (!formBox) return;


  if (

    !isJenisFormInfra(

      getJenisBAAktif()

    )

  ) {

    return;

  }


  const data = getDataFormInfra();


  /* ==========================================
     NILAI PEKERJAAN
  =========================================== */

  setTextInfra(

    "infraNilaiPekerjaan",

    formatRupiahInfra(
      data.nilaiPekerjaan
    )

  );


  setTextInfra(

    "infraTotalKontrak",

    formatRupiahInfra(
      data.totalKontrak
    )

  );


  /* ==========================================
     TERMIN PEMBAYARAN
  =========================================== */

  setTextInfra(

    "infraTotalPersenBayar",

    data.totalPersenBayar + "%"

  );


  setTextInfra(

    "infraTotalNominalBayar",

    formatRupiahInfra(
      data.totalNominalBayar
    )

  );


  /* ==========================================
     RETENSI
  =========================================== */

  setTextInfra(

    "infraNominalRetensi",

    formatRupiahInfra(
      data.nominalRetensi
    )

  );


  setTextInfra(

    "infraPersenKeseluruhan",

    data.totalPersenKeseluruhan + "%"

  );


  /* ==========================================
     EAF DESCRIPTION
  =========================================== */

  const description =
    getInfraElement(
      "infraDescriptionEAF"
    );


  if (description) {

    description.value =
      data.descriptionEAF;

  }


  /* ==========================================
     NOMINAL REFERENSI
  =========================================== */

  setTextInfra(

    "infraNominalReferensi",

    formatRupiahInfra(
      data.nominalReferensi
    )

  );


  /* ==========================================
     TOTAL PENGAJUAN MANUAL
  =========================================== */

  setTextInfra(

    "infraTotalPengajuanPreview",

    formatRupiahInfra(
      data.totalPengajuan
    )

  );


  /* ==========================================
     VALIDASI
  =========================================== */

  validasiTerminInfra(data);

  validasiPengajuanInfra(data);


  /* ==========================================
     UPDATE PREVIEW

     Aktif setelah Tahap 4 diintegrasikan.
  =========================================== */

  if (

    typeof renderFormInfra === "function"

  ) {

    renderFormInfra();

  }


  return data;

}


/* =========================================================
   23. FORMAT INPUT NOMINAL
========================================================= */

function formatInputNominalInfra(input) {

  if (!input) return;


  if (input.value.trim() === "") {

    return;

  }


  const value =
    parseAngkaInfra(input.value);


  input.value =
    formatAngkaInfra(value);


  hitungFormInfra();

}


/* =========================================================
   24. INITIALIZE CALCULATION EVENT
========================================================= */

function initFormInfraCalculation() {

  const formBox =
    getInfraElement("formInfraBox");


  if (!formBox) {

    console.warn(

      "Form Infra: formInfraBox tidak ditemukan."

    );

    return;

  }


  if (

    formBox.dataset.infraCalcReady === "true"

  ) {

    return;

  }


  formBox.dataset.infraCalcReady =
    "true";


  /* ==========================================
     INITIALIZE DROPDOWN DAN TERMIN
  =========================================== */

  initDropdownRetensiInfra();

  initDefaultTerminInfra();


  /* ==========================================
     REALTIME INPUT EVENT
  =========================================== */

  formBox.addEventListener(

    "input",

    function(event) {

      if (

        event.target.matches(

          "input:not([readonly]), " +

          "textarea:not([readonly])"

        )

      ) {

        hitungFormInfra();

      }

    }

  );


  /* ==========================================
     CHANGE DROPDOWN
  =========================================== */

  formBox.addEventListener(

    "change",

    function(event) {

      if (

        event.target.matches("select")

      ) {

        hitungFormInfra();

      }

    }

  );


  /* ==========================================
     TAMBAH TERMIN
  =========================================== */

  getInfraElement("infraTambahTermin")
    ?.addEventListener(

      "click",

      tambahTerminInfraBaru

    );


  /* ==========================================
     HAPUS TERMIN - EVENT DELEGATION
  =========================================== */

  getInfraElement("infraTerminBody")
    ?.addEventListener(

      "click",

      function(event) {

        const button =
          event.target.closest(

            ".infra-hapus-termin"

          );


        if (button) {

          hapusTerminInfra(button);

        }

      }

    );


  /* ==========================================
     FORMAT HARGA DAN NOMINAL EAF
  =========================================== */

  [

    "infraHarga",

    "infraTotalPengajuan"

  ].forEach(id => {

    const input =
      getInfraElement(id);


    input?.addEventListener(

      "blur",

      function() {

        formatInputNominalInfra(this);

      }

    );

  });


  /* ==========================================
     INITIAL CALCULATION
  =========================================== */

  hitungFormInfra();


  console.log(

    "Form Infra: Calculation Engine siap."

  );

}


/* =========================================================
   25. INITIALIZE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(

    "DOMContentLoaded",

    initFormInfraCalculation

  );

} else {

  initFormInfraCalculation();

}


/* =========================================================
   END FORM INFRA
   TAHAP 3 - CALCULATION ENGINE & DYNAMIC TERMIN
========================================================= */


/* =========================================================
   FORM INFRA V1.0
   TAHAP 4 - PREVIEW DOCUMENT ENGINE
   FORM PENCAIRAN OPNAME + EAF
========================================================= */


/* =========================================================
   01. CONFIGURATION DOCUMENT
========================================================= */

const INFRA_DOCUMENT_CONFIG = {

  logoRaja: "Asset/kop.png",

  logoTrusmi: "Asset/tg.png",

  nomorDokumenOpname: "FM/RK-PRC/TG/001",

  nomorDokumenEAF: "FM/HO-FAC/TG/001",

  tanggalTerbit: "01 September 2016",

  revisi: "00",

  signatures: [

    {
      label: "Diperiksa Oleh",
      nama: "Kiki",
      jabatan: "Accounting"
    },

    {
      label: "Mengetahui",

      get nama() {
        return getInfraValue("infraKepalaCabang")
          || "Teuku Raja Sri Mustika";
      },

      jabatan: "Kepala Cabang Project"
    },

    {
      label: "Disetujui Oleh",
      nama: "H. Ibnu Riyanto",
      jabatan: "Direktur"
    }

  ]

};


/* =========================================================
   02. HELPER ESCAPE HTML
========================================================= */

function escapeInfraHTML(value) {

  return String(value ?? "")

    .replace(/&/g, "&amp;")

    .replace(/</g, "&lt;")

    .replace(/>/g, "&gt;")

    .replace(/"/g, "&quot;")

    .replace(/'/g, "&#039;");

}


/* =========================================================
   03. FORMAT TANGGAL INDONESIA

   2026-12-11 menjadi 11 Desember 2026
========================================================= */

function formatTanggalInfra(value) {

  if (!value) return "-";


  const bulan = [

    "Januari",

    "Februari",

    "Maret",

    "April",

    "Mei",

    "Juni",

    "Juli",

    "Agustus",

    "September",

    "Oktober",

    "November",

    "Desember"

  ];


  const parts =
    String(value).split("-");


  if (parts.length !== 3) {

    return escapeInfraHTML(value);

  }


  const tahun = parts[0];

  const indexBulan =
    Number(parts[1]) - 1;

  const tanggal =
    Number(parts[2]);


  if (

    indexBulan < 0 ||

    indexBulan > 11 ||

    tanggal < 1 ||

    tanggal > 31

  ) {

    return "-";

  }


  return (

    tanggal + " " +

    bulan[indexBulan] + " " +

    tahun

  );

}


/* =========================================================
   04. FORMAT NOMINAL TANPA RP
========================================================= */

function formatNominalDokumenInfra(value) {

  return Math.round(

    Number(value) || 0

  ).toLocaleString("id-ID");

}


/* =========================================================
   05. MONEY CELL

   RP DI KIRI
   NOMINAL DI KANAN
========================================================= */

function renderMoneyInfra(value) {

  return `

    <div
      class="infra-money-content"
      style="
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:4px;
        white-space:nowrap;
      "
    >

      <span class="infra-rp-symbol">

        Rp

      </span>


      <span class="infra-money-value">

        ${formatNominalDokumenInfra(value)}

      </span>

    </div>

  `;

}


/* =========================================================
   06. CHECKBOX DOKUMEN
========================================================= */

function renderCheckboxInfra(checked = false) {

  return `

    <span

      class="fo-checkbox infra-checkbox"

      style="
        display:inline-flex;
        justify-content:center;
        align-items:center;
        vertical-align:middle;
        font-size:10px;
        line-height:1;
      "

    >

      ${checked ? "✓" : ""}

    </span>

  `;

}


/* =========================================================
   07. HEADER DOKUMEN

   TYPE:
   - opname
   - eaf
========================================================= */

function renderHeaderDokumenInfra(type = "opname") {

  const config =
    INFRA_DOCUMENT_CONFIG;


  const isEAF =
    type === "eaf";


  const logo = isEAF

    ? config.logoTrusmi

    : config.logoRaja;


  const company = isEAF

    ? "FINANCE &amp; ACCOUNTING"

    : "RAJA SUKSES PROPERTINDO";


  const title = isEAF

    ? "EXPENSES APPROVAL FORM (EAF)"

    : "FORM PENCAIRAN OPNAME";


  const nomorDokumen = isEAF

    ? config.nomorDokumenEAF

    : config.nomorDokumenOpname;


  return `

    <table

      class="
        fo-header-table
        infra-header-table
        ${isEAF ? "fo-eaf-header infra-eaf-header" : ""}
      "

    >

      <colgroup>

        <col style="width:19%">

        <col style="width:30%">

        <col style="width:13%">

        <col style="width:38%">

      </colgroup>


      <tbody>


        <tr>

          <td

            class="
              fo-logo-cell
              ${isEAF
                ? "fo-logo-trusmi-cell"
                : "fo-logo-raja-cell"}
            "

            rowspan="3"

          >

            <img

              src="${escapeInfraHTML(logo)}"

              class="
                fo-kop-img
                ${isEAF
                  ? "fo-kop-trusmi"
                  : "fo-kop-raja"}
              "

              alt="${isEAF
                ? "Trusmi Group"
                : "Raja Sukses Propertindo"}"

            >

          </td>


          <td class="fo-company-title">

            TRUSMI GROUP

          </td>


          <td class="fo-doc-info">

            No. Doc

          </td>


          <td class="fo-doc-value">

            ${escapeInfraHTML(nomorDokumen)}

          </td>

        </tr>


        <tr>

          <td class="fo-company-title">

            ${company}

          </td>


          <td class="fo-doc-info">

            Tanggal Terbit

          </td>


          <td class="fo-doc-value">

            ${escapeInfraHTML(config.tanggalTerbit)}

          </td>

        </tr>


        <tr>

          <td class="fo-main-title">

            ${title}

          </td>


          <td class="fo-doc-info">

            Rev

          </td>


          <td class="fo-doc-value">

            ${escapeInfraHTML(config.revisi)}

          </td>

        </tr>


      </tbody>

    </table>

  `;

}


/* =========================================================
   08. IDENTITAS PEKERJAAN
========================================================= */

function renderIdentitasInfra(data) {

  const proyek =
    escapeInfraHTML(data.proyek || "-");

  const pekerjaan =
    escapeInfraHTML(data.pekerjaan || "-");

  const nomorSPK =
    escapeInfraHTML(data.nomorSPK || "-");

  const pemborong =
    escapeInfraHTML(data.pemborong || "-");

  const tanggal =
    formatTanggalInfra(data.tanggal);


  return `

    <div class="fo-info-section infra-info-section">


      <div class="fo-info-left infra-info-left">


        <div class="fo-info-row">

          <strong>Nama Proyek</strong>

          <span>:</span>

          <span>${proyek}</span>

        </div>


        <div class="fo-info-row">

          <strong>Nama Pekerjaan</strong>

          <span>:</span>

          <span>${pekerjaan}</span>

        </div>


        <div

          class="
            fo-info-row
            fo-info-detail
            infra-spk-row
          "

        >

          <strong></strong>

          <span></span>

          <span

            style="text-align:right;"

          >

            ${nomorSPK}

          </span>

        </div>


        <div class="fo-info-row">

          <strong>Nama Pemborong</strong>

          <span>:</span>

          <span>${pemborong}</span>

        </div>


        <div class="fo-info-row">

          <strong>Tanggal</strong>

          <span>:</span>

          <span>${tanggal}</span>

        </div>


      </div>


      <div class="fo-payment-type infra-payment-type">


        <label>

          ${renderCheckboxInfra(

            data.metodePembayaran === "cash"

          )}

          Cash/Mingguan

        </label>


        <label>

          ${renderCheckboxInfra(

            data.metodePembayaran === "tempo"

          )}

          Tempo

        </label>


      </div>


    </div>

  `;

}


/* =========================================================
   09. URAIAN VOLUME PEKERJAAN
========================================================= */

function renderUraianVolumeInfra(data) {

  const pekerjaan =
    escapeInfraHTML(

      data.pekerjaan || "Pekerjaan Infrastruktur"

    );


  const volume =
    formatAngkaInfra(data.volume);


  const satuan =
    escapeInfraHTML(data.satuan || "-");


  const harga =
    formatAngkaInfra(data.harga);


  return `

    <div class="infra-volume-description">


      <div>

        Total volume pekerjaan :

      </div>


      <div>

        - ${pekerjaan} (Material + Upah)

      </div>


      <div>

        ${volume}

        ${satuan}

        × Rp ${harga}

      </div>


    </div>

  `;

}


/* =========================================================
   10. RENDER BARIS TERMIN PEMBAYARAN
========================================================= */

function renderTerminRowsInfra(data) {

  const termin =

    Array.isArray(data.termin)

      ? data.termin

      : [];


  return termin.map((item, index) => {


    const isSelected =

      data.jenisPengajuan === "opname" &&

      Number(data.progresDiajukan) ===

      Number(item.progres);


    return `

      <tr

        class="
          infra-termin-preview-row
          ${isSelected ? "infra-selected-termin" : ""}
        "

      >


        <td class="fo-center">

          ${index + 2}

        </td>


        <td class="infra-termin-description">

          Pembayaran progres

          ${Number(item.progres) || 0}%

        </td>


        <td class="fo-money">

          ${renderMoneyInfra(item.nominal)}

        </td>


        <td></td>


      </tr>

    `;

  }).join("");

}


/* =========================================================
   11. RENDER TABEL PEMBAYARAN INFRA

   NILAI PEKERJAAN
   TERMIN DINAMIS
   RETENSI
   TOTAL NOMINAL REFERENSI PENGAJUAN
========================================================= */

function renderTabelPembayaranInfra(data) {

  const terminRows =
    renderTerminRowsInfra(data);


  const nomorRetensi =

    (data.termin?.length || 0) + 2;


  const isRetensi =
    data.jenisPengajuan === "retensi";


  return `

    <table

      class="
        fo-payment-table
        infra-payment-table
      "

    >


      <colgroup>

        <col style="width:10%">

        <col style="width:51%">

        <col style="width:19%">

        <col style="width:20%">

      </colgroup>


      <thead>

        <tr>

          <th>No.</th>

          <th>Uraian Pembayaran</th>

          <th>Jumlah</th>

          <th>Total</th>

        </tr>

      </thead>


      <tbody>


        <!-- =====================================
             NILAI PEKERJAAN MC100
        ====================================== -->

        <tr

          class="
            fo-main-payment-row
            infra-volume-row
          "

        >

          <td

            class="fo-center"

            rowspan="2"

          >

            1

          </td>


          <td class="fo-description-cell">

            ${renderUraianVolumeInfra(data)}

          </td>


          <td class="fo-money">

            ${renderMoneyInfra(

              data.nilaiPekerjaan

            )}

          </td>


          <td></td>


        </tr>


        <!-- TOTAL KONTRAK -->

        <tr class="fo-total-row infra-contract-row">


          <td

            colspan="2"

            class="fo-center fo-bold"

          >

            Total

          </td>


          <td class="fo-money fo-bold">

            ${renderMoneyInfra(

              data.totalKontrak

            )}

          </td>


        </tr>


        <!-- TERMIN PEMBAYARAN DINAMIS -->

        ${terminRows}


        <!-- RETENSI -->

        <tr

          class="
            infra-retention-row
            ${isRetensi
              ? "infra-selected-retention"
              : ""}
          "

        >


          <td class="fo-center">

            ${nomorRetensi}

          </td>


          <td>

            Retensi

            ${Number(data.persenRetensi) || 0}%

          </td>


          <td></td>


          <td class="fo-money">

            ${renderMoneyInfra(

              data.nominalRetensi

            )}

          </td>


        </tr>


        <!-- TOTAL REFERENSI PENGAJUAN -->

        <tr

          class="
            fo-grand-total
            infra-grand-total
          "

        >


          <td

            colspan="3"

            class="fo-center fo-bold"

          >

            Total

          </td>


          <td class="fo-money fo-bold">

            ${renderMoneyInfra(

              data.nominalReferensi

            )}

          </td>


        </tr>


      </tbody>


    </table>

  `;

}


/* =========================================================
   12. RENDER TANDA TANGAN

   ACCOUNTING
   GM PRODUKSI
   DIREKTUR
========================================================= */

function renderTandaTanganInfra() {

  const signatures =

    INFRA_DOCUMENT_CONFIG.signatures;


  const labels = signatures.map(item => `

    <td>

      ${escapeInfraHTML(item.label)}

    </td>

  `).join("");


  const spaces = signatures.map(() => `

    <td

      class="
        fo-sign-space
        infra-sign-space
      "

    ></td>

  `).join("");


  const names = signatures.map(item => `

    <td>

      <strong>

        <u>

          ${escapeInfraHTML(item.nama)}

        </u>

      </strong>

      <br>

      ${escapeInfraHTML(item.jabatan)}

    </td>

  `).join("");


  return `

    <table

      class="
        fo-sign-table
        infra-sign-table
      "

    >


      <tbody>


        <tr>

          ${labels}

        </tr>


        <tr>

          ${spaces}

        </tr>


        <tr>

          ${names}

        </tr>


      </tbody>


    </table>

  `;

}


/* =========================================================
   13. INFORMASI EAF
========================================================= */

function renderInformasiEAFInfra() {

  return `

    <div

      class="
        fo-eaf-info
        infra-eaf-info
      "

    >


      <div class="fo-eaf-line">

        <span>No.</span>

        <span>

          ........................................

        </span>

      </div>


      <div class="fo-eaf-check">

        ${renderCheckboxInfra(false)}

        Receipt Verification

      </div>


      <div class="fo-eaf-line">

        <span>Date</span>

        <span>

          ........................................

        </span>

      </div>


      <div class="fo-eaf-check">

        ${renderCheckboxInfra(false)}

        Cash Advance

      </div>


    </div>

  `;

}


/* =========================================================
   14. METODE PEMBAYARAN EAF

   DIBIARKAN KOSONG SESUAI REFERENSI
========================================================= */

function renderMetodeEAFInfra() {

  return `

    <div

      class="
        fo-payment-method
        infra-eaf-payment-method
      "

    >


      <span>

        ${renderCheckboxInfra(false)}

        Cash

      </span>


      <span>

        ${renderCheckboxInfra(false)}

        Bank Transfer

      </span>


      <span>

        ${renderCheckboxInfra(false)}

        Giro

      </span>


    </div>

  `;

}


/* =========================================================
   15. RENDER TABEL EAF

   DESCRIPTION:
   OTOMATIS DARI HASIL TAHAP 3

   TOTAL:
   INPUT MANUAL USER
========================================================= */

function renderTabelEAFInfra(data) {

  const description =

    escapeInfraHTML(

      data.descriptionEAF || "-"

    );


  return `

    <table

      class="
        fo-eaf-table
        infra-eaf-table
      "

    >


      <colgroup>

        <col style="width:7%">

        <col style="width:50%">

        <col style="width:23%">

        <col style="width:20%">

      </colgroup>


      <thead>


        <tr>

          <th>No</th>

          <th>Description</th>

          <th>Total</th>

          <th>Remark</th>

        </tr>


      </thead>


      <tbody>


        <tr class="infra-eaf-description-row">


          <td

            class="fo-center"

            style="vertical-align:top;"

          >

            1

          </td>


          <td

            class="
              fo-eaf-description
              infra-eaf-description
            "

            style="
              vertical-align:top;
              font-weight:700;
              overflow-wrap:anywhere;
            "

          >

            ${description}


          </td>


          <td

            class="fo-money fo-bold"

            style="vertical-align:top;"

          >

            ${renderMoneyInfra(

              data.totalPengajuan

            )}

          </td>


          <td></td>


        </tr>


      </tbody>


    </table>

  `;

}


/* =========================================================
   16. BUDGET SECTION EAF
========================================================= */

function renderBudgetEAFInfra() {

  return `

    <div

      class="
        fo-budget-section
        infra-budget-section
      "

    >


      <div>

        Budget Total :

        ....................................

      </div>


      <div>

        Cash Back :

        ....................................

      </div>


      <div>

        Budget Remain :

        ....................................

      </div>


      <div>

        Received By :

        ....................................

      </div>


    </div>

  `;

}


/* =========================================================
   17. SIGNATURE SECTION EAF
========================================================= */

function renderSignatureEAFInfra() {

  return `

    <table

      class="
        fo-eaf-sign-table
        infra-eaf-sign-table
      "

    >


      <tbody>


        <tr>

          <td>Prepared By</td>

          <td>Verified By</td>

          <td>Approved By</td>

        </tr>


        <tr>

          <td></td>

          <td></td>

          <td></td>

        </tr>


      </tbody>


    </table>

  `;

}


/* =========================================================
   18. RENDER FULL EAF
========================================================= */

function renderEAFInfra(data) {

  return `

    <section

      class="infra-eaf-section"

      style="
        width:94%;
        margin:35px auto 0;
        break-inside:avoid;
        page-break-inside:avoid;
      "

    >


      ${renderHeaderDokumenInfra("eaf")}


      ${renderInformasiEAFInfra()}


      ${renderMetodeEAFInfra()}


      ${renderTabelEAFInfra(data)}


      ${renderBudgetEAFInfra()}


      ${renderSignatureEAFInfra()}


    </section>

  `;

}


/* =========================================================
   19. MAIN PREVIEW ENGINE

   PENTING:
   TIDAK MEMANGGIL hitungFormInfra()
   UNTUK MENCEGAH INFINITE RECURSION
========================================================= */

function renderFormInfra() {


  /* ==========================================
     VALIDASI JENIS BA AKTIF
  =========================================== */

  if (

    !isJenisFormInfra(

      getJenisBAAktif()

    )

  ) {

    return;

  }


  /* ==========================================
     PREVIEW OUTPUT
  =========================================== */

  const output =

    document.getElementById("output");


  if (!output) {

    console.error(

      "Form Infra: elemen output tidak ditemukan."

    );

    return;

  }


  /* ==========================================
     AMBIL DATA TAHAP 3
  =========================================== */

  const data =
    getDataFormInfra();


  /* ==========================================
     RENDER HALAMAN A4
  =========================================== */

  output.innerHTML = `


    <div

      class="
        page
        form-opname-page
        form-infra-page
      "

    >


      <div

        class="
          fo-document
          infra-document
        "

      >


        <!-- =================================
             A. HEADER OPNAME
        ================================== -->

        ${renderHeaderDokumenInfra("opname")}


        <!-- =================================
             B. IDENTITAS
        ================================== -->

        ${renderIdentitasInfra(data)}


        <!-- =================================
             C. TABEL PEMBAYARAN
        ================================== -->

        ${renderTabelPembayaranInfra(data)}


        <!-- =================================
             D. TANDA TANGAN
        ================================== -->

        ${renderTandaTanganInfra()}


        <!-- =================================
             E. EXPENSES APPROVAL FORM
        ================================== -->

        ${renderEAFInfra(data)}


      </div>


    </div>


  `;


  /* ==========================================
     APPLY ZOOM EXISTING
  =========================================== */

  /* ==========================================
     AUTO FIT DOCUMENT A4
  =========================================== */

  if (

    typeof fitInfraAfterImagesLoaded === "function"

  ) {

    fitInfraAfterImagesLoaded();

  }


  /* ==========================================
     APPLY ZOOM EXISTING
  =========================================== */

  if (

    typeof applyPreviewZoom === "function"

  ) {

    requestAnimationFrame(() => {

      applyPreviewZoom();

    });

  }


}


/* =========================================================
   20. INITIALIZE PREVIEW
========================================================= */

function initFormInfraPreview() {

  if (

    isJenisFormInfra(

      getJenisBAAktif()

    )

  ) {

    renderFormInfra();

  }


  console.log(

    "Form Infra: Preview Document Engine siap."

  );

}


/* =========================================================
   21. INITIALIZE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(

    "DOMContentLoaded",

    initFormInfraPreview

  );

} else {

  initFormInfraPreview();

}


/* =========================================================
   END FORM INFRA
   TAHAP 4 - PREVIEW DOCUMENT ENGINE
========================================================= */


/* =========================================================
   FORM INFRA V1.1
   INTEGRASI MASTER PROJECT & MASTER PIHAK
========================================================= */


/* =========================================================
   01. REFRESH DROPDOWN PEMBORONG INFRA
========================================================= */

function refreshPemborongInfra() {

  const select =
    document.getElementById("infraPemborong");

  if (!select) return;


  /* ==========================================
     SIMPAN PILIHAN SEBELUMNYA
  =========================================== */

  const currentValue = select.value;


  /* ==========================================
     AMBIL MASTER PIHAK AKTIF
  =========================================== */

  const pihak = getMasterPihak()

    .filter(item =>

      item.status === "aktif" &&

      String(item.nama || "").trim() !== ""

    )

    .sort((a, b) =>

      String(a.nama || "")

        .localeCompare(

          String(b.nama || ""),

          "id"

        )

    );


  /* ==========================================
     RESET DROPDOWN
  =========================================== */

  select.innerHTML = `

    <option value="">
      Pilih Nama Pemborong
    </option>

  `;


  /* ==========================================
     TAMBAHKAN DATA MASTER PIHAK
  =========================================== */

  pihak.forEach(item => {

    const option =
      document.createElement("option");


    // VALUE menggunakan nama, bukan index.

    option.value =
      item.nama;


    option.textContent =
      item.nama;


    option.dataset.pihakId =
      item.id || "";


    option.dataset.jabatan =
      item.jabatan || "";


    select.appendChild(option);

  });


  /* ==========================================
     RESTORE PILIHAN SEBELUMNYA
  =========================================== */

  if (currentValue) {

    const exists =

      Array.from(select.options)

        .some(option =>

          option.value === currentValue

        );


    if (!exists) {

      const historicalOption =
        document.createElement("option");


      historicalOption.value =
        currentValue;


      historicalOption.textContent =

        currentValue + " (Data Lama)";


      historicalOption.dataset.historical =
        "true";


      select.appendChild(historicalOption);

    }


    select.value =
      currentValue;

  }


  /* ==========================================
     REFRESH TAMPILAN SELECT2
  =========================================== */

  if (

    typeof $ !== "undefined" &&

    $(select).hasClass(
      "select2-hidden-accessible"
    )

  ) {

    $(select).trigger("change.select2");

  }

}


/* =========================================================
   02. INITIALIZE SELECT2 FORM INFRA
========================================================= */

function initSelect2FormInfra() {

  if (

    typeof $ === "undefined" ||

    typeof $.fn.select2 !== "function"

  ) {

    return;

  }


  const dropdowns = [

    {

      id: "infraProyek",

      placeholder: "Cari Project..."

    },

    {

      id: "infraPemborong",

      placeholder: "Cari Nama Pemborong..."

    }

  ];


  dropdowns.forEach(item => {

    const select = $("#" + item.id);

    if (!select.length) return;


    if (

      !select.hasClass(
        "select2-hidden-accessible"
      )

    ) {

      select.select2({

        placeholder: item.placeholder,

        width: "100%",

        allowClear: true,

        language: {

          noResults: function() {

            return "Data tidak ditemukan.";

          },

          searching: function() {

            return "Mencari data...";

          }

        }

      });

    }


    /* ========================================
       REALTIME PREVIEW SELECT2
    ========================================= */

    select

      .off("change.infraMaster")

      .on("change.infraMaster", function() {

        if (

          isJenisFormInfra(
            getJenisBAAktif()
          )

        ) {

          hitungFormInfra();

        }

      });

  });

}


/* =========================================================
   03. REFRESH MASTER DATA FORM INFRA
========================================================= */

function refreshMasterDataInfra() {

  const proyek =
    document.getElementById("infraProyek");


  if (proyek) {

    refreshProjectDropdowns();


    if (

      typeof $ !== "undefined" &&

      $(proyek).hasClass(
        "select2-hidden-accessible"
      )

    ) {

      $(proyek).trigger("change.select2");

    }

  }


  refreshPemborongInfra();

  initSelect2FormInfra();

}


/* =========================================================
   04. LOAD DATABASE FORM INFRA
========================================================= */

let infraMasterLoading = false;


async function loadMasterDataInfra() {

  if (infraMasterLoading) return;

  infraMasterLoading = true;


  try {

    /* Tampilkan cache terlebih dahulu. */

    refreshMasterDataInfra();


    /* Ambil data terbaru dari database. */

    await Promise.all([

      loadMasterProjectDatabase(false),

      loadMasterPihakDatabase(false)

    ]);


    /* Refresh setelah database selesai. */

    refreshMasterDataInfra();


    if (

      isJenisFormInfra(
        getJenisBAAktif()
      )

    ) {

      hitungFormInfra();

    }

  } catch (error) {

    console.error(

      "Form Infra Master Data:",

      error

    );

  } finally {

    infraMasterLoading = false;

  }

}


/* =========================================================
   05. INITIALIZE MASTER DATA
========================================================= */

function initMasterDataInfra() {

  refreshMasterDataInfra();


  const jenisSelect =
    document.getElementById("jenisSelect");


  jenisSelect?.addEventListener(

    "change",

    function() {

      if (this.value === "form_infra") {

        loadMasterDataInfra();

      }

    }

  );


  if (

    isJenisFormInfra(
      getJenisBAAktif()
    )

  ) {

    loadMasterDataInfra();

  }

}


/* =========================================================
   06. INITIALIZE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(

    "DOMContentLoaded",

    initMasterDataInfra

  );

} else {

  initMasterDataInfra();

}


/* =========================================================
   END FORM INFRA V1.1
   MASTER PROJECT & MASTER PIHAK
========================================================= */

/* =========================================================
   REFRESH FORM BA TANPA LOGIN ULANG
========================================================= */

async function refreshFormBA() {

  const sessionUser =
    sessionStorage.getItem(CURRENT_USER_KEY);

  if (!sessionUser) {
    showToast("Sesi login tidak ditemukan.", "warning");
    return;
  }

  const yakin = await showConfirm({
    title: "Refresh Form BA?",
    message:
      "Seluruh isian yang belum disimpan akan dikosongkan. Draft tersimpan dan riwayat BA tetap aman.",
    confirmText: "Refresh Sekarang",
    type: "danger"
  });

  if (!yakin) return;

  // Tandai refresh dari tombol BA
  sessionStorage.setItem("BA_REFRESH_MODE", "true");

  // Buka halaman dalam kondisi baru
  const url = new URL(window.location.href);

  url.searchParams.set("_resetBA", Date.now());

  window.location.replace(url.toString());
}


/* =========================================================
   AUTO RESTORE LOGIN SESSION
   REFRESH BROWSER TANPA LOGIN ULANG
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  let user;

  // Periksa sesi login yang tersimpan
  try {

    user = JSON.parse(
      sessionStorage.getItem(CURRENT_USER_KEY)
    );

  } catch (error) {
    return;
  }

  // Jika belum login, tetap di halaman login
  if (!user || !user.id || !user.username) return;

  // Periksa apakah refresh berasal dari tombol BA
  const isRefreshBA =
    sessionStorage.getItem("BA_REFRESH_MODE") === "true";

  sessionStorage.removeItem("BA_REFRESH_MODE");

  // Sembunyikan halaman login
  document.getElementById("loginPage")
    .style.display = "none";

  // Tampilkan halaman utama
  document.getElementById("mainPage")
    .style.display = "block";

  // Tampilkan sidebar
  document.getElementById("sidebar")
    .style.display = "block";

  // Pulihkan identitas pengguna
  updateLoggedInUserUI();

  showDraft();

  // Ambil halaman terakhir
  const savedPage = isRefreshBA
    ? "buatBA"
    : sessionStorage.getItem("BA_ACTIVE_PAGE");

  const targetPage =
    document.getElementById("page-" + savedPage);

  const activePage =
    targetPage?.classList.contains("app-page")
      ? savedPage
      : "dashboard";

  // Buka kembali halaman terakhir
  if (openPage(activePage) === false) {

  openPage("dashboard");

}

/* RESTORE SELECTED SIDEBAR FORM */

const pendingSidebarType =
  sessionStorage.getItem("BA_PENDING_SIDEBAR_TYPE");

sessionStorage.removeItem("BA_PENDING_SIDEBAR_TYPE");


if (

  pendingSidebarType &&

  isValidSidebarBAType(pendingSidebarType) &&

  document.getElementById("page-buatBA")
    ?.classList.contains("active") &&

  canAccessBAMenu("buatBA")

) {

  applySidebarBAType(pendingSidebarType);

} else if (activePage === "buatBA") {

  showBAStep(1);

}

  updateDraftStatus();

  // Bersihkan parameter refresh
  if (isRefreshBA) {

    try {

      const url = new URL(window.location.href);

      url.searchParams.delete("_resetBA");

      window.history.replaceState(
        null, "", url.toString()
      );

    } catch (error) {
      console.warn(error);
    }

    showToast(
      "Form BA berhasil dikosongkan.",
      "success"
    );

  }

});

/* =========================================================
   FINISH SESSION LOADING
========================================================= */

window.addEventListener("load", function () {

  sessionStorage.removeItem("BA_FORM_LOADING_START");

  document.documentElement.classList.remove(

    "ba-session-restoring",

    "ba-silent-form-navigation"

  );

}, { once: true });


/* =========================================================
   ADMINISTRATOR ACCESS CONTROL
========================================================= */

function isBAAdminUsername(username) {

  return String(username || "")
    .trim()
    .toLowerCase() === "medi704";

}


function isAdministratorBA() {

  try {

    const user = JSON.parse(
      sessionStorage.getItem(CURRENT_USER_KEY)
    );

    if (!user || !user.id) return false;

    return isBAAdminUsername(user.username);

  } catch (error) {

    return false;

  }

}

/* =========================================================
   SETTINGS MODULE V1.0
   TAHAP 3 - NAVIGATION ENGINE
========================================================= */


/* =========================================================
   01. SETTINGS CONFIGURATION
========================================================= */

const BA_SETTINGS_CONFIG = {

  security: {
    title: "Hak Akses & Keamanan",
    description:
      "Kelola hak akses menu, role pengguna, dan keamanan sesi login.",
    icon: "⛨",
    iconClass: "security-icon",
    adminOnly: true
  },

  database: {
    title: "Database & Backup",
    description:
      "Monitor koneksi database, sinkronisasi, dan pencadangan data.",
    icon: "▤",
    iconClass: "database-icon",
    adminOnly: false
  },

  activity: {
    title: "Log Aktivitas",
    description:
      "Pantau riwayat aktivitas pengguna dan perubahan data sistem.",
    icon: "◷",
    iconClass: "activity-icon",
    adminOnly: false
  },

  about: {
    title: "Tentang Sistem",
    description:
      "Informasi aplikasi, versi sistem dan riwayat pembaruan.",
    icon: "ⓘ",
    iconClass: "about-icon",
    adminOnly: false
  }

};


/* =========================================================
   02. SETTINGS ACCESS CONTROL
========================================================= */

function canAccessSettingsBA(menu) {

  if (
    !Object.prototype.hasOwnProperty.call(
      BA_SETTINGS_CONFIG,
      menu
    )
  ) {
    return false;
  }

  const config = BA_SETTINGS_CONFIG[menu];

  // Menu yang dapat diakses semua pengguna

  if (!config.adminOnly) {
    return true;
  }

  // Menu khusus Administrator

  return (
    typeof isAdministratorBA === "function" &&
    isAdministratorBA()
  );

}


/* =========================================================
   03. RENDER SETTINGS DETAIL
========================================================= */

function renderSettingsDetailBA(menu) {

  if (menu === "security") {

    return renderSecuritySettingsBA();

  }

  if (menu === "database") {

    return renderDatabaseSettingsBA();

  }

  if (menu === "activity") {

    return renderActivitySettingsBA();

  }

  if (menu === "about") {

    return renderAboutSettingsBA();

  }

  const config = BA_SETTINGS_CONFIG[menu];

  if (!config) return "";

  return `

    <div class="settings-card card">

      <div class="card-body">

        <div class="settings-card-header">

          <div class="
            settings-card-icon
            ${config.iconClass}
          ">
            ${config.icon}
          </div>

          <span class="
            settings-badge
            ${config.adminOnly ? "admin-badge" : "public-badge"}
          ">
            ${config.adminOnly ? "Administrator Only" : "All User"}
          </span>

        </div>

        <h3 class="settings-card-title">
          ${config.title}
        </h3>

        <p class="settings-card-description">
          ${config.description}
        </p>

        <div class="settings-card-footer">

          <p class="settings-card-description">

            Fitur ini akan diintegrasikan
            pada tahap pengembangan berikutnya.

          </p>

        </div>

      </div>

    </div>

  `;

}


/* =========================================================
   04. OPEN SETTINGS DETAIL
========================================================= */

function openSettingsBA(menu) {

  // Periksa hak akses

  if (!canAccessSettingsBA(menu)) {

    showToast(
      "Akses ditolak! Pengaturan ini hanya dapat diakses oleh Administrator.",
      "danger"
    );

    return false;

  }


  const dashboard =
    document.getElementById("settingsDashboard");

  const detail =
    document.getElementById("settingsDetail");

  const content =
    document.getElementById("settingsDetailContent");


  if (!dashboard || !detail || !content) {

    console.error(
      "Settings Module: Elemen HTML tidak ditemukan."
    );

    return false;

  }


  // Render halaman detail

  content.innerHTML = renderSettingsDetailBA(menu);

  if (menu === "security") {

  updateSecuritySummaryBA();

  
}

if (menu === "database") {

  refreshDatabaseSettingsBA(false);

}

if (menu === "activity") {

  renderActivityTableBA();

}


  // Sembunyikan dashboard pengaturan

  dashboard.hidden = true;


  // Tampilkan halaman detail

  detail.hidden = false;


  // Simpan menu pengaturan yang sedang aktif

  detail.dataset.activeSettings = menu;


  // Scroll ke atas

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });


  return true;

}


/* =========================================================
   05. BACK TO SETTINGS DASHBOARD
========================================================= */

function closeSettingsBA() {

  const dashboard =
    document.getElementById("settingsDashboard");

  const detail =
    document.getElementById("settingsDetail");

  const content =
    document.getElementById("settingsDetailContent");


  if (!dashboard || !detail || !content) return;


  // Tampilkan kembali empat card pengaturan

  dashboard.hidden = false;


  // Sembunyikan halaman detail

  detail.hidden = true;


  // Bersihkan halaman detail

  content.innerHTML = "";


  // Reset menu aktif

  delete detail.dataset.activeSettings;


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================================
   06. INITIALIZE SETTINGS NAVIGATION
========================================================= */

function initSettingsNavigationBA() {

  const page = document.getElementById("page-pengaturan");

  if (!page) return;


  // Mencegah event listener terpasang dua kali

  if (page.dataset.settingsReady === "true") return;

  page.dataset.settingsReady = "true";


  // Integrasi tombol empat card

  page
    .querySelectorAll("[data-settings-target]")
    .forEach(button => {

      button.addEventListener("click", function () {

        const menu =
          this.dataset.settingsTarget;

        openSettingsBA(menu);

      });

    });


  // Integrasi tombol kembali

  const backButton =
    document.getElementById("btnSettingsBack");

  if (backButton) {

    backButton.addEventListener(
      "click",
      closeSettingsBA
    );

  }


  console.log(
    "Settings Module: Navigation Engine siap."
  );

}


/* =========================================================
   07. INITIALIZE MODULE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initSettingsNavigationBA
  );

} else {

  initSettingsNavigationBA();

}


/* =========================================================
   END SETTINGS MODULE - TAHAP 3
========================================================= */

/* =========================================================
   SETTINGS MODULE V1.0
   TAHAP 4 - ACCESS CONTROL
========================================================= */


/* =========================================================
   01. MASTER KONFIGURASI HAK AKSES
========================================================= */

const BA_MENU_ACCESS_KEY = "BA_MENU_ACCESS_V1";

const BA_MENU_ACCESS_CONFIG = [

  { key: "dashboard", label: "Beranda", fixed: "all" },

  { key: "buatBA", label: "Buat Berita Acara", fixed: "all" },

  { key: "draft", label: "Draft Saya" },

  { key: "riwayat", label: "Riwayat" },

  { key: "laporan", label: "Laporan" },

  { key: "lampiran", label: "Lampiran Dokumentasi" },

  { key: "project", label: "Master Project" },

  { key: "user", label: "Master User", fixed: "admin" },

  { key: "pihak", label: "Master Pihak" },

  { key: "pengaturan", label: "Pengaturan", fixed: "all" },

  { key: "panduan", label: "Panduan Pengguna", fixed: "all" },

  { key: "bantuan", label: "Bantuan & Feedback", fixed: "all" },

  {
    key: "security",
    label: "Hak Akses & Keamanan",
    fixed: "admin"
  },

  {
    key: "database",
    label: "Database & Backup",
    fixed: "all"
  },

  {
    key: "activity",
    label: "Log Aktivitas",
    fixed: "all"
  },

  {
    key: "about",
    label: "Tentang Sistem",
    fixed: "all"
  }

];


/* =========================================================
   02. AMBIL KONFIGURASI HAK AKSES
========================================================= */

function getBAMenuAccess() {

  let saved = {};

  try {

    saved = JSON.parse(
      localStorage.getItem(BA_MENU_ACCESS_KEY)
    ) || {};

  } catch (error) {

    saved = {};

  }

  const result = {};

  BA_MENU_ACCESS_CONFIG.forEach(item => {

    if (item.fixed === "admin") {

      result[item.key] = false;

    } else if (item.fixed === "all") {

      result[item.key] = true;

    } else {

      result[item.key] = saved[item.key] !== false;

    }

  });

  return result;

}


/* =========================================================
   03. VALIDASI HAK AKSES MENU
========================================================= */

function canAccessBAMenu(pageName) {

  if (
    typeof isAdministratorBA === "function" &&
    isAdministratorBA()
  ) {
    return true;
  }

  const access = getBAMenuAccess();

  return access[pageName] !== false;

}


/* =========================================================
   04. RENDER HALAMAN HAK AKSES
========================================================= */

function renderSecuritySettingsBA() {

  if (!isAdministratorBA()) return "";

  const access = getBAMenuAccess();

  const rows = BA_MENU_ACCESS_CONFIG.map(item => {

    const checked = access[item.key]
      ? "checked"
      : "";

    const disabled = item.fixed
      ? "disabled"
      : "";

    return `

      <tr>

        <td>
          ${item.label}
        </td>

        <td class="text-center">

          <span class="access-badge access-allowed">
            Diizinkan
          </span>

        </td>

        <td class="text-center">

          <div class="
            form-check
            form-switch
            settings-access-switch
          ">

            <input
              class="form-check-input"
              type="checkbox"
              data-ba-permission="${item.key}"
              aria-label="Akses user: ${item.label}"
              ${checked}
              ${disabled}
              onchange="updateSecuritySummaryBA()"
            >

          </div>

        </td>

      </tr>

    `;

  }).join("");

  return `

    <div class="settings-security-panel">

      <div class="settings-card card">

        <div class="card-body">

          <!-- HEADER SECURITY TECHNOLOGY -->

<div class="sec-tech-hero">

  <div class="sec-tech-header">

    <h2>Hak Akses & Keamanan</h2>

    <p>Kelola izin akses pengguna.</p>

    <span class="sec-tech-badge">

      Administrator Only

    </span>

  </div>


  <!-- ANIMASI SECURITY -->

  <div
    class="sec-tech-visual"
    aria-hidden="true"
  >

    <div class="sec-orbit sec-orbit-one"></div>

    <div class="sec-orbit sec-orbit-two"></div>

    <div class="sec-lock"></div>

  </div>

</div>

          <!-- RINGKASAN -->

          <div class="settings-security-summary">

            <div class="security-summary-card">

              <span>
                Khusus Administrator
              </span>

              <strong id="totalAdminMenuBA">
                0
              </strong>

            </div>

            <div class="security-summary-card">

              <span>
                Akses Semua User
              </span>

              <strong id="totalPublicMenuBA">
                0
              </strong>

            </div>

          </div>


          <!-- TABEL HAK AKSES -->

          <div class="table-responsive">

            <table class="
              table
              settings-access-table
            ">

              <thead>

                <tr>

                  <th>Menu Sistem</th>

                  <th class="text-center">
                    Administrator
                  </th>

                  <th class="text-center">
                    User Biasa
                  </th>

                </tr>

              </thead>

              <tbody>

                ${rows}

              </tbody>

            </table>

          </div>


          <!-- TOMBOL AKSI -->

          <div class="settings-security-actions">

            <button
              type="button"
              class="btn btn-outline-secondary"
              onclick="resetSecuritySettingsBA()"
            >
              Reset Default
            </button>

            <button
              type="button"
              class="btn btn-danger"
              onclick="saveSecuritySettingsBA()"
            >
              Simpan Pengaturan
            </button>

          </div>

        </div>

      </div>

    </div>

  `;

}


/* =========================================================
   05. UPDATE SUMMARY
========================================================= */

function updateSecuritySummaryBA() {

  const container =
    document.getElementById("settingsDetailContent");

  if (!container) return;

  const inputs = Array.from(

    container.querySelectorAll(
      "[data-ba-permission]"
    )

  );

  const totalPublic =
    inputs.filter(input => input.checked).length;

  const totalAdmin =
    inputs.length - totalPublic;

  const adminOutput =
    document.getElementById("totalAdminMenuBA");

  const publicOutput =
    document.getElementById("totalPublicMenuBA");

  if (adminOutput) {
    adminOutput.textContent = totalAdmin;
  }

  if (publicOutput) {
    publicOutput.textContent = totalPublic;
  }

}


/* =========================================================
   06. SIMPAN HAK AKSES
========================================================= */

function saveSecuritySettingsBA() {

  if (!isAdministratorBA()) {

    showToast("Akses ditolak!", "danger");

    return;

  }

  const access = getBAMenuAccess();

  BA_MENU_ACCESS_CONFIG.forEach(item => {

    // Akses tetap tidak dapat diubah

    if (item.fixed) return;

    const input = document.querySelector(

      `#settingsDetailContent
       [data-ba-permission="${item.key}"]`

    );

    if (input) {

      access[item.key] = input.checked;

    }

  });

  try {

    localStorage.setItem(

      BA_MENU_ACCESS_KEY,

      JSON.stringify(access)

    );

    logActivityBA(
      "ACCESS_UPDATE",
      "Pengaturan hak akses diperbarui."
    );

    showToast(
      "Pengaturan hak akses berhasil disimpan.",
      "success"
    );

    updateSecuritySummaryBA();

  } catch (error) {

    showToast(
      "Gagal menyimpan pengaturan hak akses.",
      "danger"
    );

  }

}


/* =========================================================
   07. RESET DEFAULT
========================================================= */

async function resetSecuritySettingsBA() {

  if (!isAdministratorBA()) return;

  const confirm = await showConfirm({

    title: "Reset Hak Akses?",

    message:
      "Hak akses akan dikembalikan ke konfigurasi awal.",

    confirmText: "Reset Sekarang",

    type: "danger"

  });

  if (!confirm) return;

  try {

    localStorage.removeItem(
      BA_MENU_ACCESS_KEY
    );

    openSettingsBA("security");

    showToast(
      "Hak akses berhasil dikembalikan ke default.",
      "success"
    );

  } catch (error) {

    showToast(
      "Gagal mereset hak akses.",
      "danger"
    );

  }

}


/* =========================================================
   END ACCESS CONTROL MODULE
========================================================= */

/* =========================================================
   SETTINGS MODULE V1.0
   TAHAP 5 - DATABASE & BACKUP
========================================================= */


/* =========================================================
   01. AMBIL SESI PENGGUNA
========================================================= */

function getDatabaseSessionBA() {

  try {

    const user = JSON.parse(
      sessionStorage.getItem(CURRENT_USER_KEY)
    );

    if (!user || !user.id || !user.username) {

      return null;

    }

    return user;

  } catch (error) {

    return null;

  }

}


/* =========================================================
   02. FILTER DATA SESUAI PENGGUNA
========================================================= */

function filterBackupRecordsBA(records, user) {

  if (!Array.isArray(records) || !user) {

    return [];

  }

  if (isAdministratorBA()) {

    return records;

  }

  return records.filter(item => {

    let owner = item.createdBy || {};

    if (typeof owner === "string") {

      try {

        owner = JSON.parse(owner);

      } catch (error) {

        return false;

      }

    }

    if (!owner || !owner.id || !owner.username) {

      return false;

    }

    return (

      String(owner.id) === String(user.id)

      &&

      String(owner.username).toLowerCase() ===
      String(user.username).toLowerCase()

    );

  });

}


/* =========================================================
   03. RENDER HALAMAN DATABASE
========================================================= */

function renderDatabaseSettingsBA() {

  return `

    <div id="baDatabasePanel" class="db-tech-panel">


      <!-- HEADER TECHNOLOGY -->

      <div class="db-tech-hero">

        <div class="db-tech-header">

          <h2>Database & Backup</h2>

          <p>Monitoring database dan pencadangan data.</p>

          <span class="db-tech-badge">
            All User
          </span>

        </div>


        <!-- TECHNOLOGY ANIMATION -->

        <div
          class="db-tech-visual"
          aria-hidden="true"
        >

          <div class="db-orbit db-orbit-one"></div>

          <div class="db-orbit db-orbit-two"></div>

          <div class="db-server">

            <span></span>
            <span></span>
            <span></span>

          </div>

        </div>

      </div>


      <!-- SUMMARY -->

      <div class="db-tech-summary">

        <div class="db-tech-stat">

          <span>Total Draft BA</span>

          <strong id="dbTotalDraftBA">
            —
          </strong>

        </div>

        <div class="db-tech-stat db-stat-blue">

          <span>Total Riwayat BA</span>

          <strong id="dbTotalRecordBA">
            —
          </strong>

        </div>

      </div>


      <!-- DETAIL GRID -->

      <div class="db-tech-grid">


        <!-- STATUS CONNECTION -->

        <div class="db-tech-card">

          <h3>Status Koneksi</h3>

          <div class="db-tech-status-row">

            <span>Google Sheets</span>

            <strong
              id="dbSheetsStatusBA"
              class="database-status-neutral"
            >
              Menunggu pengecekan
            </strong>

          </div>

          <div class="db-tech-status-row">

            <span>Google Drive</span>

            <strong
              id="dbDriveStatusBA"
              class="database-status-neutral"
            >
              Menunggu pengecekan
            </strong>

          </div>

          <div class="db-sync-info">

            <span>Sinkronisasi terakhir</span>

            <strong id="dbLastSyncBA">
              —
            </strong>

          </div>

          <button
            type="button"
            id="btnRefreshDatabaseBA"
            class="db-tech-button db-button-outline"
            onclick="refreshDatabaseSettingsBA(false)"
          >
            ⟳ Perbarui Data
          </button>

        </div>


        <!-- BACKUP DATA -->

        <div class="db-tech-card">

          <h3>Backup Data</h3>

          <div class="db-file-box">

            <div
              class="db-file-icon"
              aria-hidden="true"
            >
              { }
            </div>

            <div>

              <strong>JSON Backup</strong>

              <p>Draft BA dan Riwayat BA</p>

            </div>

          </div>

          <p class="db-backup-description">

            Unduh data sesuai hak akses pengguna.

          </p>

          <button
            type="button"
            id="btnBackupDatabaseBA"
            class="db-tech-button db-button-primary"
            onclick="refreshDatabaseSettingsBA(true)"
          >
            ↓ Backup JSON
          </button>

        </div>

      </div>

    </div>

  `;

}


/* =========================================================
   04. CEK DATABASE DAN AMBIL DATA
========================================================= */

async function refreshDatabaseSettingsBA(
  download = false
) {

  const user = getDatabaseSessionBA();

  if (!user) {

    showToast(
      "Sesi pengguna tidak ditemukan.",
      "danger"
    );

    return;

  }

  const panel =
    document.getElementById("baDatabasePanel");

  if (!panel) return;

  const status =
    document.getElementById("dbSheetsStatusBA");

  const draftOutput =
    document.getElementById("dbTotalDraftBA");

  const recordOutput =
    document.getElementById("dbTotalRecordBA");

  const lastSync =
    document.getElementById("dbLastSyncBA");

  const buttons = panel.querySelectorAll("button");

  buttons.forEach(button => {

    button.disabled = true;

  });

  status.textContent = "Memeriksa database...";

  status.className = "database-status-neutral";

  draftOutput.textContent = "—";

  recordOutput.textContent = "—";

  const driveCheck =
  refreshDriveStatusBA(panel, user);


  /* DATA SESUAI HAK AKSES */

  const sources = [

    {
      key: "drafts",
      menu: "draft",
      output: draftOutput,
      fetchData: fetchDraftsFromAPI
    },

    {
      key: "records",
      menu: "riwayat",
      output: recordOutput,
      fetchData: fetchBARecordsFromAPI
    }

  ];

  const allowedSources = sources.filter(source => {

    const allowed = canAccessBAMenu(source.menu);

    if (!allowed) {

      source.output.textContent = "Tidak diizinkan";

    }

    return allowed;

  });

  const backupData = {
    drafts: [],
    records: []
  };


  try {

    if (!allowedSources.length) {

      status.textContent =
        "Tidak ada data yang diizinkan";

      showToast(
        "Anda tidak memiliki akses data untuk backup.",
        "warning"
      );

      return;

    }


    /* AMBIL DATA AKTUAL GOOGLE SHEETS */

    const results = await Promise.allSettled(

      allowedSources.map(source =>

        source.fetchData()

      )

    );


    /* CEGAH UPDATE JIKA HALAMAN SUDAH DITUTUP */

    if (!panel.isConnected) return;

    const activeUser = getDatabaseSessionBA();

    if (

      !activeUser ||

      String(activeUser.id) !== String(user.id) ||

      activeUser.username !== user.username

    ) {

      return;

    }

    let successCount = 0;


    results.forEach((result, index) => {

      const source = allowedSources[index];

      if (result.status === "fulfilled") {

        const records = filterBackupRecordsBA(

          result.value,

          activeUser

        );

        backupData[source.key] = records;

        source.output.textContent = records.length;

        successCount++;

      } else {

        source.output.textContent = "Gagal";

      }

    });


    /* UPDATE STATUS DATABASE */

    if (successCount === allowedSources.length) {

      status.textContent = "Terhubung";

      status.className =
        "database-status-success";

      lastSync.textContent =
        new Date().toLocaleString("id-ID");

    if (download) {

      backupData.includedTables =
        allowedSources.map(
          source => source.key
        );

      downloadDatabaseBackupBA(backupData);

    }

    } else if (successCount > 0) {

      status.textContent =
        "Sebagian data gagal dimuat";

      status.className =
        "database-status-warning";

      showToast(
        "Sebagian database gagal diakses. Coba kembali.",
        "warning"
      );

    } else {

      status.textContent = "Gagal terhubung";

      status.className =
        "database-status-danger";

      showToast(
        "Database tidak dapat diakses.",
        "danger"
      );

    }

  } catch (error) {

    status.textContent = "Terjadi kesalahan";

    status.className = "database-status-danger";

    console.error(
      "Database Settings:",
      error
    );

    } finally {

      await driveCheck;

      buttons.forEach(button => {

        button.disabled = false;

      });

    }

}


/* =========================================================
   05. FORMAT DATA BACKUP
========================================================= */

function formatBackupRecordBA(item) {

  let owner = item.createdBy || {};

  if (typeof owner === "string") {

    try {

      owner = JSON.parse(owner);

    } catch (error) {

      owner = {};

    }

  }

  owner = owner || {};

  return {

    id: item.id || "",

    jenis: item.jenis || "",

    judul: item.judul || "",

    status: item.status || "",

    tanggal: item.tanggal || "",

    createdAt: item.createdAt || "",

    updatedAt: item.updatedAt || "",

    createdBy: {

      id: owner.id || "",

      nama: owner.nama || "",

      username: owner.username || "",

      department: owner.department || ""

    },

    pdfFileId: item.pdfFileId || "",

    pdfUrl: item.pdfUrl || "",

    data: item.data || {}

  };

}


/* =========================================================
   06. DOWNLOAD BACKUP JSON
========================================================= */

function downloadDatabaseBackupBA(backupData) {

  const user = getDatabaseSessionBA();

  if (!user) return;


  /* VALIDASI ULANG HAK AKSES */

  const drafts = canAccessBAMenu("draft")

    ? filterBackupRecordsBA(
        backupData.drafts,
        user
      )

    : [];


  const records = canAccessBAMenu("riwayat")

    ? filterBackupRecordsBA(
        backupData.records,
        user
      )

    : [];

    const includedTables = [];

if (
  canAccessBAMenu("draft") &&
  backupData.includedTables?.includes("drafts")
) {

  includedTables.push("DRAFTS");

}

if (
  canAccessBAMenu("riwayat") &&
  backupData.includedTables?.includes("records")
) {

  includedTables.push("BA_RECORDS");

}

if (!includedTables.length) {

  showToast(
    "Tidak ada data yang diizinkan untuk backup.",
    "warning"
  );

  return;

}


  const backup = {

    application: "BA Generator",

    backupVersion: "1.1",

    includedTables: includedTables,

    containsPDFFiles: false,

    source: "Google Sheets",

    scope: isAdministratorBA()
      ? "all_records"
      : "own_records",

    exportedAt: new Date().toISOString(),

    totalDraft: drafts.length,

    totalRecords: records.length,

    drafts: drafts.map(formatBackupRecordBA),

    records: records.map(formatBackupRecordBA)

  };


  const blob = new Blob(

    [JSON.stringify(backup, null, 2)],

    { type: "application/json" }

  );


  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

  link.href = url;

  link.download =
    `BA-Generator-Backup-${timestamp}.json`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 1000);

  logActivityBA(
    "BACKUP",
    "File backup JSON dibuat."
  );


  showToast(

    "File backup berhasil dibuat.",

    "success"

  );

}


/* =========================================================
   END DATABASE & BACKUP MODULE
========================================================= */

/* =========================================================
   SETTINGS MODULE V1.0
   TAHAP 6 - ACTIVITY LOG
========================================================= */


/* =========================================================
   01. CONFIGURATION
========================================================= */

const BA_ACTIVITY_LOG_KEY = "BA_ACTIVITY_LOG_V1";

const BA_ACTIVITY_MAX_LOG = 1000;

const BA_ACTIVITY_TYPES = {

  LOGIN: "Login",

  LOGOUT: "Logout",

  DRAFT_CREATE: "Simpan Draft",

  DRAFT_UPDATE: "Edit Draft",

  DRAFT_DELETE: "Hapus Draft",

  BA_FINAL: "Finalisasi BA",

  PROJECT_CREATE: "Tambah Project",

  PROJECT_UPDATE: "Edit Project",

  PROJECT_DELETE: "Hapus Project",

  PIHAK_CREATE: "Tambah Pihak",

  PIHAK_UPDATE: "Edit Pihak",

  PIHAK_DELETE: "Hapus Pihak",

  USER_CREATE: "Tambah User",

  USER_UPDATE: "Edit User",

  USER_DELETE: "Hapus User",

  ACCESS_UPDATE: "Hak Akses",

  BACKUP: "Backup Data"

};


/* =========================================================
   02. AMBIL LOG AKTIVITAS
========================================================= */

function getAllActivityLogsBA() {

  try {

    const logs = JSON.parse(

      localStorage.getItem(
        BA_ACTIVITY_LOG_KEY
      )

    );

    return Array.isArray(logs)
      ? logs
      : [];

  } catch (error) {

    return [];

  }

}


/* =========================================================
   03. CATAT AKTIVITAS
========================================================= */

function logActivityBA(action, description, reference = "") {

  try {

    const user = getDatabaseSessionBA();

    if (!user) return;

    const logs = getAllActivityLogsBA();

    const activity = {

      timestamp: new Date().toISOString(),

      userId: String(user.id),

      username: user.username,

      action: action,

      description: String(description),

      reference: String(reference)

    };

    // Aktivitas terbaru berada di atas

    logs.unshift(activity);

    // Batasi penyimpanan maksimal

    localStorage.setItem(

      BA_ACTIVITY_LOG_KEY,

      JSON.stringify(
        logs.slice(0, BA_ACTIVITY_MAX_LOG)
      )

    );

    // Perbarui tampilan jika sedang dibuka

    if (
      document.getElementById("activityLogTableBA")
    ) {

      renderActivityTableBA();

    }

  } catch (error) {

    console.warn(
      "Activity Log gagal disimpan:",
      error
    );

  }

}


/* =========================================================
   04. FILTER AKTIVITAS SESUAI PENGGUNA
========================================================= */

function getVisibleActivityLogsBA() {

  const user = getDatabaseSessionBA();

  if (!user) return [];

  const logs = getAllActivityLogsBA();

  if (isAdministratorBA()) {

    return logs;

  }

  return logs.filter(item =>

    String(item.userId) === String(user.id)

    &&

    String(item.username).toLowerCase() ===
    String(user.username).toLowerCase()

  );

}


/* =========================================================
   05. RENDER HALAMAN LOG AKTIVITAS
========================================================= */

function renderActivitySettingsBA() {

  const options = Object.entries(
    BA_ACTIVITY_TYPES
  ).map(([key, label]) => `

    <option value="${key}">
      ${label}
    </option>

  `).join("");

  return `

    <div class="settings-card card activity-tech-panel">

      <div class="card-body">

       <!-- HEADER ACTIVITY TECHNOLOGY -->

<div class="sec-tech-hero activity-tech-hero">

  <div class="sec-tech-header">

    <h2>Log Aktivitas</h2>

    <p>Monitoring riwayat aktivitas pengguna.</p>

    <span class="sec-tech-badge activity-tech-badge">

      All User

    </span>

  </div>


  <!-- ANIMASI ACTIVITY CLOCK -->

  <div
    class="sec-tech-visual"
    aria-hidden="true"
  >

    <div class="sec-orbit sec-orbit-one"></div>

    <div class="sec-orbit sec-orbit-two"></div>

    <div class="activity-tech-clock">

      <span class="activity-clock-hour"></span>

      <span class="activity-clock-minute"></span>

      <span class="activity-clock-second"></span>

    </div>

  </div>

</div>


        <!-- SUMMARY -->

        <div class="settings-security-summary">

          <div class="security-summary-card">

            <span>Total Aktivitas</span>

            <strong id="activityTotalBA">
              0
            </strong>

          </div>

          <div class="security-summary-card">

            <span>Aktivitas Hari Ini</span>

            <strong id="activityTodayBA">
              0
            </strong>

          </div>

        </div>


        <!-- FILTER -->

        <div class="activity-filter-bar">

          <div>

            <label>Tanggal</label>

            <input
              type="date"
              id="activityDateBA"
              class="form-control"
              onchange="renderActivityTableBA()"
            >

          </div>

          <div>

            <label>Jenis Aktivitas</label>

            <select
              id="activityTypeBA"
              class="form-select"
              onchange="renderActivityTableBA()"
            >

              <option value="">
                Semua Aktivitas
              </option>

              ${options}

            </select>

          </div>

          <div>

            <label>Pencarian</label>

            <input
              type="text"
              id="activitySearchBA"
              class="form-control"
              placeholder="Cari aktivitas..."
              oninput="renderActivityTableBA()"
            >

          </div>

          <button
            type="button"
            class="btn btn-outline-secondary"
            onclick="resetActivityFilterBA()"
          >
            Reset Filter
          </button>

        </div>


        <!-- TABEL AKTIVITAS -->

        <div class="table-responsive">

          <table class="table activity-log-table">

            <thead>

              <tr>

                <th>No</th>

                <th>Tanggal & Waktu</th>

                <th>Username</th>

                <th>Aktivitas</th>

                <th>Keterangan</th>

              </tr>

            </thead>

            <tbody id="activityLogTableBA">

            </tbody>

          </table>

        </div>

      </div>

    </div>

  `;

}


/* =========================================================
   06. FORMAT TANGGAL FILTER
========================================================= */

function getActivityDateKeyBA(value) {

  const date = new Date(value);

  if (isNaN(date.getTime())) return "";

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;

}


/* =========================================================
   07. RENDER TABEL AKTIVITAS
========================================================= */

function renderActivityTableBA() {

  const tbody =
    document.getElementById("activityLogTableBA");

  if (!tbody) return;


  const dateFilter =

    document.getElementById(
      "activityDateBA"
    )?.value || "";


  const typeFilter =

    document.getElementById(
      "activityTypeBA"
    )?.value || "";


  const search = (

    document.getElementById(
      "activitySearchBA"
    )?.value || ""

  ).toLowerCase().trim();


  const logs = getVisibleActivityLogsBA();

  const today = getActivityDateKeyBA(
    new Date()
  );


  /* UPDATE SUMMARY */

  document.getElementById(
    "activityTotalBA"
  ).textContent = logs.length;

  document.getElementById(
    "activityTodayBA"
  ).textContent = logs.filter(item =>

    getActivityDateKeyBA(item.timestamp) === today

  ).length;


  /* FILTER DATA */

  const filtered = logs.filter(item => {

    const dateMatch =

      !dateFilter ||

      getActivityDateKeyBA(item.timestamp)
        === dateFilter;

    const typeMatch =

      !typeFilter ||

      item.action === typeFilter;

    const searchMatch = [

      item.username,

      BA_ACTIVITY_TYPES[item.action],

      item.description,

      item.reference

    ].join(" ").toLowerCase().includes(search);

    return dateMatch && typeMatch && searchMatch;

  });


  /* BERSIHKAN TABEL */

  tbody.replaceChildren();


  if (!filtered.length) {

    const row = tbody.insertRow();

    const cell = row.insertCell();

    cell.colSpan = 5;

    cell.className = "activity-empty-state";

    cell.textContent =
      "Belum ada aktivitas yang sesuai.";

    return;

  }


  /* TAMPILKAN DATA SECARA AMAN */

  filtered.forEach((item, index) => {

    const row = tbody.insertRow();

    const values = [

      index + 1,

      new Date(item.timestamp)
        .toLocaleString("id-ID"),

      item.username,

      BA_ACTIVITY_TYPES[item.action] ||
        item.action,

      item.description +
        (item.reference
          ? ` — ${item.reference}`
          : "")

    ];

    values.forEach(value => {

      const cell = row.insertCell();

      cell.textContent = value;

    });

  });

}


/* =========================================================
   08. RESET FILTER
========================================================= */

function resetActivityFilterBA() {

  document.getElementById(
    "activityDateBA"
  ).value = "";

  document.getElementById(
    "activityTypeBA"
  ).value = "";

  document.getElementById(
    "activitySearchBA"
  ).value = "";

  renderActivityTableBA();

}


/* =========================================================
   END ACTIVITY LOG MODULE
========================================================= */

/* =========================================================
   SETTINGS MODULE V1.0
   TAHAP 7 - ABOUT SYSTEM
========================================================= */


/* =========================================================
   01. SYSTEM INFORMATION
========================================================= */

const BA_SYSTEM_INFO = {

  name: "DMS",

  subtitle: "Document Management System",

  version: "1.0",

  company: "PT Raja Sukses Propertindo",

  developer: "Tim Asal Dadi",

  platform: "Web Application",

  database: "Google Sheets",

  storage: "Google Drive",

  backend: "Google Apps Script",

  logo: "Asset/kop.png",

  lastUpdate: "25 Desember 2026",

  copyright: "2026 Raja Sukses Propertindo"

};


/* =========================================================
   02. SYSTEM CHANGELOG
========================================================= */

const BA_SYSTEM_CHANGELOG = [

  {
    title: "Settings Module",
    description:
      "Penambahan hak akses, database & backup, log aktivitas dan informasi sistem."
  },

  {
    title: "Session & Security Improvement",
    description:
      "Pemulihan sesi login, refresh tanpa login ulang, loading screen dan pembatasan akses Master User."
  },

  {
    title: "Form Infra & Opname",
    description:
      "Penambahan form infrastruktur, kalkulasi termin, retensi dan penandatangan dinamis."
  },

  {
    title: "Database Integration",
    description:
      "Integrasi Draft BA, Riwayat BA, Master Data dan penyimpanan PDF."
  },

  {
    title: "BA Generator Development",
    description:
      "Pengembangan dashboard, generator berita acara dan preview dokumen."
  }

];


/* =========================================================
   03. RENDER ABOUT SYSTEM
========================================================= */

function renderAboutSettingsBA() {

  const info = BA_SYSTEM_INFO;


  /* RENDER CHANGELOG */

  const changelog = BA_SYSTEM_CHANGELOG.map(item => `

    <div class="about-timeline-item">

      <div class="about-timeline-dot"></div>

      <div class="about-timeline-content">

        <h4>
          ${item.title}
        </h4>

        <p>
          ${item.description}
        </p>

      </div>

    </div>

  `).join("");


  return `

    <div class="settings-about-panel">


      <!-- =========================================
           SISTEM INFORMATION
      ========================================== -->

      <div class="settings-card card">

        <div class="card-body">


         <!-- ABOUT TECHNOLOGY HEADER -->

<div class="sec-tech-hero about-tech-hero">

  <div class="about-tech-brand">

    <!-- LOGO APLIKASI -->

    <div class="about-tech-logo">

      <img
        src="${info.logo}"
        alt="Logo Raja Sukses Propertindo"
      >

    </div>


    <!-- INFORMASI APLIKASI -->

    <div class="sec-tech-header">

      <h2>${info.name}</h2>

      <p>${info.subtitle}</p>

      <div class="about-tech-badges">

        <span class="
          sec-tech-badge
          about-tech-version
        ">

          V${info.version}

        </span>

        <span class="
          sec-tech-badge
          activity-tech-badge
        ">

          Internal System

        </span>

      </div>

    </div>

  </div>


  <!-- ANIMASI INFORMATION ORBIT -->

  <div
    class="sec-tech-visual"
    aria-hidden="true"
  >

    <div class="sec-orbit sec-orbit-one"></div>

    <div class="sec-orbit sec-orbit-two"></div>

    <div class="about-tech-symbol">

      i

    </div>

  </div>

</div>


          <!-- DESCRIPTION -->

          <div class="about-system-description">

            DMS merupakan sistem digital terintegrasi
            untuk mendukung pembuatan, pengelolaan,
            penyimpanan, dan finalisasi dokumen operasional
            di lingkungan PT Raja Sukses Propertindo.

          </div>


          <!-- SYSTEM INFO GRID -->

          <div class="about-info-grid">


            <div class="about-info-item">

              <span>Nama Aplikasi</span>

              <strong>
                ${info.name}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Versi Aplikasi</span>

              <strong>
                V${info.version}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Perusahaan</span>

              <strong>
                ${info.company}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Pengembang</span>

              <strong>
                ${info.developer}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Platform</span>

              <strong>
                ${info.platform}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Database</span>

              <strong>
                ${info.database}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Penyimpanan Dokumen</span>

              <strong>
                ${info.storage}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Backend</span>

              <strong>
                ${info.backend}
              </strong>

            </div>


            <div class="about-info-item">

              <span>Tanggal Revisi</span>

              <strong>
                ${info.lastUpdate}
              </strong>

            </div>


          </div>

        </div>

      </div>


      <!-- =========================================
           CHANGELOG
      ========================================== -->

      <div class="settings-card card">

        <div class="card-body">

          <h3 class="settings-card-title">
            Riwayat Pengembangan
          </h3>

          <p class="settings-card-description">

            Ringkasan pengembangan fitur
            dan peningkatan sistem BA Generator.

          </p>

          <div class="about-timeline">

            ${changelog}

          </div>

        </div>

      </div>


      <!-- COPYRIGHT -->

      <div class="about-system-footer">

        © ${info.copyright}.
        All rights reserved.

      </div>

    </div>

  `;

}


/* =========================================================
   END ABOUT SYSTEM MODULE
========================================================= */

/* =========================================================
   FORM INFRA - MULTI STEP WIZARD
========================================================= */

function initInfraModernStepper() {

  const form =
    document.getElementById("formInfraBox");

  const page =
    document.getElementById("page-buatBA");

  if (!form || !page) return;


  /* JIKA WIZARD SUDAH DIBUAT */

  if (form.dataset.infraWizardReady === "true") {

    const existingStepper =

      document.getElementById("infraWizardStepper");

    if (existingStepper) {

      existingStepper.hidden = false;

      page.classList.add("infra-wizard-active");

    }

    return;

  }


  /* DETEKSI JUDUL BAGIAN A-F */

  const elements = Array.from(

    form.querySelectorAll(
      "h1,h2,h3,h4,h5,h6,div,p,legend"
    )

  ).filter(element =>

    !element.querySelector(
      "input,select,textarea,button,table"
    )

    &&

    Array.from(element.children).every(child =>

      child.matches("strong,b,span")

    )

  );


  const sections = new Map();

  elements.forEach(element => {

    const text = element.textContent

      .replace(/\s+/g, " ")

      .trim();

    const match = text.match(
      /^([A-F])[.)]\s+(.+)$/
    );

    if (!match || text.length > 100) return;

    if (!sections.has(match[1])) {

      sections.set(match[1], {

        element: element,

        title: match[2]

      });

    }

  });


  const headings = ["A", "B", "C", "D", "E", "F"]

    .map(letter => sections.get(letter));


  if (headings.some(item => !item)) {

    console.warn(
      "Infra Wizard: Bagian A-F tidak ditemukan lengkap."
    );

    return;

  }


  /* CARI PARENT BERSAMA SEMUA BAGIAN */

  let parent = headings[0].element.parentElement;

  while (

    parent &&

    form.contains(parent) &&

    !headings.every(item =>
      parent.contains(item.element)
    )

  ) {

    parent = parent.parentElement;

  }

  if (!parent || !form.contains(parent)) return;


  /* TENTUKAN BATAS SETIAP BAGIAN */

  const anchors = headings.map(item => {

    let element = item.element;

    while (

      element.parentElement !== parent

    ) {

      element = element.parentElement;

    }

    return element;

  });


  /* VALIDASI STRUKTUR HTML */

  if (new Set(anchors).size !== headings.length) {

    console.warn(
      "Infra Wizard: Struktur bagian perlu disesuaikan."
    );

    return;

  }


  const childElements = Array.from(parent.children);

  const indexes = anchors.map(anchor =>

    childElements.indexOf(anchor)

  );

  if (indexes.some((value, index) =>

    index > 0 && value <= indexes[index - 1]

  )) {

    console.warn("Urutan bagian Infra tidak valid.");

    return;

  }


  /* SEMBUNYIKAN STEPPER BA EXISTING */

  const originalStepper = page.querySelector(".ba-stepper");

  if (!originalStepper) return;


  /* =====================================================
     BUAT HALAMAN FORM PER BAGIAN
  ====================================================== */

  const panels = [];


  headings.forEach((item, index) => {

    const panel = document.createElement("section");

    panel.className = "infra-wizard-panel";

    panel.id = `infraWizardPanel${index + 1}`;

    panel.dataset.infraStep = index + 1;


    /* UBAH JUDUL MENJADI NOMOR */

    item.element.classList.add(
      "infra-modern-step-title"
    );

    item.element.dataset.step = index + 1;

    item.element.textContent = item.title;


    /* PINDAHKAN ELEMEN ASLI TANPA MEMBUAT INPUT BARU */

    const start = anchors[index];

    const stop = anchors[index + 1] || null;

    parent.insertBefore(panel, start);

    let node = start;

    while (node && node !== stop) {

      const next = node.nextSibling;

      panel.appendChild(node);

      node = next;

    }

    panels.push(panel);

  });


  /* =====================================================
     BUAT STEPPER DI BAGIAN ATAS WORKSPACE
  ====================================================== */

  const stepper = document.createElement("nav");

  stepper.id = "infraWizardStepper";

  stepper.className = "infra-wizard-top";

  stepper.setAttribute(
    "aria-label",
    "Tahapan Form Infra"
  );


  const stepButtons = [];


  headings.forEach((item, index) => {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "infra-wizard-step";


    button.setAttribute(

      "aria-controls",

      panels[index].id

    );


    const number = document.createElement("span");

    number.className = "infra-wizard-number";

    number.textContent = index + 1;


    const label = document.createElement("span");

    label.className = "infra-wizard-label";

    label.textContent = item.title;


    button.append(number, label);


    button.addEventListener("click", function () {

      showStep(index);

    });


    stepButtons.push(button);

    stepper.appendChild(button);

  });


  originalStepper.after(stepper);


  /* =====================================================
     TOMBOL KEMBALI DAN LANJUTKAN
  ====================================================== */

  const actions = document.createElement("div");

  actions.className = "infra-wizard-actions";


  const previousButton = document.createElement("button");

  previousButton.type = "button";

  previousButton.className =
    "infra-wizard-back";

  previousButton.textContent =
    "← Kembali";


  const nextButton = document.createElement("button");

  nextButton.type = "button";

  nextButton.className =
    "infra-wizard-next";

  nextButton.textContent =
    "Lanjutkan →";


  actions.append(previousButton, nextButton);

  parent.appendChild(actions);


  let activeIndex = 0;


  /* =====================================================
     TAMPILKAN SATU HALAMAN FORM
  ====================================================== */

  function showStep(index) {

    if (index < 0 || index >= panels.length) return;

    activeIndex = index;


    panels.forEach((panel, i) => {

      panel.hidden = i !== activeIndex;

    });


    stepButtons.forEach((button, i) => {

      button.classList.toggle(

        "active",

        i === activeIndex

      );

      if (i === activeIndex) {

        button.setAttribute("aria-current", "step");

      } else {

        button.removeAttribute("aria-current");

      }

    });


    previousButton.disabled =
      activeIndex === 0;


    nextButton.disabled =
      activeIndex === panels.length - 1;


    // Perbarui kalkulasi dan preview

    if (

      typeof hitungFormInfra === "function"

    ) {

      hitungFormInfra();

    }

  }


  previousButton.addEventListener("click", function () {

    showStep(activeIndex - 1);

  });


  nextButton.addEventListener("click", function () {

    showStep(activeIndex + 1);

  });


  /* REDESIGN HEADER UTAMA */

  const mainTitle = elements.find(element =>

    element.textContent.trim() === "Form Infra"

  );

  if (mainTitle) {

    mainTitle.classList.add(
      "infra-modern-title"
    );

  }


  page.classList.add("infra-wizard-active");

  stepper.hidden = false;

  form.dataset.infraWizardReady = "true";

  showStep(0);

}


/* =========================================================
   SEMBUNYIKAN WIZARD SAAT JENIS BA BERUBAH
========================================================= */

function hideInfraWizardBA() {

  const page =
    document.getElementById("page-buatBA");

  const stepper =
    document.getElementById("infraWizardStepper");

  if (stepper) {

    stepper.hidden = true;

  }

  if (page) {

    page.classList.remove(
      "infra-wizard-active"
    );

  }

}

/* =========================================================
   FORM OPNAME HOUSING
   TWO STEP WIZARD
========================================================= */

function initHousingWizardBA() {

  const form =
    document.getElementById("formOpnameBox");

  const page =
    document.getElementById("page-buatBA");

  const jenis = getJenisBAAktif();

  if (!isJenisFormOpname(jenis)) {

    hideHousingWizardBA();

    return;

  }

  if (!form || !page) return;


  /* HINDARI BENTROK DENGAN STEPPER INFRA */

  if (

    typeof hideInfraWizardBA === "function"

  ) {

    hideInfraWizardBA();

  }


  /* JIKA STEPPER SUDAH DIBUAT */

  const existing =

    document.getElementById("opnameWizardStepper");

  if (

    form.dataset.housingWizardReady === "true"
    && existing

  ) {

    const resetStep =

      existing.hidden ||

      form.dataset.housingWizardType !== jenis;


    existing.hidden = false;

    page.classList.add("opname-wizard-active");

    form.dataset.housingWizardType = jenis;


    if (resetStep) {

      existing.querySelector("button")?.click();

    }

    return;

  }


  /* AMBIL HALAMAN FORM */

  const panels = Array.from(

    form.querySelectorAll(".opname-wizard-panel")

  );

  if (panels.length !== 2) {

    console.warn(
      "Housing Wizard: Pastikan terdapat dua panel."
    );

    return;

  }


  /* AMBIL STEPPER BA EXISTING */

  const originalStepper =

    page.querySelector(".ba-stepper");

  if (!originalStepper) return;


  /* BUAT STEPPER HOUSING */

  const stepper = document.createElement("nav");

  stepper.id = "opnameWizardStepper";

  stepper.className = "opname-wizard-top";

  stepper.setAttribute(
    "aria-label",
    "Tahapan Form Opname"
  );

  const labels = [

    "Informasi Pekerjaan",

    "Nilai & Pengajuan"

  ];

  const buttons = [];


  labels.forEach((label, index) => {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "opname-wizard-step";


    button.innerHTML = `

      <span class="opname-wizard-number">

        ${index + 1}

      </span>

      <span class="opname-wizard-label">

        ${label}

      </span>

    `;


    button.addEventListener("click", function () {

      showStep(index);

    });


    buttons.push(button);

    stepper.appendChild(button);

  });


  originalStepper.after(stepper);


  /* =====================================================
     NAVIGASI FORM
  ====================================================== */

  const actions = document.createElement("div");

  actions.className = "opname-wizard-actions";


  const previous = document.createElement("button");

  previous.type = "button";

  previous.className = "opname-wizard-back";

  previous.textContent = "← Kembali";


  const next = document.createElement("button");

  next.type = "button";

  next.className = "opname-wizard-next";

  next.textContent = "Lanjutkan →";


  actions.append(previous, next);

  form.appendChild(actions);


  let activeIndex = 0;


  /* TAMPILKAN HALAMAN AKTIF */

  function showStep(index) {

    if (index < 0 || index >= panels.length) return;

    activeIndex = index;


    panels.forEach((panel, i) => {

      panel.hidden = i !== activeIndex;

    });


    buttons.forEach((button, i) => {

      button.classList.toggle(

        "active",

        i === activeIndex

      );


      if (i === activeIndex) {

        button.setAttribute("aria-current", "step");

      } else {

        button.removeAttribute("aria-current");

      }

    });


    previous.disabled = activeIndex === 0;

    next.disabled =
      activeIndex === panels.length - 1;


    /* UPDATE PREVIEW DAN KALKULASI EXISTING */

    if (

      typeof syncFormOpnameFinal === "function"

    ) {

      syncFormOpnameFinal();

    }

  }


  previous.addEventListener("click", function () {

    showStep(activeIndex - 1);

  });


  next.addEventListener("click", function () {

    showStep(activeIndex + 1);

  });


  form.dataset.housingWizardReady = "true";

  form.dataset.housingWizardType = jenis;

  page.classList.add("opname-wizard-active");

  showStep(0);

}


/* =========================================================
   SEMBUNYIKAN STEPPER HOUSING
========================================================= */

function hideHousingWizardBA() {

  const stepper =

    document.getElementById("opnameWizardStepper");

  const page =

    document.getElementById("page-buatBA");

  if (stepper) {

    stepper.hidden = true;

  }

  if (page) {

    page.classList.remove(
      "opname-wizard-active"
    );

  }

}

/* =========================================================
   GOOGLE DRIVE CONNECTION ENGINE
========================================================= */

async function refreshDriveStatusBA(panel, user) {

  const status =
    panel.querySelector("#dbDriveStatusBA");

  if (!status) return;

  status.textContent = "Memeriksa...";

  status.className =
    "database-status-neutral";

  const controller =
    new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    10000
  );

  function isCurrentPanel() {

    const activeUser =
      getDatabaseSessionBA();

    return (

      panel.isConnected &&

      activeUser &&

      String(activeUser.id) ===
        String(user.id) &&

      activeUser.username === user.username

    );

  }

  try {

    const url = new URL(DATABASE_API_URL);

    url.searchParams.set(
      "action",
      "drive_status"
    );

    const response = await fetch(url, {

      method: "GET",

      cache: "no-store",

      signal: controller.signal

    });

    if (!response.ok) {

      throw new Error(
        "Drive status gagal."
      );

    }

    const result = await response.json();

    if (!isCurrentPanel()) return;

    if (

      result.success === true &&
      result.drive === "available"

    ) {

      status.textContent =
        "Folder PDF tersedia";

      status.className =
        "database-status-success";

    } else if (

      result.success === true &&
      result.drive === "missing"

    ) {

      status.textContent =
        "Folder belum tersedia";

      status.className =
        "database-status-warning";

    } else if (

      result.success === true &&
      result.drive === "unavailable"

    ) {

      status.textContent =
        "Gagal diakses";

      status.className =
        "database-status-danger";

    } else {

      status.textContent =
        "Belum terverifikasi";

      status.className =
        "database-status-neutral";

    }

  } catch (error) {

    if (!isCurrentPanel()) return;

    status.textContent =
      "Belum terverifikasi";

    status.className =
      "database-status-neutral";

  } finally {

    clearTimeout(timeout);

  }

}

/* =========================================================
   BA ANALYTICS HELPERS
========================================================= */

function laporanMonthKey(value) {

  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) return "";

  return date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0");

}


function countLaporanBy(rows, keyFn) {

  const counts = new Map();

  for (const row of rows) {

    const key = keyFn(row);

    if (!key) continue;

    counts.set(
      key,
      (counts.get(key) || 0) + 1
    );

  }

  return [...counts];

}


function setLaporanFilterBA(type, value) {

  const id = type === "bulan"

    ? "laporanFilterBulan"

    : "laporanFilterJenis";

  const field = document.getElementById(id);

  if (!field) return;

  if (

    type === "jenis" &&

    !Array.from(field.options).some(
      option => option.value === value
    )

  ) return;

  field.value = field.value === value
    ? ""
    : value;

  renderLaporan();

}

/* =========================================================
   BA ANALYTICS - CHART.JS ENGINE
========================================================= */

let laporanDonutChart = null;
let laporanTrendChart = null;


function renderLaporanChartsBA(
  allRecords,
  selectedJenis,
  selectedMonth
) {

  const jenisList =
    document.getElementById("laporanJenisList");

  const monthList =
    document.getElementById("laporanBulananList");

  if (!jenisList || !monthList) return;


  /* HAPUS INSTANCE GRAFIK LAMA */

  if (laporanDonutChart) {

    laporanDonutChart.destroy();

    laporanDonutChart = null;

  }

  if (laporanTrendChart) {

    laporanTrendChart.destroy();

    laporanTrendChart = null;

  }


  /* PALET WARNA */

  const colors = [

    "#850603",
    "#d71920",
    "#ed756b",
    "#ca9a65",
    "#8693a7",
    "#edb3aa",
    "#a67d8b",
    "#b44b3d",
    "#678d87"

  ];


  /* =====================================================
     DISTRIBUSI JENIS BA
     MENGIKUTI FILTER BULAN
  ====================================================== */

  const donutRecords = allRecords.filter(record =>

    !selectedMonth ||

    laporanMonthKey(
      record.tanggal || record.createdAt
    ) === selectedMonth

  );

  const entries = countLaporanBy(

    donutRecords,

    r => r.jenis || "lainnya"

  ).sort((a, b) => b[1] - a[1]);


  const total = donutRecords.length;

  const escape = escapeRiwayatHTML;


  /* HTML DONUT */

  jenisList.innerHTML = `

    <div class="ba-donut-layout">

      <div class="ba-donut-chart">

        <canvas id="laporanDonutCanvas"
          role="img"
          aria-label="Distribusi jenis berita acara"
        ></canvas>

        <div class="ba-donut-center">

          <strong>${total}</strong>

          <small>Dokumen</small>

        </div>

      </div>

      <div class="ba-chart-legend">

        ${entries.map(([jenis, jumlah], i) => {

          const persen =
            total ? jumlah / total * 100 : 0;

          const allowed = Array.from(

            document.getElementById(
              "laporanFilterJenis"
            )?.options || []

          ).some(option => option.value === jenis);

          return `

            <button
              type="button"
              class="ba-legend-item"
              data-value="${escape(jenis)}"
              aria-pressed="${jenis === selectedJenis}"
              ${allowed ? "" : "disabled"}
              onclick="setLaporanFilterBA(
                'jenis', this.dataset.value
              )"
            >

              <i class="ba-legend-dot"
                style="background:${colors[i % colors.length]}"
              ></i>

              <span class="ba-legend-name">
                ${escape(getLaporanJenisName(jenis))}
              </span>

              <strong>
                ${jumlah} · ${persen.toFixed(1)}%
              </strong>

            </button>

          `;

        }).join("")}

      </div>

    </div>

  `;


  /* =====================================================
     DATA TREN BULANAN
  ====================================================== */

  const trendRecords = allRecords.filter(record =>

    !selectedJenis ||

    record.jenis === selectedJenis

  );

  const months = countLaporanBy(

    trendRecords,

    r => laporanMonthKey(
      r.tanggal || r.createdAt
    )

  ).sort((a, b) => a[0].localeCompare(b[0]));


  monthList.innerHTML = `

    <div class="ba-trend-chart">

      <canvas
        id="laporanTrendCanvas"
        role="img"
        aria-label="Tren berita acara per bulan"
      ></canvas>

    </div>

    <div class="ba-chart-note">
      Arahkan kursor untuk melihat jumlah.
      Klik titik grafik untuk memfilter bulan tercatat.
    </div>

  `;


  /* FALLBACK JIKA LIBRARY TIDAK TERSEDIA */

  if (typeof Chart === "undefined") {

    jenisList.querySelector(
      ".ba-donut-chart"
    )?.remove();

    monthList.innerHTML = months.map(([key, jumlah]) => `

      <button
        type="button"
        class="ba-legend-item"
        data-value="${escape(key)}"
        onclick="setLaporanFilterBA(
          'bulan', this.dataset.value
        )"
      >

        <span class="ba-legend-name">
          ${escape(key)}
        </span>

        <strong>${jumlah} BA</strong>

      </button>

    `).join("") || "Belum ada data bulanan.";

    return;

  }


  /* AKSESIBILITAS ANIMASI */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =====================================================
     DONUT CHART
  ====================================================== */

  if (entries.length) {

    laporanDonutChart = new Chart(

      document.getElementById("laporanDonutCanvas"),

      {

        type: "doughnut",

        data: {

          labels: entries.map(item =>
            getLaporanJenisName(item[0])
          ),

          datasets: [{

            data: entries.map(item => item[1]),

            backgroundColor: entries.map(
              (_, i) => colors[i % colors.length]
            ),

            borderColor: "#ffffff",

            borderWidth: 3,

            hoverOffset: 9

          }]

        },

        options: {

          responsive: true,

          maintainAspectRatio: false,

          cutout: "73%",

          animation: reducedMotion
            ? false
            : { duration: 650 },

          plugins: {

            legend: {
              display: false
            },

            tooltip: {

              backgroundColor: "#202938",

              padding: 11,

              callbacks: {

                label(context) {

                  const jumlah = Number(context.raw);

                  const persen =
                    total ? jumlah / total * 100 : 0;

                  return `${jumlah} BA (${persen.toFixed(1)}%)`;

                }

              }

            }

          },

          onHover(event, elements, chart) {

            chart.canvas.style.cursor =
              elements.length ? "pointer" : "default";

          },

          onClick(event, elements) {

            if (!elements.length) return;

            const key = entries[elements[0].index][0];

            setTimeout(() => {

              setLaporanFilterBA("jenis", key);

            }, 0);

          }

        }

      }

    );

  } else {

    jenisList.innerHTML =
      '<div class="laporan-empty">Belum ada data.</div>';

  }


  /* =====================================================
     LINE CHART
  ====================================================== */

  if (!months.length) {

    monthList.innerHTML =
      '<div class="laporan-empty">Belum ada data bulanan.</div>';

    return;

  }

  const labels = months.map(([key]) =>

    new Date(key + "-01T00:00:00").toLocaleDateString(

      "id-ID",

      {

        month: "short",

        year: "2-digit"

      }

    )

  );


  laporanTrendChart = new Chart(

    document.getElementById("laporanTrendCanvas"),

    {

      type: "line",

      data: {

        labels: labels,

        datasets: [{

          label: "Jumlah BA",

          data: months.map(item => item[1]),

          borderColor: "#b90805",

          borderWidth: 2.5,

          backgroundColor: "rgba(215,25,32,.08)",

          fill: true,

          tension: 0,

          pointRadius: months.map(
            item => item[0] === selectedMonth ? 7 : 4
          ),

          pointHoverRadius: 7,

          pointHoverBorderWidth: 3,

          pointBackgroundColor: "#c81019",

          pointBorderColor: "#ffffff",

          pointBorderWidth: 2

        }]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        animation: reducedMotion
          ? false
          : { duration: 650 },

        interaction: {

          mode: "nearest",

          intersect: false

        },

        plugins: {

          legend: { display: false },

          tooltip: {

            backgroundColor: "#202938",

            padding: 11,

            callbacks: {

              label: context =>
                `${context.parsed.y} Berita Acara`

            }

          }

        },

        scales: {

          x: {

            grid: { display: false },

            ticks: {

              color: "#87909e",

              font: { size: 10 }

            }

          },

          y: {

            beginAtZero: true,

            grid: {

              color: "#eceff2"

            },

            ticks: {

              precision: 0,

              color: "#87909e",

              font: { size: 10 }

            }

          }

        },

        onHover(event, elements, chart) {

          chart.canvas.style.cursor =
            elements.length ? "pointer" : "default";

        },

        onClick(event, elements) {

          if (!elements.length) return;

          const key = months[elements[0].index][0];

          setTimeout(() => {

            setLaporanFilterBA("bulan", key);

          }, 0);

        }

      }

    }

  );

}

/* =========================================================
   SIDEBAR - DOCUMENT NAVIGATION ENGINE V2
========================================================= */

const SIDEBAR_BA_TYPES = {

  material: "BA Pengajuan Material",

  keterangan: "BA Keterangan Pekerjaan",

  adendum: "BA Adendum",

  biaya: "BA Pengajuan Biaya",

  lembur: "BA Lembur Pekerjaan",

  urugan: "BA Urugan",

  opname: "BA Opname Lapangan",

  form_opname: "Form Opname Housing",

  form_retensi: "Form Retensi Opname Housing",

  form_infra: "Form Opname Infra"

};


/* VALIDASI JENIS */

function isValidSidebarBAType(jenis) {

  return Object.prototype.hasOwnProperty.call(
    SIDEBAR_BA_TYPES,
    jenis
  );

}


/* LOCK DOCUMENT TYPE */

function lockSidebarBAType(jenis) {

  if (!isValidSidebarBAType(jenis)) return;

  const page =
    document.getElementById("page-buatBA");

  const title =
    document.getElementById("sidebarSelectedJenisName");

  page?.classList.add("sidebar-type-locked");

  if (title) {

    title.textContent = SIDEBAR_BA_TYPES[jenis];

  }

  document.dispatchEvent(
    new Event("ba:jenis-changed")
  );

}


/* UNLOCK DOCUMENT TYPE */

function unlockSidebarBAType() {

  document.getElementById("page-buatBA")
    ?.classList.remove("sidebar-type-locked");

}


/* APPLY DOCUMENT TYPE */

function applySidebarBAType(jenis) {

  if (!isValidSidebarBAType(jenis)) return false;

  const select =
    document.getElementById("jenisSelect");

  const hidden =
    document.getElementById("jenis");

  if (!select || !hidden) return false;

  select.value = jenis;
  hidden.value = jenis;

  lockSidebarBAType(jenis);

  select.dispatchEvent(
    new Event("change", {
      bubbles: true
    })
  );

  if (window.jQuery && window.jQuery.fn.select2) {

    window.jQuery(select)
      .val(jenis)
      .trigger("change.select2");

  }

  if (typeof showBAStep === "function") {
    showBAStep(1);
  }

  return true;

}


/* =========================================================
   MAIN NAVIGATION
========================================================= */

let sidebarBANavigating = false;
let baFormDirty = false;

const baEmptyPreviewHTML =
  document.getElementById("output")?.innerHTML || "";

function markBAFormDirty(event) {

  if (!event.isTrusted ||
      !(event.target instanceof Element)) return;

  if (!document.getElementById("page-buatBA")
      ?.classList.contains("active")) return;

  if (
    event.target.closest("#page-buatBA .workspace-form") ||
    event.target.closest(
      ".topbar-save-btn, .topbar-generate-btn, .btn-final-ba"
    )
  ) {
    baFormDirty = true;
  }

}

["input", "change", "click", "paste", "drop"]
  .forEach(type => {
    document.addEventListener(
      type,
      markBAFormDirty,
      true
    );
  });

function needsBAFullReset() {
  return Boolean(
    baFormDirty ||
    activeDraftId ||
    window.isViewingBARecord ||
    window.activeBARecordId ||
    filesArray.length ||
    opnameFiles.length ||
    uruganNotaFiles.length ||
    uruganRitFiles.some(
      files => Array.isArray(files) && files.length
    )
  );
}

async function openSidebarBA(jenis) {

  if (!isValidSidebarBAType(jenis)) return;

  if (sidebarBANavigating) return;


  /* VALIDASI SESSION */

  if (!sessionStorage.getItem(CURRENT_USER_KEY)) {

    showToast("Sesi login tidak ditemukan.", "warning");
    return;

  }


  /* VALIDASI ACCESS */

  if (!canAccessBAMenu("buatBA")) {

    showToast("Anda tidak memiliki akses.", "danger");
    return;

  }


  const page =
    document.getElementById("page-buatBA");

  const currentJenis =
    document.getElementById("jenis")?.value;


  /* JIKA FORM YANG SAMA SEDANG DIBUKA */

  if (

    page?.classList.contains("active") &&

    page?.classList.contains("sidebar-type-locked") &&

    currentJenis === jenis

  ) {

    return;

  }


  sidebarBANavigating = true;

  try {


    /* FORM SEBELUMNYA SUDAH PERNAH DIBUKA */

    if (window.baFormVisited && needsBAFullReset()) {

      const yakin = await showConfirm({

        title: "Buka Form Baru?",

        message:
          "Pastikan pekerjaan sebelumnya sudah disimpan. " +
          "Isian yang belum disimpan akan dikosongkan.",

        confirmText: "Buka Form",

        type: "warning"

      });

      if (!yakin) return;


      /* GUNAKAN RESET ENGINE YANG SUDAH ADA */

      sessionStorage.setItem(
        "BA_PENDING_SIDEBAR_TYPE",
        jenis
      );

      sessionStorage.setItem(
        "BA_REFRESH_MODE",
        "true"
      );


      document.documentElement.classList.add(
        "ba-session-restoring"
      );

      if (sessionStorage.getItem("BA_PENDING_SIDEBAR_TYPE")) {

        document.documentElement.classList.add(
          "ba-silent-form-navigation"
        );

      }


      const url = new URL(window.location.href);

      url.searchParams.set(
        "_resetBA",
        Date.now()
      );

      window.location.replace(url.toString());

      return;

    }


    /* DIRECT FORM NAVIGATION */

    const output = document.getElementById("output");

    if (output) {
      output.innerHTML = baEmptyPreviewHTML;
    }

    if (openPage("buatBA") === false) return;

    applySidebarBAType(jenis);


  } finally {

    sidebarBANavigating = false;

  }

}

/* =========================================================
   PREMIUM SIDEBAR ICON SYSTEM
========================================================= */

function initPremiumSidebarIcons() {

  const icons = {

    dashboard: `
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    `,

    project: `
      <rect x="4" y="3" width="16" height="18" rx="2"/>
      <path d="M9 21v-5h6v5"/>
      <path d="M9 7h1M14 7h1M9 11h1M14 11h1"/>
    `,

    purchasing: `
      <circle cx="9" cy="20" r="1"/>
      <circle cx="18" cy="20" r="1"/>
      <path d="M2 3h3l3 13h11l3-10H6"/>
    `,

    aftersales: `
      <path d="M3 13v-2a9 9 0 0 1 18 0v2"/>
      <rect x="3" y="12" width="4" height="6" rx="2"/>
      <rect x="17" y="12" width="4" height="6" rx="2"/>
      <path d="M19 18v2a2 2 0 0 1-2 2h-5"/>
    `,

    material: `
      <path d="m12 3 9 5-9 5-9-5z"/>
      <path d="M3 8v8l9 5 9-5V8"/>
      <path d="M12 13v8"/>
    `,

    file: `
      <path d="M14 2H6a2 2 0 0 0-2 2v16
               a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <path d="M14 2v6h6"/>
      <path d="M8 13h8M8 17h8"/>
    `,

    warning: `
      <path d="M12 3 2 21h20L12 3z"/>
      <path d="M12 9v5M12 17v1"/>
    `,

    wallet: `
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="M3 10h18M15 15h3"/>
    `,

    truck: `
      <rect x="2" y="5" width="13" height="12" rx="1"/>
      <path d="M15 9h4l3 4v4h-7"/>
      <circle cx="6" cy="18" r="2"/>
      <circle cx="18" cy="18" r="2"/>
    `,

    clipboard: `
      <rect x="5" y="4" width="14" height="18" rx="2"/>
      <rect x="9" y="2" width="6" height="4" rx="1"/>
      <path d="m9 14 2 2 4-5"/>
    `,

    spreadsheet: `
      <rect x="4" y="3" width="16" height="18" rx="2"/>
      <path d="M4 9h16M4 14h16M10 9v12"/>
    `,

    checkfile: `
      <path d="M14 2H6a2 2 0 0 0-2 2v16
               a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <path d="M14 2v6h6"/>
      <path d="m8 15 3 3 5-6"/>
    `,

    construction: `
      <path d="M4 18h16M7 18l3-14h4l3 14"/>
      <path d="M9 10h6M8 14h8"/>
    `,

    history: `
      <path d="M3 12a9 9 0 1 0 3-7"/>
      <path d="M3 3v6h6M12 7v5l3 2"/>
    `,

    chart: `
      <path d="M3 3v18h18M8 17v-5M13 17V7M18 17V4"/>
    `,

    user: `
      <circle cx="12" cy="7" r="4"/>
      <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
    `,

    contact: `
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <circle cx="9" cy="10" r="2"/>
      <path d="M5 16c1-3 7-3 8 0M15 9h3M15 13h3"/>
    `,

    settings: `
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3
               M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>
      <circle cx="12" cy="12" r="7"/>
    `,

    chevron: `
      <path d="m6 9 6 6 6-6"/>
    `

  };


  function setIcon(selector, iconName) {

    document.querySelectorAll(selector).forEach(el => {

      el.innerHTML = `

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >

          ${icons[iconName] || icons.file}

        </svg>

      `;

    });

  }


  /* MENU UTAMA */

  setIcon('#sidebar [data-page="dashboard"] > i', "dashboard");
  setIcon('#sidebar [data-page="draft"] > i', "file");
  setIcon('#sidebar [data-page="riwayat"] > i', "history");
  setIcon('#sidebar [data-page="laporan"] > i', "chart");


  /* DEPARTEMEN */

  setIcon("#sidebarProject > summary > i", "project");
  setIcon("#sidebarPurchasing > summary > i", "purchasing");
  setIcon("#sidebarAfterSales > summary > i", "aftersales");


  /* SUBMENU */

  const jenisIcons = {

    material: "material",
    keterangan: "file",
    adendum: "warning",
    biaya: "wallet",
    urugan: "truck",
    opname: "clipboard",
    form_opname: "spreadsheet",
    form_retensi: "checkfile",
    form_infra: "construction"

  };

  Object.entries(jenisIcons).forEach(([jenis, icon]) => {

    setIcon(
      '#sidebar [data-ba-type="' + jenis + '"] > i',
      icon
    );

  });


  /* MASTER DATA */

  setIcon('#sidebar [data-page="project"] > i', "project");
  setIcon('#sidebar [data-page="user"] > i', "user");
  setIcon('#sidebar [data-page="pihak"] > i', "contact");
  setIcon('#sidebar [data-page="pengaturan"] > i', "settings");

  setIcon("#sidebar .sidebar-chevron", "chevron");

}

/* =========================================================
   PREMIUM SIDEBAR INTERACTION
========================================================= */

function initPremiumSidebar() {

  const sidebar = document.getElementById("sidebar");

  if (!sidebar || sidebar.dataset.premiumReady === "true") {
    return;
  }

  sidebar.dataset.premiumReady = "true";

  initPremiumSidebarIcons();

  const groups = sidebar.querySelectorAll(".sidebar-group");

  /* DEFAULT - ALL SUBMENU CLOSED */

groups.forEach(group => {

  group.open = false;

});


  /* Hanya satu departemen terbuka */

  groups.forEach(group => {

    group.setAttribute("name", "ba-sidebar-department");

    const summary = group.querySelector("summary");

    summary?.addEventListener("click", function(e) {

      if (
        window.innerWidth > 768 &&
        sidebar.classList.contains("collapsed")
      ) {

        e.preventDefault();

        toggleSidebar();

        group.open = true;

      }

    });

  });


  /* Sinkronisasi submenu aktif */

  function syncSidebarActive() {

  const page =
    document.getElementById("page-buatBA");

  const jenis =
    document.getElementById("jenis")?.value;

  const activePage =
    sessionStorage.getItem("BA_ACTIVE_PAGE");


  /* Pastikan benar-benar berada di halaman BA */

  const isBA =

    activePage === "buatBA" &&

    page?.classList.contains("active");


  /* SINKRONISASI SUBMENU */

  sidebar.querySelectorAll(".sidebar-sub-item")
    .forEach(item => {

      const active =
        isBA && item.dataset.baType === jenis;

      item.classList.toggle("active", active);

      if (active) {

        item.setAttribute("aria-current", "page");

      } else {

        item.removeAttribute("aria-current");

      }

    });


  /* SINKRONISASI DEPARTEMEN */

  groups.forEach(group => {

    const activeItem =
      group.querySelector(".sidebar-sub-item.active");

    group.classList.toggle(
      "has-active",
      !!activeItem
    );


    /* Jika bukan halaman BA, tutup seluruh submenu */

    if (!isBA) {

      group.open = false;

      return;

    }




  });

}


  /* Perubahan jenis BA */

  document.getElementById("jenisSelect")
    ?.addEventListener("change", syncSidebarActive);

    document.addEventListener(
  "ba:jenis-changed",
  syncSidebarActive
);


  /* Perubahan halaman */

  const baPage =
    document.getElementById("page-buatBA");

  if (baPage) {

    const observer = new MutationObserver(
      syncSidebarActive
    );

    observer.observe(baPage, {
      attributes: true,
      attributeFilter: ["class"]
    });

  }

  syncSidebarActive();

}


/* INITIALIZATION */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initPremiumSidebar
  );

} else {

  initPremiumSidebar();

}

/* =========================================================
   DASHBOARD - DEPARTMENT QUICK ACCESS
========================================================= */

const BA_QUICK_GROUPS = [

  {
    title: "Project",

    icon: "▦",

    types: [

      "material",
      "keterangan",
      "adendum",
      "biaya",
      "lembur"

    ]
  },

  {
    title: "Purchasing",

    icon: "▣",

    types: [

      "urugan",
      "opname",
      "form_opname",
      "form_retensi",
      "form_infra"

    ]
  }

];


function initDepartmentQuickAccess() {

  const quick =
    document.querySelector("#page-dashboard .db3-quick");

  if (!quick) return;

  if (quick.dataset.departmentReady === "true") return;


  const oldGrid =
    quick.querySelector(".db3-quick-grid");

  if (!oldGrid) return;


  /* SIMPAN CARD EXISTING */

  const oldCards = {};

  oldGrid.querySelectorAll(".db3-quick-item")
    .forEach(card => {

      const action =
        card.getAttribute("onclick") || "";

      const match =
        action.match(/openBAFromDashboard\('([^']+)'\)/);

      if (match) {

        oldCards[match[1]] = card;

      }

    });


  /* CONTAINER BARU */

  const container =
    document.createElement("div");

  container.className =
    "db3-department-container";


  /* BUILD DEPARTMENTS */

  BA_QUICK_GROUPS.forEach(dept => {

    const group =
      document.createElement("section");

    group.className =
      "db3-quick-group";


    const header =
      document.createElement("div");

    header.className =
      "db3-quick-group-head";

    header.innerHTML = `

      <div class="db3-group-title">

        <i>${dept.icon}</i>

        <strong>${dept.title}</strong>

      </div>

      <small>${dept.types.length} Dokumen</small>

    `;


    const grid =
      document.createElement("div");

    grid.className =
      "db3-quick-grid";


    dept.types.forEach(jenis => {

      let card = oldCards[jenis];


      /* JIKA CARD BELUM ADA */

      if (!card) {

        card = document.createElement("button");

        card.type = "button";

        card.className =
          jenis === "form_retensi"
            ? "db3-quick-item q-purple"
            : "db3-quick-item q-cyan";

        card.innerHTML = `

          <i>

            <svg viewBox="0 0 24 24">

              <path d="M6 3h9l4 4v14H6z"/>

              <path d="M15 3v5h4"/>

              <path d="M9 12h7M9 16h7"/>

            </svg>

          </i>

          <span><strong></strong></span>

          <b>›</b>

        `;

      }


      /* UPDATE NAMA */

      const label = card.querySelector("span");

      if (label) {

        const title =
          document.createElement("strong");

        title.textContent = getNamaJenisBA(jenis);

        label.replaceChildren(title);

      }


      /* NAVIGASI */

      card.removeAttribute("onclick");

      card.onclick = function() {

        openSidebarBA(jenis);

      };


      grid.appendChild(card);

    });


    group.appendChild(header);
    group.appendChild(grid);

    container.appendChild(group);

  });


  /* REPLACE EXISTING GRID */

  oldGrid.replaceWith(container);


  /* UPDATE JUMLAH DOKUMEN */

  const count =
    quick.querySelector(".db3-quick-head > b");

  if (count) {

    count.textContent =
  BA_QUICK_GROUPS.reduce(
    (total, group) => total + group.types.length,
    0
  ) + " JENIS DOKUMEN";

  }

  quick.dataset.departmentReady = "true";

}

/* =========================================================
   SYNCHRONIZE ALL BA TYPE OPTIONS
========================================================= */

function syncAllBATypeOptions() {

  const selectIds = [

    "jenisSelect",

    "draftFilterJenis",

    "riwayatFilterJenis",

    "laporanFilterJenis"

  ];


  const jenisBA =
    BA_QUICK_GROUPS.flatMap(group => group.types);


  selectIds.forEach(id => {

    const select =
      document.getElementById(id);

    if (!select) return;


    const oldValue = select.value;


    jenisBA.forEach(jenis => {

      let option =
        Array.from(select.options).find(

          item => item.value === jenis

        );


      /* TAMBAHKAN JENIS YANG BELUM ADA */

      if (!option) {

        option = document.createElement("option");

        option.value = jenis;

        select.appendChild(option);

      }


      /* UPDATE NAMA */

      option.textContent =
        getNamaJenisBA(jenis);

    });


    /* PERTAHANKAN PILIHAN SEBELUMNYA */

    select.value = oldValue;


    /* SELECT2 SYNC */

    if (
      window.jQuery &&
      window.jQuery.fn.select2 &&
      window.jQuery(select).data("select2")
    ) {

      window.jQuery(select)
        .trigger("change.select2");

    }

  });

}


/* =========================================================
   INITIALIZATION - TAHAP 4
========================================================= */

function initBAModuleV4() {

  syncAllBATypeOptions();

  initDepartmentQuickAccess();

}


if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initBAModuleV4
  );

} else {

  initBAModuleV4();

}

/* =========================================================
   LEGACY DOCUMENT DISPLAY NAME
========================================================= */

function getBADisplayTitle(jenis, judul) {

  const oldNames = {

    material: "BA Material",

    keterangan: "BA Keterangan",

    opname: "BA Opname",

    form_opname: "Form Opname",

    form_retensi: "Form Retensi Opname",

    form_infra: "Form Infra"

  };


  const title =
    String(judul || "").trim();


  if (

    !title ||

    title.toLowerCase() ===
      String(oldNames[jenis] || "").toLowerCase()

  ) {

    return getNamaJenisBA(jenis);

  }


  /* PERTAHANKAN JUDUL KHUSUS */

  return title;

}

/* =========================================================
   TOPBAR PROFILE DROPDOWN
========================================================= */

function closeTopbarProfile() {

  const button =
    document.getElementById("topbarProfileButton");

  const dropdown =
    document.getElementById("topbarProfileDropdown");

  if (dropdown) {

    dropdown.hidden = true;

  }

  button?.setAttribute("aria-expanded", "false");

}


function initTopbarProfile() {

  const button =
    document.getElementById("topbarProfileButton");

  const dropdown =
    document.getElementById("topbarProfileDropdown");

  if (!button || !dropdown) return;

  if (button.dataset.profileReady === "true") return;

  button.dataset.profileReady = "true";


  /* OPEN / CLOSE DROPDOWN */

  button.addEventListener("click", function() {

    dropdown.hidden = !dropdown.hidden;

    button.setAttribute(
      "aria-expanded",
      String(!dropdown.hidden)
    );

  });


  /* CLOSE WHEN CLICK OUTSIDE */

  document.addEventListener("click", function(e) {

    if (

      !button.contains(e.target) &&

      !dropdown.contains(e.target)

    ) {

      closeTopbarProfile();

    }

  });


  /* CLOSE WITH ESCAPE */

  document.addEventListener("keydown", function(e) {

    if (e.key === "Escape" && !dropdown.hidden) {

      closeTopbarProfile();

      button.focus();

    }

  });

}


if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initTopbarProfile
  );

} else {

  initTopbarProfile();

}

/* =========================================================
   CONTEXTUAL TOPBAR - SMART ACTION SYSTEM
========================================================= */

function initContextualTopbar() {

  const topbar =
    document.querySelector("#mainPage .topbar");

  const left =
    topbar?.querySelector(".topbar-left");

  const actions =
    topbar?.querySelector(".topbar-ba-actions");

  const status =
    document.getElementById("draftStatus");

  const baPage =
    document.getElementById("page-buatBA");


  if (!topbar || !left || !actions || !baPage) return;

  if (topbar.dataset.contextReady === "true") return;

  topbar.dataset.contextReady = "true";


  /* =====================================================
     CREATE DOCUMENT CONTEXT
  ===================================================== */

  const context =
    document.createElement("div");

  context.className = "topbar-document-context";

  context.innerHTML = `

    <strong id="topbarDocumentTitle">
      Berita Acara
    </strong>

  `;


  /* PINDAHKAN STATUS DI BAWAH JUDUL */

  if (status) {

    context.appendChild(status);

  }

  left.appendChild(context);


  /* =====================================================
     COMPACT RESET BUTTON
  ===================================================== */

  const resetButton = actions.querySelector(

    '.topbar-reset-btn, [onclick*="refreshFormBA"]'

  );


  if (resetButton) {

    resetButton.classList.add("topbar-compact-reset");

    resetButton.title = "Reset Form";

    resetButton.setAttribute("aria-label", "Reset Form");

    resetButton.innerHTML = `

      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           stroke-linecap="round"
           stroke-linejoin="round">

        <path d="M3 12a9 9 0 1 1 3 7"/>

        <path d="M3 5v7h7"/>

      </svg>

    `;

  }


  /* =====================================================
     COMPACT SAVE DRAFT
  ===================================================== */

  const draftButton = actions.querySelector(

    '.topbar-save-btn, [onclick*="saveDraft"]'

  );


  if (draftButton) {

    draftButton.title = "Simpan Draft";

    draftButton.setAttribute("aria-label", "Simpan Draft");

    draftButton.innerHTML = `

      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           stroke-linecap="round"
           stroke-linejoin="round">

        <path d="M5 3h12l4 4v14H3V3z"/>

        <path d="M7 3v7h10V3"/>

        <path d="M7 21v-7h10v7"/>

      </svg>

      <span>Draft</span>

    `;

  }


  /* =====================================================
     SYNC TOPBAR BY ACTIVE PAGE
  ===================================================== */

  function syncContextualTopbar() {

    const isBA =
      baPage.classList.contains("active");


    topbar.classList.toggle(
      "is-ba-context",
      isBA
    );


    context.hidden = !isBA;

    actions.hidden = !isBA;


    if (isBA) {

      const jenis =

        document.getElementById("jenisSelect")?.value ||

        document.getElementById("jenis")?.value;


      const title =
        document.getElementById("topbarDocumentTitle");


      if (title) {

        const nama =
          getNamaJenisBA(jenis);

        title.textContent = nama;

        title.title = nama;

      }

    }

  }


  /* MONITOR PAGE NAVIGATION */

  const observer = new MutationObserver(
    syncContextualTopbar
  );

  observer.observe(baPage, {

    attributes: true,

    attributeFilter: ["class"]

  });


  /* MONITOR DOCUMENT TYPE */

  document.getElementById("jenisSelect")
    ?.addEventListener(
      "change",
      syncContextualTopbar
    );


  document.addEventListener(
    "ba:jenis-changed",
    syncContextualTopbar
  );


  syncContextualTopbar();

}


/* INITIALIZATION */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initContextualTopbar
  );

} else {

  initContextualTopbar();

}

/* =====================================================
   SUPPORT & FEEDBACK
===================================================== */

async function prepareSupportFeedback(event) {

  event.preventDefault();

  const user = getCurrentBAUser();

  const category =
    document.getElementById("supportCategory").value;

  const subject =
    document.getElementById("supportSubject").value.trim();

  const message =
    document.getElementById("supportMessage").value.trim();

  const status =
    document.getElementById("supportStatus");

  const report =
    document.getElementById("supportReport");

  if (!category || !subject || !message) {
    status.textContent = "Lengkapi seluruh data laporan.";
    return;
  }

  const text = [
    "LAPORAN BA GENERATOR",
    "",
    "Tanggal: " + new Date().toLocaleString("id-ID"),
    "Username: " + user.username,
    "Departemen: " + user.department,
    "Kategori: " + category,
    "Judul: " + subject,
    "",
    "Deskripsi:",
    message
  ].join("\n");

  report.value = text;
  report.hidden = false;

  try {

    await navigator.clipboard.writeText(text);

    status.textContent =
      "Laporan berhasil disalin. Silakan teruskan kepada administrator.";

  } catch (error) {

    report.focus();
    report.select();

    status.textContent =
      "Laporan siap. Silakan salin teks secara manual.";

  }

}

/* =====================================================
   BA LEMBUR — DURASI ENGINE
===================================================== */

function getLemburTiming() {

  const mulai =
    document.getElementById("lemburJamMulai").value;

  const selesai =
    document.getElementById("lemburJamSelesai").value;

  if (!mulai || !selesai) return null;

  const [jamMulai, menitMulai] =
    mulai.split(":").map(Number);

  const [jamSelesai, menitSelesai] =
    selesai.split(":").map(Number);

  const totalMulai =
    (jamMulai * 60) + menitMulai;

  let totalSelesai =
    (jamSelesai * 60) + menitSelesai;

  const lewatTengahMalam =
    totalSelesai < totalMulai;

  if (lewatTengahMalam) {
    totalSelesai += 1440;
  }

  const totalMenit =
    totalSelesai - totalMulai;

  const jam =
    Math.floor(totalMenit / 60);

  const menit =
    totalMenit % 60;

  const durasi =
    jam + " Jam" +
    (menit > 0 ? " " + menit + " Menit" : "");

  return {
    totalMenit,
    durasi,
    lewatTengahMalam
  };

}


function updateLemburDurasi() {

  const output =
    document.getElementById("lemburDurasi");

  const info =
    document.getElementById("lemburDurasiInfo");

  const timing = getLemburTiming();

  if (!timing) {

    output.value = "0 Jam";

    info.textContent =
      "Durasi dihitung otomatis.";

    return;

  }

  output.value = timing.durasi;

  info.textContent =
    timing.lewatTengahMalam
      ? "Jam selesai berada pada hari berikutnya."
      : "Durasi dihitung otomatis.";

}

/* =====================================================
   BA LEMBUR — PERSONEL ENGINE
===================================================== */

function getLemburPersonel() {

  return Array.from(
    document.querySelectorAll(
      "#lemburPersonelTable tbody tr"
    )
  ).map(row => ({

    nama:
      row.querySelector(
        ".lembur-personel-nama"
      ).value.trim(),

    jabatan:
      row.querySelector(
        ".lembur-personel-jabatan"
      ).value.trim()

  }));

}


function updateLemburPersonel() {

  const rows = document.querySelectorAll(
    "#lemburPersonelTable tbody tr"
  );

  rows.forEach((row, index) => {

    row.cells[0].textContent = index + 1;

    const button = row.querySelector("button");

    button.disabled = rows.length <= 1;

    button.onclick = function () {

      if (
        document.querySelectorAll(
          "#lemburPersonelTable tbody tr"
        ).length <= 1
      ) return;

      row.remove();

      updateLemburPersonel();

    };

  });

  const jumlah = getLemburPersonel()
    .filter(personel =>
      personel.nama && personel.jabatan
    ).length;

  document.getElementById(
    "lemburJumlahPersonel"
  ).textContent = jumlah + " Orang";

}


function tambahPersonelLembur() {

  const tbody = document.querySelector(
    "#lemburPersonelTable tbody"
  );

  if (!tbody) return;

  tbody.insertAdjacentHTML("beforeend", `

    <tr>

      <td></td>

      <td>
        <input type="text"
               class="form-control lembur-personel-nama"
               placeholder="Nama personel">
      </td>

      <td>
        <input type="text"
               class="form-control lembur-personel-jabatan"
               placeholder="Jabatan">
      </td>

      <td>
        <button type="button"
                class="btn btn-sm btn-danger">
          ×
        </button>
      </td>

    </tr>

  `);

  updateLemburPersonel();

}

/* =====================================================
   BA LEMBUR — FOTO ENGINE
===================================================== */

const lemburFotoData = {
  mulai: null,
  selesai: null
};


const lemburFotoIds = {

  mulai: {

    input: "lemburFotoMulai",
    preview: "lemburPreviewMulai",
    placeholder: "lemburPlaceholderMulai"

  },

  selesai: {

    input: "lemburFotoSelesai",
    preview: "lemburPreviewSelesai",
    placeholder: "lemburPlaceholderSelesai"

  }

};


function renderLemburFoto(jenis) {

  const ids = lemburFotoIds[jenis];

  if (!ids) return;

  const preview =
    document.getElementById(ids.preview);

  const placeholder =
    document.getElementById(ids.placeholder);

  const data = lemburFotoData[jenis];

  if (data) {

    preview.src = data;
    preview.hidden = false;
    placeholder.hidden = true;

  } else {

    preview.removeAttribute("src");
    preview.hidden = true;
    placeholder.hidden = false;

  }

}


function handleLemburFoto(jenis, input) {

  if (!lemburFotoIds[jenis]) return;

  const file = input.files[0];

  lemburFotoData[jenis] = null;

  renderLemburFoto(jenis);

  if (!file) return;

  const allowedTypes = [

    "image/jpeg",
    "image/png",
    "image/webp"

  ];

  if (!allowedTypes.includes(file.type)) {

    input.value = "";

    showToast(
      "Gunakan foto JPG, PNG, atau WebP.",
      "warning"
    );

    return;

  }

  if (file.size > 8 * 1024 * 1024) {

    input.value = "";

    showToast(
      "Ukuran foto maksimal 8 MB.",
      "warning"
    );

    return;

  }

  const reader = new FileReader();

  reader.onload = function () {

    if (input.files[0] !== file) return;

    lemburFotoData[jenis] = reader.result;

    renderLemburFoto(jenis);

  };

  reader.onerror = function () {

    if (input.files[0] !== file) return;

    input.value = "";

    lemburFotoData[jenis] = null;

    renderLemburFoto(jenis);

    showToast(
      "Foto gagal dibaca.",
      "danger"
    );

  };

  reader.readAsDataURL(file);

}


function hapusLemburFoto(jenis) {

  const ids = lemburFotoIds[jenis];

  if (!ids) return;

  document.getElementById(ids.input).value = "";

  lemburFotoData[jenis] = null;

  renderLemburFoto(jenis);

}

/* =====================================================
   BA LEMBUR — UI SYNCHRONIZATION
===================================================== */

function syncLemburUI() {

  const jenis =
    document.getElementById("jenis")?.value;

  const isLembur = jenis === "lembur";

  const standardLampiranIds = [

    "standardLampiranTitle",
    "dropArea",
    "previewLampiran"

  ];

  standardLampiranIds.forEach(id => {

    const element = document.getElementById(id);

    if (element) {

      element.style.display =
        isLembur ? "none" : "";

    }

  });

  const lemburLampiran =
    document.getElementById("lemburLampiranBox");

  if (lemburLampiran) {

    lemburLampiran.style.display =
      isLembur ? "block" : "none";

  }

  const useTtd4 =
    document.getElementById("useTtd4");

  const switchTtd4 =
    useTtd4?.closest(".form-check");

  if (switchTtd4) {

    switchTtd4.style.display =
      isLembur ? "none" : "";

  }

  if (isLembur && useTtd4) {

    useTtd4.checked = false;

    toggleTtd4();

  }

}

/* =====================================================
   BA LEMBUR — INITIALIZATION
===================================================== */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const jamMulai =
      document.getElementById("lemburJamMulai");

    const jamSelesai =
      document.getElementById("lemburJamSelesai");

    const btnTambah =
      document.getElementById(
        "btnTambahPersonelLembur"
      );

    const table =
      document.getElementById(
        "lemburPersonelTable"
      );

    if (
      !jamMulai ||
      !jamSelesai ||
      !btnTambah ||
      !table
    ) return;

    jamMulai.addEventListener(
      "input",
      updateLemburDurasi
    );

    jamSelesai.addEventListener(
      "input",
      updateLemburDurasi
    );

    btnTambah.disabled = false;

    btnTambah.addEventListener(
      "click",
      tambahPersonelLembur
    );

    table.addEventListener(
      "input",
      updateLemburPersonel
    );

    updateLemburPersonel();

    updateLemburDurasi();

    syncLemburUI();

  }
);

/* =====================================================
   BA LEMBUR — FORM VALIDATION
===================================================== */

function validateLemburDetails() {

  const requiredFields = [

    ["lemburProject", "Project"],
    ["lemburBlok", "Blok / Pekerjaan"],
    ["lemburTanggal", "Tanggal lembur"],
    ["lemburJamMulai", "Jam mulai"],
    ["lemburJamSelesai", "Jam selesai"],
    ["lemburKeperluan", "Keperluan lembur"]

  ];

  for (const [id, label] of requiredFields) {

    const value =
      document.getElementById(id).value.trim();

    if (!value) {

      showToast(
        label + " wajib diisi.",
        "warning"
      );

      return false;

    }

  }

  const timing = getLemburTiming();

  if (!timing || timing.totalMenit <= 0) {

    showToast(
      "Durasi lembur harus lebih dari 0 menit.",
      "warning"
    );

    return false;

  }

  const personel = getLemburPersonel();

  if (
    !personel.length ||
    personel.some(p => !p.nama || !p.jabatan)
  ) {

    showToast(
      "Lengkapi nama dan jabatan seluruh personel.",
      "warning"
    );

    return false;

  }

  return true;

}


function validateLemburPihak() {

  for (const id of ["nama1", "nama2", "nama3"]) {

    if (!document.getElementById(id)?.value) {

      showToast(
        "Lengkapi tiga pihak penandatangan.",
        "warning"
      );

      return false;

    }

  }

  return true;

}


function validateLemburFoto() {

  if (
    !lemburFotoData.mulai ||
    !lemburFotoData.selesai
  ) {

    showToast(
      "Foto mulai dan foto selesai wajib diisi.",
      "warning"
    );

    return false;

  }

  return true;

}

/* =========================================================
   BA LEMBUR - GENERATOR DOKUMEN
========================================================= */

function escapeLemburHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]
  );
}

function generateLemburBA() {

  const output = document.getElementById("output");

  if (!output) return;

  if (lemburFotoSistemLoading) {

  alert("Tunggu hingga lampiran selesai dibaca.");

  return;

}

  /* VALIDASI */

  if (!validateLemburDetails()) return;
  if (!validateLemburPihak()) return;
  if (!validateLemburFoto()) return;

  const esc = escapeLemburHtml;

  /* DATA PELAKSANAAN */

  const project = esc(getValue("lemburProject"));
  const blok = esc(getValue("lemburBlok"));

  const tanggalInput = getValue("lemburTanggal");

  const mulai = getValue("lemburJamMulai")
    .replace(":", ".");

  const selesai = getValue("lemburJamSelesai")
    .replace(":", ".");

  const keperluan = esc(
    getValue("lemburKeperluan")
  ).replace(/\n/g, "<br>");

  const timing = getLemburTiming();

  const personel = getLemburPersonel();

  const jumlah = personel.length;

  /* FORMAT TANGGAL */

  const formatTanggal = date =>
    date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  const tanggalMulai = new Date(
    tanggalInput + "T00:00:00"
  );

  const tanggalSelesai = new Date(tanggalMulai);

  if (timing.lewatTengahMalam) {

    tanggalSelesai.setDate(
      tanggalSelesai.getDate() + 1
    );

  }

  const tanggal = formatTanggal(tanggalMulai);

  /* NOMOR SEMENTARA */

  const nomor = `Nomor : ${getNomorBAProject()}`;

  /* KOP SURAT EXISTING */

  const kop = `

    <div class="kop">

      <div class="kop-left">
        <img src="Asset/kop.png">
      </div>

      <div class="kop-right">

        <div class="kop-title">
          RAJA SUKSES PROPERTINDO
        </div>

        <div>Jl. Trusmi Kulon No. 148</div>

        <div>
          Telp. (0231) 321416 Plered - Cirebon
        </div>

      </div>

    </div>

    <div class="kop-line"></div>

  `;

  /* FOOTER EXISTING */

  const footer = `

    <div class="surat-footer">
      <img src="Asset/fot.jpeg">
    </div>

  `;

  /* DAFTAR PERSONEL */

  const personelHTML = personel.map(
    (orang, index) => `

      <tr>
        <td>${index + 1}</td>
        <td>${esc(orang.nama)}</td>
        <td>${esc(orang.jabatan)}</td>
      </tr>

    `
  ).join("");

  /* TANDA TANGAN */

  const pihakHTML = [
    "DIBUAT",
    "DIKETAHUI",
    "DISETUJUI"
  ].map((label, index) => {

    const nomorPihak = index + 1;

    const selected = getValue(
      "nama" + nomorPihak
    );

    const pihak = dataOrang[selected] || {};

    return renderTtdBox(

      label,

      img("ttd" + nomorPihak),

      "",

      esc(pihak.nama || ""),

      esc(pihak.jabatan || "")

    );

  }).join("");

  /* =====================================================
     HALAMAN 1 - BERITA ACARA
  ===================================================== */

  const halaman1 = `

    <div class="page ba-lembur-page"
         id="pageSurat">

      ${kop}

      <h4 class="title-ba">
        BERITA ACARA LEMBUR PEKERJAAN
      </h4>

      <p class="nomor-ba">${nomor}</p>

      <div class="lembur-document">

        <p class="lembur-paragraph">

          Pada tanggal ${tanggal}, telah dilaksanakan
          pekerjaan lembur pada Project
          <strong>${project}</strong> dengan rincian
          pelaksanaan sebagai berikut:

        </p>

        <h5>Rincian Pelaksanaan Lembur</h5>

        <div class="lembur-detail-grid">

          <div>

            <div class="lembur-detail-row">
              <span>Project</span>
              <span>:</span>
              <span>${project}</span>
            </div>

            <div class="lembur-detail-row">
              <span>Blok / Pekerjaan</span>
              <span>:</span>
              <span>${blok}</span>
            </div>

            <div class="lembur-detail-row">
              <span>Tanggal</span>
              <span>:</span>
              <span>${tanggal}</span>
            </div>

            <div class="lembur-detail-row">
              <span>Personel</span>
              <span>:</span>
              <span>${jumlah} Orang</span>
            </div>

          </div>

          <div>

            <div class="lembur-detail-row">
              <span>Jam Mulai</span>
              <span>:</span>
              <span>${mulai} WIB</span>
            </div>

            <div class="lembur-detail-row">
              <span>Jam Selesai</span>
              <span>:</span>
              <span>
                ${selesai} WIB
                ${timing.lewatTengahMalam
                  ? "(" + formatTanggal(tanggalSelesai) + ")"
                  : ""}
              </span>
            </div>

            <div class="lembur-detail-row">
              <span>Durasi</span>
              <span>:</span>
              <span>${esc(timing.durasi)}</span>
            </div>

          </div>

        </div>

        <h5>Daftar Personel Lembur</h5>

        <table class="lembur-personel-preview">

          <thead>
            <tr>
              <th>No.</th>
              <th>Nama</th>
              <th>Jabatan</th>
            </tr>
          </thead>

          <tbody>
            ${personelHTML}
          </tbody>

        </table>

        <h5>Keperluan Lembur</h5>

        <p class="lembur-paragraph">
          ${keperluan}
        </p>

        <p class="lembur-paragraph lembur-penutup">

          Demikian Berita Acara ini dibuat sebagai
          dokumentasi pelaksanaan pekerjaan lembur
          dan untuk dipergunakan sebagaimana mestinya.

        </p>

        <div class="ttd-container ttd-3">
          ${pihakHTML}
        </div>

      </div>

      ${footer}

    </div>

  `;

  /* =====================================================
     HALAMAN 2 - LAMPIRAN
  ===================================================== */

  const halaman2 = `

    <div class="page ba-lembur-page ba-lembur-lampiran">

      ${kop}

      <h4 class="title-ba">
        LAMPIRAN DOKUMENTASI LEMBUR
      </h4>

      <p class="nomor-ba">
        ${project} - ${blok}
      </p>

      <div class="lembur-photo-grid">

        <figure class="lembur-photo-item">

          <img
            src="${esc(lemburFotoData.mulai)}"
            alt="Foto mulai lembur"
          >

          <figcaption>

            <strong>Foto Mulai Lembur</strong>

            <span>${tanggal} | ${mulai} WIB</span>

          </figcaption>

        </figure>

        <figure class="lembur-photo-item">

          <img
            src="${esc(lemburFotoData.selesai)}"
            alt="Foto selesai lembur"
          >

          <figcaption>

            <strong>Foto Selesai Lembur</strong>

            <span>
              ${formatTanggal(tanggalSelesai)}
              | ${selesai} WIB
            </span>

          </figcaption>

        </figure>

      </div>

    </div>

  `;

  /* RENDER PREVIEW */

  /* =========================================================
   HALAMAN 3 DST - LAMPIRAN PENDUKUNG
========================================================= */

const halamanSistem = buildLemburSistemPages(
  kop,
  project,
  blok
);


/* RENDER SELURUH HALAMAN */

output.innerHTML =
  halaman1 +
  halaman2 +
  halamanSistem;

  const dokumen = output.querySelector(
    ".lembur-document"
  );

  if (
    dokumen.scrollHeight >
    dokumen.clientHeight + 2
  ) {

    output.innerHTML = "";

    alert(
      "Isi BA Lembur melebihi kapasitas satu halaman. " +
      "Ringkas keperluan atau daftar personel."
    );

    return;

  }

  requestAnimationFrame(() => {

    applyPreviewZoom();

  });

  scrollToPreview();

}

/* =========================================================
   BA LEMBUR - LAMPIRAN PENDUKUNG
========================================================= */

let lemburFotoSistem = [];

let lemburFotoSistemLoading = false;


/* BACA FILE GAMBAR */

function readLemburSistemFile(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);

    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(file);

  });

}


/* TAMBAH LAMPIRAN */

async function addLemburFotoSistem(input) {

  if (lemburFotoSistemLoading) return;

  const files = Array.from(input.files || []);

  if (!files.length) return;

  lemburFotoSistemLoading = true;

  input.disabled = true;

  try {

    for (const file of files) {

      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
      ];

      if (!allowedTypes.includes(file.type)) {

        alert("Format gambar tidak didukung: " + file.name);

        continue;

      }

      if (file.size > 10 * 1024 * 1024) {

        alert("Ukuran gambar melebihi 10 MB: " + file.name);

        continue;

      }

      const src = await readLemburSistemFile(file);

      const ukuran = await getLemburImageSize(src);

      lemburFotoSistem.push({

        nama: file.name,

        src: src,

        width: ukuran.width,

        height: ukuran.height

      });

    }

  } catch (error) {

    console.error(error);

    alert("Gagal membaca salah satu lampiran.");

  } finally {

    input.value = "";

    input.disabled = false;

    lemburFotoSistemLoading = false;

    renderLemburFotoSistem();

  }

}


/* PREVIEW LAMPIRAN */

function renderLemburFotoSistem() {

  const preview = document.getElementById(
    "lemburSistemPreview"
  );

  const count = document.getElementById(
    "lemburSistemCount"
  );

  if (!preview) return;

  const esc = escapeLemburHtml;

  preview.innerHTML = lemburFotoSistem.map(
    (foto, index) => `

      <div class="lembur-sistem-card">

        <div class="lembur-sistem-img">

          <img
            src="${esc(foto.src)}"
            alt="Lampiran ${index + 1}"
          >

          <button
            type="button"
            class="lembur-sistem-delete"
            onclick="removeLemburFotoSistem(${index})"
            title="Hapus lampiran"
            aria-label="Hapus lampiran ${index + 1}"
          >
            ×
          </button>

        </div>

        <div class="lembur-sistem-info">

          <strong>Lampiran ${index + 1}</strong>

          <small>${esc(foto.nama)}</small>

        </div>

      </div>

    `
  ).join("");

  if (count) {

    count.textContent =
      lemburFotoSistem.length + " lampiran ditambahkan";

  }

}


/* HAPUS LAMPIRAN */

function removeLemburFotoSistem(index) {

  lemburFotoSistem.splice(index, 1);

  renderLemburFotoSistem();

}


/* RESET LAMPIRAN */

function resetLemburFotoSistem() {

  lemburFotoSistem = [];

  const input = document.getElementById(
    "lemburSistemFile"
  );

  if (input) {

    input.value = "";

  }

  renderLemburFotoSistem();

}

/* =========================================================
   DETEKSI DIMENSI GAMBAR LAMPIRAN LEMBUR
========================================================= */

function getLemburImageSize(src) {

  return new Promise((resolve, reject) => {

    const image = new Image();

    image.onload = () => {

      resolve({

        width: image.naturalWidth,

        height: image.naturalHeight

      });

    };

    image.onerror = () => reject(
      new Error("Gambar tidak dapat dibaca.")
    );

    image.src = src;

  });

}

/* =========================================================
   BA LEMBUR - ADAPTIVE PHOTO PAGINATION
========================================================= */

function buildLemburSistemPages(kop, project, blok) {

  if (!lemburFotoSistem.length) return "";

  const esc = escapeLemburHtml;

  const maxWidth = 180;

  const maxHeight = 198;

  const gap = 5;

  const captionHeight = 8;

  const rows = [];

  let currentRow = [];

  let currentWidth = 0;


  /* HITUNG UKURAN SETIAP GAMBAR */

  lemburFotoSistem.forEach((foto, index) => {

    const w = Number(foto.width) || 1200;

    const h = Number(foto.height) || 800;

    const portrait = h > w;

    const limitWidth = portrait ? 88 : 180;

    const limitHeight = portrait ? 170 : 88;

    const scale = Math.min(

      25.4 / 96,

      limitWidth / w,

      limitHeight / h

    );

    const width = w * scale;

    const height = h * scale;


    /* PINDAH BARIS JIKA LEBAR TIDAK CUKUP */

    const neededWidth = currentRow.length
      ? currentWidth + gap + width
      : width;

    if (
      currentRow.length &&
      neededWidth > maxWidth
    ) {

      rows.push(currentRow);

      currentRow = [];

      currentWidth = 0;

    }

    currentWidth +=
      (currentRow.length ? gap : 0) + width;

    currentRow.push({

      ...foto,

      index,

      printWidth: width,

      printHeight: height

    });

  });

  if (currentRow.length) {

    rows.push(currentRow);

  }


  /* BAGI BARIS KE DALAM HALAMAN */

  const pages = [];

  let currentPage = [];

  let usedHeight = 0;

  rows.forEach(row => {

    const rowHeight = Math.max(
      ...row.map(item => item.printHeight)
    ) + captionHeight;

    const neededHeight = currentPage.length
      ? usedHeight + gap + rowHeight
      : rowHeight;

    if (
      currentPage.length &&
      neededHeight > maxHeight
    ) {

      pages.push(currentPage);

      currentPage = [];

      usedHeight = 0;

    }

    usedHeight +=
      (currentPage.length ? gap : 0) + rowHeight;

    currentPage.push(row);

  });

  if (currentPage.length) {

    pages.push(currentPage);

  }


  /* RENDER HALAMAN */

  return pages.map(page => `

    <div class="page ba-lembur-page ba-lembur-lampiran ba-lembur-sistem">

      ${kop}

      <h4 class="title-ba">
        LAMPIRAN PENDUKUNG
      </h4>

      <p class="nomor-ba">
        ${project} - ${blok}
      </p>

      <div class="lembur-sistem-adaptif">

        ${page.map(row => `

          <div class="lembur-adaptive-row">

            ${row.map(foto => `

              <figure
                class="lembur-adaptive-item"
                style="
                  --foto-width: ${foto.printWidth}mm;
                  --foto-height: ${foto.printHeight}mm;
                "
              >

                <img
                  src="${esc(foto.src)}"
                  alt="Lampiran ${foto.index + 1}"
                >

                <figcaption>

                  Lampiran Pendukung
                  ${foto.index + 1}

                </figcaption>

              </figure>

            `).join("")}

          </div>

        `).join("")}

      </div>

    </div>

  `).join("");

}

/* =========================================================
   LAMPIRAN DOKUMENTASI - PHOTO MANAGER
========================================================= */

let lampiranPhotos = [];

let lampiranUploadLoading = false;

let lampiranUploadVersion = 0;

let lampiranDragIndex = -1;


/* BACA GAMBAR DAN DIMENSI ASLI */

function readLampiranPhoto(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => {

      const image = new Image();

      image.onload = () => {

        resolve({

          nama: file.name,

          src: reader.result,

          width: image.naturalWidth,

          height: image.naturalHeight

        });

      };

      image.onerror = () => reject(
        new Error("Gambar tidak dapat dibaca.")
      );

      image.src = reader.result;

    };

    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(file);

  });

}


/* STATUS UPLOAD */

function setLampiranStatus(message) {

  const status = document.getElementById(
    "lampiranStatus"
  );

  if (status) {

    status.textContent = message;

  }

}


/* TAMBAH FOTO */

/* =========================================================
   PDF READER LAMPIRAN
========================================================= */

let lampiranPdfReaderPromise = null;

function loadLampiranPdfReader() {

  if (!lampiranPdfReaderPromise) {

    lampiranPdfReaderPromise = import(
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs"
    ).then(pdfjs => {

      pdfjs.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";

      return pdfjs;

    }).catch(error => {

      lampiranPdfReaderPromise = null;
      throw error;

    });
  }

  return lampiranPdfReaderPromise;
}


/* BACA SELURUH HALAMAN PDF */

async function readLampiranPDF(file, version) {

  const pdfjs = await loadLampiranPdfReader();

  const buffer = await file.arrayBuffer();

  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(buffer),
    isEvalSupported: false
  });

  const results = [];

  try {

    const pdf = await loadingTask.promise;

    for (let i = 1; i <= pdf.numPages; i++) {

      if (version !== lampiranUploadVersion) {
        return [];
      }

      const page = await pdf.getPage(i);

      const baseViewport = page.getViewport({
        scale: 1
      });

      const scale = Math.min(
        2.5,
        2200 / Math.max(
          baseViewport.width,
          baseViewport.height
        )
      );

      const viewport = page.getViewport({
        scale
      });

      const canvas = document.createElement("canvas");

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      try {

        const context = canvas.getContext("2d");

        await page.render({
          canvasContext: context,
          viewport: viewport
        }).promise;

        results.push({

          nama: `${file.name} - Halaman ${i}`,

          src: canvas.toDataURL("image/png"),

          width: canvas.width,

          height: canvas.height,

          tipe: "pdf",

          halaman: i

        });

      } finally {

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;

      }
    }

    return results;

  } finally {

    await loadingTask.destroy();

  }
}


/* =========================================================
   TAMBAH GAMBAR DAN PDF
========================================================= */

async function addLampiranFiles(files) {

  if (lampiranUploadLoading) return;

  const selectedFiles = Array.from(files || []);

  if (!selectedFiles.length) return;

  const version = ++lampiranUploadVersion;

  const choose = document.getElementById(
    "btnLampiranChoose"
  );

  lampiranUploadLoading = true;

  invalidateLampiranDocument();

  if (choose) choose.disabled = true;

  let berhasil = 0;
  let gagal = 0;

  try {

    for (const file of selectedFiles) {

      if (version !== lampiranUploadVersion) return;

      const isPDF =
        file.type === "application/pdf" ||
        /\.pdf$/i.test(file.name);

      const isImage =
        file.type.startsWith("image/") ||
        /\.(jpg|jpeg|png|webp|gif|bmp|avif|heic|heif|tiff?)$/i.test(
          file.name
        );

      const maxSize = isPDF
        ? 25 * 1024 * 1024
        : 10 * 1024 * 1024;

      if ((!isPDF && !isImage) || file.size > maxSize) {

        gagal++;
        continue;

      }

      setLampiranStatus(
        `Memproses ${file.name}...`
      );

      try {

        if (isPDF) {

          const pages = await readLampiranPDF(
            file,
            version
          );

          if (version !== lampiranUploadVersion) return;

          lampiranPhotos.push(...pages);

          berhasil += pages.length;

        } else {

          const photo = await readLampiranPhoto(file);

          if (version !== lampiranUploadVersion) return;

          lampiranPhotos.push({
            ...photo,
            tipe: "gambar"
          });

          berhasil++;

        }

      } catch (error) {

        console.error("Upload lampiran:", error);

        gagal++;

      }
    }

  } finally {

    if (version === lampiranUploadVersion) {

      lampiranUploadLoading = false;

      if (choose) choose.disabled = false;

      renderLampiranPhotos();

      setLampiranStatus(

        `${berhasil} item lampiran ditambahkan.` +

        (
          gagal
            ? ` ${gagal} file gagal dibaca atau tidak sesuai format/ukuran.`
            : ""
        )

      );
    }
  }
}


/* RENDER PREVIEW FOTO */

function renderLampiranPhotos() {

  invalidateLampiranDocument();

  const list = document.getElementById(
    "lampiranPhotoList"
  );

  const count = document.getElementById(
    "lampiranPhotoCount"
  );

  if (!list || !count) return;

  list.innerHTML = "";

 count.textContent = `${lampiranPhotos.length} Lampiran`;


  lampiranPhotos.forEach((photo, index) => {

    const card = document.createElement("div");

    card.className = "ld-photo-card";

    card.draggable = true;

    card.innerHTML = `

      <div class="ld-photo-image">

        <img alt="Dokumentasi">

        <button
          type="button"
          class="ld-photo-delete"
          aria-label="Hapus foto"
          title="Hapus foto"
        >
          ×
        </button>

      </div>

      <div class="ld-photo-info">

        <strong>
          ${photo.tipe === "pdf"
            ? "PDF - Halaman " + photo.halaman
            : "Foto " + (index + 1)}
        </strong>

        <small></small>

      </div>

      <div class="ld-photo-order">

        <button
          type="button"
          class="ld-order-prev"
          title="Pindahkan ke kiri"
          aria-label="Pindahkan foto ke kiri"
        >
          ←
        </button>

        <button
          type="button"
          class="ld-order-next"
          title="Pindahkan ke kanan"
          aria-label="Pindahkan foto ke kanan"
        >
          →
        </button>

      </div>

    `;


    card.querySelector("img").src = photo.src;

    card.querySelector("small").textContent = photo.nama;


    /* HAPUS FOTO */

    card.querySelector(".ld-photo-delete")
      .addEventListener("click", () => {

        lampiranPhotos.splice(index, 1);

        renderLampiranPhotos();

      });


    /* PINDAH URUTAN */

    const prev = card.querySelector(".ld-order-prev");

    const next = card.querySelector(".ld-order-next");

    prev.disabled = index === 0;

    next.disabled = index === lampiranPhotos.length - 1;

    prev.addEventListener("click", () => {

      moveLampiranPhoto(index, index - 1);

    });

    next.addEventListener("click", () => {

      moveLampiranPhoto(index, index + 1);

    });


    /* DRAG AND DROP URUTAN FOTO */

    card.addEventListener("dragstart", event => {

      lampiranDragIndex = index;

      card.classList.add("ld-dragging");

      event.dataTransfer.effectAllowed = "move";

      event.dataTransfer.setData(
        "text/plain",
        String(index)
      );

    });

    card.addEventListener("dragover", event => {

      if (lampiranDragIndex < 0) return;

      event.preventDefault();

      card.classList.add("ld-drag-target");

    });

    card.addEventListener("dragleave", () => {

      card.classList.remove("ld-drag-target");

    });

    card.addEventListener("drop", event => {

      event.preventDefault();

      event.stopPropagation();

      const from = lampiranDragIndex;

      lampiranDragIndex = -1;

      moveLampiranPhoto(from, index);

    });

    card.addEventListener("dragend", () => {

      lampiranDragIndex = -1;

      document.querySelectorAll(
        "#lampiranPhotoList .ld-photo-card"
      ).forEach(item => {

        item.classList.remove(
          "ld-dragging",
          "ld-drag-target"
        );

      });

    });


    list.appendChild(card);

  });

}


/* PINDAH POSISI FOTO */

function moveLampiranPhoto(from, to) {

  if (
    from < 0 ||
    to < 0 ||
    from >= lampiranPhotos.length ||
    to >= lampiranPhotos.length
  ) return;

  const [photo] = lampiranPhotos.splice(from, 1);

  lampiranPhotos.splice(to, 0, photo);

  renderLampiranPhotos();

}


/* RESET FOTO */

function resetLampiranPhotos() {

  lampiranUploadVersion++;

  lampiranUploadLoading = false;

  lampiranPhotos = [];

  lampiranDragIndex = -1;

  const input = document.getElementById(
    "lampiranFileInput"
  );

  const choose = document.getElementById(
    "btnLampiranChoose"
  );

  if (input) input.value = "";

  if (choose) choose.disabled = false;

  setLampiranStatus("");

  renderLampiranPhotos();

}


/* =========================================================
   INITIALIZE DRAG & DROP UPLOAD
========================================================= */

function initLampiranUpload() {

  const dropzone = document.getElementById(
    "lampiranDropzone"
  );

  const input = document.getElementById(
    "lampiranFileInput"
  );

  const choose = document.getElementById(
    "btnLampiranChoose"
  );

  const form = document.getElementById(
    "lampiranForm"
  );

  if (!dropzone || !input || !choose || !form) return;

  if (dropzone.dataset.ready === "true") return;

  dropzone.dataset.ready = "true";


  /* KLIK PILIH FOTO */

  choose.addEventListener("click", () => {

    input.click();

  });

  input.addEventListener("change", async () => {

    await addLampiranFiles(input.files);

    input.value = "";

  });


  /* FILE DRAG OVER */

  dropzone.addEventListener("dragover", event => {

    event.preventDefault();

    event.dataTransfer.dropEffect = "copy";

    dropzone.classList.add("ld-drop-active");

  });


  /* FILE DRAG LEAVE */

  dropzone.addEventListener("dragleave", event => {

    if (!dropzone.contains(event.relatedTarget)) {

      dropzone.classList.remove("ld-drop-active");

    }

  });


  /* FILE DROP */

  dropzone.addEventListener("drop", event => {

    event.preventDefault();

    dropzone.classList.remove("ld-drop-active");

    if (!event.dataTransfer.files.length) return;

    if (lampiranUploadLoading) {

      setLampiranStatus("Tunggu proses upload selesai.");

      return;

    }

    addLampiranFiles(event.dataTransfer.files);

  });


  /* RESET FORM */

  form.addEventListener("reset", () => {

    resetLampiranPhotos();

  });


  renderLampiranPhotos();

}


/* JALANKAN INITIALIZATION */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initLampiranUpload
  );

} else {

  initLampiranUpload();

}

/* =========================================================
   LAMPIRAN DOKUMENTASI - DOCUMENT GENERATOR
========================================================= */

const LAMPIRAN_DOC_CSS = `

  .ld-doc-page {
    position: relative;
    box-sizing: border-box;
    width: 210mm;
    height: 297mm;
    padding: 12mm;
    background: #ffffff;
    color: #000000;
    font-family: "Times New Roman", serif;
    overflow: hidden;
  }

  .ld-doc-kop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 20mm;
    width: 100%;
  }

  .ld-doc-kop-logo {
    width: 48%;
  }

  .ld-doc-kop-logo img {
    width: auto;
    height: 20mm;
    max-width: 100%;
    object-fit: contain;
  }

  .ld-doc-kop-info {
    width: 48%;
    text-align: right;
    font-size: 10pt;
    line-height: 1.2;
  }

  .ld-doc-kop-company {
    font-size: 13pt;
    font-weight: bold;
    margin-bottom: 2px;
  }

  .ld-doc-kop-line {
    height: 2mm;
    border-top: 2px solid #000;
    border-bottom: 1px solid #000;
    margin: 1mm 0 3mm;
  }

  .ld-doc-title {
    text-align: center;
    font-size: 14pt;
    font-weight: bold;
    line-height: 1.2;
    text-decoration: underline;
    margin: 0 0 2mm;
  }

  .ld-doc-purpose {
    text-align: center;
    font-size: 12pt;
    line-height: 1.2;
    overflow-wrap: anywhere;
    margin: 0;
  }

  .ld-doc-content {
    position: absolute;
    top: 60mm;
    left: 12mm;
    right: 12mm;
    bottom: 24mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4mm;
  }

  .ld-doc-row {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 4mm;
    flex-shrink: 0;
  }

  .ld-doc-image {
    display: block;
    object-fit: contain;
    flex-shrink: 0;
  }

  .ld-doc-footer {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 210mm;
    height: 18mm;
  }

  .ld-doc-footer img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: fill;
  }

`;


/* PASANG STYLE DOKUMEN */

function initLampiranDocStyle() {

  if (document.getElementById("lampiranDocStyle")) return;

  const style = document.createElement("style");

  style.id = "lampiranDocStyle";
  style.textContent = LAMPIRAN_DOC_CSS;

  document.head.appendChild(style);

}


/* HITUNG UKURAN GAMBAR TANPA DISTORSI */

function fitLampiranImage(photo, maxWidth, maxHeight) {

  const scale = Math.min(
    maxWidth / photo.width,
    maxHeight / photo.height
  );

  return {

    photo: photo,

    width: photo.width * scale,

    height: photo.height * scale

  };

}


/* =========================================================
   SMART LAYOUT LAMPIRAN
========================================================= */

function buildLampiranLayout(photos) {

  const pages = [];

  let rows = [];
  let usedHeight = 0;

  const maxHeight = 210;
  const gap = 4;

  function finishPage() {

    if (!rows.length) return;

    pages.push(rows);

    rows = [];
    usedHeight = 0;

  }

  function addRow(images) {

    const rowHeight = Math.max(
      ...images.map(item => item.height)
    );

    const extraGap = rows.length ? gap : 0;

    if (
      rows.length &&
      usedHeight + extraGap + rowHeight > maxHeight
    ) {
      finishPage();
    }

    if (rows.length) usedHeight += gap;

    rows.push(images);
    usedHeight += rowHeight;

  }

  function canPair(photo) {

    if (!photo || photo.tipe === "pdf") return false;

    const ratio = photo.width / photo.height;

    return ratio >= 0.42 && ratio <= 1.12;

  }

  for (let i = 0; i < photos.length; i++) {

    const photo = photos[i];
    const next = photos[i + 1];

    const ratio = photo.width / photo.height;


    /* PDF MENDAPAT HALAMAN SENDIRI */

    if (photo.tipe === "pdf") {

      finishPage();

      addRow([
        fitLampiranImage(photo, 186, 210)
      ]);

      finishPage();

      continue;

    }


    /* DUA FOTO PORTRAIT BERDAMPINGAN */

    if (canPair(photo) && canPair(next)) {

      addRow([

        fitLampiranImage(photo, 91, 103),

        fitLampiranImage(next, 91, 103)

      ]);

      i++;

      continue;

    }


    /* FOTO TUNGGAL ATAU SCREENSHOT PANJANG */

    if (photos.length === 1 || ratio < 0.42) {

      addRow([
        fitLampiranImage(photo, 186, 210)
      ]);

      continue;

    }


    /* FOTO LANDSCAPE ATAU FOTO CAMPURAN */

    addRow([
      fitLampiranImage(photo, 186, 103)
    ]);

  }

  finishPage();

  return pages;

}


/* =========================================================
   MEMBUAT HALAMAN A4
========================================================= */

function createLampiranPage(rows, purpose) {

  const page = document.createElement("div");

  page.className = "ld-doc-page";

  page.innerHTML = `

    <div class="ld-doc-kop">

      <div class="ld-doc-kop-logo">
        <img src="Asset/kop.png" alt="Logo">
      </div>

      <div class="ld-doc-kop-info">

        <div class="ld-doc-kop-company">
          RAJA SUKSES PROPERTINDO
        </div>

        <div>
          Jl. Trusmi Kulon No. 148
        </div>

        <div>
          Telp. (0231) 321416 Plered - Cirebon
        </div>

      </div>

    </div>

    <div class="ld-doc-kop-line"></div>

    <div class="ld-doc-title">
      LAMPIRAN DOKUMENTASI
    </div>

    <div class="ld-doc-purpose"></div>

    <div class="ld-doc-content"></div>

    <div class="ld-doc-footer">
      <img src="Asset/fot.jpeg" alt="Footer">
    </div>

  `;

  page.querySelector(
    ".ld-doc-purpose"
  ).textContent = purpose;

  const content = page.querySelector(
    ".ld-doc-content"
  );

  rows.forEach(images => {

    const row = document.createElement("div");

    row.className = "ld-doc-row";

    images.forEach(item => {

      const img = document.createElement("img");

      img.className = "ld-doc-image";

      img.src = item.photo.src;

      img.alt = item.photo.nama || "Lampiran";

      img.style.width = `${item.width}mm`;

      img.style.height = `${item.height}mm`;

      row.appendChild(img);

    });

    content.appendChild(row);

  });

  return page;

}


/* =========================================================
   GENERATE DOKUMEN
========================================================= */

function generateLampiranDocument() {

  const input = document.getElementById(
    "lampiranKeperluan"
  );

  const output = document.getElementById(
    "lampiranOutput"
  );

  const printButton = document.getElementById(
    "btnPrintLampiran"
  );

  if (!input || !output) return;

  const purpose = input.value.trim();

  if (!purpose) {

    setLampiranStatus(
      "Nama keperluan wajib diisi."
    );

    input.focus();

    return;

  }

  if (purpose.length > 120) {

    setLampiranStatus(
      "Nama keperluan maksimal 120 karakter."
    );

    return;

  }

  if (lampiranUploadLoading) {

    setLampiranStatus(
      "Tunggu proses upload selesai."
    );

    return;

  }

  if (!lampiranPhotos.length) {

    setLampiranStatus(
      "Tambahkan minimal satu lampiran."
    );

    return;

  }

  const pages = buildLampiranLayout(
    lampiranPhotos
  );

  output.innerHTML = "";

  pages.forEach(rows => {

    const sheet = document.createElement("div");

    sheet.className = "ld-doc-sheet";

    sheet.appendChild(
      createLampiranPage(rows, purpose)
    );

    output.appendChild(sheet);

  });

  fitLampiranDocument();

  if (printButton) printButton.disabled = false;

  setLampiranStatus(
    `Dokumen berhasil dibuat: ${pages.length} halaman.`
  );

}


/* =========================================================
   RESPONSIVE PREVIEW A4
========================================================= */

function fitLampiranDocument() {

  const output = document.getElementById(
    "lampiranOutput"
  );

  if (!output || !output.clientWidth) return;

  const a4Width = 210 * 96 / 25.4;

  const a4Height = 297 * 96 / 25.4;

  const scale = Math.min(
    output.clientWidth / a4Width,
    1
  );

  output.querySelectorAll(
    ".ld-doc-sheet"
  ).forEach(sheet => {

    const page = sheet.querySelector(
      ".ld-doc-page"
    );

    sheet.style.width = `${a4Width * scale}px`;

    sheet.style.height = `${a4Height * scale}px`;

    page.style.transform = `scale(${scale})`;

  });

}

/* =========================================================
   CETAK LAMPIRAN DOKUMENTASI
========================================================= */

async function printLampiranDocument() {

  const output = document.getElementById(
    "lampiranOutput"
  );

  if (lampiranUploadLoading || !output) return;

  const pages = output.querySelectorAll(
    ".ld-doc-page"
  );

  if (!pages.length) {

    setLampiranStatus(
      "Generate dokumen terlebih dahulu."
    );

    return;

  }

  document.getElementById(
    "lampiranPrintFrame"
  )?.remove();

  const iframe = document.createElement("iframe");

  iframe.id = "lampiranPrintFrame";

  iframe.style.cssText = `
    position: fixed;
    left: -10000px;
    top: 0;
    width: 1px;
    height: 1px;
    border: 0;
  `;

  document.body.appendChild(iframe);

  const doc = iframe.contentDocument;

  doc.open();

  doc.write(`

    <!DOCTYPE html>
    <html>
    <head>

      <meta charset="UTF-8">

      <title>Lampiran Dokumentasi</title>

      <style>

        ${LAMPIRAN_DOC_CSS}

        @page {
          size: A4 portrait;
          margin: 0;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: #ffffff;
        }

        .ld-doc-page {
          page-break-after: always;
          break-after: page;
          transform: none !important;
          margin: 0;
        }

        .ld-doc-page:last-child {
          page-break-after: auto;
          break-after: auto;
        }

        * {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

      </style>

    </head>
    <body></body>
    </html>

  `);

  doc.close();

  pages.forEach(page => {

    const clone = doc.importNode(page, true);

    clone.style.removeProperty("transform");

    clone.querySelectorAll("img").forEach(img => {

      img.src = new URL(
        img.getAttribute("src"),
        document.baseURI
      ).href;

    });

    doc.body.appendChild(clone);

  });

  try {

    await Promise.all(

      Array.from(doc.images).map(img => img.decode())

    );

    await doc.fonts.ready;

    iframe.contentWindow.addEventListener(

      "afterprint",

      () => iframe.remove(),

      { once: true }

    );

    iframe.contentWindow.focus();

    iframe.contentWindow.print();

  } catch (error) {

    iframe.remove();

    console.error("Cetak lampiran:", error);

    setLampiranStatus(
      "Dokumen gagal dicetak. Periksa gambar dan aset kop/footer."
    );

  }

}


/* =========================================================
   RESET DAN INVALIDASI PREVIEW
========================================================= */

function invalidateLampiranDocument() {

  const output = document.getElementById(
    "lampiranOutput"
  );

  const printButton = document.getElementById(
    "btnPrintLampiran"
  );

  if (printButton) printButton.disabled = true;

  if (!output || !output.querySelector(".ld-doc-page")) return;

  output.innerHTML = `

    <div class="ld-preview-paper">

      <small>PREVIEW</small>

      <strong>
        LAMPIRAN DOKUMENTASI
      </strong>

      <p>
        Klik Generate untuk menampilkan
        dokumen terbaru.
      </p>

    </div>

  `;

}


/* =========================================================
   INITIALIZE GENERATE DAN PRINT
========================================================= */

function initLampiranDocument() {

  const generateButton = document.getElementById(
    "btnGenerateLampiran"
  );

  const printButton = document.getElementById(
    "btnPrintLampiran"
  );

  const output = document.getElementById(
    "lampiranOutput"
  );

  const input = document.getElementById(
    "lampiranKeperluan"
  );

  if (!generateButton || !printButton || !output || !input) return;

  if (generateButton.dataset.ready === "true") return;

  generateButton.dataset.ready = "true";

  initLampiranDocStyle();

  generateButton.disabled = false;

  generateButton.addEventListener(
    "click",
    generateLampiranDocument
  );

  printButton.addEventListener(
    "click",
    printLampiranDocument
  );

  input.addEventListener(
    "input",
    invalidateLampiranDocument
  );

  if ("ResizeObserver" in window) {

    const observer = new ResizeObserver(
      fitLampiranDocument
    );

    observer.observe(output);

  }

  window.addEventListener(
    "resize",
    fitLampiranDocument
  );

}


if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initLampiranDocument
  );

} else {

  initLampiranDocument();

}

