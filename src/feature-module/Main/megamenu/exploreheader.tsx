
import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';
import { Button, Dropdown, Menu } from 'antd';

function Explore() {
    const { idToken } = useAuth();
    const [categories, setCategories] = useState<any[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const [showCourses, setShowCourses] = useState(false);
    const [loading, setLoading] = useState(false);
    const [courses, setCourses] = useState<any[]>([]);
    const [showTutors, setShowTutors] = useState(false);
    const [tutors, setTutors] = useState<any[]>([]);

    const handleTutorsHover = async () => {

        setShowTutors(true);
        if (tutors.length === 0 && !loading) {
            setLoading(true);
            try {
                const res = await apiService.getProfiles();
                setTutors(res.data || res);
            } catch {
                setTutors([]);
                console.log("Error fetching tutors", setTutors);
            } finally {
                setLoading(false);
            }
        }
    };
    const handleTutorsLeave = () => {
        setShowTutors(false);
    };
    const handleCoursesHover = async () => {
        setShowCourses(true);
        if (courses.length === 0 && !loading) {
            setLoading(true);
            try {
                const res = await apiService.getLandingCourses(idToken || "");
                setCourses(res.data || res);
            } catch {
                setCourses([]);
            } finally {
                setLoading(false);
            }
        }
    };
    const handleCoursesLeave = () => {
        setShowCourses(false);
    };

    const handleCategoriesHover = async () => {
        setShowCategories(true);
        if (categories.length === 0 && !loading) {
            setLoading(true);
            try {
                const res = await apiService.getLandingCategories(idToken || "");
                setCategories(res.data || res);
            } catch {
                setCategories([]);
            } finally {
                setLoading(false);
            }
        }
    };
    const handleCategoriesLeave = () => {
        setShowCategories(false);
    };


    const staticDropdown = (
        <div
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
            style={{ position: 'absolute', top: '110%', left: 0, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', borderRadius: 8, minWidth: 200, zIndex: 10, padding: 0 }}
        >
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                <li
                    style={{ padding: '12px 24px', cursor: 'pointer', position: 'relative' }}
                    onMouseEnter={handleCoursesHover}
                    onMouseLeave={handleCoursesLeave}
                >
                    Courses
                    {showCourses && (
                        <div
                            style={{
                                position: 'absolute',
                                top: '0',
                                left: '100%',
                                marginLeft: 8,
                                background: '#fff',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                borderRadius: 8,
                                minWidth: 320,
                                zIndex: 20,
                                padding: 0
                            }}
                        >
                            {loading ? (
                                <div style={{ padding: 12 }}>Loading...</div>
                            ) : courses.length > 0 ? (
                                <ul style={{ listStyle: 'none', margin: 0, padding: 12 }}>
                                    {courses.map((course: any) => (
                                        <li key={course.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                                            <div style={{ fontWeight: 600 }}>{course.title}</div>

                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div style={{ padding: 12 }}>No courses found.</div>
                            )}
                        </div>
                    )}
                </li>
                <li
                    style={{ padding: '12px 24px', cursor: 'pointer', position: 'relative' }}
                    onMouseEnter={handleCategoriesHover}
                    onMouseLeave={handleCategoriesLeave}
                >
                    Categories
                    {showCategories && (
                        <div
                            style={{
                                position: 'absolute',
                                top: '0',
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
                            {loading ? (
                                <div style={{ padding: 12 }}>Loading...</div>
                            ) : (
                                <ul style={{ listStyle: 'none', margin: 0, padding: 12 }}>
                                    {categories.map((cat: any) => (
                                        <li key={cat.id || cat._id} style={{ padding: '6px 0', borderBottom: '1px solid #eee' }}>
                                            {cat.name || cat.title || cat.categoryName}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </li>
                <li
                    style={{ padding: '12px 24px', cursor: 'pointer', position: 'relative' }}
                    onMouseEnter={handleTutorsHover}
                    onMouseLeave={handleTutorsLeave}
                >
                    Tutors
                    {showTutors && (
                        <div
                            style={{
                                position: 'absolute',
                                top: '0',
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
                            {loading ? (
                                <div style={{ padding: 12 }}>Loading...</div>
                            ) : tutors.length > 0 ? (
                                <ul style={{ listStyle: 'none', margin: 0, padding: 12 }}>
                                    {tutors.map((tutor: any) => (
                                        <li key={tutor.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: 10 }}>
                                            {tutor.photo_url ? (
                                                <img src={tutor.photo_url} alt={tutor.display_name || tutor.id} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                                            ) : (
                                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: '#888' }}>
                                                    <span>{(tutor.display_name || tutor.id || '').toString().charAt(0).toUpperCase()}</span>
                                                </div>
                                            )}
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{tutor.display_name || tutor.id}</div>
                                                <div style={{ fontSize: 13, color: '#666' }}>{tutor.role}</div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div style={{ padding: 12 }}>No tutors found.</div>
                            )}
                        </div>
                    )}
                </li>
                <li style={{ padding: '12px 24px', cursor: 'pointer' }}>Profile</li>
            </ul>
        </div>
    );
    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
                <button
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                    style={{ padding: '8px 16px', borderRadius: 6, background: '#fff', color: 'black', border: 'none', cursor: 'pointer' }}
                >
                    Explore Categories
                    <span style={{ marginLeft: 8 }}>▼</span>
                </button>
                {showDropdown && staticDropdown}
            </div>

        </div>
    );
}

export default Explore;
