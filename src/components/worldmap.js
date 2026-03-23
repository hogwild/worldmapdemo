// Prompts:
// Based on the Geomap component, generate a React component called WorldMap.

// It should:
// * receive map, data, and colormap as props
// * iterate through map.features
// * match each country with the dataset using country code
// * color each country using the colormap
// * render SVG path elements

// Please also explain the logic step by step. Do not skip the explanation.


import React from "react";
import { geoPath, geoEqualEarth, geoMercator } from "d3-geo";
// import { feature } from "topojson-client";
import styles from "../styles/worldmap_styles.module.css";

export function WorldMap(props){
    const {map, colormap, projection, width, height, data} = props;
    let path = geoPath(geoEqualEarth()); // the default projection
    if (projection==="geoEqualEath"){
        path = geoPath(geoEqualEarth().fitSize([width, height], map));
    }
    if (projection==="geoMercator"){
        path = geoPath(geoMercator().fitSize([width, height], map));
    }
    // console.log(path({type:"Sphere"}));

    return <g>
            <path className={styles.sphere} d={path({type: 'Sphere'})} />
               
            {   
                map.features.map( feature => {
                const country = data.filter( d => d.gu_a3 === feature.properties.a3); // Todo: apply string methods to remove spaces
                if (country[0]){
                    return <path key={feature.properties.name+"boundary"} className={styles.boundary} 
                d={path(feature)}
                style={{fill:colormap(country[0].income_grp)}}/>}
                else {
                    return <path key={feature.properties.name+"boundary"} className={styles.boundary} 
                d={path(feature)}/>} 
                }
            )}
        </g>
}