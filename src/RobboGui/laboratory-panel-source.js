// A simulator can supply the same snapshot without a serial device or Redux.
export const readLaboratory = (api, ports) => {
    const device = api && api.ConnectedLaboratories[0];
    if (!device || !api.isLaboratoryConnected(0)) return null;
    return {
        device,
        keys: [1, 2, 3, 4, 5].map(n => api.islaboratoryButtonPressed(0, n)),
        leds: api.getLedLevels ? api.getLedLevels() : Array(11).fill(null),
        light: api.getSensorData('light'),
        sound: api.getSensorData('sound'),
        slider: api.getSensorData('slider'),
        external: ports.map((port, i) => {
            if (!port.sensor_active) return null;
            return i === 2 ? api.labDigitalPinState(0, 'D13') : api.getSensorData('A' + i);
        })
    };
};
