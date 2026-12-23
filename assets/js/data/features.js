// Sample tiles (x, y, z) are from docs/apistyle-olcumler.csv on the standard map.
const bay = [2621, 6331, 14];
const city = [41925, 101337, 18];
const alps = [1069, 723, 11];
const stadium = [10487, 25330, 16];
const junction = [2809, 6542, 14];
const pier = [38042, 24565, 16];

export const features = [
    [0, 'All features', 'General', 'Affects geometry and labels across the map.', bay],
    [6, 'Water', 'General', 'Water surfaces around the Embarcadero piers.', bay],

    [5, 'Landscape', 'Landscape', 'The base land surface, including developed areas.', bay],
    [81, 'Built environment', 'Landscape', 'Buildings and the surrounding urban ground together.', city],
    [1297, 'Buildings', 'Landscape', 'Building footprints, leaving courtyards and streets clear.', city],
    [1298, 'Urban ground', 'Landscape', 'Visible ground between buildings on Guerrero Street.', city],
    [82, 'Natural landscape', 'Landscape', 'Land cover and relief shading together.', alps],
    [1313, 'Land cover', 'Landscape', 'Natural surfaces beneath the relief shading.', alps],
    [1314, 'Terrain shading', 'Landscape', 'Slope shading near Grindelwald. Visible on Standard, unchanged on Terrain in this sample.', alps],

    [3, 'All roads', 'Roads', 'Streets, main roads and highways.', bay],
    [49, 'Highways', 'Roads', 'Highways and some connecting ramps.', junction],
    [785, 'Controlled access', 'Roads', 'The main freeway through the Los Angeles interchange.', junction],
    [50, 'Arterial roads', 'Roads', 'Main roads such as the Embarcadero.', bay],
    [51, 'Local streets', 'Roads', 'Smaller streets between the main routes.', bay],

    [2, 'All points of interest', 'Places', 'Landmarks, businesses, parks and other places.', bay],
    [33, 'Businesses', 'Places', 'Shops and restaurants near Oracle Park.', stadium],
    [34, 'Government', 'Places', 'Public institutions such as the Library of Congress.', [9374, 12536, 15]],
    [35, 'Education', 'Places', 'School and university grounds, including Harvard.', [19821, 24236, 16]],
    [36, 'Medical', 'Places', 'Hospital grounds and markers in Boston.', [19830, 24238, 16]],
    [37, 'Attractions', 'Places', 'Visitor attractions such as the Exploratorium.', bay],
    [38, 'Places of worship', 'Places', 'Religious sites such as Süleymaniye Mosque.', [38040, 24567, 16]],
    [39, 'Sports facilities', 'Places', 'Stadiums such as Oracle Park.', stadium],
    [40, 'Parks', 'Places', 'Public parks such as China Basin Park.', stadium],

    [1, 'Administrative areas', 'Boundaries & names', 'Administrative names and boundaries at different scales.', bay],
    [17, 'Countries', 'Boundaries & names', 'Country names and borders across western Europe.', [16, 11, 5]],
    [18, 'States & provinces', 'Boundaries & names', 'State names and dashed boundary lines.', [7, 12, 5]],
    [19, 'Cities & towns', 'Boundaries & names', 'Locality names and dots such as Lyon and Milan.', [16, 11, 5]],
    [20, 'Neighborhoods', 'Boundaries & names', 'Neighborhood names such as Chinatown.', bay],
    [21, 'Land parcels', 'Boundaries & names', 'Some parcel lines and numbers at high zoom.', [83846, 202677, 19]],

    [4, 'All transit', 'Transit', 'Transit routes and stations together.', pier],
    [65, 'Transit lines', 'Transit', 'Route lines, including dashed ferry crossings.', bay],
    [66, 'Stations & stops', 'Transit', 'Stations, stops, terminals and piers.', pier],
    [1057, 'Rail stations', 'Transit', 'Train and subway stations in Tokyo. Some local stops may use a different ID.', [29105, 12903, 15]],
    [1058, 'Bus stops', 'Transit', 'Bus stop markers along Market Street.', [20970, 50655, 17]],
    [1059, 'Airports', 'Transit', 'Airport grounds and icons at SFO.', [1311, 3170, 13]],
    [1060, 'Ferry terminals', 'Transit', 'The ferry icon on the Karaköy waterfront.', pier],

    [83, 'Unknown 83', 'Experimental', 'No change in the Alps. Try 1313 for land cover.', alps],
    [84, 'Unknown 84', 'Experimental', 'No change in the Alps. Try 1314 for relief.', alps],
    [1061, 'Unknown 1061', 'Experimental', 'No change at Karaköy. Try another location or zoom.', pier],
    [1062, 'Unknown 1062', 'Experimental', 'No change at Karaköy. Try another location or zoom.', pier]
].map(([id, name, group, description, sample]) => ({
    id: String(id), name, group, description, sample, observed: group !== 'Experimental'
}));

export const elements = {
    a: 'All elements', g: 'Geometry', 'g.f': 'Geometry fill', 'g.s': 'Geometry stroke',
    l: 'Labels', 'l.i': 'Icons', 'l.t': 'Text', 'l.t.f': 'Text fill', 'l.t.s': 'Text stroke'
};

export function customFeature(id) {
    if (!/^\d{1,15}$/.test(id)) return null;
    return {
        id: String(Number(id)), name: 'Custom ' + Number(id), group: 'Custom', observed: false,
        description: 'Unverified ID. Check multiple zoom levels before drawing conclusions.'
    };
}
