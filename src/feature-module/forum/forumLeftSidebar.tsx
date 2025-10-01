import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../core/common/Breadcrumb/breadcrumb'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../core/common/imageWithBasePath'
import { all_routes } from '../router/all_routes'
// import { blogService } from '../../../services/api/blog.service'
import apiService from '../../services/api/api.service'
import { useAuth } from '../../context/AuthContext'

const ForumLeftSidebar = () => {
  const { idToken } = useAuth();
  const [forums, setForums] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('desc'); // 'desc' for latest, 'asc' for oldest
  const forumsPerPage = 3;
  useEffect(() => {
    const fetchForums = async () => {
      const res = await apiService.getForumTopics(idToken as string);
      console.log('Forums fetched:', res);
      setForums(res.data || []);
    };
    fetchForums();

    return () => {
      document.body.classList.remove('blog-details-page');
    };
  }, []);
  useEffect(() => {
    const blogcategories = async () => {
      const res = await apiService.getBlogCategories(idToken as string);
      setCategories(res.data || []);
      console.log('Blog categories fetched:', res.data);
    };
    blogcategories();
  }, [idToken]);

  // Filter forums by search term and category
  const filteredForums = forums.filter(forum => {
    const search = searchTerm.trim().toLowerCase();
    const matchesSearch = !search || (
      (forum.title && forum.title.toLowerCase().includes(search)) ||
      (forum.summary && forum.summary.toLowerCase().includes(search)) ||
      (forum.category_name && forum.category_name.toLowerCase().includes(search)) ||
      (forum.meta_tags?.author && forum.meta_tags.author.toLowerCase().includes(search))
    );
    const matchesCategory = !selectedCategory || forum.category_id === selectedCategory || forum.category_name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Helper to parse 'DD MMM YYYY' or ISO, fallback to published_at if available
  function parseCustomDate(dateStr: string | undefined) {
    if (!dateStr) return new Date(0);
    // Try ISO first
    const iso = Date.parse(dateStr);
    if (!isNaN(iso)) return new Date(iso);
    // Try 'DD MMM YYYY'
    const parts = dateStr.split(' ');
    if (parts.length === 3) {
      const [day, monthStr, year] = parts;
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const month = months.indexOf(monthStr);
      if (month !== -1) {
        return new Date(Number(year), month, Number(day));
      }
    }
    return new Date(0);
  }
  // Sort forums by created_at or published_at before paginating
  const sortedForums = [...filteredForums].sort((a, b) => {
    const dateA = parseCustomDate(a.published_at || a.created_at);
    const dateB = parseCustomDate(b.published_at || b.created_at);
    return sortBy === 'asc' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
  });
  const indexOfLastForum = currentPage * forumsPerPage;
  const indexOfFirstForum = indexOfLastForum - forumsPerPage;
  const currentForums = sortedForums.slice(indexOfFirstForum, indexOfLastForum);
  const totalPages = Math.ceil(filteredForums.length / forumsPerPage);
  return (
    <>
      {/* <Breadcrumb title='Forum Left Sidebar' /> */}
      <div className="content">
        <div className="container">
          <div className="row">
            {/* Forum Sidebar */}
            {/* /Blog Sidebar */}
            <div className="col-lg-12">
              <div className="row">
                {/* Create Forum Button Row */}
                <div className="d-flex justify-content-end align-items-center mb-2">
                  <Link
                    to={all_routes.createForum || '#'}
                    className="btn btn-primary rounded-pill"
                    style={{ minWidth: 140 }}
                  >
                    <i className="isax isax-add me-1" /> Create Forum
                  </Link>
                </div>
                {/* Search, Sort, and Categories - Responsive Layout */}
                <div className="mb-4">
                  {/* Desktop Layout */}
                  <div className="d-none d-md-flex align-items-start" style={{ gap: '1rem' }}>
                    {/* Search */}
                    <div className="search-widget blog-search flex-fill" style={{ minWidth: 0 }}>
                      <div>
                        <form className="search-form" onSubmit={e => e.preventDefault()}>
                          <div className="position-relative">
                            <input
                              type="text"
                              placeholder="Search..."
                              className="form-control"
                              value={searchTerm}
                              onChange={e => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                              }}
                            />
                            <button type="submit" className="search-btn">
                              <i className="isax isax-search-normal-1" />
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                    {/* Sort By Row */}
                    <div className="d-flex align-items-center" style={{ minWidth: 220, gap: '0.5rem' }}>
                      <span style={{ whiteSpace: 'nowrap', fontWeight: 500 }}>Sort by:</span>
                      <select className="form-select" style={{ minWidth: 120 }} value={sortBy} onChange={e => { setSortBy(e.target.value); setCurrentPage(1); }}>
                        <option value="desc">Latest</option>
                        <option value="asc">Oldest</option>
                      </select>
                    </div>
                    {/* Categories Dropdown */}
                    <div className="" style={{ minWidth: 200 }}>
                      <div className="categories-list">
                        <select className="form-select" value={selectedCategory} onChange={e => { setSelectedCategory(e.target.value); setCurrentPage(1); }}>
                          <option value="">Select Category</option>
                          {categories.length === 0 ? (
                            <option disabled>No categories found.</option>
                          ) : (
                            categories.map((category) => (
                              <option value={category.id || category.name} key={category.id}>
                                {category.name} ({category.blogCount || 0})
                              </option>
                            ))
                          )}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="d-md-none">
                    {/* Search */}
                    <div className="search-widget blog-search mb-3">
                      <form className="search-form" onSubmit={e => e.preventDefault()}>
                        <div className="position-relative">
                          <input
                            type="text"
                            placeholder="Search forum topics..."
                            className="form-control"
                            value={searchTerm}
                            onChange={e => {
                              setSearchTerm(e.target.value);
                              setCurrentPage(1);
                            }}
                          />
                          <button type="submit" className="search-btn">
                            <i className="isax isax-search-normal-1" />
                          </button>
                        </div>
                      </form>
                    </div>
                    
                    {/* Filters Row */}
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <label className="form-label small text-muted mb-1">Sort by</label>
                        <select className="form-select form-select-sm" value={sortBy} onChange={e => { setSortBy(e.target.value); setCurrentPage(1); }}>
                          <option value="desc">Latest</option>
                          <option value="asc">Oldest</option>
                        </select>
                      </div>
                      <div className="col-6">
                        <label className="form-label small text-muted mb-1">Category</label>
                        <select className="form-select form-select-sm" value={selectedCategory} onChange={e => { setSelectedCategory(e.target.value); setCurrentPage(1); }}>
                          <option value="">All Categories</option>
                          {categories.length === 0 ? (
                            <option disabled>No categories found.</option>
                          ) : (
                            categories.map((category) => (
                              <option value={category.id || category.name} key={category.id}>
                                {category.name} ({category.blogCount || 0})
                              </option>
                            ))
                          )}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                {currentForums.length === 0 ? (
                  <div className="col-12 text-center py-5 text-muted">No forum found</div>
                ) : (
                currentForums.map((forum) => (
                  <div className="col-md-6" key={forum.id}>
                    <div className="blog p-3" style={{ borderRadius: '10px' }}>
                      <div className="blog-image">
                        <Link to={all_routes.forumDetails}>
                          <ImageWithBasePath
                            className="img-fluid"
                            src="./assets/img/course/course-watch-01.jpg"
                            alt="img"
                          />
                        </Link>
                      </div>
                      <div className="blog-item">
                        <span className="badge bg-success mb-2">{forum.category_name}</span>
                        <h5 className="mb-2 text-truncate" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          <Link to={`${all_routes.forumDetails}/${forum.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{forum.title}</Link>
                        </h5>
                        <p className="text-truncate line-clamb-2">{forum.summary}</p>
                        <div className="blog-info">
                          <div className="d-flex align-items-center flex-wrap justify-content-between">
                            <div className="d-flex align-items-center user-profile">
                              <Link to={all_routes.blogDetails} className="user-img">
                                <ImageWithBasePath
                                  className="rounded-pill w-auto"
                                  src="./assets/img/user/user-52.jpg"
                                  alt="img"
                                />
                              </Link>
                              <span className="user-name">{forum.meta_tags?.author || 'Unknown'}</span>
                            </div>
                            <ul className="d-flex align-items-center flex-wrap gap-2">
                              <li>
                                <ImageWithBasePath
                                  className="me-1"
                                  src="./assets/img/icons/calendar.svg"
                                  alt="img"
                                />
                                <p>{new Date(forum.published_at || forum.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
                )}
              </div>
              {/* <div className="col-md-6">
                  <div className="blog">
                    <div className="blog-image">
                      <Link to={all_routes.blogDetails}>
                        <ImageWithBasePath
                          className="img-fluid"
                          src="./assets/img/blog/blog-8.jpg"
                          alt="img"
                        />
                      </Link>
                    </div>
                    <div className="blog-item">
                      <span className="badge bg-success mb-2">Guides</span>
                      <h5 className="mb-2">
                        <Link to={all_routes.blogDetails}>
                          Expand Your Career Opportunities With Python
                        </Link>
                      </h5>
                      <p className="text-truncate line-clamb-2">
                        Unlock limitless career opportunities by mastering Python, one
                        of the most versatile and in-demand ...
                      </p>
                      <div className="blog-info">
                        <div className="d-flex align-items-center flex-wrap justify-content-between">
                          <div className="d-flex align-items-center user-profile">
                            <Link to={all_routes.instructorDetails} className="user-img">
                              <ImageWithBasePath
                                className="rounded-pill w-auto"
                                src="./assets/img/user/user-01.jpg"
                                alt="img"
                              />
                            </Link>
                            <Link to={all_routes.instructorDetails} className="user-name">
                              Cedric Glenn
                            </Link>
                          </div>
                          <ul className="d-flex align-items-center flex-wrap gap-2">
                            <li>
                              <ImageWithBasePath
                                className="me-1"
                                src="./assets/img/icons/calendar.svg"
                                alt="img"
                              />
                              <p>20 Apr 2024</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              {/* <div className="col-md-6">
                  <div className="blog">
                    <div className="blog-image">
                      <Link to={all_routes.blogDetails}>
                        <ImageWithBasePath
                          className="img-fluid"
                          src="./assets/img/blog/blog-9.jpg"
                          alt="img"
                        />
                      </Link>
                    </div>
                    <div className="blog-item">
                      <span className="badge bg-success mb-2">Technical</span>
                      <h5 className="mb-2">
                        <Link to={all_routes.blogDetails}>
                          Learn Mobile Applications Development from Experts
                        </Link>
                      </h5>
                      <p className="text-truncate line-clamb-2">
                        Elevate your skills with expert-led training in mobile
                        application development! Learn to design, develop ...
                      </p>
                      <div className="blog-info">
                        <div className="d-flex align-items-center flex-wrap justify-content-between">
                          <div className="d-flex align-items-center user-profile">
                            <Link to={all_routes.instructorDetails} className="user-img">
                              <ImageWithBasePath
                                className="rounded-pill w-auto"
                                src="./assets/img/user/user-02.jpg"
                                alt="img"
                              />
                            </Link>
                            <Link to={all_routes.instructorDetails} className="user-name">
                              John Reyes
                            </Link>
                          </div>
                          <ul className="d-flex align-items-center flex-wrap gap-2">
                            <li>
                              <ImageWithBasePath
                                className="me-1"
                                src="./assets/img/icons/calendar.svg"
                                alt="img"
                              />
                              <p>04 Apr 2024</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              {/* <div className="col-md-6">
                  <div className="blog">
                    <div className="blog-image">
                      <Link to={all_routes.blogDetails}>
                        <ImageWithBasePath
                          className="img-fluid"
                          src="./assets/img/blog/blog-10.jpg"
                          alt="img"
                        />
                      </Link>
                    </div>
                    <div className="blog-item">
                      <span className="badge bg-success mb-2">Guides</span>
                      <h5 className="mb-2">
                        <Link to={all_routes.blogDetails}>
                          Complete PHP Programming Career Guideline
                        </Link>
                      </h5>
                      <p className="text-truncate line-clamb-2">
                        Master PHP programming with our comprehensive career
                        guideline! Learn the fundamentals, explore ...
                      </p>
                      <div className="blog-info">
                        <div className="d-flex align-items-center flex-wrap justify-content-between">
                          <div className="d-flex align-items-center user-profile">
                            <Link to={all_routes.instructorDetails} className="user-img">
                              <ImageWithBasePath
                                className="rounded-pill w-auto"
                                src="./assets/img/user/user-03.jpg"
                                alt="img"
                              />
                            </Link>
                            <Link to={all_routes.instructorDetails} className="user-name">
                              Donald Vesely
                            </Link>
                          </div>
                          <ul className="d-flex align-items-center flex-wrap gap-2">
                            <li>
                              <ImageWithBasePath
                                className="me-1"
                                src="./assets/img/icons/calendar.svg"
                                alt="img"
                              />
                              <p>24 Mar 2024</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              {/* <div className="col-md-6">
                  <div className="blog">
                    <div className="blog-image">
                      <Link to={all_routes.blogDetails}>
                        <ImageWithBasePath
                          className="img-fluid"
                          src="./assets/img/blog/blog-11.jpg"
                          alt="img"
                        />
                      </Link>
                    </div>
                    <div className="blog-item">
                      <span className="badge bg-success mb-2">Education</span>
                      <h5 className="mb-2">
                        <Link to={all_routes.blogDetails}>
                          The Complete JavaScript Course for Beginners
                        </Link>
                      </h5>
                      <p className="text-truncate line-clamb-2">
                        Dive into the world of JavaScript with our complete
                        beginner-friendly course! Learn essential concepts...
                      </p>
                      <div className="blog-info">
                        <div className="d-flex align-items-center flex-wrap justify-content-between">
                          <div className="d-flex align-items-center user-profile">
                            <Link to={all_routes.instructorDetails} className="user-img">
                              <ImageWithBasePath
                                className="rounded-pill w-auto"
                                src="./assets/img/user/user-05.jpg"
                                alt="img"
                              />
                            </Link>
                            <Link to={all_routes.instructorDetails} className="user-name">
                              Richard Garza
                            </Link>
                          </div>
                          <ul className="d-flex align-items-center flex-wrap gap-2">
                            <li>
                              <ImageWithBasePath
                                className="me-1"
                                src="./assets/img/icons/calendar.svg"
                                alt="img"
                              />
                              <p>16 Mar 2024</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              {/* <div className="col-md-6">
                  <div className="blog">
                    <div className="blog-image">
                      <Link to={all_routes.blogDetails}>
                        <ImageWithBasePath
                          className="img-fluid"
                          src="./assets/img/blog/blog-12.jpg"
                          alt="img"
                        />
                      </Link>
                    </div>
                    <div className="blog-item">
                      <span className="badge bg-success mb-2">Guides</span>
                      <h5 className="mb-2">
                        <Link to={all_routes.blogDetails}>
                          Programming Content Guideline For Beginners
                        </Link>
                      </h5>
                      <p className="text-truncate line-clamb-2">
                        Kickstart your programming journey with beginner-friendly
                        guidelines designed to simplify coding ...
                      </p>
                      <div className="blog-info">
                        <div className="d-flex align-items-center flex-wrap justify-content-between">
                          <div className="d-flex align-items-center user-profile">
                            <Link to={all_routes.instructorDetails} className="user-img">
                              <ImageWithBasePath
                                className="rounded-pill w-auto"
                                src="./assets/img/user/user-06.jpg"
                                alt="img"
                              />
                            </Link>
                            <Link to={all_routes.instructorDetails} className="user-name">
                              Lewis Devine
                            </Link>
                          </div>
                          <ul className="d-flex align-items-center flex-wrap gap-2">
                            <li>
                              <ImageWithBasePath
                                className="me-1"
                                src="./assets/img/icons/calendar.svg"
                                alt="img"
                              />
                              <p>10 Mar 2024</p>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              {/* /pagination */}
              <div className="row align-items-center">
                <div className="col-md-12">
                  <ul className="pagination justify-content-center py-3" style={{ paddingBottom: '2rem' }}>
                    <li className={`page-item prev${currentPage === 1 ? ' disabled' : ''}`}>
                      <Link
                        className="page-link"
                        to="#"
                        tabIndex={-1}
                        onClick={e => { e.preventDefault(); if (currentPage > 1) setCurrentPage(currentPage - 1); }}
                      >
                        <i className="fas fa-angle-left" />
                      </Link>
                    </li>
                    {[...Array(totalPages)].map((_, i) => (
                      <li key={i} className={`page-item${currentPage === i + 1 ? ' active' : ''}`}>
                        <Link
                          className="page-link"
                          to="#"
                          onClick={e => { e.preventDefault(); setCurrentPage(i + 1); }}
                        >
                          {i + 1}
                        </Link>
                      </li>
                    ))}
                    <li className={`page-item next${currentPage === totalPages ? ' disabled' : ''}`}>
                      <Link
                        className="page-link"
                        to="#"
                        onClick={e => { e.preventDefault(); if (currentPage < totalPages) setCurrentPage(currentPage + 1); }}
                      >
                        <i className="fas fa-angle-right" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ForumLeftSidebar;