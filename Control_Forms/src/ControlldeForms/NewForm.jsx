import React, { useState } from 'react'
import { IoRadioButtonOff } from 'react-icons/io5';
import { SiKia } from 'react-icons/si';

const NewForm = () => {
    let [details , setDetails] = useState({
        name: '',
        email: '',
        gender: '',
        password: '',
        skills: [],
        phone_number: '',
        address: '',
    });

    let handleSubmit = (e) => {
        e.preventDefault();
        console.log({...details});
    }
    
    let handleCheckboxChange = (e) => {
        let { value, checked } = e.target;
        if (checked) {
            setDetails({...details, skills: [...details.skills, value]});
        } else {
            let filteredSkills = details.skills.filter(skill => skill !== value);
            setDetails({...details, skills: filteredSkills});
        }
    }

    let handleChange = (e) => {
        setDetails({...details,[e.target.name]: e.target.value});
    }
  return (
    <div>
       <form onSubmit={handleSubmit}>
        <aside>
            <label htmlFor="" value="Name">Name :- </label>
            <input type="text" 
                    name="name" 
                    value={details.name} 
                    onChange={handleChange} />
        </aside>

        <aside>
            <label htmlFor="" value="Email">Email :-</label>
            <input type="email" 
                    name="email" 
                    value={details.email} 
                    onChange={handleChange} />
        </aside>

        <aside value={details.gender} onChange={handleChange}>
            <label htmlFor="" value="Gender">Gender :-</label>
                <input type="radio" name="gender" value="male" /> <span>Male</span>
                <input type="radio" name="gender" value="female" /> <span>Female</span>
                <input type="radio" name="gender" value="other" /> <span>Other</span>
        </aside>

        <aside>
            <label htmlFor="">Skills</label>
            <input type="checkbox" name="skills" value="javascript" onChange={handleCheckboxChange} /> <span>JavaScript</span>
            <input type="checkbox" name="skills" value="react" onChange={handleCheckboxChange} /> <span>React</span>
            <input type="checkbox" name="skills" value="node" onChange={handleCheckboxChange} /> <span>HTML</span>
            <input type="checkbox" name="skills" value="python" onChange={handleCheckboxChange} /> <span>Python</span>
        </aside>

        <aside>
            <label>Phone Number :- </label>
                <input
                    type="text"
                    name="phone_number"
                    value={details.phone_number}
                    onChange={handleChange}
                    placeholder="Enter 10 digit number"
                    maxLength="10"
                />
        </aside>

        <aside>
            <label htmlFor="" value="Password">Password :-</label>
            <input type="password" 
                    name="password" 
                    value={details.password} 
                    onChange={handleChange} />
        </aside>

        <aside>
            <label htmlFor="" value="Address">Address :-</label>
            <input type="text" 
                    name="address" 
                    value={details.address} 
                    onChange={handleChange} />
        </aside>
        
        <aside>
            <button type="submit">Submit</button>
        </aside>
       </form>
       
    </div>
  )
}

export default NewForm
