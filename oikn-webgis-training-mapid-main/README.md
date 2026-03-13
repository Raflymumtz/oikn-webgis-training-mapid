# OIKN WebGIS Training - MAPID

- **Nama:** Muhammad Rafly Mumtaz
- **Jabatan:** Pranata Komputer Ahli Pertama

Repository **oikn-webgis-training-mapid** ini merupakan tugas akhir pelatihan WebGIS yang diselenggarakan oleh MapID untuk Otorita Ibu Kota Nusantara (OIKN). Project membangun infrastruktur WebGIS lengkap menggunakan Docker: database spasial PostGIS, server peta GeoServer, dan frontend peta interaktif berbasis MapLibre + Vite.

**Ketentuan:**
- **Data bebas** — bisa menggunakan data apapun; project ini dapat dikonfigurasi untuk menampilkan data geospasial pilihan Anda.
- **Konfigurasi bebas** — selama tetap menggunakan **GeoServer**, **PostGIS**, **MapLibre**, dan **QGIS**.

## Teknologi yang Digunakan

- **PostGIS** — Ekstensi spasial PostgreSQL untuk menyimpan dan mengolah data geospasial
- **GeoServer** — Server open source untuk berbagi data geospasial (WMS, WFS, Vector Tiles)
- **MapLibre GL JS** — Library JavaScript untuk peta interaktif di browser
- **Vite** — Build tool untuk frontend
- **QGIS** — Persiapan dan styling data geospasial
- **Docker Compose** — Orkestrasi container (PostGIS, GeoServer; opsional: GeoNetwork, Nginx)

## Struktur Repository (sesuai soal)

```
├── frontend/              # Konfigurasi MapLibre + Vite
│   ├── src/
│   │   ├── main.js        # Entry point
│   │   ├── config/        # Konfigurasi layer & data (ganti untuk data lain)
│   │   ├── map/           # Konfigurasi peta
│   │   ├── controls/      # Kontrol layer & basemap
│   │   ├── markers/       # Marker (Nusantara, Jakarta, Lokasi saya)
│   │   ├── events/        # Map events (click, mouseenter, touchstart)
│   │   ├── popups/        # Pop-up layer titik
│   │   └── sources/       # Sumber layer dari GeoServer
│   └── index.html
├── data/                  # Konfigurasi data GeoServer
│   ├── workspaces/        # Workspace & store GeoServer
│   ├── sample_data/       # Contoh data lain (GeoJSON) + panduan
│   └── ...
├── data_postgis/          # Konfigurasi data PostGIS (volume)
├── docker-compose.yaml    # Komponen build: PostGIS, GeoServer, (opsional) GeoNetwork, Nginx
└── README.md              # Penjelasan project
```

## Prasyarat

- [Docker](https://docs.docker.com/get-docker/) dan Docker Compose
- [Node.js](https://nodejs.org/) (untuk pengembangan frontend)

## Cara Menjalankan

### 1. Jalankan PostGIS dan GeoServer

```bash
docker compose -f docker-compose.yaml up -d
```

Atau gunakan file `docker-compose.yml` yang ada:

```bash
docker compose up -d
```

| Layanan   | URL / Port                      |
| --------- | ------------------------------- |
| PostGIS   | `localhost:5433`                |
| GeoServer | http://localhost:8081/geoserver |

Kredensial PostGIS: database `oikn_mapid`, user `postgres`, password `1323537`.

### 2. (Opsional) Jalankan GeoNetwork dan Nginx

```bash
docker compose -f docker-compose.yaml --profile optional up -d
```

- GeoNetwork: http://localhost:8082  
- Nginx: http://localhost:80 (menyajikan hasil build frontend)

### 3. Jalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173 (Vite proxy ke GeoServer di 8081).

## Menggunakan Data Lain

Sesuai ketentuan **data bebas**:

1. **Siapkan data** Anda (GeoJSON, Shapefile, GeoPackage, atau tabel PostGIS) — gunakan QGIS untuk persiapan/styling jika perlu.
2. **Publish di GeoServer**: buat workspace/store/layer, aktifkan Vector Tiles untuk layer yang ingin ditampilkan di peta.
3. **Sesuaikan frontend**: edit `frontend/src/config/layersConfig.js` — ganti `workspace`, `layerNames`, `sourceLayerNames`, `labels`, dan `popupFields` sesuai layer dan atribut data Anda.

Contoh data sampel dan panduan lengkap ada di **`data/sample_data/`**:
- `titik_sampel.geojson` — contoh titik dengan atribut name, district_name, province_name, description
- `README_DATA_LAIN.md` — cara memasukkan data ke GeoServer/PostGIS dan mengubah config

Dengan ini Anda tetap memakai **GeoServer, PostGIS, MapLibre, dan QGIS** dengan **data pilihan Anda**.

## Deploy (Opsional)

Container dapat dideploy ke layanan seperti Render, Heroku, atau penyedia lain yang mendukung Docker/Compose. Sesuaikan port, env, dan volume sesuai kebijakan layanan.

## Referensi

- Contoh repository: [ahmadzfaiz/oikn-webgis-training-mapid](https://github.com/ahmadzfaiz/oikn-webgis-training-mapid)

## Lisensi

[MIT License](LICENSE)
