import React, { useState } from 'react';



const App = () => {

 const card = [
  {
    name:"app",
    content:
    {
      tiitle:"app dev",
      des:"app development"
    }
  },
  {
    name:"web",
    content:
    {
      tiitle:"web dev",
      des:"web development"
    }
  },
  {
    name:"market",
    content:
    {
      tiitle:"market dev",
      des:"market development"
    }
  },
  {
    name:"ai",
    content:
    {
      tiitle:"ai dev",
      des:"ai development"
    }
  },
]


// function recursiveSearch(obj, targetKey) {
//   if (typeof obj !== 'object' || obj === null) return undefined;

//   if (obj.hasOwnProperty(targetKey)) {
//     return obj[targetKey];
//   }

//   for (const key in obj) {
//     if (obj.hasOwnProperty(key) && typeof obj[key] === 'object') {
//       const result = recursiveSearch(obj[key], targetKey);
//       if (result !== undefined) {
//         return result;
//       }
//     }
//   }

//   return undefined; // not found
// }

// serach for objects only....
function dsa(obj,key){
  if(typeof obj !== 'object' || obj == null) return undefined;

  if(obj.hasOwnProperty(key)){
    return obj[key];
  }
  for(const k in obj){
    if(obj.hasOwnProperty(k) && obj[k] !== 'object') {
      const result = dsa(obj[k],key);
      if(result !==undefined) return result;
    }
  }
  return undefined;
};


const response = dsa(card,'des')


// search for an array and object also.

function recursiveSearch(obj, targetKey) {
  if (typeof obj !== 'object' || obj === null) return undefined;

  if (obj.hasOwnProperty(targetKey)) {
    return obj[targetKey];
  }

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (typeof value === 'object' && value !== null) {
        if (Array.isArray(value)) {
          // If it's an array, loop through each element recursively
          for (const item of value) {
            const result = recursiveSearch(item, targetKey);
            if (result !== undefined) {
              return result;
            }
          }
        } else {
          // If it's an object, recurse normally
          const result = recursiveSearch(value, targetKey);
          if (result !== undefined) {
            return result;
          }
        }
      }
    }
  }

  return undefined;
}




console.log(response);


const [show,setShow] = useState("app");
const data = card.find(id => id.name === show);
  return (
    <div className='flex justify-center gap-6 items-center h-screen w-screen bg-black text-black'>
      <div className="flex gap-6">
          {card?.map((item,index)=>{
            return(
              <button key={index}
              onClick={()=>{setShow(item.name)}} className={`${show === item.name?`bg-white text-black`:`text-white bg-transparent`} cursor-pointer px-4 py-2 border-1 rounded-lg border-white`}>{item.name}</button>
            )
          })}
      </div>
      <div className="flex flex-col bg-gray-200 px-4 py-2 font-bold hover:scale-105 transition duration-300 rounded-lg">
          <p className='font-bold text-2xl'>{data?.content.tiitle}</p>
          <p className='font-medium text-lg'>{data?.content.des}</p>
      </div>
    </div>
  )
}

export default App