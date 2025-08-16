import React, { use, useEffect, useState } from 'react';
import { Button, Form, InputGroup } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';



const AccessTokenCopy: React.FC = () => {
  // const [accessToken, setAccessToken] = useState('');
  const [copied, setCopied] = useState(false);
  const {user, idToken} = useAuth();
  const [token, settoken] = useState<string | null>(null);

  // Simulate fetching the access token (replace with your actual logic)
  const handleGetToken = () => {
    // Example: Replace with real token fetch logic
    // setAccessToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
    if (!idToken) {
      alert("No access token available. Please log in.");
      return;
    }
    settoken(idToken);
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(idToken || '');
    setCopied(true);
  };

  useEffect(() => {
    handleGetToken();
  }, [idToken]);



  return (
    <div className="container mt-5">
      <h3>Get Access Token</h3>
      <Button variant="primary" onClick={handleGetToken} className="mb-3">
        Get Access Token
      </Button>
      {idToken && (
        <InputGroup className="mb-3">
          <Form.Control
            type="text"
            value={token || ''}
            readOnly
          />
          <Button variant="outline-secondary" onClick={handleCopy}>
            Copy
          </Button>
        </InputGroup>
      )}
      {copied && <div className="text-success">Copied!</div>}
    </div>
  );
};

export default AccessTokenCopy;
