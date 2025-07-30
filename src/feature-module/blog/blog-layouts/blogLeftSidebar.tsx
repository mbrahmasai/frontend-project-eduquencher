import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'
import { blogService } from '../../../services/api/blog.service'
import apiService from '../../../services/api/api.service'
import { useAuth } from '../../../context/AuthContext'
import { i } from 'msw/lib/core/HttpResponse-DWu36LsY'
import ProfileCard from '../../student/common/profileCard'

const BlogLeftSidebar = () => {
  const { idToken } = useAuth();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 4;
  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await apiService.getBlogs(idToken as string);
      console.log('Blogs fetched:', res);
      setBlogs(res.data || []);
    };
    fetchBlogs();

    return () => {
      document.body.classList.remove('blog-details-page');
    };
  }, []);
  useEffect(() => {
    const blogcategories = async () => {
      const res = await apiService.getBlogCategories(idToken as string);
      setCategories(res.data || []);
    };
    blogcategories();
  }, [idToken]);

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage)
  return (
    <>
      {/* <Breadcrumb title='Blog Left Sidebar' /> */}
      <div className="content">
        <div className="container">
          <div className="row">
            {/* Blog Sidebar */}
            <div className="col-lg-4 sidebar-left mt-4 mt-lg-0 theiaStickySidebar">
              {/* Search */}
              <div className="search-widget blog-search blog-widget">
                <div>
                  <h5 className="mb-3 fs-18">Search</h5>
                  <form className="search-form">
                    <div className="position-relative">
                      <input
                        type="text"
                        placeholder="Search..."
                        className="form-control"
                      />
                      <button type="submit" className="search-btn">
                        <i className="isax isax-search-normal-1" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              {/* /Search */}
              {/* Categories */}
              <div className="blog-widget">
                <h5 className="fs-18 mb-3">Categories</h5>
                <div className="categories-list">
                  <h6>
                    {/* <Link to="#">
                      <i className="isax isax-arrow-right-3 fs-14 text-secondary fw-bold" />{" "}
                      Business<span className="float-end">04</span>{" "}
                    </Link> */}

                    {categories.length === 0 ? (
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

                  </h6>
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
                </div>
              </div>
              {/* /Categories */}
              {/* Latest Posts */}
              <div className="blog-widget">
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
              </div>
              {/* /Latest Posts */}
              {/* Tags */}
              <div className="blog-widget">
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
              </div>
              {/* /Tags */}
            </div>
            {/* /Blog Sidebar */}
            <div className="col-lg-8">
                    <div className="d-flex align-items-center justify-content-between flex-wrap page-title">
                    <h5>Blogs</h5>
                    <Link
                      to={all_routes.blogCreateForm}
                      className="btn btn-secondary rounded-pill"
                      // data-bs-toggle="modal"
                      data-bs-target="#add_ticket"
                    >
                      <i className="isax isax-add-circle me-2 fs-10" />
                      Create blog
                    </Link>
                  </div>
              <div className="row">
                {currentBlogs.map((blog) => (
                  <div className="col-md-6" key={blog.id}>
                    <div className="blog">
                      <div className="blog-image">
                        <Link to={all_routes.blogDetails}>
                          <ImageWithBasePath
                            className="img-fluid"
                            src="./assets/img/blog/blog-7.jpg"
                            alt="img"
                          />
                        </Link>
                      </div>
                      <div className="blog-item">
                        <span className="badge bg-success mb-2">{blog.category_name}</span>
                        <h5 className="mb-2">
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
                ))}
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
                  <ul className="pagination justify-content-center">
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