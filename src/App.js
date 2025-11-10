import "./App.css";
import { useState } from "react";

function App() {
  const data = [
    {
      id: "name",
      label: "NAME",
      inputtype: "text",
      buttonname: "Next",
      placeholder: "Enter your name",
    },
    {
      id: "email",
      label: "EMAIL",
      inputtype: "email",
      buttonname: "Next",
      placeholder: "Enter your email",
    },
    {
      id: "dob",
      label: "DOB",
      inputtype: "date",
      buttonname: "Next",
      placeholder: "",
    },
    {
      id: "password",
      label: "PASSWORD",
      inputtype: "text",
      buttonname: "Submit",
      placeholder: "Enter your password",
    },
  ];

  const [forms, setForms] = useState(data);
  const [index, setIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    password: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    if (index === forms.length - 1) {
      console.log("Form Submitted");
    } else {
      setIndex((idx) => idx + 1);
    }
  };

  const handleBack = (e) => {
    e.preventDefault();
    setIndex((idx) => idx - 1);
  };

  const handleInputChange = (e) => {
    const id = e.target.id;
    const val = e.target.value;
    const copyFormData = {...formData};
    copyFormData[id] = val;
    setFormData(copyFormData);
  };
  console.log('formData' , formData);
  return (
    <div className="App">
      <form className="container" onSubmit={handleSubmit}>
        {index > 0 && (
          <a href="/" onClick={handleBack}>
            Back
          </a>
        )}
        <label>{data[index].label}</label>
        <input
          value={formData[forms[index].id]}
          id = {forms[index].id}
          onChange={handleInputChange}
          type={forms[index].inputtype}
          placeholder={forms[index].placeholder}
        ></input>
        <button>{forms[index].buttonname}</button>
      </form>
      <div>
        <h1> Success!</h1>
        <hr/>
        <span> Name: {formData.name}</span>
        <br/>
        <span> Email: {formData.email}</span>
        <br/>
        <span> DOB: {formData.dob}</span>
        <br/>
        <span> Password: {formData.password}</span>
        <br/>
      </div>
    </div>
  );
}

export default App;
