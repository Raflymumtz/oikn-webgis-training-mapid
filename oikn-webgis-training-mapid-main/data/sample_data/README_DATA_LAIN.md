# Cara Menggunakan Data Lain

Sesuai ketentuan: **data bebas, bisa menggunakan data apapun**. Konfigurasi bebas selama tetap menggunakan GeoServer, PostGIS, MapLibre, dan QGIS.

## 1. Format data yang didukung

- **GeoJSON** (contoh: `titik_sampel.geojson`)
- **Shapefile**, **GeoPackage**, **GDB** (olah dulu di QGIS jika perlu)
- **Tabel PostGIS** (import dari QGIS atau `psql`/pgAdmin)

Agar popup di peta berfungsi, layer titik sebaiknya punya atribut yang bisa dipetakan ke:
- Judul (mis. `name`)
- Nama kabupaten/kecamatan (mis. `district_name`)
- Nama provinsi (mis. `province_name`)
- Deskripsi (mis. `description`)

Atribut bisa beda nama; sesuaikan di **frontend** → `frontend/src/config/layersConfig.js` → `popupFields`.

## 2. Memasukkan data ke GeoServer

### Opsi A: GeoServer UI (data file)

1. Buka http://localhost:8081/geoserver
2. **Data** → **Stores** → **Add new Store** → pilih tipe (mis. GeoJSON, Shapefile, GeoPackage)
3. Pilih workspace (bisa pakai `tugas_vin` atau buat workspace baru)
4. Isi nama store dan path ke file (atau upload), lalu **Save**
5. **Publish** layer yang muncul, atur **Coordinate Reference System** dan **Bounding Box**
6. Untuk **Vector Tiles** (peta di frontend): **Tile Caching** → **Tile Layer** → tambah layer ini dan enable

### Opsi B: PostGIS lalu GeoServer

1. Import data ke PostGIS (QGIS: DB Manager → Import, atau `shp2pgsql`, atau `ogr2ogr`)
2. Di GeoServer: **Add new Store** → **PostGIS**
3. Hubungkan ke database `oikn_mapid` (port 5433), isi user/password
4. **Publish** layer dari tabel yang diinginkan
5. Aktifkan **Vector Tiles** untuk layer tersebut (Tile Caching → Tile Layer)

## 3. Menyesuaikan frontend dengan data Anda

Edit **`frontend/src/config/layersConfig.js`**:

- **workspace**: nama workspace GeoServer tempat layer Anda
- **layerNames**: nama layer di GeoServer (province, district, points)
- **sourceLayerNames**: nama layer di dalam tile (sering sama dengan layer name)
- **labels**: teks yang muncul di kontrol layer di peta
- **popupFields**: nama kolom/atribut untuk judul, district, province, description

Contoh jika layer titik Anda memakai kolom `nama_lokasi` dan `keterangan`:

```js
popupFields: {
  title: 'nama_lokasi',
  district: 'district_name',
  province: 'province_name',
  description: 'keterangan'
}
```

Setelah mengubah config, jalankan ulang `npm run dev` di folder `frontend` jika perlu.

## 4. Data sampel (titik_sampel.geojson)

File `titik_sampel.geojson` berisi beberapa titik contoh dengan atribut `name`, `district_name`, `province_name`, `description`. Bisa dipakai untuk uji coba:

1. Di GeoServer buat store tipe **GeoJSON** (atau ubah ke Shapefile/GeoPackage hasil export QGIS)
2. Arahkan ke file ini atau copy isinya ke direktori yang diakses GeoServer
3. Publish layer dan aktifkan Vector Tiles
4. Di `layersConfig.js` set `layerNames.points` dan `sourceLayerNames.points` ke nama layer yang Anda publish

Dengan ini, proyek tetap memakai **GeoServer, PostGIS, MapLibre, dan QGIS** (untuk persiapan/styling data) sesuai ketentuan, dengan **data bebas** pilihan Anda.
