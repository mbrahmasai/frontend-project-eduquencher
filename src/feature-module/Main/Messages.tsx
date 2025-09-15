import React, { useEffect, useState, useRef } from 'react'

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
  // Chat API extra features state (for dev tools)
  const [wsHealth, setWsHealth] = useState<any>(null);
  const [apiHealth, setApiHealth] = useState<any>(null);
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]); // global
  const [chatOnlineUsers, setChatOnlineUsers] = useState<any[]>([]); // for current chat
  const [userOnlineStatus, setUserOnlineStatus] = useState<any>(null); // for chat partner
  const [userStatusMsg, setUserStatusMsg] = useState('');
  const [systemMsgResult, setSystemMsgResult] = useState<any>(null);
  const [bookingMsgResult, setBookingMsgResult] = useState<any>(null);
  const [paymentMsgResult, setPaymentMsgResult] = useState<any>(null);
  const [websocketStats, setWebsocketStats] = useState<any>(null);
  const [showDevTools, setShowDevTools] = useState(false);
  // Message type and meta
  const [messageType, setMessageType] = useState<'text'|'booking'|'payment'|'system'>('text');
  const [metaInput, setMetaInput] = useState('');
  // Self online status and user status dropdown
  const [selfOnlineStatus, setSelfOnlineStatus] = useState<any>(null);
  const [selfStatus, setSelfStatus] = useState('online');

  const { idToken, apiUser } = useAuth();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [total, setTotal] = useState<number | null>(null);
  const limit = 20;
  const [offset, setOffset] = useState(0);
    // --- WebSocket Integration State ---
  const wsRef = useRef<WebSocket|null>(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [wsError, setWsError] = useState<string|null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<any>(null);

  // Health check functions
  const checkWsHealth = async () => {
    try {
      const res = await apiService.chatWsHealthCheck();
      setWsHealth(res);
    } catch (err) { setWsHealth('Error'); }
  };
  const checkApiHealth = async () => {
    try {
      const res = await apiService.chatApiHealthCheck();
      setApiHealth(res);
    } catch (err) { setApiHealth('Error'); }
  };
  // Online users
  const fetchAllOnlineUsers = async () => {
    try {
      const res = await apiService.getAllOnlineUsers(idToken ?? undefined);
      setOnlineUsers(res.data || res);
    } catch (err) { setOnlineUsers([]); }
  };
  // Fetch online users in chat by chatId
  const fetchChatOnlineUsersById = async (chatId: string) => {
    try {
      const res = await apiService.getOnlineUsersInChat(chatId, idToken ?? undefined);
      setChatOnlineUsers(res.data || res);
    } catch (err) { setChatOnlineUsers([]); }
  };
  // User online status (for chat partner)
  const fetchUserOnlineStatus = async (userId: string) => {
    try {
      const res = await apiService.getUserOnlineStatus(userId, idToken || '');
      setUserOnlineStatus(res.data || res);
    } catch (err) { setUserOnlineStatus('Error'); }
  };
  // Self online status
  const fetchSelfOnlineStatus = async () => {
    if (!apiUser?.data.id) return;
    try {
      const res = await apiService.getUserOnlineStatus(apiUser.data.id, idToken || '');
      console.log('Auth token', idToken);
      console.log('Fetched self online status:', res);
      setSelfOnlineStatus(res.data || res);
    } catch (err) { setSelfOnlineStatus('Error'); }
  };
  // Set user status
  const handleSetUserStatus = async (status: string, msg = '') => {
    try {
      const res = await apiService.setUserStatus(apiUser?.data.id, status, msg, idToken || '');
      console.log('Set status response:', res);
      setUserStatusMsg('Status updated');
      setSelfStatus(res.data.status);
      fetchSelfOnlineStatus();
    } catch (err) { setUserStatusMsg('Error'); }
  };
  // Websocket stats
  const fetchWebsocketStats = async () => {
    try {
      const res = await apiService.getWebsocketStats(idToken || '');
    
      setWebsocketStats(res.data || res);
    } catch (err) { setWebsocketStats('Error'); }
  };
  // Send system message
  const handleSendSystemMessage = async () => {
    if (!activeChatId) return;
    try {
      const res = await apiService.sendSystemMessage(activeChatId, 'System message from UI', { foo: 'bar' }, idToken || '');
      setSystemMsgResult(res);
    } catch (err) { setSystemMsgResult('Error'); }
  };
  // Send booking message
  const handleSendBookingMessage = async () => {
    if (!activeChatId) return;
    try {
      const res = await apiService.sendBookingMessage(activeChatId, apiUser?.data.id, 'Booking message from UI', { bookingId: 'demo123' }, idToken || '');
      setBookingMsgResult(res);
    } catch (err) { setBookingMsgResult('Error'); }
  };
  // Send payment message
  const handleSendPaymentMessage = async () => {
    if (!activeChatId) return;
    try {
      const res = await apiService.sendPaymentMessage(activeChatId, apiUser?.data.id, 'Payment message from UI', { paymentId: 'paydemo123' }, idToken || '');
      setPaymentMsgResult(res);
    } catch (err) { setPaymentMsgResult('Error'); }
  };

  // Developer Tools Panel (collapsible)
  const DevToolsPanel = () => (
    <div className="mb-3">
      {/* <button className="btn btn-link p-0 mb-2" style={{fontSize:'0.95em'}} onClick={() => setShowDevTools(v => !v)}>
        {showDevTools ? 'Hide' : 'Show'} Developer Tools
      </button> */}
      {showDevTools && (
        <div className="card card-body bg-light border mb-2">
          <div className="mb-2">
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={checkWsHealth}>WS Health</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={checkApiHealth}>API Health</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={fetchAllOnlineUsers}>All Online Users</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={() => activeChatId && fetchChatOnlineUsersById(activeChatId)}>Chat Online Users</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={() => fetchUserOnlineStatus(apiUser?.data.id)}>My Online Status</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={() => handleSetUserStatus('online')}>Set Online</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={() => handleSetUserStatus('away')}>Set Away</button>
            <button className="btn btn-sm btn-outline-primary me-2 mb-1" onClick={fetchWebsocketStats}>Websocket Stats</button>
            <button className="btn btn-sm btn-outline-success me-2 mb-1" onClick={handleSendSystemMessage}>Send System Msg</button>
            <button className="btn btn-sm btn-outline-success me-2 mb-1" onClick={handleSendBookingMessage}>Send Booking Msg</button>
            <button className="btn btn-sm btn-outline-success me-2 mb-1" onClick={handleSendPaymentMessage}>Send Payment Msg</button>
          </div>
          <div style={{fontSize:'0.9em'}}>
            {wsHealth && <div>WS Health: {JSON.stringify(wsHealth)}</div>}
            {apiHealth && <div>API Health: {JSON.stringify(apiHealth)}</div>}
            {onlineUsers && onlineUsers.length > 0 && <div>Online Users: {JSON.stringify(onlineUsers)}</div>}
            {chatOnlineUsers && chatOnlineUsers.length > 0 && <div>Chat Online Users: {JSON.stringify(chatOnlineUsers)}</div>}
            {userOnlineStatus && <div>User Online Status: {JSON.stringify(userOnlineStatus)}</div>}
            {userStatusMsg && <div>Status Msg: {userStatusMsg}</div>}
            {websocketStats && <div>Websocket Stats: {JSON.stringify(websocketStats)}</div>}
            {systemMsgResult && <div>System Msg Result: {JSON.stringify(systemMsgResult)}</div>}
            {bookingMsgResult && <div>Booking Msg Result: {JSON.stringify(bookingMsgResult)}</div>}
            {paymentMsgResult && <div>Payment Msg Result: {JSON.stringify(paymentMsgResult)}</div>}
          </div>
        </div>
      )}
    </div>
  );

  // Send message: try websocket, fallback to REST
  const handleSendMessage = async () => {
    if (!messageInput.trim() || !activeChatId || !apiUser?.data.id) return;
    const tempId = `temp_${Date.now()}`;
    const payload = {
      type: 'send_message',
      message: messageInput.trim(),
      message_type: messageType,
      tempId,
      ...(metaInput && messageType !== 'text' ? { meta: (() => { try { return JSON.parse(metaInput); } catch { return metaInput; } })() } : {})
    };
    if (wsRef.current && wsConnected) {
      try {
        wsRef.current.send(JSON.stringify(payload));
        setMessageInput('');
        setMetaInput('');
        setMessageType('text');
      } catch (e) {
        setWsError('WebSocket send failed, using REST');
        await sendMessageRestFallback();
      }
    } else {
      await sendMessageRestFallback();
    }
  };

  // REST fallback for sending message
  const sendMessageRestFallback = async () => {
    try {
      await apiService.sendTextMessage(
        activeChatId || '',
        messageType === 'system' ? 'system' : apiUser.data.id,
        messageInput.trim(),
        messageType,
        idToken||''
      );
      const response = await apiService.getChatMessagesRest(activeChatId || '', 50, 0, idToken||'');
      const msgs = response.data || [];
      const uniqueMsgs = Array.isArray(msgs) ? Object.values(msgs.reduce((acc, m) => { acc[m.id] = m; return acc; }, {})) : msgs;
      setChatMessages(uniqueMsgs);
      setMessageInput('');
      setMetaInput('');
      setMessageType('text');
    } catch (error) {
      setWsError('REST send failed');
    }
  };

  // Typing indicator logic
  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessageInput(e.target.value);
    if (wsRef.current && wsConnected) {
      try {
        wsRef.current.send(JSON.stringify({ type: 'typing', isTyping: true }));
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
          wsRef.current && wsRef.current.send(JSON.stringify({ type: 'typing', isTyping: false }));
        }, 2000);
      } catch {}
    }
  };

  // Mark message as read/delivered
  const markMessageStatus = (messageId: string, status: 'mark_read'|'mark_delivered') => {
    if (wsRef.current && wsConnected) {
      wsRef.current.send(JSON.stringify({ type: status, messageId }));
    }
  };

  // Handle chat click: open chat, connect websocket, fallback to REST if needed
  const handleChatClick = async (chat: any) => {
    setLoadingChat(true);
    try {
      let chatId = chat.id;
      let partnerId = chat.tutor?.user_id || chat.tutor_id || chat.id;
      if (!chatId) {
        const learner_id = apiUser?.data.id || '';
        const tutor_id = chat.tutor.user_id || chat.id;
        const startResponse = await apiService.createOrFindChat(learner_id, tutor_id, idToken||'');
        console.log('Create or find chat response:', startResponse);
        chatId = startResponse.data?.id;
      }
      if (chatId) {
        setActiveChatId(chatId);
        connectWebSocket(chatId);
        fetchChatOnlineUsersById(chatId);
        if (partnerId && partnerId !== apiUser?.data.id) fetchUserOnlineStatus(partnerId);
        const response = await apiService.getChatMessagesRest(chatId || '', 50, 0, idToken || '');
      const msgs = response.data || [];
      const uniqueMsgs = Array.isArray(msgs) ? Object.values(msgs.reduce((acc, m) => { acc[m.id] = m; return acc; }, {})) : msgs;
      setChatMessages(uniqueMsgs);
      } else {
        setActiveChatId(null);
        setChatMessages([]);
        console.error('No valid chatId returned from startChat');
      }
    } catch (error) {
      console.error('Error starting or loading chat:', error);
      setChatMessages([]);
    } finally {
      setLoadingChat(false);
    }
  };

  // WebSocket connect/disconnect logic
  const connectWebSocket = (chatId: string) => {
    // Cleanup previous
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setWsConnected(false);
    setWsError(null);
    setChatMessages([]);
    if (!apiUser?.data.id) return;
    const wsUrl = `ws://eduquencher.net:8080/user/ws/chats/${chatId}?userId=${apiUser.data.id}`;
    try {
      const ws = new window.WebSocket(wsUrl);
      wsRef.current = ws;
      ws.onopen = () => {
        setWsConnected(true);
        setWsError(null);
        // Optionally, fetch messages via REST for initial load
        apiService.getChatMessagesRest(chatId, 50, 0, idToken||'').then(response => {
          const msgs = response.data || [];
          const uniqueMsgs = Array.isArray(msgs) ? Object.values(msgs.reduce((acc, m) => { acc[m.id] = m; return acc; }, {})) : msgs;
          setChatMessages(uniqueMsgs);
        });
      };
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'message') {
            setChatMessages(prev => {
              // Deduplicate by id
              const all = [...prev, data.message];
              const unique = Object.values(all.reduce((acc, m) => { acc[m.id] = m; return acc; }, {}));
              return unique;
            });
          } else if (data.type === 'typing') {
            setIsTyping(!!data.isTyping);
            if (data.isTyping && typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
            if (data.isTyping) {
              typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 3000);
            }
          } else if (data.type === 'mark_read' || data.type === 'mark_delivered') {
            // Optionally update message status in UI
          }
        } catch (e) { /* ignore */ }
      };
      ws.onerror = (e) => {
        setWsError('WebSocket error');
        setWsConnected(false);
      };
      ws.onclose = () => {
        setWsConnected(false);
      };
    } catch (e) {
      setWsError('WebSocket connection failed');
      setWsConnected(false);
    }
  };

  // Cleanup websocket on unmount or chat change
  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    fetchMessages();
    fetchTutors();
    fetchAllOnlineUsers();
    fetchSelfOnlineStatus();
  }, [idToken]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
    } else {
      const filtered = tutors.filter((tutor: any) =>
        tutor.display_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tutor.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(filtered);
    }
  }, [searchTerm, tutors]);

  const fetchMessages = async () => {
    try {
      if (!idToken || !apiUser?.data.id) {
        console.error('No idToken or user ID available for fetching messages.');
        return;
      }
      const response = await apiService.listUserChats(apiUser.data.id, 'learner', idToken);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const params = {
    status: 'completed',
    limit: String(limit),
    offset: String(offset),
  };

  // Fetch all tutors for search
  const fetchTutors = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiService.gettutorquestionnaireprofiles(params);
      setTutors(res.profiles || []);
      if (typeof res.total === 'number') setTotal(res.total);
    } catch (err) {
      setError('Failed to load tutor profiles');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-chat-app" style={{background: 'linear-gradient(120deg, #f8fafc 0%, #e0e7ef 100%)', minHeight: '100vh'}}>
      <div className="container-fluid px-0" style={{maxWidth: 1400}}>
        <div className="row justify-content-center g-4">
          {/* Sidebar */}
          <div className="col-12 col-md-4 col-lg-4">
            <div className="card shadow-lg border-0 rounded-4 p-0 bg-white h-100" style={{minHeight: 600}}>
              <div className="card-body pb-0">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h4 className="fw-bold mb-0" style={{letterSpacing: 0.5}}>Chats</h4>
                  <span className="badge rounded-pill bg-success px-3 py-2" style={{fontSize: '0.95em'}}>
                    <i className="fa-solid fa-circle me-1" style={{fontSize:'0.7em'}} /> {onlineUsers.length} online
                  </span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <select className="form-select form-select-sm w-auto me-2 rounded-pill" value={selfStatus} onChange={e => handleSetUserStatus(e.target.value)}>
                    <option value="online">Online</option>
                    <option value="away">Away</option>
                    <option value="busy">Busy</option>
                    <option value="offline">Offline</option>
                  </select>
                  {selfOnlineStatus && typeof selfOnlineStatus === 'object' && (
                    <span className="badge rounded-pill ms-2" style={{background:selfOnlineStatus.status==='online'?'#28a745':'#adb5bd',color:'#fff',fontSize:'0.8em'}}>
                      {selfOnlineStatus.status==='online' ? 'Online' : selfOnlineStatus.status==='away' ? 'Away' : selfOnlineStatus.status==='busy' ? 'Busy' : 'Offline'}
                    </span>
                  )}
                </div>
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white border-end-0 rounded-start-pill"><i className="fa fa-search text-muted" /></span>
                  <input
                    type="text"
                    className="form-control border-start-0 rounded-end-pill"
                    placeholder="Search tutors..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="list-group list-group-flush chat-list-scroll" style={{maxHeight: 480, overflowY: 'auto'}}>
                {searchTerm.trim() !== '' ? (
                  searchResults.length > 0 ? (
                    searchResults.map((tutor: any) => (
                      <div
                        key={tutor.id}
                        className="list-group-item list-group-item-action border-0 d-flex align-items-center gap-3 py-3 px-4 bg-transparent hover-bg-light"
                        style={{cursor: 'pointer', borderRadius: 16, transition: 'background 0.2s'}}
                        onClick={() => handleChatClick({
                          id: null,
                          learner_id: apiUser?.data?.id,
                          tutor_id: tutor.user_id,
                          tutor: tutor
                        })}
                      >
                        <div className="position-relative">
                          <img src={tutor.photo || 'assets/img/user/user-02.jpg'} alt="User" className="rounded-circle shadow-sm" width={48} height={48} />
                          <span className="position-absolute bottom-0 end-0 translate-middle p-1 bg-success border border-light rounded-circle" style={{width:12, height:12}}></span>
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{tutor.display_name || "Tutor"}</div>
                          <div className="text-muted small">{tutor.email}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center w-100 py-4 text-muted">No tutors found.</div>
                  )
                ) : (
                  messages && messages.length > 0 ? (
                    messages.map((msg: any, idx: number) => (
                      <div
                        key={`${msg.id}-${idx}`}
                        className={`list-group-item list-group-item-action border-0 d-flex align-items-center gap-3 py-3 px-4 bg-transparent hover-bg-light${activeChatId === msg.id ? ' active-chat' : ''}`}
                        style={{cursor: 'pointer', borderRadius: 16, transition: 'background 0.2s'}}
                        onClick={() => handleChatClick(msg)}
                      >
                        <div className="position-relative">
                          <img src={msg.tutor.photo} alt="User" className="rounded-circle shadow-sm" width={48} height={48} />
                          <span className="position-absolute bottom-0 end-0 translate-middle p-1 bg-success border border-light rounded-circle" style={{width:12, height:12}}></span>
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-semibold d-flex align-items-center">
                            {msg.tutor.name || "Tutor"}
                            {msg.unread_count > 0 && (
                              <span className="badge bg-danger ms-2 rounded-circle" style={{fontSize:'0.8em', minWidth:22}}>{msg.unread_count}</span>
                            )}
                          </div>
                          <div className="text-muted small">{msg.last_message_at ? new Date(msg.last_message_at).toLocaleString() : "Just Now"}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center w-100 py-4 text-muted">No messages found.</div>
                  )
                )}
              </div>
            </div>
          </div>
          {/* Chat Window */}
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4 p-0 bg-glass position-relative" style={{minHeight: 600, backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.85)'}}>
              {loadingChat ? (
                <div className="d-flex flex-column align-items-center justify-content-center py-5" style={{minHeight:'40vh'}}>
                  <div className="spinner-border text-primary mb-3" role="status" />
                  <div>Loading chat...</div>
                </div>
              ) : activeChatId ? (
                <>
                  <div className="border-0 p-0 position-relative rounded-top-4" style={{background:'#f4f7fb', borderBottom:'1px solid #e5e5e5'}}>
                    <div className="d-flex align-items-center gap-3 px-4 py-3">
                      <button className="btn btn-light btn-sm rounded-circle shadow-sm me-2" onClick={() => setActiveChatId(null)}><i className="fas fa-chevron-left" /></button>
                      <div className="position-relative">
                        <img src={(messages.find((msg: any) => msg.id === activeChatId)?.tutor?.photo) || 'assets/img/user/user-02.jpg'} alt="User" className="rounded-circle shadow-sm" width={48} height={48} />
                        <span className="position-absolute bottom-0 end-0 translate-middle p-1 bg-success border border-light rounded-circle" style={{width:12, height:12}}></span>
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-bold fs-10">
                          {(messages.find((msg: any) => msg.id === activeChatId)?.tutor?.name) || 'Tutor'}
                          {userOnlineStatus && typeof userOnlineStatus === 'object' && (
                            <span className="badge rounded-pill ms-2" style={{background:userOnlineStatus.status==='online'?'#28a745':'#adb5bd',color:'#fff',fontSize:'0.8em'}}>
                              {userOnlineStatus.status==='online' ? 'Online' : userOnlineStatus.status==='away' ? 'Away' : 'Offline'}
                            </span>
                          )}
                        </div>
                        {userOnlineStatus && userOnlineStatus.last_seen && (
                          <div className="text-muted small">Last seen: {new Date(userOnlineStatus.last_seen).toLocaleString()}</div>
                        )}
                      </div>
                      <div className="d-flex align-items-center gap-2 position-relative">
                        {/* <span className="text-primary small p-4"><i className="fa-solid fa-users me-1" />In chat: {chatOnlineUsers.length}</span> */}
                        <div className="dropdown">
                          <button className="btn btn-light btn-sm rounded-circle shadow-sm" type="button" id="chatDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                            <i className="fa-solid fa-ellipsis-vertical" />
                          </button>
                          <ul className="dropdown-menu dropdown-menu-end p-2" aria-labelledby="chatDropdown" style={{minWidth:220}}>
                            <li>
                              <Link to='#' className="dropdown-item">
                                <i className="isax isax-close-circle me-2" /> Close Chat
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="fa-solid fa-volume-xmark me-2" /> Mute Notification
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="isax isax-clock me-2" /> Disappearing Message
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="isax isax-refresh me-2" /> Clear Message
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="isax isax-trash me-2" /> Delete Chat
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="fa-regular fa-thumbs-down me-2" /> Report
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="dropdown-item">
                                <i className="fa-solid fa-ban me-2" /> Block
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="chat-messages px-4 py-4" style={{background:'#f7f8fa', minHeight:'40vh', maxHeight:'45vh', overflowY:'auto'}}>
                    <ul className="list-unstyled p-0 m-0">
                      {loadingChat ? (
                        <li className="text-center py-4">Loading messages...</li>
                      ) : chatMessages.length > 0 ? (
                        chatMessages.map((message: any, idx: number) => (
                          <li key={message.id || idx} className={message.sender === 'me' ? 'd-flex justify-content-end mb-3' : 'd-flex justify-content-start mb-3'}>
                            <div className={message.sender === 'me' ? 'chat-bubble chat-bubble-me shadow-sm' : 'chat-bubble chat-bubble-them shadow-sm'}>
                              <div className="small text-muted mb-1" style={{fontSize:'0.85em'}}>
                                {message.sender === 'me' ? 'You' : (messages.find((msg: any) => msg.id === activeChatId)?.tutor?.name || 'Tutor')}
                                <span className="ms-2">{message.created_at ? new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : ''}</span>
                              </div>
                              <div>{message.message}</div>
                            </div>
                          </li>
                        ))
                      ) : (
                        <li className="text-center py-4 text-muted">No messages found.</li>
                      )}
                    </ul>
                  </div>
                  <div className="chat-footer border-0 pt-0 px-4 pb-4 bg-white rounded-bottom-4" style={{borderTop:'1px solid #e5e5e5'}}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <label className="me-2 mb-0" style={{fontSize:'0.95em'}}>Type:</label>
                      <select className="form-select form-select-sm w-auto me-2 rounded-pill" value={messageType} onChange={e => setMessageType(e.target.value as any)}>
                        <option value="text">Text</option>
                        <option value="booking">Booking</option>
                        <option value="payment">Payment</option>
                        <option value="system">System</option>
                      </select>
                      {(messageType !== 'text') && (
                        <input
                          className="form-control form-control-sm w-50 me-2 rounded-pill"
                          placeholder="Meta (JSON)"
                          value={metaInput}
                          onChange={e => setMetaInput(e.target.value)}
                        />
                      )}
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <input
                        className="form-control flex-grow-1 rounded-pill shadow-sm"
                        placeholder="Type your message here..."
                        value={messageInput}
                        onChange={handleTyping}
                        onKeyDown={e => {
                          if (e.key === 'Enter') handleSendMessage();
                        }}
                        style={{border:'1px solid #d1d5db', paddingLeft:'16px'}}
                      />
                      <button className="btn btn-primary rounded-circle px-3 py-2 shadow-sm" style={{fontSize:'1.2em'}} onClick={handleSendMessage}>
                        <i className="isax isax-send-1 text-white" aria-hidden="true" />
                      </button>
                      {/* {wsError && <span className="text-danger ms-2 small">{wsError}</span>} */}
                    </div>
                  </div>
                  {isTyping && <div className="text-muted small mt-2">Partner is typing...</div>}
                </>
              ) : (
                <div className="d-flex flex-column align-items-center justify-content-center py-5" style={{minHeight:'40vh'}}>
                  <i className="fa-regular fa-comments fa-3x text-muted mb-3" />
                  <div className="text-muted">Select a chat to view messages.</div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Optionally, add DevToolsPanel below for debugging */}
        <div className="row justify-content-center mt-4">
          <div className="col-12 col-md-10 col-lg-8">
            <DevToolsPanel />
          </div>
        </div>
      </div>
      {/* Modern chat bubble styles */}
      <style>{`
        .chat-bubble {
          max-width: 70%;
          padding: 14px 20px;
          border-radius: 1.5rem;
          font-size: 1.05em;
          background: #fff;
          margin-bottom: 2px;
          word-break: break-word;
        }
        .chat-bubble-me {
          background: linear-gradient(120deg, #4f8cff 0%, #6fd6ff 100%);
          color: #fff;
          align-self: flex-end;
        }
        .chat-bubble-them {
          background: #f1f3f7;
          color: #222;
          align-self: flex-start;
        }
        .hover-bg-light:hover, .active-chat {
          background: #eaf2ff !important;
        }
        .bg-glass {
          background: rgba(255,255,255,0.85) !important;
          backdrop-filter: blur(8px);
        }
        .chat-list-scroll {
          scrollbar-width: thin;
          scrollbar-color: #b3c6e0 #f8fafc;
        }
        .chat-list-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .chat-list-scroll::-webkit-scrollbar-thumb {
          background: #b3c6e0;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
}

export default Message
