import { layersConfig } from '../config/layersConfig';

const { popupFields } = layersConfig;

function getProp(properties, field, fallback = 'Tidak tersedia') {
    const value = properties[field];
    return value != null && String(value).trim() !== '' ? value : fallback;
}

export function showPointLayerPopup(event, popup) {
    const feature = event.features[0];
    const properties = feature.properties;

    const title = getProp(properties, popupFields.title);
    const district = getProp(properties, popupFields.district);
    const province = getProp(properties, popupFields.province);
    const description = getProp(properties, popupFields.description);

    const content = `
        <div style="width: 200px; font-family: sans-serif; padding: 2px">
            <h3 style="margin: 0 0 10px 0;">${title}</h3>
            <p style="margin: 4px 0;"><strong>District:</strong> ${district}</p>
            <p style="margin: 4px 0;"><strong>Province:</strong> ${province}</p>
            <hr style="border: 0; border-top: 1px solid #ccc; margin: 10px 0;">
            <div style="max-height: 230px; overflow-y: auto; overflow-x: hidden; width: 100%; box-sizing: border-box;">
                <p style="margin: 0; padding-right: 5px; text-align: justify; font-size: 13px; word-wrap: break-word; overflow-wrap: break-word;">${description}</p>
            </div>
        </div>
    `;

    return popup
        .setLngLat(event.lngLat)
        .setHTML(content);
}
