import * as Cesium from "cesium"
import geojsonUrl from '../shuJu/sxunJianZhu/sxunJianZhuOsmEnd.geojson?url'

// 矢量数据添加: 异步
export async function sxun(viewer: Cesium.Viewer): Promise<void> {
    const dataSource = await Cesium.GeoJsonDataSource.load(geojsonUrl, {
        fill: Cesium.Color.fromCssColorString('#8a6ba4'),
        stroke: Cesium.Color.fromCssColorString('#8a6ba4').withAlpha(0)
    })
    viewer.dataSources.add(dataSource)
    console.log('矢量数据加载完毕')
    // 高度拉伸
    dataSource.entities.values.forEach(entity => {
        const height = entity.properties?.height?.getValue() as number | undefined
        if (entity.polygon) {
            entity.polygon.extrudedHeight = new Cesium.ConstantProperty(height ?? 10)
        }
    })
}
