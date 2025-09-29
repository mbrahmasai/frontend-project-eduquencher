import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';
// import { useNavigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

type TimerRef = ReturnType<typeof setTimeout> | null;

interface SubChild { id: string | number; title: string; }
interface Child { id: string | number; title: string; subChildren?: SubChild[]; }
interface Category {
  id?: string | number; value?: string | number;
  title?: string; label?: string; children?: Child[];
}

const staticAcademicSubjects: { subject: string; subSections: string[] }[] = [
  { subject: 'English Language Arts', subSections: ['Phonics', 'Reading Comprehension', 'Grammar', 'Writing and grammar', 'Literature', 'Essay writing'] },
  { subject: 'Mathematics', subSections: ['Counting', 'Arithmetic', 'Fractions', 'Algebra', 'Geometry', 'Trigonometry', 'Calculus', 'Statistics'] },
  { subject: 'Science', subSections: ['Life Science', 'Earth Science', 'Physical Science', 'Biology', 'Chemistry', 'Physics', 'Environmental Science'] },
  { subject: 'Social Studies', subSections: ['Community', 'U.S. History', 'World History', 'Civics', 'Geography', 'Economics', 'Government'] },
  { subject: 'World Languages', subSections: ['Spanish', 'French', 'German', 'Latin', 'Mandarin'] },
  { subject: 'Arts', subSections: ['Visual Arts', 'Music', 'Theater', 'Dance'] },
  { subject: 'Technology & Computer Science', subSections: ['Digital Literacy', 'Coding (Scratch, Python)', 'Robotics', 'Web Design'] },
  { subject: 'Health & Physical Education', subSections: ['Nutrition', 'Fitness', 'Mental Health', 'Team Sports'] },
  { subject: 'Career & Technical Education (CTE)', subSections: ['Business', 'Marketing', 'Culinary Arts', 'Engineering', 'Agriculture'] },
  { subject: 'Life Skills', subSections: ['Financial Literacy', 'Study Skills', 'Time Management', 'College & Career Prep'] },
  { subject: 'Advanced & Specialized Courses (Grades 9–12)', subSections: ['Calculus', 'Psychology', 'Biology'] },
  { subject: 'Test Prep', subSections: ['SAT', 'ACT', 'PSAT', 'PreACT'] },
];

function Exploreheader() {
  const { idToken } = useAuth();
  const navigate = useNavigate();

  // open/hover state
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownCloseTimeout = useRef<TimerRef>(null);
  const [hoveredMain, setHoveredMain] = useState<'academic' | 'professional' | null>(null);

  // Mobile navigation state
  const [mobileNavStack, setMobileNavStack] = useState<Array<{
    type: 'main' | 'academic' | 'professional' | 'category' | 'child';
    data?: any;
    title: string;
  }>>([]);

  // professional data
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [hoveredChild, setHoveredChild] = useState<Child | { id: 'na' } | null>(null);

  // academic data
  const [showStaticAcademic, setShowStaticAcademic] = useState(false);
  const [hoveredStaticSubject, setHoveredStaticSubject] = useState<string | null>(null);
  const [hoveredSubSection, setHoveredSubSection] = useState<string | null>(null);

  // layout: anchor + positions for separate boxes
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panel1Ref = useRef<HTMLDivElement | null>(null);
  const panel2Ref = useRef<HTMLDivElement | null>(null);

  const [panelTop, setPanelTop] = useState<number>(0);
  const [panel1Left, setPanel1Left] = useState<number>(0);
  const [panel2Left, setPanel2Left] = useState<number>(0);
  const [panel3Left, setPanel3Left] = useState<number>(0);

  const computePanelHeight = () => Math.max(320, Math.floor(window.innerHeight * 0.8));
  const [panelHeightPx, setPanelHeightPx] = useState<number>(computePanelHeight());

  useEffect(() => {
    const onResize = () => setPanelHeightPx(computePanelHeight());
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  // Handle click outside to close dropdown on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (window.innerWidth < 992 && showDropdown && buttonRef.current && !buttonRef.current.parentElement?.contains(event.target as Node)) {
        console.log('Clicked outside, closing dropdown');
        closeAll();
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  useEffect(() => {
    if (!showDropdown || !buttonRef.current) return;
    const b = buttonRef.current.getBoundingClientRect();
    setPanelTop(Math.round(b.bottom));
    setPanel1Left(Math.round(b.left));
  }, [showDropdown]);

  useEffect(() => {
    if (!panel1Ref.current) return;
    const r1 = panel1Ref.current.getBoundingClientRect();
    setPanel2Left(Math.round(r1.right));
  }, [showStaticAcademic, showCategories, panelHeightPx]);
  

  useEffect(() => {
    if (!panel2Ref.current) return;
    const r2 = panel2Ref.current.getBoundingClientRect();
    setPanel3Left(Math.round(r2.right));
  }, [hoveredStaticSubject, hoveredCategory, panelHeightPx]);

  const clearDropdownTimer = () => {
    if (dropdownCloseTimeout.current) {
      clearTimeout(dropdownCloseTimeout.current);
      dropdownCloseTimeout.current = null;
    }
  };
  const closeAll = () => {
    setShowDropdown(false);
    setHoveredMain(null);
    setShowStaticAcademic(false);
    setHoveredStaticSubject(null);
    setHoveredSubSection(null);
    setShowCategories(false);
    setHoveredCategory(null);
    setHoveredChild(null);
    setMobileNavStack([]);
  };

  const isMobile = () => window.innerWidth < 992;

  const handleMobileNavigation = (type: string, data?: any, title?: string) => {
    if (!isMobile()) return;
    
    if (type === 'back') {
      const newStack = [...mobileNavStack];
      newStack.pop();
      setMobileNavStack(newStack);
      return;
    }

    const newItem = { type: type as any, data, title: title || '' };
    setMobileNavStack([...mobileNavStack, newItem]);
  };

  const getCurrentMobileView = () => {
    if (!isMobile() || mobileNavStack.length === 0) {
      return { type: 'main' as const, data: null, title: '' };
    }
    return mobileNavStack[mobileNavStack.length - 1];
  };

  const panelStyle = (extra?: React.CSSProperties): React.CSSProperties => {
    const isMobile = window.innerWidth < 992;
    
    if (isMobile) {
      // Mobile: relative positioning, stack below button
      return {
        position: 'relative',
        top: 0,
        left: 0,
        width: 'calc(100% + 24px)', // Extend beyond container to fill sidebar
        marginLeft: '-6px', // Offset to align with sidebar edges
        marginRight: '-12px', // Offset to align with sidebar edges
        maxHeight: 300,
        background: '#fff',
        border: '3px solid #e0e0e0',
        borderRadius: 8,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        overflowY: 'auto',
        zIndex: 1200,
        marginTop: 8,
        ...extra,
      };
    }
    
    // Desktop: fixed positioning as before
    return {
      position: 'fixed',
      top: panelTop,
      left: 0,
      width: 288,                 
      height: panelHeightPx,      
      background: '#fff',
      border: '1px solid #e0e0e0',
      borderRadius: 8,
      boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
      overflowY: 'auto',
      zIndex: 1200,
      ...extra,
    };
  };

  return (
    <div
      style={{
        position: 'relative',
        display: window.innerWidth < 992 ? 'block' : 'inline-block',
        width: '100%',
        background: '#fff', // Always solid background, not transparent  ,before scroll also make solid backgroud
        boxShadow: window.innerWidth >= 992 ? '0 2px 12px rgba(0,0,0,0.08)' : 'none', // Subtle shadow only on desktop
        zIndex: 1100, // Above modals
        borderBottom: window.innerWidth >= 992 ? '1px solid #e0e0e0' : 'none', // Border only on desktop
        borderRadius: window.innerWidth < 992 ? '6px' : '0', // Rounded corners on mobile
        transition: 'background 0.2s, box-shadow 0.2s',
        margin: window.innerWidth < 992 ? '0 -12px' : '0', // Extend to sidebar edges on mobile
      }}
      onMouseLeave={() => {
        if (window.innerWidth >= 992) {
          closeAll();
        }
      }} 
      onMouseEnter={() => {
        if (window.innerWidth >= 992) {
          clearDropdownTimer();
        }
      }}
    >
      <button
        ref={buttonRef}
        onMouseEnter={() => { 
          if (window.innerWidth >= 992) {
            clearDropdownTimer(); 
            setShowDropdown(true);
          }
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('Button clicked, current showDropdown:', showDropdown);
          setShowDropdown(!showDropdown);
        }}
        style={{
          padding: window.innerWidth < 992 ? '12px 16px' : '8px 16px', // More padding on mobile
          borderRadius: 6,
          background: '#fff', // Always solid background for button
          border: '1px solid #ddd',
          cursor: 'pointer',
          width: '100%', // Full width
          textAlign: 'left',
          fontSize: window.innerWidth < 992 ? '16px' : '14px', // Larger font on mobile
          fontWeight: window.innerWidth < 992 ? 500 : 400 // Bolder on mobile
        }}
      >
        Explore <span style={{ marginLeft: 6, float: 'right' }}>{showDropdown ? '▲' : '▼'}</span>
      </button>

      {showDropdown && (
        <div
          ref={panel1Ref}
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => { 
            if (!isMobile()) {
              dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000);
            }
          }}
          style={panelStyle({ left: panel1Left })}
        >
          {/* Mobile Back Button */}
          {isMobile() && mobileNavStack.length > 0 && (
            <div 
              style={{ 
                padding: '12px 20px', 
                borderBottom: '1px solid #eee', 
                cursor: 'pointer',
                background: '#f8f9fa',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center'
              }}
              onClick={() => handleMobileNavigation('back')}
            >
              <span style={{ marginRight: 8 }}>←</span>
              Back
            </div>
          )}

          {/* Main Menu */}
          {(!isMobile() || getCurrentMobileView().type === 'main') && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              <li
                style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredMain === 'academic' ? '#f6f6ff' : undefined, fontWeight: 600 }}
                onMouseEnter={() => { 
                  if (!isMobile()) {
                    setHoveredMain('academic'); 
                    setShowStaticAcademic(true); 
                    setShowCategories(false);
                  }
                }}
                onClick={() => {
                  if (isMobile()) {
                    handleMobileNavigation('academic', null, 'Academic');
                  }
                }}
              >
                Academic {isMobile() && <span style={{ float: 'right' }}>›</span>}
              </li>
              <li
                style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredMain === 'professional' ? '#f6f6ff' : undefined, fontWeight: 600 }}
                onMouseEnter={async () => {
                  if (!isMobile()) {
                    setHoveredMain('professional');
                    setShowCategories(true);
                    setShowStaticAcademic(false);
                    if (!categories.length && !loadingCategories) {
                      setLoadingCategories(true);
                      try {
                        const res = await apiService.getLandingCategories(idToken || '');
                        const incoming = (res as any)?.data ?? res;
                        setCategories(Array.isArray(incoming) ? incoming : []);
                      } catch { setCategories([]); }
                      finally { setLoadingCategories(false); }
                    }
                  }
                }}
                onClick={async () => {
                  if (isMobile()) {
                    if (!categories.length && !loadingCategories) {
                      setLoadingCategories(true);
                      try {
                        const res = await apiService.getLandingCategories(idToken || '');
                        const incoming = (res as any)?.data ?? res;
                        setCategories(Array.isArray(incoming) ? incoming : []);
                      } catch { setCategories([]); }
                      finally { setLoadingCategories(false); }
                    }
                    handleMobileNavigation('professional', categories, 'Professional');
                  }
                }}
              >
                Professional {isMobile() && <span style={{ float: 'right' }}>›</span>}
              </li>
            </ul>
          )}

          {/* Academic Subjects (Mobile) */}
          {isMobile() && getCurrentMobileView().type === 'academic' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {staticAcademicSubjects.map((item) => (
                <li
                  key={item.subject}
                  style={{
                    padding: '12px 20px', 
                    cursor: 'pointer',
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center'
                  }}
                  onClick={() => {
                    if (item.subSections.length > 0) {
                      handleMobileNavigation('category', item, item.subject);
                    }
                  }}
                >
                  <span>{item.subject}</span>
                  {item.subSections.length > 0 && <span style={{ color: '#888' }}>›</span>}
                </li>
              ))}
            </ul>
          )}

          {/* Professional Categories (Mobile) */}
          {isMobile() && getCurrentMobileView().type === 'professional' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {loadingCategories ? (
                <li style={{ padding: 12 }}>Loading...</li>
              ) : categories.length ? (
                categories.map((cat) => {
                  const catId = cat.id ?? cat.value;
                  const title = cat.title ?? cat.label ?? 'Untitled';
                  const isLeaf = !Array.isArray(cat.children) || cat.children.length === 0;
                  return (
                    <li
                      key={String(catId)}
                      style={{
                        padding: '12px 20px', 
                        cursor: 'pointer',
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center'
                      }}
                      onClick={() => {
                        if (isLeaf && catId) {
                          navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(catId))}`);
                          setShowDropdown(false);
                        } else if (cat.children && cat.children.length > 0) {
                          handleMobileNavigation('category', cat, title);
                        }
                      }}
                    >
                      <span style={{
                        textDecoration: isLeaf ? 'underline' : undefined,
                        color: isLeaf ? '#007bff' : undefined,
                      }}>
                        {title}
                      </span>
                      {!isLeaf && <span style={{ color: '#888' }}>›</span>}
                    </li>
                  );
                })
              ) : (
                <li style={{ padding: 12 }}>No categories found.</li>
              )}
            </ul>
          )}

          {/* Category Details (Mobile) */}
          {isMobile() && getCurrentMobileView().type === 'category' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {(() => {
                const currentView = getCurrentMobileView();
                if (currentView.data?.subSections) {
                  // Academic subsections
                  return currentView.data.subSections.map((sub: string) => (
                    <li
                      key={sub}
                      style={{ padding: '12px 20px', cursor: 'pointer' }}
                      onClick={() => {
                        const currentView = getCurrentMobileView();
                        if (currentView.data?.subject) {
                          navigate(`${all_routes.tutorsquestionnaireprofiles}?subject=${encodeURIComponent(currentView.data.subject)}`);
                          setShowDropdown(false);
                        }
                      }}
                    >
                      {sub}
                    </li>
                  ));
                } else if (currentView.data?.children) {
                  // Professional category children
                  return currentView.data.children.map((child: Child) => {
                    const isLeaf = !Array.isArray(child.subChildren) || child.subChildren.length === 0;
                    return (
                      <li
                        key={String(child.id)}
                        style={{
                          padding: '12px 20px',
                          cursor: 'pointer',
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center'
                        }}
                        onClick={() => {
                          if (isLeaf && child.id) {
                            navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(child.id))}`);
                            setShowDropdown(false);
                          } else if (child.subChildren && child.subChildren.length > 0) {
                            handleMobileNavigation('child', child, child.title);
                          }
                        }}
                      >
                        <span style={{
                          textDecoration: isLeaf ? 'underline' : undefined,
                          color: isLeaf ? '#007bff' : undefined,
                        }}>
                          {child.title}
                        </span>
                        {!isLeaf && <span style={{ color: '#888' }}>›</span>}
                      </li>
                    );
                  });
                } else {
                  return null;
                }
              })()}
            </ul>
          )}          {/* Child Details (Mobile) */}
          {isMobile() && getCurrentMobileView().type === 'child' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {(() => {
                const currentView = getCurrentMobileView();
                return currentView.data?.subChildren?.map((sc: SubChild) => (
                  <li
                    key={String(sc.id)}
                    style={{ 
                      padding: '12px 20px', 
                      cursor: 'pointer', 
                      color: '#007bff', 
                      textDecoration: 'underline' 
                    }}
                    onClick={() => {
                      navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(sc.id))}`);
                      setShowDropdown(false);
                    }}
                  >
                    {sc.title}
                  </li>
                ));
              })()}
            </ul>
          )}
        </div>
      )}

      {showDropdown && (showStaticAcademic || showCategories) && (
        <div
          ref={panel2Ref}
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => {
            dropdownCloseTimeout.current = setTimeout(() => {
              setHoveredStaticSubject(null);
              setHoveredCategory(null);
              setHoveredChild(null);
              setHoveredSubSection(null);
            }, 100);
          }}
          style={panelStyle({ left: panel2Left })}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      
            {showStaticAcademic && staticAcademicSubjects.map((item) => (
              <li
                key={item.subject}
                style={{
                  padding: '12px 20px', cursor: 'pointer',
                  background: hoveredStaticSubject === item.subject ? '#f1ecff' : undefined,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}
                onMouseEnter={() => setHoveredStaticSubject(item.subject)}
              >
                <span>{item.subject}</span>
                {item.subSections.length > 0 && (
                  <span style={{ color: '#888' }}>›</span>
                )}
              </li>
            ))}

       
            {showCategories && (loadingCategories ? (
              <li style={{ padding: 12 }}>Loading...</li>
            ) : categories.length ? (
              categories.map((cat) => {
                const catId = cat.id ?? cat.value;
                const title = cat.title ?? cat.label ?? 'Untitled';
                const isLeaf = !Array.isArray(cat.children) || cat.children.length === 0;
                return (
                  <li
                    key={String(catId)}
                    style={{
                      padding: '12px 20px', cursor: 'pointer',
                      background: hoveredCategory && (hoveredCategory.id ?? hoveredCategory.value) === catId ? '#f1ecff' : undefined,
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                    onMouseEnter={() => setHoveredCategory(cat)}
                  >
                    <span
                      onClick={e => {
                        e.stopPropagation();
                        if (isLeaf && catId) {
                          navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(catId))}`);
                          setShowDropdown(false);
                        }
                      }}
                      style={{
                        textDecoration: isLeaf ? 'underline' : undefined,
                        color: isLeaf ? '#007bff' : undefined,
                        cursor: isLeaf ? 'pointer' : 'default'
                      }}
                    >
                      {title}
                    </span>
                    {Array.isArray(cat.children) && cat.children.length > 0 && (
                      <span style={{ color: '#888' }}>›</span>
                    )}
                  </li>
                );
              })
            ) : (
              <li style={{ padding: 12 }}>No categories found.</li>
            ))}
          </ul>
        </div>
      )}


      {showDropdown && (
        <>
          {showStaticAcademic && hoveredStaticSubject && (
            <div
              onMouseEnter={clearDropdownTimer}
              onMouseLeave={() => {
                dropdownCloseTimeout.current = setTimeout(() => {
                  setHoveredSubSection(null);
                }, 100);
              }}
              style={panelStyle({ left: panel3Left })}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {staticAcademicSubjects.find(s => s.subject === hoveredStaticSubject)?.subSections.map((sub) => (
                  <li
                    key={sub}
                    style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredSubSection === sub ? '#f1ecff' : undefined }}
                    onMouseEnter={() => setHoveredSubSection(sub)}
                    onClick={() => {
                      navigate(`${all_routes.tutorsquestionnaireprofiles}?subject=${encodeURIComponent(hoveredStaticSubject)}`);
                      setShowDropdown(false);
                    }}
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          )}
 
          {showCategories && hoveredCategory && (
            <div
              onMouseEnter={clearDropdownTimer}
              onMouseLeave={() => {
                dropdownCloseTimeout.current = setTimeout(() => {
                  setHoveredChild(null);
                }, 100);
              }}
              style={panelStyle({ left: panel3Left })}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {Array.isArray(hoveredCategory.children) && hoveredCategory.children.length ? (
                  hoveredCategory.children.map((child) => {
                    const isLeaf = !Array.isArray(child.subChildren) || child.subChildren.length === 0;
                    return (
                      <li
                        key={String(child.id)}
                        style={{
                          padding: '12px 20px',
                          cursor: 'pointer',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          background: (hoveredChild as Child)?.id === child.id ? '#f9f7ff' : undefined
                        }}
                        onMouseEnter={() => setHoveredChild(child)}
                      >
                        <span
                          onClick={e => {
                            e.stopPropagation();
                            if (isLeaf && child.id) {
                              navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(child.id))}`);
                              setShowDropdown(false);
                            }
                          }}
                          style={{
                            textDecoration: isLeaf ? 'underline' : undefined,
                            color: isLeaf ? '#007bff' : undefined,
                            cursor: isLeaf ? 'pointer' : 'default'
                          }}
                        >
                          {child.title}
                        </span>
                        {Array.isArray(child.subChildren) && child.subChildren.length > 0 && (
                          <span style={{ color: '#888' }}>›</span>
                        )}
                      </li>
                    );
                  })
                ) : null}
              </ul>
            </div>
          )}
        </>
      )}

      {showDropdown && showCategories && hoveredChild && (hoveredChild as Child).id && Array.isArray((hoveredChild as Child).subChildren) && (hoveredChild as Child).subChildren!.length > 0 && (
        <div
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => {
            dropdownCloseTimeout.current = setTimeout(() => {
              setHoveredChild(null);
            }, 100);
          }}
          style={panelStyle({ left: panel3Left + 296 })}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {(hoveredChild as Child).subChildren!.map((sc) => {
              const isLeaf = true; // subChildren are always leaf
              return (
                <li
                  key={String(sc.id)}
                  style={{ padding: '12px 20px', cursor: 'pointer', color: '#007bff', textDecoration: 'underline' }}
                  onClick={e => {
                    e.stopPropagation();
                    if (isLeaf && sc.id) {
                      navigate(all_routes.talentlmscourses + `?categoryId=${encodeURIComponent(String(sc.id))}`);
                      setShowDropdown(false);
                    }
                  }}
                >
                  {sc.title}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Exploreheader;
