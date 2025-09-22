import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateForum() {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [subjectTags, setSubjectTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const navigate = useNavigate();


  const handleAddTag = () => {
    if (tagInput && !subjectTags.includes(tagInput)) {
      setSubjectTags([...subjectTags, tagInput]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSubjectTags(subjectTags.filter(t => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const forumData = {
      title,
      slug,
      content,
      description,
      category,
      subject_tags: subjectTags,
    };
    console.log('Creating forum:', forumData);
    setTitle('');
    setSlug('');
    setContent('');
    setDescription('');
    setCategory('');
    setSubjectTags([]);
  };

  return (
    <div>
      <div className="col-auto">
        <button
          className="btn bg-primary rounded-pill"
          style={{ minWidth: 100 }}
          onClick={() => navigate(-1)}
        >
          <i className="isax isax-arrow-left-2 me-1" />
          Back
        </button>
      </div>
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>

        <div
          className="shadow-lg rounded-4 p-4"
          style={{
            background: 'white',
            maxWidth: 520,
            width: '100%',
            border: '1px solid #e3e6ed',
          }}
        >
          <h3 className="mb-4 text-center" style={{ color: '#435BA5', fontWeight: 700, letterSpacing: 1 }}>
            Create a New Forum
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Title <span style={{ color: 'red' }}>*</span></label>
              <input
                className="form-control"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                placeholder="Forum Title"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Slug <span style={{ color: 'red' }}>*</span></label>
              <input
                className="form-control"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                required
                placeholder="optimize-react-performance"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Content <span style={{ color: 'red' }}>*</span></label>
              <textarea
                className="form-control"
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={4}
                required
                placeholder="Describe your forum topic, question, or discussion here..."
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Description <span style={{ color: 'red' }}>*</span> </label>
              <textarea
                className="form-control"
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={2}
                required
                placeholder="Short description about this forum"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Category <span style={{ color: 'red' }}>*</span></label>
              <input
                className="form-control"
                value={category}
                onChange={e => setCategory(e.target.value)}
                required
                placeholder="e.g. programming"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Subject Tags</label>
              <div className="d-flex mb-2">
                <input
                  className="form-control me-2"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  placeholder="Add tag (e.g. react)"
                />
                <button type="button" className="btn btn-outline-primary" onClick={handleAddTag}>
                  Add
                </button>
              </div>
              <div>
                {subjectTags.map(tag => (
                  <span key={tag} className="badge bg-primary me-2 mb-2" style={{ fontSize: 15 }}>
                    {tag}
                    <button
                      type="button"
                      className="btn-close btn-close-white btn-sm ms-1"
                      aria-label="Remove"
                      style={{ fontSize: 8, marginLeft: 6 }}
                      onClick={() => handleRemoveTag(tag)}
                    />
                  </span>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="btn bg-primary w-100 py-2 fw-bold"
              style={{ fontSize: 18, letterSpacing: 1 }}
            >
              Create Forum
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateForum;

