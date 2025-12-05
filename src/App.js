import { Link, Outlet } from 'react-router-dom';
import './App.css';
import Counter from './Counter';
import Todolist from './Todolist';
import Countries from './Countries';
function App() {
  return (
    <div className='mybox'>
  <h1>React JS Application by Karthik </h1>
  <Link to="/Counter">Counter</Link>&nbsp;&nbsp;
<Link to="/Todolist">Todolist</Link>&nbsp;&nbsp;
<Link to="/Countries">Countries</Link>&nbsp;&nbsp;
<Outlet></Outlet>
    </div>
  );
}

export default App;
