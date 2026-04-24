import profilePic from "../profilePic.jpeg"
function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <img
        src={profilePic}
        alt="Profile"
        style={{ width: "150px", borderRadius: "50%" }}
      />

      <h1>A.Nirmal Venkat</h1>

      <h2>About Me</h2>
      <p>
        I am a student interested in Artificial Intelligence and actively involved
        in social initiatives. I enjoy applying technology to solve real-world problems.
      </p>

      <h2>Research Interests</h2>
      <p>
        Machine Learning, Deep Learning, and AI-based solutions for social impact.
      </p>

      <h2>Personal Details</h2>
      <ul>
        <li>Phone: 9398224737</li>
        <li>Email: nirmalvenkat2006@gmail.com</li>
        <li>College Email: se23ucse238@mahindrauniversity.edu.in</li>
        <li>Skills: Python, Java, Oracle</li>
      </ul>
    </div>
  );
}

export default Home;