import React,{useState,useEffect} from 'react'
import axios from 'axios';
import Card from './Components/card';
import Pagination from './Components/Pagination';

const App = () => {

  const [userData, setUserData] = useState([])
  const [index,setIndex] = useState(1)

  const getData = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
   setUserData(response.data);
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-gray-300 text-xl absolute top-1/2 left-1/2 font-semibold -translate-x-1/2 -translate-y-1/2'>Loading.....</h3>

  if(userData.length >0){
    printUserData = userData.map(function(elem,idx){
return <div key={idx}>
        <Card elem={elem}/>
     </div>  
    })  
  }
  return (
    <div className='bg-black h-screen overflow-auto text-white p-4'>
     <div className='flex flex-wrap gap-4 py-2 h-[82%]'>
        {printUserData}
        <Pagination index={index}
                    setIndex={setIndex}
                    setUserData={setUserData}
        />
     </div>

     

      {/* <button onClick={getData} className='bg-green-400 active:scale-95 text-white mb-3 px-5 py-2 rounded'> Get Data</button> */}
    </div>
  )
}

export default App
