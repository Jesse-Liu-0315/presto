import { React, useEffect } from 'react';

// The title of the application does not depend on the component state or props.
// Just need to set it once when the application is loaded
document.title = 'Presto';

function App () {
  useEffect(() => {
    // xyz logic
    // at the end, return a cleanup method
    return () => {};
  }, []);
  return (
    <>Let&apos;s go!</>
  );
}

export default App;
