import { tianDiTuImg, tianDiTuTer, tianDiTuVec } from "../shuJuJiaZai/tianDiTu"
import * as Cesium from "cesium"

export function diTu(tu: "img" | "vec" | "ter", viewer: Cesium.Viewer | null) {
    if (viewer) {
        viewer.imageryLayers.removeAll()
        let diTu: Cesium.UrlTemplateImageryProvider | null = null
        if (tu === "ter") { diTu = tianDiTuTer() }
        else if (tu === "vec") { diTu = tianDiTuVec() }
        else { diTu = tianDiTuImg() }

        if(diTu){ viewer.imageryLayers.addImageryProvider(diTu) }
    }
}
