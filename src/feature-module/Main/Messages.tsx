import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../core/common/Breadcrumb/breadcrumb'

import ImageWithBasePath from '../../core/common/imageWithBasePath'
import { Link } from 'react-router-dom'
import { all_routes } from '../router/all_routes'
import apiService from '../../services/api/api.service'
import { useAuth } from '../../context/AuthContext'
import ProfileCard from '../Instructor/common/profileCard'
import InstructorSidebar from '../Instructor/common/instructorSidebar'

const Message = () => {
  const [showSearch, setShowSearch] = useState<any>(false);
  const [messages, setMessages] = useState<any>([]);
  const [tutors, setTutors] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const { idToken, apiUser } = useAuth();
  // console.log('+++', idToken)
  // let idToken = 'eyJhbGciOiJSUzI1NiIsImtpZCI6Ijk1MWRkZTkzMmViYWNkODhhZmIwMDM3YmZlZDhmNjJiMDdmMDg2NmIiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoidmluYXkgYmFuZGFyYXB1IiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0xnMmRkcFdxQk1pUFpwcFhqUFNwbkZkX0QxaVpBSnVmRkdtU3V3clhvcm15eEVPdz1zOTYtYyIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS9lZHVxdWVuY2hlci1kZXYiLCJhdWQiOiJlZHVxdWVuY2hlci1kZXYiLCJhdXRoX3RpbWUiOjE3NTM2Njg0MzUsInVzZXJfaWQiOiI1M3FZYWd6c1pqUld6cFdvTVBSQ3E5blMzMG8yIiwic3ViIjoiNTNxWWFnenNaalJXenBXb01QUkNxOW5TMzBvMiIsImlhdCI6MTc1Mzg4NjEzNCwiZXhwIjoxNzUzODg5NzM0LCJlbWFpbCI6ImJhbmRhcmFwdXZpbmF5QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7Imdvb2dsZS5jb20iOlsiMTEzMzYyNTAxNTUzNTA0MzQ0NjkyIl0sImVtYWlsIjpbImJhbmRhcmFwdXZpbmF5QGdtYWlsLmNvbSJdfSwic2lnbl9pbl9wcm92aWRlciI6Imdvb2dsZS5jb20ifX0.GPCym58HFz6VVGfAb_sqOVAW4jKvWkXriG2fajmBJwZ4_m_rbcwrXgm_PBBFhU5xu9c0zPgKK75roBc9lHCzdc-TAgl3evGxwlUL2YtJFr2an444LDfv5G3PzCCfn3V_f8BYVjaMa7KeNPyppj059nujiWjtABmhQP8ZZi_87Vp-UFS_wUWdy5HQTNmZJ3b_i-XtjGy7AMXE2gfsU5I7Lthf-peAy7cTmFSJqTD6m_JHIyq46DDhEYO8ZoP3w1jzH4KKj1-pQrmigdZ64wJYCjXRHElV-r4s79e6CfDwl9P1NyLZUHuk-sLfnkZHG_N-JROrsrp3hTnXchsDAK_ybw';
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [messageInput, setMessageInput] = useState('');

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !activeChatId || !apiUser?.id) return;
    try {
      await apiService.sendTextMessage(activeChatId, apiUser.id, messageInput.trim(), 'text', idToken||'');
      // Optionally, fetch messages again or optimistically add to chatMessages
      const response = await apiService.getChatMessagesRest(activeChatId, 50, 0, idToken||'');
      setChatMessages(response.data || []);
      setMessageInput('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };
  // console.log('chat messages', chatMessages);



  useEffect(() => {
    fetchMessages();
    fetchTutors();
  }, [idToken]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
    } else {
      const filtered = tutors.filter((tutor: any) =>
        tutor.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tutor.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(filtered);
    }
  }, [searchTerm, tutors]);

  const fetchMessages = async () => {
    try {
      if (!idToken || !apiUser?.id) {
        console.error('No idToken or user ID available for fetching messages.');
        return;
      }
      const response = await apiService.listUserChats(apiUser.id, 'learner', idToken);
      setMessages(response.data);
      console.log('Fetched messages:', response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  // Fetch all tutors for search
  const fetchTutors = async () => {
    try {
      const response = await apiService.browseTutors({}, idToken || '');
      console.log('Fetched tutors:', response.data);
      setTutors(response.data || []);
    } catch (error) {
      console.error('Error fetching tutors:', error);
    }
  };

  // Handle chat click: only start chat if no existing chatId, otherwise just load messages
  const handleChatClick = async (chat: any) => {
    setLoadingChat(true);
    try {
      // If chat.id exists, just load messages for that chat
      if (chat.id) {
        setActiveChatId(chat.id);
        const response = await apiService.getChatMessagesRest(chat.id, 50, 0, idToken||'');
        setChatMessages(response.data || []);
      } else {
        // No existing chat, so start a new one
        console.log('chat:', chat);
        const learner_id = apiUser?.id || '';
        const tutor_id = chat.tutor_id || chat.id;

        console.log('Starting chat between learner and tutor:', { learner_id, tutor_id });
        const startResponse = await apiService.createOrFindChat(learner_id, tutor_id, idToken||'');
        console.log('Start chat response:', startResponse);
        const chatId = startResponse.data?.id;
        if (chatId) {
          setActiveChatId(chatId);
          const response = await apiService.getChatMessagesRest(chatId, 50, 0, idToken||'');
          setChatMessages(response.data || []);
        } else {
          setActiveChatId(null);
          setChatMessages([]);
          console.error('No valid chatId returned from startChat');
        }
      }
    } catch (error) {
      console.error('Error starting or loading chat:', error);
      setChatMessages([]);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <>
      {/* <Breadcrumb title='Messages' /> */}
      <div className="content">
        <div className="container">
          {/* <ProfileCard /> */}
          <div className="row h-full">
            {/* <InstructorSidebar /> */}
            <div className="col-lg-12">
              <div className="instructor-message">
                <h5 className="page-title">Messages</h5>
                <div className="row">
                  {/* Chat User List */}
                  <div className="col-lg-5">
                    <div className="chat-cont-left">
                      <div className="chat-card  mb-0 flex-fill">
                        <div className="chat-header">
                          <div className="input-icon">
                            <span className="input-icon-addon">
                              <i className="isax isax-search-normal-1 fs-14" />
                            </span>
                            <input
                              type="text"
                              className="form-control form-control-md"
                              placeholder="Search tutors..."
                              value={searchTerm}
                              onChange={e => setSearchTerm(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="chat-body chat-users-list chat-scroll">
                          {searchTerm.trim() !== '' ? (
                            searchResults.length > 0 ? (
                              searchResults.map((tutor: any) => (
                                <div
                                  key={tutor.id}
                                  className="d-flex justify-content-between align-items-center chat-member"
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => handleChatClick({
                                    id: null,
                                    learner_id: apiUser?.data?.id,
                                    tutor_id: tutor.id,
                                    tutor: tutor
                                  })}
                                >
                                  <div className="d-flex align-items-center">
                                    <div className="avatar avatar-lg online avatar-rounded flex-shrink-0 me-2">
                                      <ImageWithBasePath src={tutor.photo || 'assets/img/user/user-02.jpg'} alt="User Image" />
                                    </div>
                                    <div>
                                      <h6 className="fs-16 fw-medium mb-1 d-flex align-items-center">
                                        {tutor.name || "Tutor"}
                                      </h6>
                                      <p>{tutor.email}</p>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="text-center w-100 py-4">No tutors found.</div>
                            )
                          ) : (
                            messages && messages.length > 0 ? (
                              messages.map((msg: any) => (
                                <div
                                  key={msg.id}
                                  className="d-flex justify-content-between align-items-center chat-member"
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => handleChatClick(msg)}
                                >
                                  <div className="d-flex align-items-center">
                                    <div className="avatar avatar-lg online avatar-rounded flex-shrink-0 me-2">
                                      <ImageWithBasePath src={msg.tutor.photo} alt="User Image" />
                                    </div>
                                    <div>
                                      <h6 className="fs-16 fw-medium mb-1 d-flex align-items-center">
                                        {msg.tutor.name || "Tutor"}
                                        <span className="msg-count badge badge-secondary d-flex align-items-center justify-content-center rounded-circle ms-2">
                                          {msg.unread_count || 0}
                                        </span>
                                      </h6>
                                      <p>{msg.last_message_at ? new Date(msg.last_message_at).toLocaleString() : "Just Now"}</p>
                                    </div>
                                  </div>
                                  <div className="flex-grow-1">
                                    <div className="text-end">
                                      <div className="d-flex align-items-center justify-content-end">
                                        <i className="fa-solid fa-check" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="text-center w-100 py-4">No messages found.</div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Chat User List */}
                  {/* Chat Content */}
                  <div className="col-lg-7 chat-cont-right chat-window-long">
                    {/* Chat History */}
                    <div className="chat-two-card chat-window mb-0 shadow-none flex-fill">
                      {loadingChat ? (
                        <div className="text-center py-5">Loading chat...</div>
                      ) : activeChatId ? (
                        <>
                          <div className="border-0 p-0 position-relative">
                            <div className="msg_head">
                              <div className="d-flex bd-highlight align-items-center">
                                <Link
                                  id="back_user_list"
                                  to="#"
                                  className="back-user-list"
                                  onClick={() => setActiveChatId(null)}
                                >
                                  <i className="fas fa-chevron-left" />
                                </Link>
                                <div className="avatar avatar-lg avatar-rounded flex-shrink-0 me-2">
                                  {(() => {
                                    const activeChat = messages.find((msg: any) => msg.id === activeChatId);
                                    const photo = activeChat?.tutor?.photo || 'assets/img/user/user-02.jpg';
                                    return (
                                      <ImageWithBasePath src={photo} alt="User" />
                                      
                                    )
                                  })()}
                                </div>
                                <div>
                                  <h6 className="fs-16 mb-1">
                                    {/* Display tutor name if available */}
                                    {(() => {
                                      const activeChat = messages.find((msg: any) => {
                                        // If chat.id is string, compare directly
                                        return msg.id === activeChatId;
                                      });
                                      return activeChat?.tutor?.name || 'Tutor';
                                    })()}
                                  </h6>
                                </div>
                                <div className="d-flex align-items-center send-action">
                                  <Link
                                    to="#"
                                    className="btn chat-search-btn send-action-btn"
                                    data-bs-toggle="tooltip"
                                    data-bs-placement="bottom"
                                    aria-label="Search"
                                    data-bs-original-title="Search"
                                    onClick={() => setShowSearch(!showSearch)}
                                  >
                                    <i className="isax isax-search-normal-14" />
                                  </Link>
                                  <Link
                                    className="btn no-bg send-action-btn rounded-circle"
                                    to="#"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                  >
                                    <i className="text-gray-5 fa-solid fa-ellipsis-vertical fs-18" />
                                  </Link>
                                  <ul className="dropdown-menu dropdown-menu-end p-3">
                                    <li>
                                      <Link to={all_routes.homeone} className="dropdown-item">
                                        <i className="isax isax-close-circle me-2" />
                                        Close Chat
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="fa-solid fa-volume-xmark me-2" />
                                        Mute Notification
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="isax isax-clock me-2" />
                                        Disappearing Message
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="isax isax-refresh me-2" />
                                        Clear Message
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="isax isax-trash me-2" />
                                        Delete Chat
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="fa-regular fa-thumbs-down me-2" />
                                        Report
                                      </Link>
                                    </li>
                                    <li>
                                      <Link to="#" className="dropdown-item">
                                        <i className="fa-solid fa-ban me-2" />
                                        Block
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* ...existing code for chat search... */}
                          <div className="msg_card_body chat-scroll">
                            <ul className="list-unstyled p-0">
                              {chatMessages.length > 0 ? (
                                chatMessages.map((message: any, idx: number) => (
                                  <li key={message.id || idx} className={message.sender === 'me' ? 'sent-message-group' : 'media received'}>
                                    {message.sender !== 'me' ? (
                                      <ul>
                                        <li className="media sent d-flex align-items-end">
                                          <div className="media-body flex-grow-1">
                                            <div className="msg-box">
                                              <div className="d-flex align-items-end justify-content-end mb-1">
                                                <div className="avatar avatar-md avatar-rounded flex-shrink-0 ms-2">
                                                  <ImageWithBasePath src="assets/img/user/user-01.jpg" alt="User Image " />
                                                </div>
                                                <div className="position-relative">
                                                  <div className="d-flex align-items-center justify-content-end mb-1">
                                                    <div className="d-flex align-items-center">
                                                      <i className="fa-solid fa-check-double me-2 text-success fs-12" />
                                                      <p className="mb-0">{message.created_at ? new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : ''}</p>
                                                      <i className="fa-solid fa-circle text-gray-1 fs-7 mx-1" />
                                                    </div>
                                                    <h6 className="fs-14 fw-normal d-flex align-items-center">You</h6>
                                                  </div>
                                                  <div>
                                                    <div className="sent-message">
                                                      <p>{message.message}</p>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </li>
                                      </ul>
                                    ) : (
                                      <div className="d-flex align-items-end mb-1">
                                        <div className="avatar avatar-md avatar-rounded flex-shrink-0 me-2">
                                          <ImageWithBasePath src="assets/img/user/user-02.jpg" alt="User Image " />
                                        </div>
                                        <div className="media-body flex-grow-1">
                                          <div className="d-flex align-items-center mb-1">
                                            <h6 className="fs-14 fw-normal d-flex align-items-center">{message.chat_id}</h6>
                                            <div className="d-flex align-items-center">
                                              <i className="fa-solid fa-circle text-gray-1 fs-7 mx-1" />
                                              <p>{message.created_at ? new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : ''}</p>
                                            </div>
                                          </div>
                                          <div className="msg-box">
                                            <div className="position-relative">
                                              <div className="d-flex align-items-center ">
                                                <div className="received-message me-2">
                                                  <p>{message.message}</p>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </li>
                                ))
                              ) : (
                                <li className="text-center py-4">No messages found.</li>
                              )}
                            </ul>
                          </div>
                          <div className="chat-footer border-0 pt-0">
                            <div className="d-flex align-items-center">
                              <div className="d-flex align-items-center chat-input-icons">
                                <Link
                                  className="btn no-bg"
                                  to="#"
                                  data-bs-toggle="dropdown"
                                >
                                  <i className="text-gray-5 fa-solid fa-ellipsis-vertical" />
                                </Link>
                                <div className="dropdown-menu dropdown-menu-end p-3">
                                  <Link to="#" className="dropdown-item">
                                    <i className="isax isax-camera me-2" />
                                    Camera
                                  </Link>
                                  <Link to="#" className="dropdown-item">
                                    <i className="isax isax-gallery me-2" />
                                    Gallery
                                  </Link>
                                  <Link to="#" className="dropdown-item">
                                    <i className="isax isax-audio-square me-2" />
                                    Audio
                                  </Link>
                                  <Link to="#" className="dropdown-item">
                                    <i className="isax isax-location me-2" />
                                    Location
                                  </Link>
                                  <Link to="#" className="dropdown-item">
                                    <i className="isax isax-user-cirlce-add me-2" />
                                    Contact
                                  </Link>
                                </div>
                                <div className="form-item emoj-action-foot">
                                  <Link to="javascrip:void(0);" className="action-circle">
                                    <i className="text-gray-5  fa-regular fa-face-smile" />
                                  </Link>
                                  <div className="emoj-group-list-foot down-emoji-circle">
                                    <ul>
                                      <li>
                                        <Link to="#">
                                          <ImageWithBasePath
                                            src="assets/img/icons/emonji-02.svg"
                                            alt="Icon"
                                          />
                                        </Link>
                                      </li>
                                      <li>
                                        <Link to="#">
                                          <ImageWithBasePath
                                            src="assets/img/icons/emonji-05.svg"
                                            alt="Icon"
                                          />
                                        </Link>
                                      </li>
                                      <li>
                                        <Link to="#">
                                          <ImageWithBasePath
                                            src="assets/img/icons/emonji-06.svg"
                                            alt="Icon"
                                          />
                                        </Link>
                                      </li>
                                      <li>
                                        <Link to="#">
                                          <ImageWithBasePath
                                            src="assets/img/icons/emonji-07.svg"
                                            alt="Icon"
                                          />
                                        </Link>
                                      </li>
                                      <li>
                                        <Link to="#">
                                          <ImageWithBasePath
                                            src="assets/img/icons/emonji-08.svg"
                                            alt="Icon"
                                          />
                                        </Link>
                                      </li>
                                      <li className="add-emoj">
                                        <Link to="#">
                                          <i className="isax isax-add" />
                                        </Link>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <Link to="#">
                                  <i className="isax isax-microphone-2 text-gray-5" />
                                </Link>
                              </div>
                              <div className="chat-input me-2">
                                <input
                                  className="form-control"
                                  placeholder="Type your message here..."
                                  value={messageInput}
                                  onChange={e => setMessageInput(e.target.value)}
                                  onKeyDown={e => {
                                    if (e.key === 'Enter') handleSendMessage();
                                  }}
                                />
                              </div>
                              <div>
                                <button className="btn btn-secondary btn_send" onClick={handleSendMessage}>
                                  <i
                                    className="isax isax-send-1 text-white"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-5">Select a chat to view messages.</div>
                      )}
                    </div>
                  </div>
                  {/* /Chat Content */}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Message
