import { useState } from "react";
import useLazyLoadList from "@/hooks/LazyLoading/useLazyLoadList";

/**
 * @viewmodel được sử dụng ở trang explore
 */
export default function useExplorePageViewModel(posts) {
  // sử dụng lại hook lazy load list
  const { items: displayPosts, loaderRef, isLoading } = useLazyLoadList(
    async (page, pageSize) => {
      // giả lập API: cắt từ posts
      return new Promise((resolve) => {
        setTimeout(() => {
          const nextPosts = posts.slice(page * pageSize, (page + 1) * pageSize);
          resolve(nextPosts);
        }, 2000);
      });
    },
    [],
    posts, // initialData
    5      // pageSize
  );

  const [selectedPost, setSelectedPost] = useState(null);
  const [isHeartClicked, setIsHeartClicked] = useState(false);
  const [layout, setLayout] = useState(1);

  // đổi layout hiển thị khi click nút switch
  const handleSwitchLayout = () => {
    setLayout((prev) => (prev === 2 ? 1 : prev + 1));
  };


  return {
    displayPosts,
    selectedPost,
    setSelectedPost,
    isHeartClicked,
    setIsHeartClicked,
    isLoading,
    loaderRef,
    layout,
    handleSwitchLayout,
    setLayout,
  };
}
