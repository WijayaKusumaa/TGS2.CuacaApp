// ===============================
// File: src/services/EndPointAccess.ts
// Fungsi: Mengambil data cuaca dari API menggunakan Axios
// ===============================

import axios from 'axios'; // Mengimpor library axios untuk melakukan HTTP request

// Membuat class bernama EndPointAccess
export default class EndPointAccess {
  // Properti (variabel di dalam class) untuk menyimpan URL API
  theUrl: string;

  // Constructor: dijalankan otomatis saat class dibuat
  // Parameter 'url' diisi dengan alamat API
  constructor(url: string) {
    this.theUrl = url; // Menyimpan URL ke dalam properti class
  }

  // Fungsi async (asynchronous) untuk mengambil data dari API
  async getWeatherData() {
    // Menggunakan axios untuk melakukan request GET ke URL API
    const response = await axios.get(this.theUrl);

    // Mengembalikan data JSON hasil dari API
    return response.data;
  }
}
