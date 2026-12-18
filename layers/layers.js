var wms_layers = [];

var format_PopulationDensity_0 = new ol.format.GeoJSON();
var features_PopulationDensity_0 = format_PopulationDensity_0.readFeatures(json_PopulationDensity_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationDensity_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDensity_0.addFeatures(features_PopulationDensity_0);
var lyr_PopulationDensity_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDensity_0, 
                style: style_PopulationDensity_0,
                popuplayertitle: 'Population Density',
                interactive: true,
    title: 'Population Density<br />\
    <img src="styles/legend/PopulationDensity_0_0.png" /> 0 - 1500<br />\
    <img src="styles/legend/PopulationDensity_0_1.png" /> 1500 - 3000<br />\
    <img src="styles/legend/PopulationDensity_0_2.png" /> 3000 - 4500<br />\
    <img src="styles/legend/PopulationDensity_0_3.png" /> 4500 - 6000<br />\
    <img src="styles/legend/PopulationDensity_0_4.png" /> 6000 - 7500<br />\
    <img src="styles/legend/PopulationDensity_0_5.png" /> >7500<br />' });

lyr_PopulationDensity_0.setVisible(true);
var layersList = [lyr_PopulationDensity_0];
lyr_PopulationDensity_0.set('fieldAliases', {'fid': 'fid', 'BoroCode': 'BoroCode', 'BoroName': 'BoroName', 'CountyFIPS': 'CountyFIPS', 'NTACode': 'NTACode', 'NTAName': 'NTAName', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Population': 'Population', 'Density': 'Density', });
lyr_PopulationDensity_0.set('fieldImages', {'fid': 'TextEdit', 'BoroCode': 'Range', 'BoroName': 'TextEdit', 'CountyFIPS': 'TextEdit', 'NTACode': 'TextEdit', 'NTAName': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Population': 'Range', 'Density': 'TextEdit', });
lyr_PopulationDensity_0.set('fieldLabels', {'fid': 'hidden field', 'BoroCode': 'no label', 'BoroName': 'hidden field', 'CountyFIPS': 'inline label - visible with data', 'NTACode': 'inline label - visible with data', 'NTAName': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Population': 'no label', 'Density': 'header label - always visible', });
lyr_PopulationDensity_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});