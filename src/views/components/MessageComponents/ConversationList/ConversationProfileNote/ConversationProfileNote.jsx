import React from 'react';
import styles from './ConversationProfileNote.module.css';
// import { useProfilePageViewModel } from '../../../../../viewmodels/ProfileViewModel/useProfilePageViewModel';
import ProfileAvatar from '@/views/components/Profile/ProfileAvatar/ProfileAvatar';
// import ProfileNoteModal from '@/views/components/Profile/ProfileNoteModal/ProfileNoteModal'
import PropTypes from 'prop-types';
const ConversationProfileNote = ({ user, setIsModalOpenNote }) => {
  // const { user,
  //     // isModalOpenNote,
  //     setIsModalOpenNote,
  //     // note,
  //     // charCount,
  //     // handleNoteInput, noteRef
  // } = useProfilePageViewModel();
  return (
    <div className={styles['conversation-profile-note']}>
      <div className={styles['conversation-profile-note_avtContainer']}>
        <ProfileAvatar
          user={user}
          onOpenNoteModal={() => {
            console.log('Đã nhấn vào Note...');
            setIsModalOpenNote(true);
          }}
          style={{ height: '74px', width: '74px', margin: '0' }}
        />
        <label className={styles['conversation-profile-note_lable']}>Your note</label>
      </div>
      {/* {isModalOpenNote && (
                <ProfileNoteModal
                    isOpen={isModalOpenNote}
                    handleClose={() => setIsModalOpenNote(false)}
                    note={note}
                    noteRef={noteRef}
                    charCount={charCount}
                    user={user}
                    handleNoteInput={handleNoteInput}
                />
            )} */}
    </div>
  );
};
ConversationProfileNote.propTypes = {
  user: PropTypes.object.isRequired,
  setIsModalOpenNote: PropTypes.func.isRequired,
};
export default ConversationProfileNote;
