<script setup>
  import { useBlogStore } from './stores/BlogStore';
  import { storeToRefs } from 'pinia';
  import BlogCreate from './components/BlogCreate.vue';
  import BlogItem from './components/BlogItem.vue';

  const blogStore = useBlogStore()
  const {blogs} = storeToRefs(blogStore)
</script>

<template>
  <div class="container">
    <div class="row justify-content-center">
       <div class="d-flex justify-content-center align-items-center mt-5 mb-4">
          <img class="" src="https://pinia.vuejs.org/logo.svg" alt="Blog Logo" style="width: 35px;">
          <h5 class="text-warning">Pinia Blog</h5>
        </div>
        <div class="col-md-6">
          <BlogCreate />
          <BlogItem v-for="blog in blogs" :key="blog.id" :blog="blog"/>
        </div>
    </div>
  </div>
</template>

<style scoped>

</style>
