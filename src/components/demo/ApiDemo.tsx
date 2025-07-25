// Demo component to test API integration
import React, { useState, useEffect } from 'react';
import { blogService } from '../../services/api/blog.service';
// import { apiService } from '../../services/api/api.service';

const ApiDemo: React.FC = () => {
  const [loginResult, setLoginResult] = useState<any>(null);
  const [blogsResult, setBlogsResult] = useState<any>(null);
  const [blogDetailsResult, setBlogDetailsResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [environment, setEnvironment] = useState<any>({});

  useEffect(() => {
    // Check environment configuration
    const envInfo = {
      nodeEnv: typeof window !== 'undefined' ? 'browser' : 'node',
      apiBaseUrl: process.env.REACT_APP_API_BASE_URL || 'Not set',
      mockApi: process.env.REACT_APP_MOCK_API || 'Not set',
      tenantId: process.env.REACT_APP_TENANT_ID || 'Not set',
      environment: process.env.REACT_APP_ENVIRONMENT || 'Not set',
      hostname: typeof window !== 'undefined' ? window.location.hostname : 'unknown',
      port: typeof window !== 'undefined' ? window.location.port : 'unknown',
    };
    setEnvironment(envInfo);
  }, []);

  const testMockApi = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Test mock login endpoint directly
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': process.env.REACT_APP_TENANT_ID || 'default',
        },
        body: JSON.stringify({
          email: 'john.doe@example.com',
          password: 'password123'
        })
      });
      
      const result = await response.json();
      setLoginResult(result);
      console.log('Mock API Login successful:', result);
    } catch (err) {
      setError(`Mock API Login failed: ${err}`);
      console.error('Mock API Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testLiveApi = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Test live API endpoint
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': process.env.REACT_APP_TENANT_ID || 'default',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'test123'
        })
      });
      
      const result = await response.json();
      setLoginResult(result);
      console.log('Live API Login successful:', result);
    } catch (err) {
      setError(`Live API Login failed: ${err}`);
      console.error('Live API Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testBlogsApi = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Test blogs API
      const result = await blogService.getBlogs({
        page: 1,
        per_page: 5,
        status: 'published'
      });
      setBlogsResult(result);
      console.log('Blogs API successful:', result);
    } catch (err) {
      setError(`Blogs API failed: ${err}`);
      console.error('Blogs API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testBlogDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Test blog details API with the first blog ID from mock data
      const blogId = '0649e7ec-30cc-40a9-bc87-b5b9632ae0bc'; // Featured calculus blog
      const result = await blogService.getBlog(blogId);
      setBlogDetailsResult(result);
      console.log('Blog Details API successful:', result);
    } catch (err) {
      setError(`Blog Details API failed: ${err}`);
      console.error('Blog Details API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testFeaturedBlogs = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await blogService.getFeaturedBlogs(3);
      setBlogsResult(result);
      console.log('Featured Blogs API successful:', result);
    } catch (err) {
      setError(`Featured Blogs API failed: ${err}`);
      console.error('Featured Blogs API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testBlogCategories = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await blogService.getCategories();
      setBlogsResult(result);
      console.log('Blog Categories API successful:', result);
    } catch (err) {
      setError(`Blog Categories API failed: ${err}`);
      console.error('Blog Categories API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testServiceWorker = () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        const mswRegistration = registrations.find(reg => 
          reg.active?.scriptURL.includes('mockServiceWorker')
        );
        
        if (mswRegistration) {
          setError(null);
          console.log('✅ MSW Service Worker is registered and active');
          alert('✅ MSW Service Worker is registered and active');
        } else {
          setError('❌ MSW Service Worker not found');
          console.log('❌ MSW Service Worker not found');
        }
      });
    } else {
      setError('❌ Service Worker not supported');
    }
  };

  const clearResults = () => {
    setLoginResult(null);
    setBlogsResult(null);
    setBlogDetailsResult(null);
    setError(null);
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">🧪 EduQuencher API Integration Test</h2>
            </div>
            <div className="card-body">
              
              {/* Environment Info */}
              <div className="mb-4">
                <h4 className="text-info">🔧 Environment Configuration</h4>
                <div className="row">
                  <div className="col-md-6">
                    <table className="table table-sm">
                      <tbody>
                        <tr>
                          <td><strong>Environment:</strong></td>
                          <td><span className="badge bg-secondary">{environment.environment}</span></td>
                        </tr>
                        <tr>
                          <td><strong>Hostname:</strong></td>
                          <td>{environment.hostname}:{environment.port}</td>
                        </tr>
                        <tr>
                          <td><strong>API Base URL:</strong></td>
                          <td><code>{environment.apiBaseUrl}</code></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="col-md-6">
                    <table className="table table-sm">
                      <tbody>
                        <tr>
                          <td><strong>Mock API:</strong></td>
                          <td>
                            <span className={`badge ${environment.mockApi === 'true' ? 'bg-success' : 'bg-warning'}`}>
                              {environment.mockApi === 'true' ? 'Enabled' : 'Disabled'}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Tenant ID:</strong></td>
                          <td><code>{environment.tenantId}</code></td>
                        </tr>
                        <tr>
                          <td><strong>Running On:</strong></td>
                          <td>Port {environment.port}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Test Controls */}
              <div className="mb-4">
                <h4 className="text-success">🚀 API Test Controls</h4>
                
                {/* Authentication Tests */}
                <div className="mb-3">
                  <h5 className="text-primary">🔐 Authentication Tests</h5>
                  <div className="d-flex flex-wrap gap-2 mb-2">
                    <button 
                      onClick={testServiceWorker} 
                      className="btn btn-info btn-sm"
                    >
                      🔍 Check MSW Status
                    </button>
                    
                    <button 
                      onClick={testMockApi} 
                      disabled={loading}
                      className="btn btn-primary btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '🎭 Test Mock Login'}
                    </button>
                    
                    <button 
                      onClick={testLiveApi} 
                      disabled={loading}
                      className="btn btn-success btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '🌐 Test Live Login'}
                    </button>
                  </div>
                </div>

                {/* Blog API Tests */}
                <div className="mb-3">
                  <h5 className="text-primary">📝 Blog API Tests</h5>
                  <div className="d-flex flex-wrap gap-2 mb-2">
                    <button 
                      onClick={testBlogsApi} 
                      disabled={loading}
                      className="btn btn-outline-primary btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '📚 Get All Blogs'}
                    </button>
                    
                    <button 
                      onClick={testFeaturedBlogs} 
                      disabled={loading}
                      className="btn btn-outline-warning btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '⭐ Featured Blogs'}
                    </button>
                    
                    <button 
                      onClick={testBlogDetails} 
                      disabled={loading}
                      className="btn btn-outline-info btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '📖 Blog Details'}
                    </button>
                    
                    <button 
                      onClick={testBlogCategories} 
                      disabled={loading}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      {loading ? '🔄 Testing...' : '🏷️ Categories'}
                    </button>
                  </div>
                </div>

                {/* Control Actions */}
                <div className="mb-3">
                  <button 
                    onClick={clearResults} 
                    className="btn btn-secondary btn-sm"
                  >
                    🗑️ Clear Results
                  </button>
                </div>
                
                <div className="alert alert-info" role="alert">
                  <strong>💡 Test Instructions:</strong>
                  <ul className="mb-0 mt-2">
                    <li><strong>Authentication:</strong> Test login with mock (john.doe@example.com / password123) or live API</li>
                    <li><strong>Blogs:</strong> Test blog listing, featured blogs, details, and categories</li>
                    <li><strong>Mock Data:</strong> Uses realistic sample blogs with various categories and statuses</li>
                    <li><strong>Live API:</strong> Tests against production server at {environment.apiBaseUrl}</li>
                  </ul>
                </div>
              </div>

              {/* Error Display */}
              {error && (
                <div className="alert alert-danger" role="alert">
                  <strong>❌ Error:</strong> {error}
                </div>
              )}

              {/* Results Display */}
              {loginResult && (
                <div className="mb-4">
                  <h4 className="text-success">📊 Authentication Response:</h4>
                  <div className="card bg-light">
                    <div className="card-body">
                      <pre className="mb-0" style={{ maxHeight: '300px', overflow: 'auto' }}>
                        {JSON.stringify(loginResult, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Blog Results Display */}
              {blogsResult && (
                <div className="mb-4">
                  <h4 className="text-success">📝 Blog API Response:</h4>
                  <div className="card bg-light">
                    <div className="card-body">
                      <pre className="mb-0" style={{ maxHeight: '400px', overflow: 'auto' }}>
                        {JSON.stringify(blogsResult, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Blog Details Display */}
              {blogDetailsResult && (
                <div className="mb-4">
                  <h4 className="text-success">📖 Blog Details Response:</h4>
                  <div className="card bg-light">
                    <div className="card-body">
                      <pre className="mb-0" style={{ maxHeight: '400px', overflow: 'auto' }}>
                        {JSON.stringify(blogDetailsResult, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Console Log Info */}
              <div className="alert alert-secondary">
                <strong>🔍 Debug Info:</strong> Check the browser console (F12) for detailed logs and network requests.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiDemo;
