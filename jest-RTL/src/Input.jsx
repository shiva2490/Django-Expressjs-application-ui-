import React, { useState } from "react";

export default function Input() {
    const [input, setInput] = useState('');
    const [submitted, setSubmitted] = useState('');
    return(
        <>
        <input
        type="text"
        placeholder="Enter your name"
        value={input}
        onChange={ (e) => setInput(e.target.value)}
        />
        <button onClick={()=>setSubmitted(input)}>Submit</button>
        <p>{submitted && `You typed : ${submitted}`}</p>
        </>
    )
}