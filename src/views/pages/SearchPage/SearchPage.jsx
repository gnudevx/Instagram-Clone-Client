import SearchLayout from '@/views/layouts/SearchLayout/SearchLayout';
import RightBarItem from '@/views/components/Rightbar/RightbarItem/RightbarItem.jsx';
import imageLogin from '@/assets/image_login.webp';
import styles from './SearchPage.module.css';
import { SearchInput } from '@/views/components/SearchInput/SearchInput';
import { MdOutlineClose } from 'react-icons/md';

// ====================== Dữ liệu giả ======================
let mockSearchData = [
  { image: imageLogin, username: 'ted', fullName: 'TED Talks' },
  { image: imageLogin, username: 'voxdotcom', fullName: 'Vox' },
  { image: imageLogin, username: 'mkbhd', fullName: 'Marques Brownlee' },
  { image: imageLogin, username: 'veritasilum', fullName: 'Veritasium' },
  { image: imageLogin, username: 'lewishamilton', fullName: 'Lewis Hamilton' },
  { image: imageLogin, username: 'openaidalle', fullName: 'DALL E by OpenAiI' },
  { image: imageLogin, username: 'openaidalle', fullName: 'DALL E by OpenAiI' },
  { image: imageLogin, username: 'openaidalle', fullName: 'DALL E by OpenAiI' },
];

/**
 * @component SearchPage
 * Hiển thị giao diện tìm kiếm user khi ấn vô nút Search ở Leftbar.
 *
 * @param {Function} handleClick - Dùng để gọi API xóa user khỏi lịch sử tìm kiếm.
 */
const SearchPage = () => {
  const handleClick = (index) => {
    console.log('Remove item: ', index);
  };
  return (
    <SearchLayout>
      {/* Header: Bao gồm tiêu đề và thanh input Search */}
      <div className={styles['searchLayout__header']}>
        <h1>Search</h1>
        <SearchInput />
        <div className={styles['searchLayout__header-divide']}></div>
      </div>

      {/* Content: Hiển thị lịch sử tìm kiếm các user */}
      <div className={styles['searchLayout__content']}>
        <div className={styles['searchLayout__content-header']}>
          <h3>Recent</h3>
          <span>Clear all</span>
        </div>

        {/* Dữ liệu user đã được tìm kiếm */}
        <div className={styles['searchLayout__content-result']}>
          {mockSearchData.map((item, index) => (
            <div className={styles['searchLayout__content-result__item']} key={index}>
              <RightBarItem
                image={item.image}
                username={item.username}
                content={item.fullName}
                isFamous={true}
                isStory={true}
                buttonText={<MdOutlineClose size={22} />}
                onClick={() => {
                  return handleClick(index);
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </SearchLayout>
  );
};

export default SearchPage;
