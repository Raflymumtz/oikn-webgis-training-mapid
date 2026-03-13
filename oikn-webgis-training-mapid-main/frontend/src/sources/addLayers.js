import { addSources } from "./addSources";
import { layersConfig } from '../config/layersConfig';

const { sourceLayerNames } = layersConfig;

export function addLayers(map) {
    const layerIds = {
        province: 'layer-province',
        district: 'layer-district',
        points: 'layer-points'
    };

    const sources = addSources(map);

    map.addLayer({
        id: layerIds.district,
        type: 'fill',
        source: sources.district,
        'source-layer': sourceLayerNames.district,
        paint: {
            'fill-color': '#ffffffff',
            'fill-opacity': 0.7,
            'fill-outline-color': '#9d9d9dff'
        }
    });

    map.addLayer({
        id: layerIds.province,
        type: 'fill',
        source: sources.province,
        'source-layer': sourceLayerNames.province,
        paint: {
            'fill-color': '#83c59dff',
            'fill-opacity': 0.5,
            'fill-outline-color': '#000000ff'
        }
    });

    map.addLayer({
        id: layerIds.points,
        type: "circle",
        source: sources.points,
        'source-layer': sourceLayerNames.points,
        paint: {
            'circle-color': '#ed1a44ff',
            'circle-radius': 3,
            'circle-stroke-color': '#2a2a2aff',
            'circle-stroke-width': 1
        }
    });

    return layerIds;
}
