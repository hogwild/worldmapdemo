// Prompts:
// Based on the Geomap component, generate a React component called Legend.

// It should:

// * receive x, y, colormap, and incomeLevels as props
// * render a vertical legend
// * draw colored rectangles using colormap
// * display labels for each income level
// * use SVG <g> with transform for positioning

// Please explain how the layout works.



import React from "react";

export function Legend(props) {
    const {x, y, colormap, incomeLevels} = props;
        const w = 15;
        const h = 20;
        return <g transform = {`translate(${x}, ${y})`}>
            {incomeLevels.map( (d, idx) => {
                return <rect key={idx+"legend"} x={0} y={idx*h} width={w} height={h} 
                style={{fill:colormap(d)}} />
            } )}
            {incomeLevels.map((d, idx) => {
                return <text key={idx+"legendText"} x={20} y={idx*h+15}>
                    {d}
                </text>
            } )}
        </g>
}