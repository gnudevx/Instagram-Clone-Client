import { useState, useCallback, useEffect } from 'react';
import useInfiniteScroll from './useInfiniteScroll';
// Hook chung để lazy-load danh sách (ảnh, post, item bất kỳ)
export default function useLazyLoadList(fetchDataFn, currentData, initialData = [], pageSize = 5,currentTab) {
  // state lưu danh sách hiện tại đã load
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const hasMore = items.length < initialData.length;

  useEffect(() => {
    if (currentData.length === 0) {
      setItems(initialData.slice(0, pageSize));
      setPage(1);
      setIsLoading(false);
      console.log('1');
    } else {
      setItems(currentData);
      setPage(Math.ceil(currentData.length / pageSize));
      console.log('2');
    }
  }, [currentTab,initialData]);

  // hàm load thêm data
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return; // tránh gọi trùng
    setIsLoading(true);

    // Sử dụng setTimeout để tạo độ trễ 1 giây (1000ms)
    setTimeout(async () => {
      // có thể fetch API hoặc slice từ local data
      const nextData = await fetchDataFn(page, pageSize);

      // gộp vào list hiện có
      setItems((prev) => [...prev, ...nextData]);
      setPage((prev) => prev + 1);
      setIsLoading(false);
    }, 1000); // 1000ms = 1 giây
  }, [isLoading, hasMore, page, fetchDataFn]);

  // hook scroll theo dõi khi chạm "loaderRef" thì gọi loadMore
  const loaderRef = useInfiniteScroll(loadMore, hasMore, isLoading);

  // return các biến cần thiết cho ViewModel
  return { items, loaderRef, isLoading };
}
