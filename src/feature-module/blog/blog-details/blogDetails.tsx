import React from 'react'
import { useEffect, useState } from 'react'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import { Link, useParams } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'
import { apiService } from '../../../services/api/api.service'
import { useAuth } from '../../../context/AuthContext'

const BlogDetails = () => {
  const [blogDetails, setBlogDetails] = useState<any>(null);
  const { idToken } = useAuth();
  const { slug } = useParams();
  console.log('Slug from params:', slug);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      if (typeof slug === 'string' && slug && typeof idToken === 'string' && idToken) {
        const res = await apiService.getBlogDetails(slug, idToken);
        console.log('Blog Details:', res);
        setBlogDetails(res.data);
      } else {
        console.error('Invalid slug or idToken');
      }
    };
    fetchBlogDetails();
    return () => {
      document.body.classList.remove('blog-details-page');
    };
  }, [slug, idToken]);
  return (
    <>
      <Breadcrumb title='Blog Details' />
      <div className="blog-sec blog-details">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <ImageWithBasePath
                className="img-fluid rounded-2"
                src="./assets/img/blog/blog-detail-image.jpg"
                alt="img"
              />
              <div className="blog-info my-3">
                <ul className="d-flex align-items-center flex-wrap gap-2">
                  <li>
                    <div className="avatar avatar-sm rounded-pill me-2 flex-shrink-0">
                      <span>
                        <Link to={all_routes.instructorDetails}>
                          <ImageWithBasePath
                            className="rounded-pill w-auto"
                            src="./assets/img/user/user-52.jpg"
                            alt="img"
                          />
                        </Link>
                      </span>
                    </div>
                    <p>
                      {blogDetails?.meta_tags?.author ? (
                        <Link to={all_routes.instructorDetails}>
                          {blogDetails.meta_tags.author}
                        </Link>
                      ) : (
                        <span>Unknown Author</span>
                      )}
                    </p>
                  </li>
                  <li>
                    <ImageWithBasePath
                      className="me-1"
                      src="./assets/img/icons/calendar.svg"
                      alt="img"
                    />
                   <p>
                     {blogDetails
                       ? new Date(blogDetails.published_at || blogDetails.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                       : ''}
                   </p>
                  </li>
                  <li>
                    <ImageWithBasePath
                      className="me-1"
                      src="./assets/img/icons/tag.svg"
                      alt="img"
                    />
                    <p>{blogDetails?.slug || 'Uncategorized'}</p>
                  </li>
                </ul>
              </div>
              <h5 className="mb-3">{blogDetails?.title || 'Untitled'}</h5>
              <p>
                {blogDetails?.content || 'No summary available.'}
              </p>
              <div className="p-3 my-4 bg-light-900 blog-blockquote">
                <p className="text-gray-9">
                  To succeed in web app development, it’s crucial to master a range of
                  skills. On the frontend, knowledge of HTML5, CSS3, and JavaScript is
                  foundational, along with frameworks like React or Vue.js. For
                  backend development, expertise in Node.js, Python (Django or Flask),
                  or PHP is essential. Familiarity with databases, including SQL and
                  NoSQL options like MongoDB and PostgreSQL, is equally important.
                  Tools like Git for version control and Jest or Selenium for testing
                  round out the technical skill set.{" "}
                </p>
              </div>
              <div className="row">
                <div className="col-lg-6">
                  <div className="mb-3">
                    <ImageWithBasePath
                      className="img-fluid rounded-2"
                      src="./assets/img/blog/blog-29.jpg"
                      alt="img"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <ImageWithBasePath
                      className="img-fluid rounded-2"
                      src="./assets/img/blog/blog-30.jpg"
                      alt="img"
                    />
                  </div>
                </div>
              </div>
              <p>
                One of the key advantages of starting in 2024 is the availability of
                advanced tools, frameworks, and learning resources. Frameworks like
                React, Angular, and Vue.js have matured, making development more
                efficient and user-friendly. Additionally, the rise of online
                platforms and boot camps provides access to high-quality training,
                whether you're a beginner or an experienced programmer. The developer
                community is also thriving, with frequent conferences, virtual
                meetups, and forums that offer networking and collaborative
                opportunities.
              </p>
              <p>
                If you’re ready to embark on this exciting journey, now is the time to
                invest in your future. With expert mentorship, practical experience,
                and a commitment to continuous learning, you can unlock a world of
                opportunities in web app development in 2024 and beyond.
              </p>
              <div className="p-3 text-center text-md-start p-lg-4 my-4 bg-light-900 rounded-2 d-md-flex align-items-center">
                <div className="avatar flex-shrink-0 blog-avatar">
                  <Link to={all_routes.instructorDetails}>
                    <ImageWithBasePath
                      className="img-fluid rounded-pill"
                      src="./assets/img/user/user-52.jpg"
                      alt="img"
                    />
                  </Link>
                </div>
                <div className="ps-md-3 mt-2 mt-md-0">
                  <span className="text-secondary mb-1">Author</span>
                  <h5 className="mb-1 fs-18">
                    <Link to={all_routes.instructorDetails}>Robert Hollenbeck</Link>
                  </h5>
                  <p>
                    I am experienced project manager and consultant with a rich
                    background in digital project execution and freelance talent
                    acquisition. With over 10 years in the industry, I have mastered
                    the art of identifying and collaborating with top-tier freelance
                    talent across various fields including technology, marketing, and
                    creative services.
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="previous-post d-flex flex-column">
                  <Link to="#" className="fs-14 fw-medium mb-1">
                    <i className="isax isax-arrow-left me-1" /> Previous Post
                  </Link>
                  <span className="fs-14 d-none d-md-flex">
                    Transform Education with the Power of an LMS
                  </span>
                </div>
                <div className="next-post d-flex flex-column text-end">
                  <Link to="#" className="fs-14 fw-medium mb-1">
                    Previous Post
                    <i className="isax isax-arrow-right-1 ms-1" />
                  </Link>
                  <span className="fs-14 d-none d-md-flex">
                    Revolutionize Learning with a Modern LMS
                  </span>
                </div>
              </div>
              <div className="blog-widget">
                <h5 className="fs-18 mb-3">Latest Tags</h5>
                <div className="latest-tags">
                  <ul className="tags d-flex flex-wrap">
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
                  </ul>
                </div>
              </div>
              <div className="blog-reviews mb-3">
                <h5 className="mb-3 fs-18">Reviews</h5>
                <div className="review-item shadow-none mb-3">
                  <div className="review-info">
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                      <div className="d-flex align-items-center mb-2">
                        <span className="avatar avatar-lg me-2 flex-shrink-0">
                          <Link to={all_routes.studentsDetails}>
                            <ImageWithBasePath
                              src="assets/img/user/user-05.jpg"
                              className="rounded-circle"
                              alt="img"
                            />
                          </Link>
                        </span>
                        <div>
                          <h5 className="fs-16 fw-medium">
                            <Link to={all_routes.studentsDetails}>Adrian Hendriques</Link>
                          </h5>
                          <div className="d-flex align-items-center flex-wrap date-info">
                            <span className="mb-0 fs-14">2 days ago</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        to="#"
                        className="btn btn-md d-inline-flex align-items-center me-2 mb-2 text-gray-5"
                      >
                        <i className="isax isax-repeat me-1" />
                        Reply
                      </Link>
                    </div>
                    <p className="mb-2 mt-1">
                      I highly recommend to anyone looking to learn . Their passion
                      for the subject and dedication to students make them an
                      outstanding instructor. I would definitely take another course
                      with them in the future.
                    </p>
                    <div className="d-inline-flex align-items-center">
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-like-15 me-1" />
                        21
                      </Link>
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-dislike5 me-1" />
                        50
                      </Link>
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-heart5 text-danger me-1" />
                        45
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="review-item shadow-none mb-0">
                  <div className="review-info">
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                      <div className="d-flex align-items-center mb-2">
                        <span className="avatar avatar-lg me-2 flex-shrink-0">
                          <Link to={all_routes.studentsDetails}>
                            <ImageWithBasePath
                              src="assets/img/user/user-26.jpg"
                              className="rounded-circle"
                              alt="img"
                            />
                          </Link>
                        </span>
                        <div>
                          <h5 className="fs-16 fw-medium">
                            <Link to={all_routes.studentsDetails}>Adrian Hendriques</Link>
                          </h5>
                          <div className="d-flex align-items-center flex-wrap date-info">
                            <span className="mb-0 fs-14">2 days ago</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        to="#"
                        className="btn btn-md d-inline-flex align-items-center mb-2 text-gray-5"
                      >
                        <i className="isax isax-repeat me-1" />
                        Reply
                      </Link>
                    </div>
                    <p className="mb-2 mt-1">
                      While I learned a lot from this course, I feel like I could have
                      used more practical examples or exercises that apply the theory.
                      The course focused a lot on lecture-based content and could have
                      incorporated more real-world scenarios.
                    </p>
                    <div className="d-inline-flex align-items-center">
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-like-15 me-1" />
                        21
                      </Link>
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-dislike5 me-1" />
                        50
                      </Link>
                      <Link
                        to="#"
                        className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                      >
                        <i className="isax isax-heart5 text-danger me-1" />
                        45
                      </Link>
                    </div>
                    <div className="review-info border-0 bg-light-900 reply mt-4 p-3 rounded-2">
                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                        <div className="d-flex align-items-center mb-2">
                          <span className="avatar avatar-lg me-2 flex-shrink-0">
                            <Link to={all_routes.instructorDetails}>
                              <ImageWithBasePath
                                src="assets/img/user/user-25.jpg"
                                className="rounded-circle"
                                alt="img"
                              />
                            </Link>
                          </span>
                          <div>
                            <h6 className="fs-16 fw-medium">
                              <Link to={all_routes.instructorDetails}>Rolands Granger</Link>
                            </h6>
                            <div className="d-flex align-items-center flex-wrap date-info">
                              <span className="mb-0 fs-14">2 days ago</span>
                            </div>
                          </div>
                        </div>
                        <Link
                          to="#"
                          className="btn btn-md d-inline-flex align-items-center me-2 mb-2 text-gray-5"
                        >
                          <i className="isax isax-repeat me-1" />
                          Reply
                        </Link>
                      </div>
                      <p className="mb-2">Thanks! Best luck for Future</p>
                      <div className="d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                        >
                          <i className="isax isax-like-15 me-1" />
                          21
                        </Link>
                        <Link
                          to="#"
                          className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                        >
                          <i className="isax isax-dislike5 me-1" />
                          50
                        </Link>
                        <Link
                          to="#"
                          className="text-gray-5 d-inline-flex align-items-center me-3 fs-14"
                        >
                          <i className="isax isax-heart5 text-danger me-1" />
                          45
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="comment">
                <h5 className="fs-18 mb-3">Leave a Comment</h5>
                <form>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label className="form-label mb-1">Name</label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label className="form-label mb-1">Email</label>
                        <input type="email" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label className="form-label mb-1">Comment</label>
                        <textarea className="form-control" defaultValue={""} />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label className="custom_check">
                          <input type="checkbox" name="select_specialist" />
                          <span className="checkmark" />
                          Save my name &amp; email in this browser for the next time I
                          comment
                        </label>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <button className="btn btn-secondary">Submit</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default BlogDetails


// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { useAuth } from '../../../context/AuthContext';
// import apiService from '../../../services/api/api.service';
// import ImageWithBasePath from '../../../core/common/imageWithBasePath';

// const BlogDetails = () => {
//   const { slug } = useParams();
//   const { idToken } = useAuth();
//   const [blogDetails, setBlogDetails] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlogDetails = async () => {
//       if (typeof slug === 'string' && slug && typeof idToken === 'string' && idToken) {
//         try {
//           const res = await apiService.getBlogDetails(slug, idToken);
//           setBlogDetails(res.data);
//         } catch (err) {
//           console.error('Failed to fetch blog details:', err);
//         } finally {
//           setLoading(false);
//         }
//       } else {
//         setLoading(false);
//       }
//     };

//     fetchBlogDetails();
//     return () => {
//       document.body.classList.remove('blog-details-page');
//     };
//   }, [slug, idToken]);

//   if (loading) return <div className="text-center p-5">Loading...</div>;
//   if (!blogDetails) return <div className="text-center p-5 text-danger">Blog not found</div>;

//   return (
//     <div className="content container">
//       <div className="row justify-content-center">
//         <div className="col-lg-10">
//           <h1 className="mb-3">{blogDetails.title}</h1>

//           {/* Cover Image */}
//           {blogDetails.cover_image_url && (
//             <div className="mb-4">
//               <ImageWithBasePath
//                 className="img-fluid rounded"
//                 src={blogDetails.cover_image_url}
//                 alt={blogDetails.title}
//               />
//             </div>
//           )}

//           {/* Meta Info */}
//           <p className="text-muted">
//             Published on{' '}
//             {blogDetails.published_at
//               ? new Date(blogDetails.published_at).toLocaleDateString()
//               : 'Unpublished'}
//             {' '}•{' '}
//             {blogDetails.read_minutes || blogDetails.rich_content?.readTime || '1 min'} read
//           </p>

//           {/* Summary */}
//           {blogDetails.summary && <p className="lead">{blogDetails.summary}</p>}

//           {/* Content */}
//           <div
//             className="blog-content"
//             dangerouslySetInnerHTML={{ __html: blogDetails.content }}
//           />

//           {/* Tags */}
//           {blogDetails.tags?.length > 0 && (
//             <div className="mt-4">
//               <strong>Tags:</strong>{' '}
//               {blogDetails.tags.map((tag: string) => (
//                 <span key={tag} className="badge bg-secondary me-2">{tag}</span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetails;


