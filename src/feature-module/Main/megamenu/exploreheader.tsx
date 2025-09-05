import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';
// import { useNavigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

type TimerRef = ReturnType<typeof setTimeout> | null;

interface SubChild { id: string | number; title: string; }
interface Child { id: string | number; title: string; subChildren?: SubChild[]; }
interface Category {
  id?: string | number; value?: string | number;
  title?: string; label?: string; children?: Child[];
}

const staticAcademicSubjects: { subject: string; subSections: string[] }[] = [
  { subject: 'English Language Arts', subSections: ['Phonics','Reading Comprehension','Grammar','Writing and grammar','Literature','Essay writing'] },
  { subject: 'Mathematics', subSections: ['Counting','Arithmetic','Fractions','Algebra','Geometry','Trigonometry','Calculus','Statistics'] },
  { subject: 'Science', subSections: ['Life Science','Earth Science','Physical Science','Biology','Chemistry','Physics','Environmental Science'] },
  { subject: 'Social Studies', subSections: ['Community','U.S. History','World History','Civics','Geography','Economics','Government'] },
  { subject: 'World Languages', subSections: ['Spanish','French','German','Latin','Mandarin'] },
  { subject: 'Arts', subSections: ['Visual Arts','Music','Theater','Dance'] },
  { subject: 'Technology & Computer Science', subSections: ['Digital Literacy','Coding (Scratch, Python)','Robotics','Web Design'] },
  { subject: 'Health & Physical Education', subSections: ['Nutrition','Fitness','Mental Health','Team Sports'] },
  { subject: 'Career & Technical Education (CTE)', subSections: ['Business','Marketing','Culinary Arts','Engineering','Agriculture'] },
  { subject: 'Life Skills', subSections: ['Financial Literacy','Study Skills','Time Management','College & Career Prep'] },
  { subject: 'Advanced & Specialized Courses (Grades 9–12)', subSections: ['Calculus','Psychology','Biology'] },
];

function Exploreheader() {
  const { idToken } = useAuth();
  const navigate = useNavigate();

  // open/hover state
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownCloseTimeout = useRef<TimerRef>(null);
  const [hoveredMain, setHoveredMain] = useState<'academic'|'professional'|null>(null);

  // professional data
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<Category|null>(null);
  const [hoveredChild, setHoveredChild] = useState<Child | { id: 'na' } | null>(null);

  // academic data
  const [showStaticAcademic, setShowStaticAcademic] = useState(false);
  const [hoveredStaticSubject, setHoveredStaticSubject] = useState<string|null>(null);
  const [hoveredSubSection, setHoveredSubSection] = useState<string|null>(null);

  // layout: anchor + positions for separate boxes
  const buttonRef = useRef<HTMLButtonElement|null>(null);
  const panel1Ref = useRef<HTMLDivElement|null>(null);
  const panel2Ref = useRef<HTMLDivElement|null>(null);

  const [panelTop, setPanelTop] = useState<number>(0);
  const [panel1Left, setPanel1Left] = useState<number>(0);
  const [panel2Left, setPanel2Left] = useState<number>(0);
  const [panel3Left, setPanel3Left] = useState<number>(0);

  // ******* responsive height: 80% of device height *******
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

  // when dropdown opens, place the first box under the button
  useEffect(() => {
    if (!showDropdown || !buttonRef.current) return;
    const b = buttonRef.current.getBoundingClientRect();
    setPanelTop(Math.round(b.bottom + 8));
    setPanel1Left(Math.round(b.left));
  }, [showDropdown]);

  // place panel2 next to panel1
  useEffect(() => {
    if (!panel1Ref.current) return;
    const r1 = panel1Ref.current.getBoundingClientRect();
    setPanel2Left(Math.round(r1.right));
  }, [showStaticAcademic, showCategories, panelHeightPx]);

  // place panel3 next to panel2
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
  };

  const panelStyle = (extra?: React.CSSProperties): React.CSSProperties => ({
    position: 'fixed',
    top: panelTop,
    left: 0,
    width: 288,                 // column width (tweak as you like)
    height: panelHeightPx,      // <-- 80% of device height (min 320px)
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    overflowY: 'auto',
    zIndex: 1000,
    ...extra,
  });

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        ref={buttonRef}
        onMouseEnter={() => { clearDropdownTimer(); setShowDropdown(true); }}
        onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
        style={{ padding: '8px 16px', borderRadius: 6, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}
      >
        Explore <span style={{ marginLeft: 6 }}>▼</span>
      </button>

      {/* PANEL 1 — top level */}
      {showDropdown && (
        <div
          ref={panel1Ref}
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
          style={panelStyle({ left: panel1Left })}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li
              style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredMain === 'academic' ? '#f6f6ff' : undefined, fontWeight: 600 }}
              onMouseEnter={() => { setHoveredMain('academic'); setShowStaticAcademic(true); setShowCategories(false); }}
            >
              Academic
            </li>
            <li
              style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredMain === 'professional' ? '#f6f6ff' : undefined, fontWeight: 600 }}
              onMouseEnter={async () => {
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
              }}
            >
              Professional
            </li>
          </ul>
        </div>
      )}

      {/* PANEL 2 — second level */}
      {showDropdown && (showStaticAcademic || showCategories) && (
        <div
          ref={panel2Ref}
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
          style={panelStyle({ left: panel2Left })}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {/* Academic list */}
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
                <span style={{ color: '#888' }}>›</span>
              </li>
            ))}

            {/* Professional list */}
            {showCategories && (loadingCategories ? (
              <li style={{ padding: 12 }}>Loading...</li>
            ) : categories.length ? (
              categories.map((cat) => {
                const catId = cat.id ?? cat.value;
                const title = cat.title ?? cat.label ?? 'Untitled';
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
                    <span>{title}</span>
                    <span style={{ color: '#888' }}>›</span>
                  </li>
                );
              })
            ) : (
              <li style={{ padding: 12 }}>No categories found.</li>
            ))}
          </ul>
        </div>
      )}

      {/* PANEL 3 — third level */}
      {showDropdown && (
        <>
          {/* Academic -> subSections */}
          {showStaticAcademic && hoveredStaticSubject && (
            <div
              onMouseEnter={clearDropdownTimer}
              onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
              style={panelStyle({ left: panel3Left })}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {staticAcademicSubjects.find(s => s.subject === hoveredStaticSubject)?.subSections.map((sub) => (
                  <li
                    key={sub}
                    style={{ padding: '12px 20px', cursor: 'pointer', background: hoveredSubSection === sub ? '#eee' : undefined }}
                    onMouseEnter={() => setHoveredSubSection(sub)}
                    onClick={() => {
                      navigate(`/browse-tutors?subject=${encodeURIComponent(sub)}`);
                      setShowDropdown(false);
                    }}
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Professional -> child/subchildren */}
          {showCategories && hoveredCategory && (
            <div
              onMouseEnter={clearDropdownTimer}
              onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
              style={panelStyle({ left: panel3Left })}
            >
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {Array.isArray(hoveredCategory.children) && hoveredCategory.children.length ? (
                  hoveredCategory.children.map((child) => (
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
                      <span>{child.title}</span>
                      <span style={{ color: '#888' }}>›</span>
                    </li>
                  ))
                ) : (
                  <li style={{ padding: 12, color: '#888', fontStyle: 'italic' }}>NA</li>
                )}
              </ul>
            </div>
          )}
        </>
      )}

      {/* PANEL 4 — professional deepest */}
      {showDropdown && showCategories && hoveredChild && (hoveredChild as Child).id && (
        <div
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={() => { dropdownCloseTimeout.current = setTimeout(() => closeAll(), 1000); }}
          style={panelStyle({ left: panel3Left + 296 /* 288 + 8 gap */ })}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {Array.isArray((hoveredChild as Child).subChildren) && (hoveredChild as Child).subChildren!.length ? (
              (hoveredChild as Child).subChildren!.map((sc) => (
                <li key={String(sc.id)} style={{ padding: '12px 20px', cursor: 'pointer' }}>{sc.title}</li>
              ))
            ) : (
              <li style={{ padding: 12, color: '#888', fontStyle: 'italic' }}>No subcategories available</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Exploreheader;
