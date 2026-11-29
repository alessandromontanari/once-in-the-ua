/**
 * Creates an SVG for a russian flag, using the russiaFlag template from ./js/flag-sketches.js.
 * @param {number} size - The size of the SVG.
 * @returns {string} The SVG string.
 */
function createrussiaFlagSvg(size = 40) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 36 24"
    xmlns="http://www.w3.org/2000/svg">
      ${window.russiaFlag}
    </svg>
  `;
}

/**
 * Adds a russian flag marker to the map at the specified coordinates.
 * @param {number} lat - The latitude of the marker.
 * @param {number} lng - The longitude of the marker.
 * @returns {L.Marker} The added marker.
 */
function addrussiaFlagToMap(lat, lng) {
  const russiaFlagIcon = L.divIcon({
    html: createrussiaFlagSvg(40),
    className: 'russia-flag-marker',
    iconSize: [40, 27],    // 36:24 ratio
    iconAnchor: [20, 13]   // Center anchor
  });
  return L.marker([lat, lng], { icon: russiaFlagIcon }).addTo(window.map);
}

/**
 * Creates an SVG for a Ukraine flag, using the UkraineFlag template from ./js/flag-sketches.js.
 * @param {number} size - The size of the SVG.
 * @returns {string} The SVG string.
 */
function createUkraineFlagSvg(size = 40) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 36 24"
    xmlns="http://www.w3.org/2000/svg">
      ${window.UkraineFlag}
    </svg>
  `;
}

/**
 * Adds a Ukraine flag marker to the map at the specified coordinates.
 * @param {number} lat - The latitude of the marker.
 * @param {number} lng - The longitude of the marker.
 * @returns {L.Marker} The added marker.
 */
function addUkraineFlagToMap(lat, lng) {
  const UkraineFlagIcon = L.divIcon({
    html: createUkraineFlagSvg(40),
    className: 'ukraine-flag-marker',
    iconSize: [40, 27],    // 36:24 ratio ≈ 40:26.7
    iconAnchor: [20, 13]   // Center point
  });
  return L.marker([lat, lng], { icon: UkraineFlagIcon }).addTo(window.map);
}

addrussiaFlagToMap(51.380617, 36.319933, 0);
// Place orc near Belgorod
addOrcToMap(50.780617, 36.519933, 0);
// Place tank near Belgorod
// addTankToMap(50.780617, 36.319933, 0, flipX = true, flipY = false);

// near Kyiv
addUkraineFlagToMap(49.251494, 32.516949, 0);
// addTankToMap(49.651494, 32.516949, 0);