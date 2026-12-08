<script setup>
import Navbar from '@/components/layout/Navbar.vue';

 
</script>

<template>
    <div class="min-h-screen bg-slate-100 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
        <div class="mx-auto">
            <Navbar/>
            <div class="mx-auto w-full max-w-6xl">
                <RouterView />
            </div>
        </div>
    </div>
</template>