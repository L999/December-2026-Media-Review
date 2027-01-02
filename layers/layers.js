var wms_layers = [];

var format_Country_0 = new ol.format.GeoJSON();
var features_Country_0 = format_Country_0.readFeatures(json_Country_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Country_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Country_0.addFeatures(features_Country_0);
var lyr_Country_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Country_0, 
                style: style_Country_0,
                popuplayertitle: 'Country',
                interactive: false,
    title: 'Country<br />\
    <img src="styles/legend/Country_0_0.png" /> Central African Republic<br />\
    <img src="styles/legend/Country_0_1.png" /> Cameroon<br />\
    <img src="styles/legend/Country_0_2.png" /> South Sudan<br />\
    <img src="styles/legend/Country_0_3.png" /> Sudan<br />\
    <img src="styles/legend/Country_0_4.png" /> Tchad<br />\
    <img src="styles/legend/Country_0_5.png" /> <br />' });
var format_ACLEDNumberofConflictRelatedEvents_1 = new ol.format.GeoJSON();
var features_ACLEDNumberofConflictRelatedEvents_1 = format_ACLEDNumberofConflictRelatedEvents_1.readFeatures(json_ACLEDNumberofConflictRelatedEvents_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ACLEDNumberofConflictRelatedEvents_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ACLEDNumberofConflictRelatedEvents_1.addFeatures(features_ACLEDNumberofConflictRelatedEvents_1);
var lyr_ACLEDNumberofConflictRelatedEvents_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ACLEDNumberofConflictRelatedEvents_1, 
                style: style_ACLEDNumberofConflictRelatedEvents_1,
                popuplayertitle: 'ACLED Number of Conflict-Related Events',
                interactive: true,
    title: 'ACLED Number of Conflict-Related Events<br />\
    <img src="styles/legend/ACLEDNumberofConflictRelatedEvents_1_0.png" /> 1 - 4<br />\
    <img src="styles/legend/ACLEDNumberofConflictRelatedEvents_1_1.png" /> 4 - 9<br />\
    <img src="styles/legend/ACLEDNumberofConflictRelatedEvents_1_2.png" /> 9 - 27<br />\
    <img src="styles/legend/ACLEDNumberofConflictRelatedEvents_1_3.png" /> 27 - 48<br />\
    <img src="styles/legend/ACLEDNumberofConflictRelatedEvents_1_4.png" /> 48 - 169<br />' });
var format_NewsCategory_2 = new ol.format.GeoJSON();
var features_NewsCategory_2 = format_NewsCategory_2.readFeatures(json_NewsCategory_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NewsCategory_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NewsCategory_2.addFeatures(features_NewsCategory_2);
var lyr_NewsCategory_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NewsCategory_2, 
                style: style_NewsCategory_2,
                popuplayertitle: 'News Category',
                interactive: true,
    title: 'News Category<br />\
    <img src="styles/legend/NewsCategory_2_0.png" /> Humanitarian<br />\
    <img src="styles/legend/NewsCategory_2_1.png" /> Politics & Governance<br />\
    <img src="styles/legend/NewsCategory_2_2.png" /> Resilience & Extras<br />\
    <img src="styles/legend/NewsCategory_2_3.png" /> Security<br />\
    <img src="styles/legend/NewsCategory_2_4.png" /> <br />' });

lyr_Country_0.setVisible(true);lyr_ACLEDNumberofConflictRelatedEvents_1.setVisible(true);lyr_NewsCategory_2.setVisible(true);
var layersList = [lyr_Country_0,lyr_ACLEDNumberofConflictRelatedEvents_1,lyr_NewsCategory_2];
lyr_Country_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'admin0Name': 'admin0Name', 'admin0Pcod': 'admin0Pcod', 'admin1Name': 'admin1Name', 'admin1Pcod': 'admin1Pcod', 'admin1RefN': 'admin1RefN', 'admin1AltN': 'admin1AltN', 'admin1Al_1': 'admin1Al_1', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'RowcaCode1': 'RowcaCode1', 'Nbre_IDP': 'Nbre_IDP', 'Zones': 'Zones', 'adm1_name': 'adm1_name', 'adm1_name1': 'adm1_name1', 'adm1_name2': 'adm1_name2', 'adm1_name3': 'adm1_name3', 'adm1_pcode': 'adm1_pcode', 'adm0_name': 'adm0_name', 'adm0_name1': 'adm0_name1', 'adm0_name2': 'adm0_name2', 'adm0_name3': 'adm0_name3', 'adm0_pcode': 'adm0_pcode', 'valid_on': 'valid_on', 'valid_to': 'valid_to', 'area_sqkm': 'area_sqkm', 'version': 'version', 'lang': 'lang', 'lang1': 'lang1', 'lang2': 'lang2', 'lang3': 'lang3', 'adm1_ref_n': 'adm1_ref_n', 'center_lat': 'center_lat', 'center_lon': 'center_lon', 'layer': 'layer', 'path': 'path', });
lyr_ACLEDNumberofConflictRelatedEvents_1.set('fieldAliases', {'country': 'country', 'admin1': 'admin1', 'centroid_latitude': 'centroid_latitude', 'centroid_longitude': 'centroid_longitude', 'total_events': 'total_events', 'total_fatalities': 'total_fatalities', 'event_breakdown': 'event_breakdown', });
lyr_NewsCategory_2.set('fieldAliases', {'Title': 'Title', 'Date': 'Date', 'Type': 'Type', 'Link': 'Link', 'Source Name': 'Source Name', 'Location': 'Location', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'field_9': 'field_9', });
lyr_Country_0.set('fieldImages', {'OBJECTID': '', 'admin0Name': '', 'admin0Pcod': '', 'admin1Name': '', 'admin1Pcod': '', 'admin1RefN': '', 'admin1AltN': '', 'admin1Al_1': '', 'date': '', 'validOn': '', 'validTo': '', 'Shape_Leng': '', 'Shape_Area': '', 'RowcaCode1': '', 'Nbre_IDP': '', 'Zones': '', 'adm1_name': '', 'adm1_name1': '', 'adm1_name2': '', 'adm1_name3': '', 'adm1_pcode': '', 'adm0_name': '', 'adm0_name1': '', 'adm0_name2': '', 'adm0_name3': '', 'adm0_pcode': '', 'valid_on': '', 'valid_to': '', 'area_sqkm': '', 'version': '', 'lang': '', 'lang1': '', 'lang2': '', 'lang3': '', 'adm1_ref_n': '', 'center_lat': '', 'center_lon': '', 'layer': '', 'path': '', });
lyr_ACLEDNumberofConflictRelatedEvents_1.set('fieldImages', {'country': '', 'admin1': '', 'centroid_latitude': '', 'centroid_longitude': '', 'total_events': '', 'total_fatalities': '', 'event_breakdown': '', });
lyr_NewsCategory_2.set('fieldImages', {'Title': '', 'Date': '', 'Type': '', 'Link': '', 'Source Name': '', 'Location': '', 'Latitude': '', 'Longitude': '', 'field_9': '', });
lyr_Country_0.set('fieldLabels', {'OBJECTID': 'hidden field', 'admin0Name': 'no label', 'admin0Pcod': 'hidden field', 'admin1Name': 'no label', 'admin1Pcod': 'hidden field', 'admin1RefN': 'hidden field', 'admin1AltN': 'hidden field', 'admin1Al_1': 'hidden field', 'date': 'hidden field', 'validOn': 'hidden field', 'validTo': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'RowcaCode1': 'hidden field', 'Nbre_IDP': 'hidden field', 'Zones': 'hidden field', 'adm1_name': 'no label', 'adm1_name1': 'hidden field', 'adm1_name2': 'hidden field', 'adm1_name3': 'hidden field', 'adm1_pcode': 'hidden field', 'adm0_name': 'hidden field', 'adm0_name1': 'hidden field', 'adm0_name2': 'hidden field', 'adm0_name3': 'hidden field', 'adm0_pcode': 'hidden field', 'valid_on': 'hidden field', 'valid_to': 'hidden field', 'area_sqkm': 'hidden field', 'version': 'hidden field', 'lang': 'hidden field', 'lang1': 'hidden field', 'lang2': 'hidden field', 'lang3': 'hidden field', 'adm1_ref_n': 'hidden field', 'center_lat': 'hidden field', 'center_lon': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_ACLEDNumberofConflictRelatedEvents_1.set('fieldLabels', {'country': 'no label', 'admin1': 'no label', 'centroid_latitude': 'hidden field', 'centroid_longitude': 'hidden field', 'total_events': 'inline label - visible with data', 'total_fatalities': 'inline label - visible with data', 'event_breakdown': 'inline label - visible with data', });
lyr_NewsCategory_2.set('fieldLabels', {'Title': 'no label', 'Date': 'no label', 'Type': 'no label', 'Link': 'no label', 'Source Name': 'no label', 'Location': 'no label', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'field_9': 'hidden field', });
lyr_NewsCategory_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});