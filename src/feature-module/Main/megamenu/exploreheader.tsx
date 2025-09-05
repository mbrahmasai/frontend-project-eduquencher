import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';
import { useNavigate } from 'react-router-dom';

const staticAcademicSubjects = [
    {
        subject: "English Language Arts",
        subSections: [
            "Phonics", "Reading Comprehension", "Grammar", "Writing and grammar", "Literature", "Essay writing"
        ]
    },
    {
        subject: "Mathematics",
        subSections: [
            "Counting", "Arithmetic", "Fractions", "Algebra", "Geometry", "Trigonometry", "Calculus", "Statistics"
        ]
    },
    {
        subject: "Science",
        subSections: [
            "Life Science", "Earth Science", "Physical Science", "Biology", "Chemistry", "Physics", "Environmental Science"
        ]
    },
    {
        subject: "Social Studies",
        subSections: [
            "Community", "U.S. History", "World History", "Civics", "Geography", "Economics", "Government"
        ]
    },
    {
        subject: "World Languages",
        subSections: [
            "Spanish", "French", "German", "Latin", "Mandarin"
        ]
    },
    {
        subject: "Arts",
        subSections: [
            "Visual Arts", "Music", "Theater", "Dance"
        ]
    },
    {
        subject: "Technology & Computer Science",
        subSections: [
            "Digital Literacy", "Coding (Scratch, Python)", "Robotics", "Web Design"
        ]
    },
    {
        subject: "Health & Physical Education",
        subSections: [
            "Nutrition", "Fitness", "Mental Health", "Team Sports"
        ]
    },
    {
        subject: "Career & Technical Education (CTE)",
        subSections: [
            "Business", "Marketing", "Culinary Arts", "Engineering", "Agriculture"
        ]
    },
    {
        subject: "Life Skills",
        subSections: [
            "Financial Literacy", "Study Skills", "Time Management", "College & Career Prep"
        ]
    },
    {
        subject: "Advanced & Specialized Courses (Grades 9–12)",
        subSections: [
            "Calculus", "Psychology", "Biology"
        ]
    }
];

function Exploreheader() {
    const { idToken } = useAuth();
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownCloseTimeout = React.useRef<NodeJS.Timeout | null>(null);
    const [hoveredMain, setHoveredMain] = useState<string | null>(null);
    const [hoveredAcademicSubject, setHoveredAcademicSubject] = useState<string | null>(null);
    const [hoveredAcademicType, setHoveredAcademicType] = useState<string | null>(null);
    const [hoveredProfessional, setHoveredProfessional] = useState<string | null>(null);
    const [hoveredCourse, setHoveredCourse] = useState<any | null>(null);
    const [categories, setCategories] = useState<any[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const [hoveredCategory, setHoveredCategory] = useState<any | null>(null);

    // Academic API data
    const [academicData, setAcademicData] = useState<null | {
        subjects: string[];
        class_levels: string[];
        academic_types: string[];
        subject_class_mapping: Record<string, string[]>;
        subject_type_class_mapping: Record<string, Record<string, string[]>>;
    }>(null);
    const [loadingAcademic, setLoadingAcademic] = useState(false);

    // Static academic subjects
    const [showStaticAcademic, setShowStaticAcademic] = useState(false);
    const [hoveredStaticSubject, setHoveredStaticSubject] = useState<string | null>(null);

    const navigate = useNavigate();

    // Fetch academic data on hover
    const handleAcademicHover = async () => {
        setHoveredMain('academic');
        if (!academicData && !loadingAcademic) {
            setLoadingAcademic(true);
            try {
                const res = await apiService.getAcademicResources();
                setAcademicData(res.data);
            } catch {
                setAcademicData(null);
            } finally {
                setLoadingAcademic(false);
            }
        }
    };


    const handleCategoriesHover = async () => {
        setShowCategories(true);
        if (categories.length === 0 && !loadingCategories) {
            setLoadingCategories(true);
            try {
                const res = await apiService.getLandingCategories(idToken || "");
                setCategories(res.data || res);
            } catch {
                setCategories([]);
            } finally {
                setLoadingCategories(false);
            }
        }
    };
    const handleCategoriesLeave = () => setShowCategories(false);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
                <button
                    onMouseEnter={() => {
                        if (dropdownCloseTimeout.current) clearTimeout(dropdownCloseTimeout.current);
                        setShowDropdown(true);
                    }}
                    onMouseLeave={() => {
                        dropdownCloseTimeout.current = setTimeout(() => {
                            setShowDropdown(false);
                        }, 400);
                    }}
                    style={{ padding: '8px 16px', borderRadius: 6, background: '#fff', color: 'black', border: 'none', cursor: 'pointer' }}
                >
                    Explore
                    <span style={{ marginLeft: 8 }}>▼</span>
                </button>
                {showDropdown && (
                    <div
                        onMouseEnter={() => {
                            if (dropdownCloseTimeout.current) clearTimeout(dropdownCloseTimeout.current);
                            setShowDropdown(true);
                        }}
                        onMouseLeave={() => {
                            dropdownCloseTimeout.current = setTimeout(() => {
                                setShowDropdown(false);
                                setHoveredMain(null);
                                setHoveredAcademicSubject(null);
                                setHoveredAcademicType(null);
                                setHoveredProfessional(null);
                                setHoveredCourse(null);
                            }, 150);
                        }}
                        style={{
                            position: 'absolute',
                            top: '110%',
                            left: 0,
                            background: '#fff',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                            borderRadius: 8,
                            minWidth: 220,
                            zIndex: 10,
                            padding: 0,
                            display: 'flex'
                        }}
                    >
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, minWidth: 180 }}>
                            <li
                                style={{
                                    padding: '12px 24px',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    background: hoveredMain === 'academic' ? '#f5f5f5' : undefined
                                }}
                                onMouseEnter={() => {
                                    setShowStaticAcademic(true);
                                    setHoveredMain('academic');
                                }}
                                onMouseLeave={() => {
                                    setShowStaticAcademic(false);
                                    setHoveredMain(null);
                                    setHoveredStaticSubject(null);
                                }}
                            >
                                Academic
                                {showStaticAcademic && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: '100%',
                                            marginLeft: 8,
                                            background: '#fff',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                            borderRadius: 8,
                                            minWidth: 260,
                                            zIndex: 20,
                                            padding: 0
                                        }}
                                    >
                                        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                            {staticAcademicSubjects.map(item => (
                                                <li
                                                    key={item.subject}
                                                    style={{
                                                        padding: '12px 24px',
                                                        cursor: 'pointer',
                                                        background: hoveredStaticSubject === item.subject ? '#f5f5f5' : undefined,
                                                        position: 'relative'
                                                    }}
                                                    onMouseEnter={() => setHoveredStaticSubject(item.subject)}
                                                    onMouseLeave={() => setHoveredStaticSubject(null)}
                                                >
                                                    {item.subject}
                                                    {hoveredStaticSubject === item.subject && (
                                                        <div
                                                            style={{
                                                                position: 'absolute',
                                                                top: 0,
                                                                left: '100%',
                                                                marginLeft: 8,
                                                                background: '#fff',
                                                                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                                borderRadius: 8,
                                                                minWidth: 220,
                                                                zIndex: 30,
                                                                padding: 0
                                                            }}
                                                        >
                                                            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                                {item.subSections.map(sub => (
                                                                    <li
                                                                        key={sub}
                                                                        style={{ padding: '12px 24px', cursor: 'pointer' }}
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
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </li>
                            {/* Professional */}
                            <li
                                style={{
                                    padding: '12px 24px',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    background: hoveredMain === 'professional' ? '#f5f5f5' : undefined
                                }}
                                onMouseEnter={async () => {
                                    setHoveredMain('professional');
                                    setShowCategories(true);
                                    if (categories.length === 0 && !loadingCategories) {
                                        setLoadingCategories(true);
                                        try {
                                            const res = await apiService.getLandingCategories(idToken || "");
                                            setCategories(res.data || res);
                                        } catch {
                                            setCategories([]);
                                        } finally {
                                            setLoadingCategories(false);
                                        }
                                    }
                                }}
                                onMouseLeave={() => {
                                    setHoveredMain(null);
                                    setShowCategories(false);
                                    setHoveredCategory(null);
                                }}
                            >
                                Professional
                                {showCategories && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: '100%',
                                            marginLeft: 8,
                                            background: '#fff',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                            borderRadius: 8,
                                            minWidth: 320,
                                            zIndex: 20,
                                            padding: 0,
                                            maxHeight: 400, 
                                            overflowY: 'auto' 
                                        }}
                                    >
                                        {loadingCategories ? (
                                            <div style={{ padding: 12 }}>Loading...</div>
                                        ) : categories.length > 0 ? (
                                            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                {categories.map((cat: any) => (
                                                    <li
                                                        key={cat.id || cat.value}
                                                        style={{
                                                            padding: '12px 24px',
                                                            cursor: 'pointer',
                                                            background: hoveredCategory && hoveredCategory.id === cat.id ? '#f5f5f5' : undefined,
                                                            position: 'relative'
                                                        }}
                                                        onMouseEnter={() => setHoveredCategory(cat)}
                                                        onMouseLeave={() => setHoveredCategory(null)}
                                                    >
                                                        {cat.title || cat.label}
                                                        {hoveredCategory && hoveredCategory.id === cat.id && (
                                                            <div
                                                                style={{
                                                                    position: 'absolute',
                                                                    top: 0,
                                                                    left: '100%',
                                                                    marginLeft: 8,
                                                                    background: '#fff',
                                                                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                                    borderRadius: 8,
                                                                    minWidth: 180,
                                                                    zIndex: 40,
                                                                    padding: 0
                                                                }}
                                                            >
                                                                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                                    {Array.isArray(cat.children) && cat.children.length > 0 ? (
                                                                        cat.children.map((child: any) => (
                                                                            <li key={child.id} style={{ padding: '12px 24px', cursor: 'pointer' }}>
                                                                                {child.title || "NA"}
                                                                            </li>
                                                                        ))
                                                                    ) : (
                                                                        <li style={{ padding: '12px 24px', color: '#888' }}>NA</li>
                                                                    )}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div style={{ padding: 12 }}>No categories found.</div>
                                        )}
                                    </div>
                                )}
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

// State for categories


export default Exploreheader;

