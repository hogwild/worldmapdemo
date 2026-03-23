import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

import { json, csv, scaleOrdinal, schemeOranges, schemeSpectral, geoAlbersUsa } from "d3";
import * as topojson from "topojson-client";
import { Row, Col, Container } from "react-bootstrap";

import { WorldMap } from "../components/worldmap";
import { Legend } from "../components/legend";

const mapUrl = "https://cdn.jsdelivr.net/npm/visionscarto-world-atlas@1/world/110m.json";
const csvUrl = "https://gist.githubusercontent.com/hogwild/1cd42bbfecfc53ed264e9801d82c0977/raw/88504396037d8d5f2dce8b5fd722570377659d24/worldCountries.csv";

function useMap(jsonPath) {
    const [data, setData] = React.useState(null);
    React.useEffect(() => {
        json(jsonPath).then(topoJsonData => {
            setData(topojson.feature(topoJsonData, topoJsonData.objects.countries))});
    }, []);
    return data;
}

function useData(csvPath){
    const [dataAll, setData] = React.useState(null);
    React.useEffect(() => {
        csv(csvPath).then(data => {
            data.forEach(d => {
                d.gdp_md_est = +d.gdp_md_est;
                d.pop_est = +d.pop_est;
            });
            setData(data);
        });
    }, []);
    return dataAll;
}

function Geomap() {
    const SVG_WIDTH = 1000;
    const SVG_HEIGHT = 600;
    const margin = {left: 50, right: 50, top: 50, bottom: 50};
    const rawData  = useData(csvUrl);
    const map = useMap(mapUrl);
    if (!map || !rawData) {
            return <pre>Loading...</pre>;
        };
    console.log(rawData);
    console.log(map);
    // console.log(geoAlbersUsa());
    const width = SVG_WIDTH - margin.left - margin.right;
    const height = SVG_HEIGHT - margin.top - margin.bottom;
    const income_grp = rawData.map(d => d.income_grp);
    const incomeLevels = income_grp.filter((a, b) => income_grp.indexOf(a) === b).sort().reverse();
    console.log(incomeLevels);
    const colormap = scaleOrdinal(schemeOranges[incomeLevels.length])
            .domain(incomeLevels);
    // const colormap = scaleOrdinal(schemeSpectral[incomeLevels.length])
    //         .domain(incomeLevels);

    return (
        <Container>
            <Row>
                <Col lg={12}>
                    <svg width={'100%'} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
                        <g>
                            <WorldMap map={map} colormap={colormap} projection={"geoEqualEarth"} width={width} height={height}
                            data={rawData} /> 
                            <Legend x={50} y={SVG_HEIGHT/2} colormap={colormap} incomeLevels={incomeLevels}/>
                        </g>
                    </svg>
                </Col>
            </Row>
    </Container>
)}


export default Geomap
// ReactDOM.render(<Geomap />, document.getElementById("root"));
