import { TextField, Button } from "@mui/material";
import { useState } from "react";
import { useName } from "../context/NameContext";

export default function Home() {
  const { updateName } = useName();
  const [inputName, setInputName] = useState("");
  return (
    <div>
      <section className="section-box">
        <h2>Highlights</h2>
        <h3 className="header-3">Remember to live out our values</h3>
        <ol>
          <li>Relentless Learning and Growth</li>
          <li>Creative Problem Solving</li>
          <li>Curiosity-Driven Exploration</li>
        </ol>
        <h3 className="header-3">Upcoming Events</h3>
        <ul>
          <li><b>Feb 7: </b> Employee Hack-a-ston</li>
          <li><b>Mar 7: </b> Food Bank Volunteering</li>
          <li><b>Apr 4: </b> Company Retreat</li>
        </ul>
      </section>

      <section className="section-box">
        <h2>Latest Event</h2>
        <p> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi laudantium eos atque sed debitis eum deleniti cumque saepe aut voluptatibus, dolores commodi corporis quibusdam 
        numquam perferendis, molestias tenetur suscipit!.</p>
        <img className="image-edit" src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop" alt="Kickball outing"/>
        <img className="image-edit" src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop" alt="Happy Hour"/>
      </section>

      <section className="section-box">
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <TextField label="Enter your name here" variant="outlined" size="small" value={inputName} onChange={(e) => setInputName(e.target.value)} sx={{ width: 260, backgroundColor: "white" }}/>
        <Button variant="contained" onClick={() => updateName(inputName)} sx={{ textTransform: "uppercase" }}> Update Header </Button>
        </div>
      </section>
    </div>
    );
  }
  