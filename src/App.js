import { useState } from "react";
import formstyle from "./my-style.module.css";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    university: "",
    objective: "",
    skills: "",
    degree: "BSc IT",
  });

  const [showCV, setShowCV] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [skillsList, setSkillsList] = useState([]);

  // function to handle input changes
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  // add skill to list
  function addSkill() {
    if (skillInput != "") {
      setSkillsList([...skillsList, skillInput]);
      setSkillInput("");
    }
  }

  // submit button
  function handleSubmit() {
    setShowCV(true);
  }
  const myStyle = {
    color:"blue",
    fontSize:'18px',
    fontFamily:'Arial'
  }

  return (
    <div className={formstyle.bigred}>
      <h1 style={ myStyle}>CV Builder</h1>

      {/* Form */}
      <div>
        <label style={{ fontWeight: "bold" }}>Full Name:</label>
        <br />
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <br /><br />

        <label style={{ fontWeight: "bold" }}>Email:</label>
        <br />
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <br /><br />

        <label style={{ fontWeight: "bold" }}>Phone:</label>
        <br />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <br /><br />

        <label style={{ fontWeight: "bold" }}>University:</label>
        <br />
        <input
          type="text"
          name="university"
          value={formData.university}
          onChange={handleChange}
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <br /><br />

        <label style={{ fontWeight: "bold" }}>Objective:</label>
        <br />
        <textarea
          name="objective"
          value={formData.objective}
          onChange={handleChange}
          rows="3"
          cols="30"
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <br /><br />

        {/* Degree dropdown */}
        <label style={{ fontWeight: "bold" }}>Degree:</label>
        <br />
        <select name="degree" value={formData.degree} onChange={handleChange}
          style={{ border: "2px solid black", fontWeight: "bold" }}>
          <option>BSc IT</option>
          <option>BSc SE</option>
          <option>BSc CS</option>
        </select>
        <br /><br />

        {/* Add skills */}
        <label style={{ fontWeight: "bold" }}>Add Skill:</label>
        <br />
        <input
          type="text"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          style={{ border: "2px solid black", fontWeight: "bold" }}
        />
        <button onClick={addSkill}>Add</button>

        {/* show added skills */}
        <ol>
          {skillsList.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ol>

        <br />
        <button onClick={handleSubmit}>Generate CV</button>
      </div>

      <hr />

      {/* CV Preview */}
      {showCV && (
        <div style={{ border: "1px solid black", padding: "20px", marginTop: "20px" }}>
          <h2>CURRICULUM VITAE</h2>

          <p><strong>Name:</strong> {formData.fullName}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
          <p><strong>University:</strong> {formData.university}</p>

          <h3>Objective</h3>
          <p>{formData.objective}</p>

          <h3>Skills</h3>
          <ol>
            {skillsList.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ol>

          {/* Qualification Table */}
          <h3>Qualifications</h3>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Qualification</th>
                <th>Institute</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{formData.degree}</td>
                <td>{formData.university}</td>
                <td>2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;