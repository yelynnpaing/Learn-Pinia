<script setup>
    import { useBlogStore } from '@/stores/BlogStore';
    import { ref } from 'vue';

    const blogStore = useBlogStore()
    const title = ref("")
    const content = ref("")

    function addNewBlog (){
        const newBlog = {
            id: Math.floor(Math.random() * 1000),
            title: title.value,
            content: content.value
        }
        blogStore.addBlog(newBlog)
        title.value = ""
        content.value = ""
        // console.log(newBlog)
    }

</script>

<template>
    <form @submit.prevent="addNewBlog" class="mb-5">
        <div class="mb-2">            
            <input v-model="title" type="text" placeholder="Title...." required class="form-control" />
        </div>
        <div class="mb-2">            
            <textarea v-model="content" type="text" placeholder="content...." required class="form-control"></textarea>    
        </div>
        <button class="btn btn-primary btn-sm float-end" type="submit">
            Add Blog
        </button>
    </form>
</template>