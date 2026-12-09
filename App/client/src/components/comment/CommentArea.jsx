import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import CommentList from './CommentList';
import CommentWrite from './CommentWrite';

export default function CommentArea() {
    const [comments, setComments] = useState([]);
    const [loadError, setLoadError] = useState(false);

    const refresh = useCallback(async () => {
        try {
            const { data } = await axios.post('/api/comment/getComments');
            if (!data.success) throw new Error('Comment list unavailable');
            setComments(data.comments);
            setLoadError(false);
        } catch {
            setLoadError(true);
        }
    }, []);

    useEffect(() => { refresh(); }, [refresh]);

    return (
        <div>
            {loadError && <p role="status">댓글을 불러오지 못했습니다. <button onClick={refresh}>다시 시도</button></p>}
            <CommentList comments={comments} onChange={refresh} />
            <CommentWrite onChange={refresh} />
        </div>
    );
}
