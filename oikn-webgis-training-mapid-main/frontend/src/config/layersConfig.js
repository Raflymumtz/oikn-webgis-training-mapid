/**
 * Konfigurasi layer untuk WebGIS - ganti sesuai data Anda (data bebas).
 * Sesuai ketentuan: GeoServer, PostGIS, MapLibre, QGIS.
 *
 * Cara pakai data lain:
 * 1. Siapkan data di PostGIS/GeoServer (workspace + store + layer)
 * 2. Ganti workspace, layerNames, sourceLayerNames di bawah
 * 3. Sesuaikan popupFields dengan kolom/atribut layer titik Anda
 */

export const layersConfig = {
  // Nama workspace GeoServer (ganti jika pakai workspace lain)
  workspace: 'tugas_vin',

  // Nama layer di GeoServer (harus sama dengan nama layer yang dipublikasi)
  layerNames: {
    province: 'province',
    district: 'district',
    points: 'cagarbudaya_joined'  // layer titik - ganti dengan nama layer titik Anda
  },

  // Nama source-layer di tile (biasanya sama dengan layer name)
  sourceLayerNames: {
    province: 'province',
    district: 'district',
    points: 'cagarbudaya_joined'
  },

  // Label untuk kontrol layer di peta
  labels: {
    points: 'Layer Titik',
    district: 'District',
    province: 'Province'
  },

  // Kolom/atribut untuk popup layer titik (sesuaikan dengan skema data Anda)
  popupFields: {
    title: 'name',
    district: 'district_name',
    province: 'province_name',
    description: 'description'
  }
};
