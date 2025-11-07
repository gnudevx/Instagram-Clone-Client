import { useEffect, useRef } from 'react';

/**
 * Custom hook: useInfiniteScroll
 * Tác dụng: Giúp bạn dễ dàng implement tính năng "cuộn xuống để load thêm dữ liệu"
 * bằng cách quan sát 1 "sentinel div" ở cuối danh sách.
 *
 * @param {Function} loadMore - Hàm gọi API hoặc lấy thêm dữ liệu (khi chạm sentinel).
 * @param {boolean} hasMore   - Còn dữ liệu nữa để load hay không (nếu false thì ngừng).
 * @param {boolean} isLoading - Trạng thái đang loading (true thì không gọi loadMore lặp).
 * @param {HTMLElement|null} rootEl - Element scroll container (mặc định là window).
 */
export default function useInfiniteScroll(loadMore, hasMore, isLoading, rootEl = null) {
  // observerRef: ref này sẽ được gắn vào <div> sentinel ở cuối danh sách
  // -> IntersectionObserver sẽ theo dõi nó.
  const observerRef = useRef(null);

  useEffect(() => {
    // Nếu đang loading thì chưa cần attach observer (tránh gọi loadMore liên tục)
    if (isLoading) return;

    // Tạo một IntersectionObserver để theo dõi phần tử sentinel
    const observer = new IntersectionObserver(
      (entries) => {
        // entries[0] chính là phần tử sentinel
        if (entries[0].isIntersecting && hasMore) {
          // Nếu sentinel xuất hiện trong viewport && còn dữ liệu để load
          loadMore(); // gọi hàm load thêm dữ liệu
        }
      },
      {
        root: rootEl || null, // "null" = theo dõi so với viewport (window), 
                              // còn nếu có rootEl thì theo dõi container đó
        rootMargin: '100px',  // Load sớm hơn 100px trước khi sentinel chạm viewport
        threshold: 0.1,       // Chỉ cần 10% sentinel vào viewport là trigger
      }
    );

    // Lấy element thật từ observerRef
    const el = observerRef.current;

    // Nếu tồn tại sentinel thì observer bắt đầu theo dõi nó
    if (el) observer.observe(el);

    // Cleanup khi unmount hoặc deps thay đổi
    return () => {
      if (el) observer.unobserve(el); // dừng theo dõi sentinel cũ
    };
  }, [loadMore, hasMore, isLoading, rootEl]);

  // Trả ref ra ngoài để gắn vào sentinel div trong component
  return observerRef;
}
