<!DOCTYPE html>
<html>
<head>
    <title>Galeri Hasil Tangkapan</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: sans-serif; text-align: center; background: #222; color: white; }
        .grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; padding: 10px; }
        img { width: 100%; max-width: 300px; border: 2px solid #fff; border-radius: 8px; }
        .foto-box { margin-bottom: 20px; }
    </style>
</head>
<body>
    <h2>Daftar Foto Tertangkap</h2>
    <div class="grid">
        <?php
        // Mencari semua file yang berakhiran .png
        $files = glob("*.png");
        
        // Urutkan berdasarkan waktu (terbaru di atas)
        array_multisort(array_map('filemtime', $files), SORT_DESC, $files);

        if (count($files) > 0) {
            foreach ($files as $file) {
                echo "<div class='foto-box'>";
                echo "<p style='font-size:12px;'>$file</p>";
                echo "<img src='$file'>";
                echo "</div>";
            }
        } else {
            echo "<p>Belum ada foto yang masuk.</p>";
        }
        ?>
    </div>
    <p><button onclick="location.reload()">Refresh Halaman</button></p>
</body>
</html>

