import React from 'react';

type TalentlmsViewDetailProps = {
    selectedCourse: any | null;
    setSelectedCourse: (course: any | null) => void;
    handleclick: () => void;
};

const TalentlmsViewDetailComponent: React.FC<TalentlmsViewDetailProps> = ({ selectedCourse, setSelectedCourse, handleclick }) => {
    if (!selectedCourse) return null;
    return (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{selectedCourse.title || 'Course Details'}</h5>
                        <button type="button" className="btn-close" onClick={() => setSelectedCourse(null)}></button>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            <div className="col-md-7">
                                <div className="text-content">
                                    <p><b>Price:</b> ${selectedCourse.price || '-'} </p>
                                    <div><b>Description:</b> {selectedCourse.description ? <span dangerouslySetInnerHTML={{ __html: selectedCourse.description }} /> : '-'}</div>
                                    {/* <p className="mb-1"><b>Duration:</b> {course.certification_duration || '-'} </p> */}
                                    {/* <p className="mb-1"><b>Code:</b> {course.code || '-'} </p> */}
                                    {/* <p className="mb-1"><b>Provider:</b> {course.lms_provider || '-'} </p> */}
                                </div>
                            </div>
                            <div className="col-md-5">
                                {selectedCourse.thumbnail_url || selectedCourse.big_avatar ? (
                                    <img
                                        src={selectedCourse.big_avatar && selectedCourse.big_avatar.includes('unknown_small.png')
                                            ? 'https://d3j0t7vrtr92dk.cloudfront.net/eduquencher/1755116203_fulllogo_transparent.png'
                                            : selectedCourse.big_avatar}
                                        alt={selectedCourse.title}
                                        style={{ 
                                            width: '100%', 
                                            objectFit: 'cover', 
                                            borderRadius: 8,
                                            border: '2px solid #e0e0e0',
                                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                                        }}
                                    />
                                ) : null}
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn bg-secondary text-white" onClick={handleclick}>Go to course</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TalentlmsViewDetailComponent;
