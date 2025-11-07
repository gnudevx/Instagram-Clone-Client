import EmptyState from '../EmptyState/EmptyState';
import PostsGrid from '../Profile/ProfileTabs/PostsGrid/PostsGrid';
import RightBarItem from '../Rightbar/RightbarItem/RightbarItem';
import styles from './ProfileTrailerModal.module.css';
import imageLogin from '@/assets/image_login.webp';
import { LuUserPlus } from 'react-icons/lu';
const user = {
  username: 'quangthanh12025',
  fullname: 'Thành Nguyễn',
  avatarUrl: imageLogin,
  postsCount: 0,
  followersCount: 4,
  followingCount: 3,
  bio: 'chưa có gì',
  hasStory: 1,
  newViewer: 1,
  posts: [
    { id: 'p1', imageUrl: imageLogin, caption: 'My first post!' },
    { id: 'p2', imageUrl: imageLogin, caption: 'Learning React.' },
    { id: 'p3', imageUrl: imageLogin, caption: 'Hello world.' },
  ],
  isAccountPrivate: true,
};
const Icon = () => (
  <i
    data-visualcompletion="css-img"
    style={{
      backgroundImage: 'url("https://static.cdninstagram.com/rsrc.php/v4/y-/r/0qSQcHrCNzw.png")',
      backgroundPosition: '0px 0px',
      backgroundSize: 'auto',
      width: '48px',
      height: '48px',
      backgroundRepeat: 'no-repeat',
      display: 'inline-block',
    }}
  ></i>
);

export const ProfileTrailerModal = () => {
  return (
    <div className={styles['profileTrailerModal']}>
      <div className={styles['profileTrailerModal__info']}>
        <RightBarItem key="user_info" username={'Text'} content={'text'} image={imageLogin} />
      </div>
      <div className={styles['profileTrailerModal__statistics']}>
        <div className={styles['profileTrailerModal__statistics-post']}>
          <p className={styles['profileTrailerModal__statistics-countPost']}>1</p>
          <div className={styles['profileTrailerModal__statistics-titlePost']}>posts</div>
        </div>
        <div className={styles['profileTrailerModal__statistics-followers']}>
          <p className={styles['profileTrailerModal__statistics-countFollower']}>612</p>
          <div className={styles['profileTrailerModal__statistics-titleFollower']}>followers</div>
        </div>
        <div className={styles['profileTrailerModal__statistics-following']}>
          <p className={styles['profileTrailerModal__statistics-countFollowing']}>6,512</p>
          <div className={styles['profileTrailerModal__statistics-titleFollowing']}>following</div>
        </div>
      </div>
      <div className={styles['profileTrailerModal__posts']}>
        {user.isAccountPrivate ? (
          <EmptyState
            icon={Icon}
            heading={'Account private'}
            description={"When quoctuanvua4 shares photos and reels, you'll see them here."}
          />
        ) : (
          <PostsGrid posts={user.posts} onClickPost={() => console.log('Post Clicked')} />
        )}
      </div>
      <div
        className={styles['profileTrailerModal__follow']}
        onClick={() => console.log('Follow Clicked')}
      >
        <span className={styles['profileTrailerModal__follow-icon']}>
          <LuUserPlus size={17} />
        </span>
        <p>Follow</p>
      </div>
    </div>
  );
};
