// import logo from './logo.svg';
import './App.css';
import UsersList from './Components/UsersList';
import {info} from './Components/data';
import { useState } from 'react';
const App = () => {
  const [data, setData] = useState(info);
  const handleItem = () => {
        setData([])
  }
  return (
    <div>
      <h1>{data.length} Birthdays Today</h1>
      {data.map(each => <UsersList key = {each.id} item = {each}/>)}
      <button className='bg-purple-500 text-white w-96' onClick = {handleItem}>Clear All</button>
    </div>
  )
}
export default App;
