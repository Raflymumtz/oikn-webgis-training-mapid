import maplibre from 'maplibre-gl';

import { addLayers } from "../sources/addLayers";
import { showPointLayerPopup } from "../popups/addGeojsonPopup";
import { layersConfig } from '../config/layersConfig';
import { LayerToggleControl } from '../controls/layerToggleControl';
import { BasemapToggleControl } from '../controls/basemapToggleControl';

export function addMapEvent(map) {
    const popup = new maplibre.Popup();
    let layerControl;

    // Use style.load instead of load so that each time the basemap changes, the layers are re-applied
    map.on("style.load", function () {
        const layer = addLayers(map);

        if (!layerControl) {
            // Initialize layer control
            layerControl = new LayerToggleControl([
                { id: layer.points, label: layersConfig.labels.points },
                { id: layer.district, label: layersConfig.labels.district },
                { id: layer.province, label: layersConfig.labels.province }
            ]);
            map.addControl(layerControl, 'bottom-right');

            // Initialize basemap control
            const basemaps = [
                {
                    id: 'carto',
                    label: 'Carto Positron',
                    style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json'
                },
                {
                    id: 'osm',
                    label: 'OpenStreetMap',
                    style: {
                        version: 8,
                        sources: {
                            'osm': {
                                type: 'raster',
                                tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                                tileSize: 256,
                                attribution: '&copy; OpenStreetMap Contributors'
                            }
                        },
                        layers: [{
                            id: 'osm-layer',
                            type: 'raster',
                            source: 'osm',
                            minzoom: 0,
                            maxzoom: 19
                        }]
                    }
                }
            ];
            const basemapControl = new BasemapToggleControl(basemaps, 'carto');
            map.addControl(basemapControl, 'bottom-left');

            map.on("click", layer.points, function (event) {
                popup.remove();
            });

            map.on("mouseenter", layer.points, function (event) {
                popup.remove();
                showPointLayerPopup(event, popup).addTo(map);
            });

            map.on("touchstart", layer.points, function (event) {
                popup.remove();
                showPointLayerPopup(event, popup).addTo(map);
            });

            // map.on("mouseleave", layer.points, function (event) {
            //     popup.remove();
            // });
        } else {
            // Whenever the basemap is changed, the layer visibility must be restored
            layerControl.syncVisibility();
        }
    });
}