import { useLocation, useNavigate } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';

import EmptyPosts from '@/views/components/Profile/ProfileTabs/EmptyPosts/EmptyPosts';
import EmptySaved from '@/views/components/Profile/ProfileTabs/EmptySaved/EmptySaved';
import EmptyTagged from '@/views/components/Profile/ProfileTabs/EmptyTagged/EmptyTagged';
import PostsGrid from '@/views/components/Profile/ProfileTabs/PostsGrid/PostsGrid';
import useLazyLoadList from '@/hooks/LazyLoading/useLazyLoadList';

import userService from '@/services/userService';
// import profilePlaceholder from '@/assets/image_login.webp';

// Hook ViewModel quản lý logic hiển thị các tab trên trang hồ sơ người dùng.
const useProfileTabsViewModel = ({
  userPosts, // Bài đăng của người dùng
  savedPosts, // Bài đăng đã lưu
  taggedPosts, // Bài đăng được gắn thẻ
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Xác định tab hiện tại từ URL.
  const pathTab = location.pathname.split('/').pop();
  const validTabs = ['posts', 'saved', 'tagged'];
  const currentTab = validTabs.includes(pathTab) ? pathTab : 'posts';
  const [tabDataCurrent, setTabDataCurrent] = useState({
    posts: [],
    saved: [],
    tagged: [],
  });
  const [tabData, setTabData] = useState({
    posts: { data: userPosts, empty: <EmptyPosts /> },
    saved: { data: savedPosts, empty: <EmptySaved /> },
    tagged: { data: taggedPosts, empty: <EmptyTagged /> },
  });

  const [hasMoreData, setHasMoreData] = useState(-1);

  // Hàm xử lý khi chuyển đổi tab.
  const handleTabClick = useCallback(
    (tabName) => {
      if (tabName === 'posts') navigate('/profile');
      else navigate(`/profile/${tabName}`);
    },
    [navigate]
  );

  // Xử lý khi nhấp vào một bài đăng.
  const handlePostClick = (post) => {
    console.log('Clicked post:', post);
    // navigate(`/p/${post.id}`);
  };
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        if (currentTab === 'posts') {
          setHasMoreData(1);
          const lastId =
            tabData[currentTab].data.length > 0
              ? tabData[currentTab].data[tabData[currentTab].data.length - 1].id
              : null;
          console.log('lastId:', lastId);
          // Gọi API theo cursor
          const res = await userService.getPostsByUserIdCursor(lastId, 12);
          // const res = await userService.getPostsByUserId(1, 12); // page=0, pageSize=3
          console.log('res:', res);
          setHasMoreData(res.hasMore);
          setTabData((prev) => ({
            ...prev,
            [currentTab]: {
              ...prev[currentTab],
              data: [...prev[currentTab].data, ...res.data],
            },
          }));
        }
      } catch (error) {
        console.error('Error fetching initial posts:', error);
      }
    };
    if (
      hasMoreData === true &&
      tabDataCurrent[currentTab].length === tabData[currentTab].data.length && 
      tabData[currentTab].data.length > 0
    ) {
      fetchInitialData();
    }
    if (hasMoreData === -1 && tabData[currentTab].data.length === 0) { // Chỉ fetch khi chưa có dữ liệu
      fetchInitialData();
    }
  }, [tabDataCurrent[currentTab]]);
  // Lazy load hook áp dụng cho data của tab hiện tại sử dụng thêm lazyloading
  const { items, loaderRef, isLoading } = useLazyLoadList(
    async (page, pageSize) => {
      return tabData[currentTab].data.slice(page * pageSize, (page + 1) * pageSize);
    },
    tabDataCurrent[currentTab],
    tabData[currentTab].data, // initialData là array
    3,
    currentTab
  );

  useEffect(() => {
    if (isLoading === true) return;
    setTabDataCurrent((prev) => ({
      ...prev,
      [currentTab]: items, // Cập nhật với data đã lazy load
    }));
  }, [currentTab, items]);

  // Hàm render nội dung tương ứng với tab đang chọn.
  const renderTabContent = () => {
    const empty = tabData[currentTab].empty;
    return tabDataCurrent[currentTab].length === 0 ? (
      empty
    ) : (
      <PostsGrid posts={tabDataCurrent[currentTab]} onClickPost={handlePostClick} />
    );
  };

  // Trả về các giá trị và hàm cần thiết cho component sử dụng.
  return {
    currentTab,
    handleTabClick,
    renderTabContent,
    loaderRef,
    isLoading,
  };
};

export default useProfileTabsViewModel;
