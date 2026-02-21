const express = require('express');
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));

// Database sementara
let dataAbsen = [];

// List Kelas sesuai permintaanmu
const daftarKelas = {
    'X': ['X-1', 'X-2', 'X-3', 'X-4', 'X-5', 'X-6', 'X-7'],
    'XI': ['XI-1', 'XI-2', 'XI-3', 'XI-4', 'XI-5', 'XI-6', 'XI-7'],
    'XII': ['XII-1', 'XII-2', 'XII-3', 'XII-4', 'XII-5', 'XII-6'] // Sesuai permintaan: 6 kelas
};

app.get('/', (req, res) => {
    let options = '';
    for (let tingkatan in daftarKelas) {
        daftarKelas[tingkatan].forEach(k => {
            options += `<option value="${k}">${k}</option>`;
        });
    }

    let barisTabel = dataAbsen.map((a, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><b>${a.nama}</b></td>
            <td><span class="badge bg-primary">${a.kelas}</span></td>
            <td>${a.jam}</td>
        </tr>`).join('');

    res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Absensi Sekolah Digital</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <style>
            body { background-color: #f4f7f6; }
            .header-img { width: 100%; height: 200px; object-fit: cover; border-radius: 15px; margin-bottom: 20px; }
            .card { border-radius: 15px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        </style>
    </head>
    <body>
        <div class="container py-5">
            <div class="text-center mb-4">
                <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80" class="header-img" alt="School">
                <h1 class="fw-bold">E-ABSENSI SISWA</h1>
                <p class="text-secondary">Silakan isi daftar hadir kelas X, XI, dan XII</p>
            </div>

            <div class="row">
                <div class="col-md-4 mb-4">
                    <div class="card p-4">
                        <h4 class="mb-3">Form Kehadiran</h4>
                        <form action="/absen" method="POST">
                            <div class="mb-3">
                                <label class="form-label">Nama Lengkap</label>
                                <input type="text" name="nama" class="form-control" placeholder="Contoh: Budi Santoso" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Pilih Kelas</label>
                                <select name="kelas" class="form-select" required>
                                    <option value="">-- Pilih Kelas --</option>
                                    ${options}
                                </select>
                            </div>
                            <button type="submit" class="btn btn-success w-100">Kirim Kehadiran</button>
                        </form>
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="card p-4">
                        <h4 class="mb-3">Daftar Hadir Terbaru</h4>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead class="table-dark">
                                    <tr>
                                        <th>No</th>
                                        <th>Nama</th>
                                        <th>Kelas</th>
                                        <th>Waktu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${barisTabel || '<tr><td colspan="4" class="text-center text-muted">Belum ada data hadir</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.post('/absen', (req, res) => {
    const { nama, kelas } = req.body;
    const jam = new Date().toLocaleTimeString('id-ID');
    dataAbsen.unshift({ nama, kelas, jam }); // Data terbaru di atas
    res.redirect('/');
});

app.listen(port, () => {
    console.log('Website jalan di http://localhost:8080');
});

