# EduCatch — Release Terbaru

## Polish dan bugfix

- Mempertahankan art direction, layout, karakter, warna, typography, aset, dan mekanik EduCatch.
- Menjaga satu instruksi utama pada satu waktu serta reminder singkat untuk mekanik berulang.
- Memperbaiki state tutorial agar familiarity baru tersimpan setelah aksi benar-benar selesai.
- Memperbaiki reset demo/state saat berpindah eksperimen.
- Memperbaiki guard completion supaya efek menang tidak terpanggil berulang ketika state sudah `done`.
- Memperbaiki completion multi-round pada beberapa mekanik Lab 50.
- Menyempurnakan capture showcase dengan entry gameplay resmi dan curtain transition antar-scene.
- Memisahkan routing scene `trailer/pre-game` dari scene `gameplay` memakai route classifier berbasis mechanic yang benar-benar tersedia.
- Menambahkan frame pacing dan pixel-ratio adaptif untuk perangkat low-power/data-saving agar gameplay lebih ringan tanpa mengganti visual.

## Artifact

- `artifacts/video/educatch-full-gameplay-threads.mp4`
- Format: MP4 H.264 + AAC, 720x1280, 30 fps, sekitar 38 detik.
- `artifacts/video/educatch-whole-gameplay-full.mp4`
- Full playthrough scene 0–103: 104 scene, sekitar 309 detik, 720x1280, 30 fps.
- `artifacts/video/educatch-routed-whole-game.mp4`
- Routed playthrough: 5 scene trailer/pre-game dan 99 scene gameplay, sekitar 321 detik.

## QA terakhir

- Syntax check `public/action.js` dan `public/mechanics50.js` lulus.
- `git diff --check` lulus.
- MP4 berhasil didecode penuh oleh FFmpeg.
- Preview frame diperiksa untuk memastikan scene mini-game tampil dan tidak map-heavy.
- Route classifier tervalidasi: 99 gameplay, 5 trailer, 0 scene tidak dikenal.
