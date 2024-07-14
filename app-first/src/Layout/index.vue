<template>
    <el-container class="layout-container-demo" style="min-height: calc(100vh - 60px)">
        <el-aside width="200px" style="background-color: #001529;">
            <el-menu active-text-color="#ffd04b" background-color="#001529" class="el-menu-vertical-demo" style="border: 0;"
                default-active="2" text-color="#fff">
                <el-menu-item index="1">Option 1</el-menu-item>
                <el-menu-item index="2">Option 2</el-menu-item>
                <el-menu-item index="3">Option 3</el-menu-item>
            </el-menu>
        </el-aside>

        <el-container style="background-color: #f7f7f7;">
            <el-main style="margin: 15px;background-color: #ffffff;border-radius: 10px;">
                 <router-view ></router-view>
            </el-main>
        </el-container>
    </el-container>
</template>

<script lang="ts" setup>

</script>

<style scoped></style>