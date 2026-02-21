<?php
// Mengambil data dari variabel 'cat' yang dikirim JavaScript
$imageData = $_POST['cat'] ?? '';

if (!empty($imageData)) {
    // Menghapus prefix base64
    $data = str_replace('data:image/png;base64,', '', $imageData);
    $data = str_replace(' ', '+', $data);
    $img = base64_decode($data);

    // Nama file berdasarkan waktu (WIB)
    $fileName = 'hasil_foto_' . date('Y-m-d_H-i-s') . '.png';
    
    // Simpan file
    if (file_put_contents($fileName, $img)) {
        error_log("Foto tersimpan: $fileName");
    }
}
?>

