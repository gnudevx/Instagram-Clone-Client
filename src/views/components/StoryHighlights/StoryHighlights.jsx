import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import styles from './StoryHighlights.module.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoCloseOutline } from 'react-icons/io5';
import { IoIosAdd } from 'react-icons/io';
import StoryHighlightItem from './StoryHighlightItem/StoryHighlightItem';
import CenteredModal from '@/views/components/CenteredModal/CenteredModal';
import { useStoryHighlightsViewModel } from './../../../viewmodels/ProfileViewModel/useStoryHighlightsViewModel';
import { useNavigate, useLocation } from 'react-router-dom';

const StoryHighlights = ({
  items,
  showNewButton = true,
  onStoryClick,
  newButtonFirst = false,
  uploadFromFile = false
}) => {
  const {
    handleStoryClick,
    scrollContainerRef,
    showLeftScroll,
    showRightScroll,
    scroll,
    isModalOpen,
    setIsModalOpen,
  } = useStoryHighlightsViewModel(items);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewClick = () => {
    if (uploadFromFile) {
      fileInputRef.current?.click();
    } else {
      setIsModalOpen(true);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      console.log("Selected files:", files);
      if (location.pathname === "/home") {
        navigate("/create-story", { state: { files } });
      } 
    }
  };

  const renderNewButton = () => (
    <>
      {uploadFromFile && (
        <input
          type="file"
          accept="image/*,video/*"
          multiple
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      )}
      <button
        className={styles['story-highlight']}
        onClick={handleNewClick}
      >
        <div
          className={`${styles['story-highlight__border']} ${styles['story-highlight__border--no-gradient']}`}
        >
          <div className={styles['story-highlight__content']}>
            <IoIosAdd size={77} color="rgb(199, 199, 199)" />
          </div>
        </div>
        <p className={styles['story-highlight__caption']}>New</p>
      </button>
    </>
  );

  return (
    <div className={styles.profileStory}>
      {showLeftScroll && (
        <button
          className={`${styles['scroll-button']} ${styles['scroll-button--left']}`}
          onClick={() => scroll('left')}
        >
          <FaChevronLeft />
        </button>
      )}

      <div
        className={styles['stories-highlights-container']}
        ref={scrollContainerRef}
      >
        {newButtonFirst && showNewButton && renderNewButton()}
        {items.map((item, index) => (
          <StoryHighlightItem
            key={index}
            imageUrl={item.photo.url}
            caption={item.caption}
            hasGradientBorder={item.hasGradientBorder}
            onClick={() => {
              handleStoryClick(item);
              onStoryClick?.(item);
            }}
          />
        ))}
        {!newButtonFirst && showNewButton && renderNewButton()}
      </div>

      {showRightScroll && (
        <button
          className={`${styles['scroll-button']} ${styles['scroll-button--right']}`}
          onClick={() => scroll('right')}
        >
          <FaChevronRight />
        </button>
      )}

      {!uploadFromFile && (
        <CenteredModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <div className={styles['highlight-modal']}>
            <div className={styles['highlight-modal__title']}>
              <h3 className={styles['highlight-modal__titleText']}>New Highlight</h3>
              <button
                className={styles['highlight-modal__titleIcon']}
                onClick={() => setIsModalOpen(false)}
              >
                <IoCloseOutline size={24} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Highlight Name"
              className={styles['highlight-modal__input']}
            />
            <button className={styles['highlight-modal__next-button']}>Next</button>
          </div>
        </CenteredModal>
      )}
    </div>
  );
};

StoryHighlights.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      imageUrl: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      hasGradientBorder: PropTypes.bool,
    })
  ).isRequired,
  showNewButton: PropTypes.bool,
  onStoryClick: PropTypes.func,
  newButtonFirst: PropTypes.bool,
  uploadFromFile: PropTypes.bool
};

StoryHighlights.defaultProps = {
  showNewButton: true,
  newButtonFirst: false,
  uploadFromFile: false
};

export default StoryHighlights;
