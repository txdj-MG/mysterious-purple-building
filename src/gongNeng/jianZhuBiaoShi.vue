<template>
    <div ref="domPosition"
        v-show ="name"
        class=" absolute h-8 w-50 bg-white z-10 pointer-events-none" 
    >{{ name }}</div>
</template>

<script setup lang="ts">

import * as Cesium from "cesium"
import { ref, onUnmounted } from "vue"


let name = ref<string | null>(null) // 当前选中建筑名称
const domPosition = ref<HTMLDivElement | null>(null) // 当前建筑名称弹窗的 DOM 引用

let color: Cesium.Color | null = null
let positions: Cesium.Cartesian3[] | null = null // 当前建筑底面顶点坐标组
let lighted: Cesium.Entity | null = null // 上一次选中建筑实体

// viewer
let viewer: Cesium.Viewer | null = null
let postRenderCb: (() => void) | null = null

function createViewerJ(v: Cesium.Viewer) {
    viewer = v
    postRenderCb = () => {
        datePosition(center(positions))
    } // 渲染弹窗
    viewer.scene.postRender.addEventListener(postRenderCb)
}
    
// 建筑信息获取
function sxunBuilding(event: {position: Cesium.Cartesian2}) {
    if (viewer) {
        const lou = viewer.scene.pick(event.position)
        if (Cesium.defined(lou) && lou.id instanceof Cesium.Entity) {
            // 获取名字
            name.value = lou.id.properties?.name?.getValue() ?? '我不到这哪啊'
            // 获取坐标
            positions = lou.id.polygon.hierarchy.getValue().positions
            // 获取上一次选中建筑
            Lighted(lighted)
            // 获取颜色
            color = lou.id.polygon.material.color.getValue(Cesium.JulianDate.now());
            Light(lou.id)
            lighted = lou.id

        } else {
            name.value = null
            if (lighted) { Lighted(lighted) }
            lighted = null

            return null
        }
    }
}

// 建筑中心坐标计算
function center(positions: Cesium.Cartesian3[] | null): Cesium.Cartesian3 | null {
    if (positions && positions.length > 0) {
        const center = new Cesium.Cartesian3(0, 0, 0)
        for (const pos of positions) {
            Cesium.Cartesian3.add(center, pos, center)
        }
        Cesium.Cartesian3.divideByScalar(center, positions.length, center)
        return center
    } else {
        return null
    }
}

// 建筑名称弹窗跟随建筑效果
function datePosition(center: Cesium.Cartesian3 | null) {
    if (center && viewer) {
        let srceenPosition = Cesium.SceneTransforms.worldToWindowCoordinates(viewer.scene, center) ?? null
        if (srceenPosition && domPosition.value) {
            domPosition.value.style.left = srceenPosition.x + 'px'
            domPosition.value.style.top = srceenPosition.y + 'px'
        }
    }
}

// 高亮显示
function Light(light: Cesium.Entity | null) {
    if (light && light.polygon && color) {
        light.polygon.material = new Cesium.ColorMaterialProperty(
            color.withAlpha(0.6)
        )
    }
}
// 去除高亮
function Lighted(lighted: Cesium.Entity | null) {
    if (lighted && lighted.polygon && color) {
        lighted.polygon.material = new Cesium.ColorMaterialProperty(
            color.withAlpha(1)
        )
    }
}

onUnmounted(() => {
    if (viewer && !viewer.isDestroyed() && postRenderCb) {
        viewer.scene.postRender.removeEventListener(postRenderCb)
    }
    postRenderCb = null
    viewer = null
    lighted = null
    positions = null
    name.value = null
})

defineExpose({
    sxunBuilding,
    createViewerJ
})
</script>
