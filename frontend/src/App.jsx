import React from 'react';
import Counter from './components/counter';

// The title of the application does not depend on the component state or props.
// Just need to set it once when the application is loaded
document.title = 'Presto';

function App () {
  return (
    <>Let&apos;s go!<Counter /></>
  );
}

export default App;
