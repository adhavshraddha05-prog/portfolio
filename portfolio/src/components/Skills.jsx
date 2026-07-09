import React from "react";
import "./Skills.css";
import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaGithub,
FaBootstrap,
FaNodeJs
} from "react-icons/fa";

function Skills() {

const skills=[
{icon:<FaHtml5/>,name:"HTML5"},
{icon:<FaCss3Alt/>,name:"CSS3"},
{icon:<FaJs/>,name:"JavaScript"},
{icon:<FaReact/>,name:"React.js"},
{icon:<FaBootstrap/>,name:"Bootstrap"},
{icon:<FaGithub/>,name:"Git & GitHub"},
{icon:<FaNodeJs/>,name:"Express.js"},
{icon:"🗄️",name:"Supabase"}
];

return(

<section className="skills" id="skills">

<h2>My Skills</h2>

<div className="skill-container">

{skills.map((skill,index)=>(

<div className="skill-card" key={index}>

<div className="icon">{skill.icon}</div>

<h3>{skill.name}</h3>

</div>

))}

</div>

</section>

);

}

export default Skills;