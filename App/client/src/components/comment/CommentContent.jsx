import React, { useEffect, useRef, useState } from 'react'
import commentToggle from '../../assets/img/comment_toggle.png';
import { FaPencil } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import axios from 'axios';

const CommentContent = (props) => {
    const [modalFlag, setModalFlag] = useState(false);
    const [editFlag, setEditFlag] = useState(false);
    const [comment, setComment] = useState('');
    const [password, setPassword] = useState('');
    const ref = useRef();
    useOnClickOutside(ref, () => setModalFlag(false));

    const beginEdit = () => {
        setModalFlag(false);
        const enteredPassword = prompt('비밀번호를 입력해주세요:');
        if (!enteredPassword) return;

        setPassword(enteredPassword);
        setComment(props.comment.comment);
        setEditFlag(true);
    };

    const SubmitHandler = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/comment/edit', { comment, password, commentId: props.comment._id });
            setEditFlag(false);
            setPassword('');
            props.onChange();
        } catch (error) {
            alert(error.response?.status === 403 ? '비밀번호가 일치하지 않습니다.' : '댓글 수정에 실패했습니다.');
            if (error.response?.status === 403) {
                setEditFlag(false);
                setPassword('');
            }
        }
    };

    const DeleteHandler = async () => {
        setModalFlag(false);
        const enteredPassword = prompt('비밀번호를 입력해주세요:');
        if (!enteredPassword || !window.confirm('정말로 삭제하시겠습니까?')) return;

        try {
            await axios.post('/api/comment/delete', { password: enteredPassword, commentId: props.comment._id });
            props.onChange();
        } catch (error) {
            alert(error.response?.status === 403 ? '비밀번호가 일치하지 않습니다.' : '댓글 삭제에 실패했습니다.');
        }
    };

    return (
        <div className="comment_view ko">
            <div className="avata"></div>
            <div className="text">
                <span>
                    <span className="author">{props.comment.nickName}</span>
                    <span className="date">{new Date(props.comment.uploadTime).toLocaleString()}</span>
                </span>
                <div className='comment_cont'>
                    {editFlag ? (
                        <form onSubmit={SubmitHandler}>
                            <input
                                className='comment'
                                type='text'
                                value={comment}
                                onChange={(e) => { setComment(e.currentTarget.value) }}
                            />
                            <div>
                                <button type="submit">수정</button>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setEditFlag(false);
                                        setPassword('');
                                    }}
                                >취소</button>
                            </div>

                        </form>
                    ) : (
                        <p className='comment'>{props.comment.comment}</p>
                    )}

                    <div className='comment_toggle'>
                        <span onClick={() => setModalFlag(true)}><img src={commentToggle} alt='' aria-hidden="true" /></span>
                        {modalFlag && (
                            <div className='view_list' ref={ref}>
                                <button
                                    className="modify"
                                    onClick={beginEdit}
                                >
                                    <FaPencil />
                                </button>
                                <button
                                    className="delete"
                                    onClick={DeleteHandler}
                                >
                                    <RiDeleteBin6Line />
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}

function useOnClickOutside(ref, handler) {
    useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target)) {
                return;
            }
            handler(event);
        };
        document.addEventListener("mousedown", listener);
        document.addEventListener("touchstart", listener);
        return () => {
            document.removeEventListener("mousedown", listener);
            document.removeEventListener("touchstart", listener);
        };
    }, [ref, handler]);
}

export default CommentContent