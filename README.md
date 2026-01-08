# React Todo App

React Todo App adalah aplikasi Todo List sederhana yang dibuat menggunakan React Functional Component dan React Hooks.  
Aplikasi ini dibuat sebagai bagian dari Tes Teknis Frontend.

---

## Fitur Aplikasi
- Menampilkan daftar todo
- Menambahkan todo baru
- Menandai todo sebagai selesai
- Menghapus todo
- UI sederhana dan mudah digunakan

---

## Alur Aplikasi

### 1. Inisialisasi Aplikasi
Aplikasi dimulai dari file `main.jsx` yang bertugas me-render komponen utama `App.jsx` ke dalam browser.

---

### 2. State Management
State utama aplikasi disimpan di file `App.jsx` menggunakan hook `useState`.

State ini digunakan untuk menyimpan daftar todo dalam bentuk array objek dengan struktur:
- id
- title
- done

---

### 3. Menambahkan Todo
Proses menambahkan todo dilakukan melalui komponen `TodoForm`.

Alur:
1. User mengetik todo di input
2. User menekan tombol Tambah
3. Fungsi `addTodo` dipanggil
4. Todo baru ditambahkan ke state
5. Input dikosongkan kembali

---

### 4. Menampilkan Daftar Todo
Komponen `TodoList` menerima data todo dari `App.jsx` melalui props dan menampilkannya dalam bentuk list.

Jika belum ada todo, aplikasi akan menampilkan pesan bahwa todo masih kosong.

---

### 5. Menandai Todo Sebagai Selesai
User dapat mengklik teks todo untuk mengubah statusnya menjadi selesai atau belum selesai.

Todo yang selesai akan ditampilkan dengan efek coret.

---

### 6. Menghapus Todo
Setiap todo memiliki tombol Hapus.

Ketika tombol ditekan:
- Todo akan dihapus dari state
- Daftar todo akan diperbarui secara otomatis


