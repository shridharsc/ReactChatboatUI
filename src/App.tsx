import { useRoutes } from 'react-router-dom';
import CreateProfile from './CreateProfile';
import Chatbot from './Chatbot';
import Navigation from './Navigation';
import Login from './login';

const routes = [
  { path: '/', element: <Login /> },
  {
    path: '/home',
    element: <Navigation />,
    children: [
      { path: 'createProfile', element: <CreateProfile /> },
      { path: 'chartbot', element: <Chatbot /> }
    ]
  },
];

function App() {
  const element = useRoutes(routes);
  return element;
}

export default App;
