import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';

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
                        }, 150);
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
                                style={{ padding: '12px 24px', cursor: 'pointer', position: 'relative', background: hoveredMain === 'academic' ? '#f5f5f5' : undefined }}
                                onMouseEnter={handleAcademicHover}
                            >
                                Academic
                                {hoveredMain === 'academic' && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: '100%',
                                            marginLeft: 8,
                                            background: '#fff',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                            borderRadius: 8,
                                            minWidth: 200,
                                            zIndex: 20,
                                            padding: 0
                                        }}
                                    >
                                        {loadingAcademic ? (
                                            <div style={{ padding: 12 }}>Loading...</div>
                                        ) : academicData ? (
                                            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                {Array.from(new Set(academicData.subjects)).map(subject => (
                                                    <li
                                                        key={subject}
                                                        style={{
                                                            padding: '12px 24px',
                                                            cursor: 'pointer',
                                                            background: hoveredAcademicSubject === subject ? '#f5f5f5' : undefined,
                                                            position: 'relative'
                                                        }}
                                                        onMouseEnter={() => {
                                                            setHoveredAcademicSubject(subject);
                                                            setHoveredAcademicType(null);
                                                        }}
                                                        onMouseLeave={() => setHoveredAcademicSubject(null)}
                                                    >
                                                        {subject}

                                                        {hoveredAcademicSubject === subject && academicData.subject_type_class_mapping[subject] && (
                                                            <div
                                                                style={{
                                                                    position: 'absolute',
                                                                    top: 0,
                                                                    left: '100%',
                                                                    marginLeft: 8,
                                                                    background: '#fff',
                                                                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                                    borderRadius: 8,
                                                                    minWidth: 160,
                                                                    zIndex: 30,
                                                                    padding: 0
                                                                }}
                                                            >
                                                                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                                    {(() => {
                                                                        // Get all unique levels for this subject across all types
                                                                        const levelsSet = new Set<string>();
                                                                        Object.values(academicData.subject_type_class_mapping[subject]).forEach((levelsArr: string[]) => {
                                                                            levelsArr.forEach(level => levelsSet.add(level));
                                                                        });
                                                                        const levels = Array.from(levelsSet);

                                                                        return levels.map(level => (
                                                                            <li
                                                                                key={level}
                                                                                style={{
                                                                                    padding: '12px 24px',
                                                                                    cursor: 'pointer',
                                                                                    background: hoveredAcademicType === level ? '#f5f5f5' : undefined,
                                                                                    position: 'relative'
                                                                                }}
                                                                                onMouseEnter={() => setHoveredAcademicType(level)}
                                                                                onMouseLeave={() => setHoveredAcademicType(null)}
                                                                            >
                                                                                {level}
                                                                                {hoveredAcademicType === level && (
                                                                                    <div
                                                                                        style={{
                                                                                            position: 'absolute',
                                                                                            top: 0,
                                                                                            left: '100%',
                                                                                            marginLeft: 8,
                                                                                            background: '#fff',
                                                                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                                                            borderRadius: 8,
                                                                                            minWidth: 140,
                                                                                            zIndex: 40,
                                                                                            padding: 0
                                                                                        }}
                                                                                    >
                                                                                        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                                                                            {Object.entries(academicData.subject_type_class_mapping[subject])
                                                                                                .filter(([type, levelsArr]) => levelsArr.includes(level))
                                                                                                .map(([type]) => (
                                                                                                    <li key={type} style={{ padding: '12px 24px', cursor: 'pointer' }}>
                                                                                                        {type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                                                                    </li>
                                                                                                ))}
                                                                                        </ul>
                                                                                    </div>
                                                                                )}
                                                                            </li>
                                                                        ));
                                                                    })()}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div style={{ padding: 12 }}>No subjects found.</div>
                                        )}
                                    </div>
                                )}
                            </li>
                            {/* Professional */}
                            <li
                                style={{ padding: '12px 24px', cursor: 'pointer', position: 'relative', background: hoveredMain === 'professional' ? '#f5f5f5' : undefined }}
                                onMouseEnter={() => setHoveredMain('professional')}
                            >
                                Professional
                                {hoveredMain === 'professional' && (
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
                                            zIndex: 20,
                                            padding: 0
                                        }}
                                    >
                                        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                            {/* Categories */}
                                            <li
                                                style={{
                                                    padding: '12px 24px',
                                                    cursor: 'pointer',
                                                    background: hoveredProfessional === 'categories' ? '#f5f5f5' : undefined,
                                                    position: 'relative'
                                                }}
                                                onMouseEnter={handleCategoriesHover}
                                                onMouseLeave={() => {
                                                    handleCategoriesLeave();
                                                    setHoveredCategory(null);
                                                }}
                                            >
                                                Categories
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
                                                            zIndex: 30,
                                                            padding: 0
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

