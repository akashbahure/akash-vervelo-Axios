import { useQuery,useQueryClient,useMutation } from "@tanstack/react-query";

import { getPosts,createPost,deletePost } from "../Api/PostsApi";

export const usePosts = () => {
    return useQuery({
      queryKey: ["posts"],
      queryFn: getPosts,
    });
  };

  export const useAddPosts=()=>{
    const queryClient=useQueryClient();
    return useMutation({
        mutationFn:createPost,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["posts"]});
        }
    })
  }

  // export const useAddPosts = () => {
  //   const queryClient = useQueryClient();
  //   return useMutation({
  //     mutationFn: createPost,
  //     onSuccess: (newPost) => {
  //       queryClient.setQueryData<Post[]>(["posts"], (old = []) => [
  //         ...old,
  //         { ...newPost, id: old.length + 1 } // give it a fake ID
  //       ]);
  //     },
  //   });
  // };
  

  export const useDeletePost = () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: deletePost,
      // Optimistic update example:
      onMutate: async (id: number) => {
        await queryClient.cancelQueries({ queryKey: ["posts"] });
        const prevData = queryClient.getQueryData(["posts"]);
        queryClient.setQueryData(["posts"], (old: any) =>
          old.filter((u: any) => u.id !== id)
        );
        return { prevData };
      },
      onError: (_err, _id, context) => {
        queryClient.setQueryData(["posts"], context?.prevData); // rollback
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ["posts"] });
      },
    });
  };