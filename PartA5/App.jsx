import { useState } from 'react';
import { Button, Card, CardContent } from '@mui/material';

function App() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <Button variant="contained" onClick={() => setShow(!show)}>
        {show ? "Hide Card" : "Show Card"}
      </Button>

      {show && (
        <Card style={{ width: 300, marginTop: 20 }}>
          <CardContent>
            <h3>Material UI Card</h3>
            <p>This card toggles when the button is clicked.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default App;
