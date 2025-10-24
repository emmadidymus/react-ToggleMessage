import React, { useState } from 'react';

function ToggleMessage() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Toggle Message</h1>
      <button onClick={() => setShow(!show)} style={{ marginBottom: '20px' }}>
        {show ? 'Hide' : 'Show'} Message
      </button>
      {show && <p>Hello there! This message can be toggled.</p>}
    </div>
  );
}

export default ToggleMessage;
