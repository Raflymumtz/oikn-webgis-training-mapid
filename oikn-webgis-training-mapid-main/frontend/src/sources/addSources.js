import { layersConfig } from '../config/layersConfig';

const { workspace, layerNames } = layersConfig;

export function addSources(map) {
    const sourceIds = {
        province: layerNames.province,
        district: layerNames.district,
        points: layerNames.points
    };

    const baseUrl = `${window.location.origin}/geoserver/gwc/service/tms/1.0.0`;
    const tilePath = (layer) => `${baseUrl}/${workspace}:${layer}@EPSG:900913@pbf/{z}/{x}/{y}.pbf`;

    map.addSource(sourceIds.province, {
        type: 'vector',
        tiles: [tilePath(layerNames.province)],
        scheme: 'tms',
        minzoom: 0,
        maxzoom: 14
    });

    map.addSource(sourceIds.district, {
        type: 'vector',
        tiles: [tilePath(layerNames.district)],
        scheme: 'tms',
        minzoom: 0,
        maxzoom: 14
    });

    map.addSource(sourceIds.points, {
        type: 'vector',
        tiles: [tilePath(layerNames.points)],
        scheme: 'tms',
        minzoom: 0,
        maxzoom: 14
    });

    return sourceIds;
}
