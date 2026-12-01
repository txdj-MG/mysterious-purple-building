import * as Cesium from "cesium"
import {tianDiTuImg} from './tianDiTu'

export function createViewer():Cesium.Viewer {
    const viewer = new Cesium.Viewer("cesiumContainer", {
        animation: false,
        baseLayerPicker: false,
        fullscreenButton: false,
        vrButton: false,
        geocoder: false,
        homeButton: false,
        infoBox: false,
        sceneModePicker: false,
        selectionIndicator: false,
        timeline: false,
        navigationHelpButton: false,
        navigationInstructionsInitiallyVisible: false,

        baseLayer: new Cesium.ImageryLayer(tianDiTuImg())
    })
    return viewer
}

