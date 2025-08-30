import React, { useState } from 'react'

const TextForm = (props) => {
    const [text,setText]=useState("");

const handleChange=(event)=>{
    setText(event.target.value);
}
const handleUpCase=()=>{
    setText(text.toUpperCase());
}

const handleLpCase=()=>{
    setText(text.toLowerCase());
}
const handleRemove=()=>{
   if(text.trim() !== "")
   {
     setText("");
   }
}
const handleCopy=()=>{
     if(text.trim() !== "")
    {alert("Text Copied");
    navigator.clipboard.writeText(text);}
}
  return (
    <div>
       <h1 className='my-2'>{props.heading}</h1>
<div className="mx-4 my-4">
  <label for="textutil" className="form-label"> </label>
  <textarea className="form-control" id="textutil" rows="8" value={text} onChange={handleChange}></textarea>
</div>
<button className='btn btn-primary mx-2' onClick={handleUpCase}>Convert to UpperCase</button>
<button className='btn btn-primary mx-2' onClick={handleLpCase}>Convert to LowerCase</button>
<button className='btn btn-danger mx-2' onClick={handleRemove}>Remove</button>
<button className='btn btn-secondary' onClick={handleCopy}>Copy Text</button>

    <div className='my-3 mx-4'>
             <h2>Preview</h2>
            <p>{text}</p>
            <p>{text.split(" ").length} Words , {text.length} Characters</p>
            <p>{0.08 * text.length} Minutes Read</p>
    </div>
    </div>
  )
}

export default TextForm
