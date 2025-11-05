<!-- ===============================
File: src/views/Home.vue
Fungsi: Menampilkan data cuaca Jakarta dari API Open-Meteo
=============================== -->

<template>
  <!-- Bagian utama halaman -->
  <ion-page>
    <!-- Header aplikasi -->
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>🌤️ Data Cuaca Jakarta</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- Konten utama aplikasi -->
    <ion-content class="ion-padding">

      <!-- Tombol untuk mengambil data cuaca -->
      <ion-button expand="block" color="success" @click="ambilDataCuaca">
        Ambil Data Cuaca
      </ion-button>

      <!-- List data cuaca: muncul jika dataCuaca berisi data -->
      <ion-list v-if="dataCuaca.length > 0">
        <!-- Looping data menggunakan v-for -->
        <ion-item v-for="(item, index) in dataCuaca" :key="index">
          <ion-label>
            <!-- Menampilkan waktu pengukuran -->
            <h2>🕒 {{ item.time }}</h2>
            <!-- Menampilkan suhu -->
            <p>🌡️ {{ item.temperature }} °C</p>
          </ion-label>
        </ion-item>
      </ion-list>

      <!-- Pesan jika data belum ada -->
      <ion-text v-else>
        <p>Belum ada data, klik tombol di atas untuk memuat cuaca.</p>
      </ion-text>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
// Mengimpor fungsi dari Vue dan class untuk akses API
import { defineComponent, ref } from 'vue';
import EndPointAccess from '@/services/EndPointAccess';

export default defineComponent({
  name: 'HomePage',

  // setup() digunakan untuk mendefinisikan data dan fungsi reaktif
  setup() {
    // State untuk menyimpan hasil data cuaca
    const dataCuaca = ref<{ time: string; temperature: number }[]>([]);

    // URL API Open-Meteo untuk wilayah Jakarta
    const apiUrl =
      'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m';

    // Membuat objek baru dari class EndPointAccess
    const endpoint = new EndPointAccess(apiUrl);

    // Fungsi untuk mengambil dan menampilkan data cuaca
    const ambilDataCuaca = async () => {
      try {
        // Memanggil method getWeatherData() dari class
        const data = await endpoint.getWeatherData();

        // API mengembalikan dua array paralel: time[] dan temperature_2m[]
        const times = data.hourly.time;
        const temps = data.hourly.temperature_2m;

        // Menggabungkan kedua array menjadi satu array objek
        // Contoh hasil: [{ time: "2025-10-22T01:00", temperature: 28.5 }, ...]
        dataCuaca.value = times.map((t: string, i: number) => ({
          time: t,
          temperature: temps[i],
        }));
      } catch (error) {
        // Jika gagal mengambil data, tampilkan error di console
        console.error('Gagal mengambil data:', error);
      }
    };

    // Mengembalikan variabel dan fungsi agar bisa digunakan di template
    return { dataCuaca, ambilDataCuaca };
  },
});
</script>

<style scoped>
/* Styling agar tampilan list lebih menarik */
ion-item {
  margin: 6px 0;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

ion-label h2 {
  font-weight: bold;
  color: #2b2b2b;
}

ion-label p {
  color: #555;
}
</style>
