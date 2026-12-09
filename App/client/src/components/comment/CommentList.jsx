import React, { useEffect, useRef } from 'react';
import CommentContent from './CommentContent';

export default function CommentList({ comments, onChange }) {
    const listRef = useRef(null);
    const didScroll = useRef(false);

    useEffect(() => {
        if (!didScroll.current && comments.length) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
            didScroll.current = true;
        }
    }, [comments.length]);

    return (
        <div ref={listRef} className="comment_wrap" style={{ overflowY: 'auto', maxHeight: '400px' }}>
            {comments.map(comment => <CommentContent key={comment._id} comment={comment} onChange={onChange} />)}
        </div>
    );
}
