import React from 'react';
import PropTypes from 'prop-types';
import styles from './PostsGrid.module.css';

const PostsGrid = ({ posts, onClickPost }) => {
  if (!posts || posts.length === 0) return null;

  return (
    <div className={styles['posts-grid']}>
      {posts.map((post) => (
        <div key={post.id} className={styles['posts-grid__item']} onClick={() => onClickPost(post)}>
          <img
            src={post.medias[0].detail.url}
            alt={post.caption}
            className={styles['posts-grid__image']}
          />
        </div>
      ))}
    </div>
  );
};

PostsGrid.propTypes = {
  posts: PropTypes.array.isRequired,
  onClickPost: PropTypes.func.isRequired,
};

export default PostsGrid;
