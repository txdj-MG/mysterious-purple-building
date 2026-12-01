<template>

    <div class=" relative h-full w-full z-1" id='cesiumContainer'>
        <div class=" absolute left-0 top-0 h-30 w-30 z-10 flex flex-col">
            <div @click="diTu('img', viewer)"
                class=" h-8 w-25 bg-white text-center">
            影像底图 </div>
            <div @click="diTu('vec', viewer)"
                class=" h-8 w-25 bg-white text-center border-y border-gray-300">
            矢量底图 </div>
            <div @click="diTu('ter', viewer)"
                class=" h-8 w-25 bg-white text-center">
            地形晕染底图 </div>
        </div>

        <div @click="mode = 'BiaoZhu'"
            v-show = "mode === 'Builds'"
            class=" absolute right-0 top-0 h-8 w-15 z-10 bg-white text-center">标注</div>
        <div v-show = "mode === 'BiaoZhu' || mode ===  'CaChu'"
            class=" absolute right-0 top-0 h-10 w-45 z-10 flex flex-row">
            <div class=" flex flex-row absolute right-0 top-0">
                <div v-show = 'mode === "BiaoZhu"'
                    @click="mode = 'CaChu'"
                    class="h-8 w-15 bg-white text-center">擦除</div>
                <div @click="mode = 'BiaoZhu'"
                    v-show="mode === 'CaChu'"
                    class="h-8 w-15 bg-white text-center">标注</div>
                <div @click="mode = 'Builds'"
                    class=" h-8 w-15 bg-white text-center border-l border-gray-300">退出</div>
            </div>
        </div>
    </div>
    
    <builds ref="sonBuilds"></builds>
    <biaoZhu ref="sonBiaoZhu" :mode = 'mode'></biaoZhu>
    
</template>

<script setup lang="ts">
import * as Cesium from "cesium"
import 'cesium/Build/Cesium/Widgets/widgets.css'
import { onMounted, ref, onUnmounted } from "vue"

import { createViewer } from "./shuJuJiaZai/viewer.ts"
import { diTu } from "./gongNeng/diTuQieHuan.ts"
import { sxun } from "./shuJuJiaZai/sxun.ts"
import { xiangJi } from "./gongNeng/feiXingQi.ts"
import builds from './gongNeng/jianZhuBiaoShi.vue'
import biaoZhu from './gongNeng/biaoZhu.vue'


let viewer: Cesium.Viewer | null = null
let handler: Cesium.ScreenSpaceEventHandler | null = null

// 左击事件
let mode = ref<'Builds' | 'BiaoZhu' | 'CaChu'>('Builds')
const sonBuilds = ref<any>(null)
const sonBiaoZhu = ref<any>(null)


// 整合
onMounted(async () => {
    viewer = createViewer()
    sxun(viewer)
    xiangJi(viewer)

    // 左击事件：建筑标识 + 标注
    sonBuilds.value?.createViewerJ(viewer)
    sonBiaoZhu.value?.createViewerB(viewer)

    handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
    handler.setInputAction((event: {position: Cesium.Cartesian2}) => {
        if (mode.value === 'Builds') {
            sonBuilds.value?.sxunBuilding(event)
        } else if (mode.value === 'BiaoZhu' || mode.value === 'CaChu') {
            sonBiaoZhu.value?.biaoZhu(event)
        }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
})

onUnmounted(() => {
    // 销毁鼠标事件处理器
    if (handler && !handler.isDestroyed()) {
        handler.destroy()
    }
    handler = null

    // 销毁 viewer：连带释放 WebGL 上下文、图层、数据源、canvas
    if (viewer && !viewer.isDestroyed()) {
        viewer.destroy()
    }
    viewer = null

    // 松开子组件引用
    sonBuilds.value = null
    sonBiaoZhu.value = null
})

    
</script>

<style>
    .cesium-widget-credits{
        display: none !important;
    }
</style>