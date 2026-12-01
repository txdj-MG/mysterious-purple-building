import * as Cesium from "cesium"

export function xiangJi(viewer: Cesium.Viewer) {
    // 山西师大坐标
    const sxun = Cesium.Cartesian3.fromDegrees(112.656, 37.745, 10)
    const sxunFT = Cesium.Cartesian3.fromDegrees(112.656, 37.73, 800)
    // 计算方向
    const direction = Cesium.Cartesian3.subtract(sxun, sxunFT, new Cesium.Cartesian3())
    Cesium.Cartesian3.normalize(direction, direction)
    // 计算 up
    const up = new Cesium.Cartesian3(0, 0, 1)
    const transform = Cesium.Transforms.eastNorthUpToFixedFrame(sxunFT)
    const worldUp = Cesium.Matrix4.multiplyByPointAsVector(transform, up, new Cesium.Cartesian3())
    // 相机飞行
    viewer.camera.flyTo({
        destination: sxunFT,
        orientation: {
            direction: direction,
            up: worldUp,
        }
    })
}