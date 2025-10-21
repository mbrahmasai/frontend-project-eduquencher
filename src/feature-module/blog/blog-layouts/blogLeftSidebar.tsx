import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'
import { blogService } from '../../../services/api/blog.service'
import apiService from '../../../services/api/api.service'
import { useAuth } from '../../../context/AuthContext'
import ProfileCard from '../../student/common/profileCard'

const BlogLeftSidebar = () => {
  const [sortBy, setSortBy] = useState('desc'); // 'desc' for latest, 'asc' for oldest
  const { idToken, activeRole } = useAuth();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const blogsPerPage = 4;

  // Check if user has permission to create blogs (Tutor or Professional role)
  const canCreateBlog = () => {
    // Check if activeRole is tutor or professional
    const role = activeRole?.toLowerCase();
    return role === 'tutor' || role === 'professional';
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      if (idToken) {
        const res = await apiService.getBlogs(idToken);
        console.log('Blogs fetched:', res);
        setBlogs(res.data || []);
      }
    };
    fetchBlogs();

    return () => {
      document.body.classList.remove('blog-details-page');
    };
  }, [idToken]);
  useEffect(() => {
    const blogcategories = async () => {
      const res = await apiService.getBlogCategories(idToken as string);
      setCategories(res.data || []);
    };
    blogcategories();
  }, [idToken]);

  // Filter blogs by search term and category
  const filteredBlogs = blogs.filter(blog => {
    const search = searchTerm.trim().toLowerCase();
    const matchesSearch = !search || (
      (blog.title && blog.title.toLowerCase().includes(search)) ||
      (blog.summary && blog.summary.toLowerCase().includes(search)) ||
      (blog.category_name && blog.category_name.toLowerCase().includes(search)) ||
      (blog.meta_tags?.author && blog.meta_tags.author.toLowerCase().includes(search))
    );
    const matchesCategory = !selectedCategory || String(blog.category_id) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Show all categories in the dropdown, regardless of selection or filtering
  const allCategories = categories;
  // console.log('All Categories:', allCategories);
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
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
  // Sort blogs by created_at or published_at before paginating
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    // Prefer published_at if available, else created_at
    const dateA = parseCustomDate(a.published_at || a.created_at);
    const dateB = parseCustomDate(b.published_at || b.created_at);
    return sortBy === 'asc' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
  });
  const currentBlogs = sortedBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  return (
    <>
      {/* <Breadcrumb title='Blog Left Sidebar' /> */}
      <div className="content">
        <div className="container">
          <div className="row">

            {/* /Blog Sidebar */}
            {/* <div className="col-lg-8"> */}
              {/* Search and Categories in a row */}
              {/* <div className="d-flex align-items-start mb-4" style={{ gap: '1rem' }}> */}
                {/* Search */}
                {/* <div className="search-widget blog-search blog-widget flex-fill" style={{ minWidth: 0 }}>
                  <div>
                    <h5 className="mb-3 fs-18">Search</h5>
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
              </div> */}
              {/* /Search */}
              {/* Categories */}
              {/* <div className="blog-widget">
                <h5 className="fs-18 mb-3">Categories</h5>
                <div className="categories-list">
                  <h6> */}
                    {/* <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Business<span className="float-end">04</span>{" "}
                    </Link> */}

                    {/* {categories.length === 0 ? (
                      <p className="text-muted">No categories found.</p>
                    ) : (
                      categories.map((category) => (
                        <Link to="#" key={category.id}>
                          <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                          {category.name}
                          <span className="float-end">{category.blogCount || 0}
                          </span>{" "}
                          <br />
                        </Link>
                      ))
                    )}

                  </h6> */}
                  {/* <h6>
                    <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Education<span className="float-end">03</span>{" "}
                    </Link>
                  </h6>
                  <h6>
                    <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Graphics Design<span className="float-end">14</span>{" "}
                    </Link>
                  </h6>
                  <h6>
                    <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Programming<span className="float-end">12</span>{" "}
                    </Link>
                  </h6>
                  <h6>
                    <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Web Design<span className="float-end">15</span>
                    </Link>
                  </h6> */}
                {/* </div> */}
              {/* </div> */}
              {/* /Categories */}
              {/* Latest Posts */}
              {/* <div className="blog-widget">
                <h5 className="fs-18 mb-3">Recent Blogs</h5>
                <ul className="recent-blog-list">
                  {blogs.map((blog) => (
                    <li key={blog.id}>
                      <div className="post-thumb">
                        <Link to={all_routes.blogDetails}>
                          <ImageWithBasePath
                            className="img-fluid"
                            src="assets/img/blog/recent-blog-1.jpg"
                            alt="Img"
                          />
                        </Link>
                      </div>
                      <div className="post-info">
                        <h6 className="text-truncate line-clamb-2">
                          <Link to={`${all_routes.blogDetails}/${blog.slug}`}>
                            {blog.title}
                          </Link>
                        </h6>
                        <p className="d-flex align-items-center">
                          <ImageWithBasePath
                            className="img-fluid me-1"
                            src="assets/img/icons/calendar2.svg"
                            alt="calendar"
                          />
                          {new Date(blog.published_at || blog.created_at).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div> */}
              {/* /Latest Posts */}
              {/* Tags */}
              {/* <div className="blog-widget">
                <h5 className="fs-18 mb-3">Latest Tags</h5>
                <div className="card-body">
                  <ul className="latest-tags">
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        HTML
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Javascript
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Benefits
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Web Design
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Programming
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Career Growth
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="#"
                        className="tag rounded-1 p-2 fs-10 fw-medium d-flex"
                      >
                        Guidelines
                      </Link>
                    </li>
                  </ul>
                </div>
              </div> */}
              {/* /Tags */}
            {/* </div> */}
            {/* /Blog Sidebar */}

            <div className="col-lg-12">
              {/* Search and Categories - Responsive Layout */}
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
                        {allCategories.length === 0 ? (
                          <option disabled>No categories found.</option>
                        ) : (
                          allCategories.map((category) => (
                            <option value={String(category.id)} key={category.id}>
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
                          placeholder="Search blogs..."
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
                        {allCategories.length === 0 ? (
                          <option disabled>No categories found.</option>
                        ) : (
                          allCategories.map((category) => (
                            <option value={String(category.id)} key={category.id}>
                              {category.name} ({category.blogCount || 0})
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between flex-wrap page-title">
                <h5>Blogs</h5>
                {canCreateBlog() && (
                  <Link
                    to={all_routes.blogCreateForm}
                    className="btn btn-secondary rounded-pill"
                    // data-bs-toggle="modal"
                    data-bs-target="#add_ticket"
                  >
                    <i className="isax isax-add-circle me-2 fs-10" />
                    Create blog
                  </Link>
                )}
              </div>
              <div className="row">
                {currentBlogs.length === 0 ? (
                  <div className="col-12 text-center py-5 text-muted">No blog found</div>
                ) : (
                  currentBlogs.map((blog) => (
                    <div className="col-md-6" key={blog.id}>
                      <div className="blog p-3" style={{ borderRadius: '10px' }}>
                        <div className="blog-image">
                          <Link to={`${all_routes.blogDetails}/${blog.slug}`}>
                            <ImageWithBasePath
                              className="img-fluid"
                              src="./assets/img/course/course-watch-01.jpg"
                              alt="img"
                            />
                          </Link>
                        </div>
                        <div className="blog-item">
                          <span className="badge bg-success mb-2">{blog.category_name}</span>
                        <h5 className="mb-2 text-truncate" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {/* <Link to={`${all_routes.blogDetails}/${blog.slug}`}>{blog.title}</Link> */}
                            <Link to={`${all_routes.blogDetails}/${blog.slug}`}>{blog.title}</Link>
                          </h5>
                          <p className="text-truncate line-clamb-2">{blog.summary}</p>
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
                                <span className="user-name">{blog.meta_tags?.author || 'Unknown'}</span>
                              </div>
                              <ul className="d-flex align-items-center flex-wrap gap-2">
                                <li>
                                  <ImageWithBasePath
                                    className="me-1"
                                    src="./assets/img/icons/calendar.svg"
                                    alt="img"
                                  />
                                  <p>{new Date(blog.published_at || blog.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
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
              {/* /pagination */}
              <div className="row align-items-center">
                <div className="col-md-12">
                  <ul className="pagination justify-content-center  py-3" style={{ paddingBottom: '2rem' }}>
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

export default BlogLeftSidebar