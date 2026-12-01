import * as Cesium from "cesium"


// 天地图底图
const token = import.meta.env.VITE_TDT_TOKEN
const tdtUrl = 'https://t{s}.tianditu.gov.cn/'
const subdomains = ['0', '1', '2', '3', '4', '5', '6', '7']
    // 影像
    export function tianDiTuImg() {
        const imgMap = new Cesium.UrlTemplateImageryProvider({
            url: tdtUrl + 'DataServer?T=img_w&x={x}&y={y}&l={z}&tk=' + token,
            subdomains: subdomains,
            tilingScheme: new Cesium.WebMercatorTilingScheme(),
            maximumLevel: 18
        })
        return imgMap
    }
    // 矢量
    export function tianDiTuVec() {
        const vecMap = new Cesium.UrlTemplateImageryProvider({
            url: tdtUrl + 'DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=' + token,
            subdomains: subdomains,
            tilingScheme: new Cesium.WebMercatorTilingScheme(),
            maximumLevel: 18
        })
        return vecMap
    }
    // 地形晕染
    export function tianDiTuTer() {
        const terMap = new Cesium.UrlTemplateImageryProvider({
            url: tdtUrl + 'DataServer?T=ter_w&x={x}&y={y}&l={z}&tk=' + token,
            subdomains: subdomains,
            tilingScheme: new Cesium.WebMercatorTilingScheme(),
            maximumLevel: 18
        })
        return terMap
    }