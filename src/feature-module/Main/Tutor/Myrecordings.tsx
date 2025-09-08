import React, { useEffect, useState } from "react";
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';

const MyRecordings: React.FC = () => {
	const { idToken } = useAuth();
	const [files, setFiles] = useState<any[]>([]);
	const [uploading, setUploading] = useState(false);
	const [uploadError, setUploadError] = useState('');
	const [uploadSuccess, setUploadSuccess] = useState(false);
	const [uploadType, setUploadType] = useState('');
		const [selectedUploadType, setSelectedUploadType] = useState('course-materials');
		const uploadTypeOptions = [
			{ value: 'profile-pictures', label: 'Profile Pictures' },
			{ value: 'course-materials', label: 'Course Materials' },
			{ value: 'assignments', label: 'Assignments' },
			{ value: 'admin-documents', label: 'Admin Documents' }
		];
	const [status, setStatus] = useState('');
	const [showModal, setShowModal] = useState(false);

	const fetchFiles = async () => {
		try {
			const res = await apiService.listMyFiles({ uploadType, status }, idToken || '');
			setFiles(res.files || []);
		} catch (err) {
			setFiles([]);
		}
	};

	useEffect(() => {
		fetchFiles();
	}, [idToken, uploadType, status]);

	const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files && e.target.files[0];
		if (!file) return;
		setUploading(true);
		setUploadError('');
		setUploadSuccess(false);
		try {
			const formData = new FormData();
			formData.append('file', file);
			formData.append('uploadType', selectedUploadType); // Pass type to backend
			await apiService.processUpload(formData, idToken || '');
			setUploadSuccess(true);
			fetchFiles();
			setShowModal(false);
		} catch (err) {
			setUploadError('Failed to upload file');
		} finally {
			setUploading(false);
		}
	};

	return (
		<div className="container py-4">
			<h2 className="mb-4">My Recordings</h2>
			<button className="btn btn-primary mb-3" onClick={() => setShowModal(true)}>
				Upload New File
			</button>
			{/* Modal for upload */}
			{showModal && (
				<div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
					<div className="modal-dialog">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title">Upload File</h5>
								<button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
							</div>
							<div className="modal-body">
								<label className="form-label">Select Category</label>
												<select className="form-control mb-2" value={selectedUploadType} onChange={e => setSelectedUploadType(e.target.value)}>
													{uploadTypeOptions.map(opt => (
														<option key={opt.value} value={opt.value}>{opt.label}</option>
													))}
												</select>
								<label htmlFor="file-upload" className="form-label">Choose File</label>
								<input
									type="file"
									className="form-control"
									id="file-upload"
									onChange={handleFileUpload}
									disabled={uploading}
								/>
								{uploading && <div className="text-info mt-1">Uploading...</div>}
								{uploadSuccess && <div className="text-success mt-1">File uploaded successfully!</div>}
								{uploadError && <div className="text-danger mt-1">{uploadError}</div>}
							</div>
							<div className="modal-footer">
								<button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
									Close
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
			<div className="row mb-4">
				<div className="col-md-4 mb-2">
					<label className="form-label">Upload Type</label>
								<select className="form-control" value={uploadType} onChange={e => setUploadType(e.target.value)}>
									<option value="">All</option>
									{uploadTypeOptions.map(opt => (
										<option key={opt.value} value={opt.value}>{opt.label}</option>
									))}
								</select>
				</div>
				{/* <div className="col-md-4 mb-2">
					<label className="form-label">Status</label>
					<select className="form-control" value={status} onChange={e => setStatus(e.target.value)}>
						<option value="">All</option>
						<option value="completed">Completed</option>
						<option value="processing">Processing</option>
						<option value="failed">Failed</option> */}
						{/* Add more statuses as needed */}
					{/* </select>
				</div> */}
			</div>
			<h4 className="mt-4">Your Files</h4>
			<div className="row g-3">
				{files.length > 0 ? files.map((file, idx) => (
					<div key={idx} className="col-md-6 col-lg-4">
									<div className="card h-100 shadow-sm">
										<div className="card-body d-flex flex-column">
											<h5 className="mb-2">{file.file_name || 'Untitled'}</h5>
											<p className="mb-1"><b>Type:</b> {file.file_type}</p>
											<p className="mb-1"><b>Size:</b> {file.file_size ? (Number(file.file_size) / 1024).toFixed(1) + ' KB' : ''}</p>
											<a href={file.file_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-auto">Download</a>
										</div>
									</div>
					</div>
				)) : (
					<div className="col-12">
						<div className="alert alert-info">No files found.</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default MyRecordings;
