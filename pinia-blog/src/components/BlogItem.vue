<script setup>
    import { defineProps } from 'vue';
    import { useBlogStore } from '@/stores/BlogStore';
    import { onMounted } from 'vue';
    const props = defineProps({
        blog: Object
    })

    const blogStore = useBlogStore()

    // onMounted(() => {
    //     console.log(props.blog)
    // })
</script>

<template>
    <div class="card mb-3">
        <div class="card-body my-2">
           <div class="d-flex justify-content-between">
                <h5>{{ blog.title }}</h5>
                <span class="text-danger" role="button" @click="blogStore.deleteBlog(blog.id)">                
                    <i class="bi bi-trash"></i>
                </span>                
           </div>
           <p>
                {{ blog.content }}
            </p>
        </div>
    </div>
</template>