<template>
    
</template>

<script setup lang="ts">
import * as Cesium from "cesium"
import { onUnmounted } from "vue"

const props = defineProps<{
    mode: string
}>()

let viewer: Cesium.Viewer | null = null
function createViewerB(v: Cesium.Viewer) { viewer = v }

function biaoZhu(event: { position: Cesium.Cartesian2 }) {
    if (viewer) {
        const lou = viewer.scene.pick(event.position)
        if (Cesium.defined(lou) && lou.id instanceof Cesium.Entity) {
            if (!lou.id.polygon) return
            // 标注
            if (props.mode === 'BiaoZhu') {
                lou.id.polygon.material = new Cesium.ColorMaterialProperty(
                    Cesium.Color.fromCssColorString('#F3F9A7')
                )
                console.log('【子】已为黄色')
            }else if (props.mode === 'CaChu') {
                lou.id.polygon.material = new Cesium.ColorMaterialProperty(
                    Cesium.Color.fromCssColorString('#8a6ba4')
                )
                console.log('【子】已恢复为紫色')
            } 
        }
    }
}

onUnmounted(() => {
    viewer = null
})

defineExpose({
    createViewerB,
    biaoZhu
})
</script>
