import { defineStore } from "pinia";
import { ref } from "vue";


export const useBlogStore = defineStore('blogStore', () => {
    const blogs = ref([
        {
            id: 1, 
            title: "what is pinia store", 
            content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        }, 
        {
            id: 2, 
            title: "what is Lorem", 
            content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        },
    ])

    function addBlog(formData){
        blogs.value.push(formData)
    }

    function deleteBlog(id){
        blogs.value = blogs.value.filter(x => x.id != id)
    }

    return {blogs, addBlog, deleteBlog}
})