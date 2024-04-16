import React from 'react';

import { getStore } from '../../utils/store';

import TopNavBar from '../../components/navigation/topNavBar';
import PresentationList from '../../components/presentationList';

function Dashboard () {
  // example of fetch data
  React.useEffect(async () => {
    const result = await getStore();
    console.log(result);
  }, []);

  return (
    <>
      <TopNavBar />
      <PresentationList />
    </>
  );
}

export default Dashboard;
