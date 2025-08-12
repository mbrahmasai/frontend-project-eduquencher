import React, { useEffect, useState } from 'react';
import { Button, Form, InputGroup } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';



const AccessTokenCopy: React.FC = () => {
  // const [accessToken, setAccessToken] = useState('');
  const [copied, setCopied] = useState(false);
  const {user, idToken} = useAuth();

  // Simulate fetching the access token (replace with your actual logic)
  const handleGetToken = () => {
    // Example: Replace with real token fetch logic
    // setAccessToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(idToken || '');
    setCopied(true);
  };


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
            value={idToken || ''}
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
