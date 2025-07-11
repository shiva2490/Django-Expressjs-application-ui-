import React from 'react';
import { useEffect } from 'react';
 //React.memo = Only re-render me if my props change. Otherwise, skip me!
const Hello = React.memo(({count}) => {
  console.log("Hello component rendered");
  return(
    <>
    <p>Count : {count}</p>
     <p>Hello! I don’t use the counter at all.</p>
     </>
  )
})

export default Hello;
