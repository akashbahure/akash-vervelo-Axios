import axiosInstance from "./axiosInstance";

export const getPosts = async ()=>{
    const res=await axiosInstance.get("/posts")
    return res.data;
};


export const getPostById= async (id:number) =>{
    const res= await axiosInstance.get(`/posts/${id}`)
    return res.data;
}

export const createPost = async (userData: {title:string,body:string}) =>{
    const res =await axiosInstance.post("/posts",userData)
    return res.data;    
}

export const updatePost = async (id: number, userData: { title: string; body: string }) => {
    const res = await axiosInstance.put(`/posts/${id}`, userData);
    return res.data;
  };

export const deletePost =async (id:number) =>{
    const res =await axiosInstance.delete(`/posts/${id}`);
    return res.data;
}