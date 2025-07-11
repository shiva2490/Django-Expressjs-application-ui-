import React, { useState } from "react";

export default function ButtonMessage() {
    const [message, setMessage] = useState('');
    return(
        <>

        <button onClick={() => setMessage("You clicked the button!")}>Click Me</button>
        <p>{message}</p>
        </>
    )
}
