<template>
    <el-container>
        <el-header style="padding: 0;">
            <el-menu class="el-menu-demo" mode="horizontal" background-color="#545c64" text-color="#fff"
                active-text-color="#ffd04b"   @select="handleSelect">
                <div class="logo">
                    AI infra 平台系统
                </div>
                <el-menu-item index="/main/first" @clikc="gotoUrl('/main/first')">数据平台</el-menu-item>
                <el-menu-item index="/main/second" @clikc="gotoUrl('/main/second')">仿真平台</el-menu-item>
                <div class="user-dropdown">
                    <el-dropdown trigger="hover">
                        <div class="user-avatar">
                            <el-avatar :size="32" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"></el-avatar>
                        </div>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
            </el-menu>
        </el-header>
        <div id="page-main-container">
            <RouterView></RouterView>
        </div>
    </el-container>
</template>
<script setup lang="ts">
import { onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'
import { microApps } from "@/common/micro-app.ts"
import { registerMicroApps,start } from "qiankun";
import { ElMessage } from 'element-plus'

const router = useRouter()

const handleSelect=(key:string)=>{
    gotoUrl(key)
}

const gotoUrl=(url:string)=>{
    history.pushState(null, url, url);
}

const handleLogout = () => {
    localStorage.removeItem('isLogin')
    ElMessage.success('退出成功')
    router.push('/login')
}

onBeforeMount(() => {
    const windowPbj: any = window
    if (!windowPbj.qiankunStarted) {
        registerApp();
        start();
    }

})

const registerApp = () => {
   try {
    registerMicroApps(microApps)
   } catch (error) {
    console.log('error',error)
   }
}

</script>

<style scoped>
.el-menu-demo {
    position: relative;
    .logo{
        font-size: 20px;
        font-weight: bold;
        color: #fff;
        padding: 10px 20px;
        border-radius: 5px;
        /* background-color: #667eea; */
        margin-left: 20px;
    }
}

.user-dropdown {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
}

.user-avatar {
    display: flex;
    align-items: center;
}

.user-avatar:hover {
    opacity: 0.8;
}
</style>