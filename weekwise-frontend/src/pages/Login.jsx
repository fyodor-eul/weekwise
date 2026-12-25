import { useState } from "react";
import { Container, Row, Col, Form, Button, ButtonGroup, Alert } from "react-bootstrap";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
};

const features = [
  { title: "Quick logging", text: "Add an expense in a few taps"},
  { title: "Weekly limit", text: "See what's left this week at a glance"},
  { title: "Early alerts", text: "Get warned at 80% and 100% of your limit"},
];

const Login = ({onLogin}) => {
  // Which tab is opened: "Login" or "Sign up"
  const [tab, setTab] = useState("login");
  // What the user has typed
  const [form, setForm] = useState(emptyForm);
  // The error message in the red box
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // to prevent double clicking Save

  // Update one field when the user types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [ name ]: value
    }));
  };

  // Switch tab and clear the form
  const changeTab = (newTab) => {
    setTab(newTab);
    setForm(emptyForm);
    setError("");
  }

  const showServerError = (error) => {
    console.error("Error:", error);
    setError("Could not reach the server");
    setSaving(false);
  };

  const handleLogin = () => {
    const email = form.email.trim().toLowerCase();

    if (email === "" || form.password === ""){
      setError("Please enter your email and password");
      return;
    }

    // This is the implementation for now. server shouldn't return all users information to the untrusted source
    fetch("http://localhost:5050/users")
      .then((response) => response.json())
      .then((users) => {
        const matches = users.filter(
          (user) => user.email === email && user.password === form.password
        );

        if (matches.length === 0){
          setError("Incorrect email or password");
        }else{
          onLogin(matches[0]);
        }
      })
      .catch(showServerError);
  };

  const handleSignup = () => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    // Check the inputs before sending anything
    if(name === "" || email === "" || form.password === ""){
      setError("Please fill in all the fields.");
      return;
    }
    if(!email.includes("@")){
      setError("Please enter a valid email.");
      return;
    }
    if(form.password.length < 8){
      setError("Password must have at least 8 characters.");
      return;
    }
    if(form.password !== form.confirmPassword){
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    fetch("http://localhost:5050/users")
      .then((response) => response.json())
      .then((users) => {
        const matches = users.filter((user) => user.email === email);
        if(matches.length > 0){
          setError("This email is already registered.");
          setSaving(false);
          return;
        }

        const newUser = {
          name: name,
          email: email,
          password: form.password,
          createdAt: new Date().toISOString(),
        };

        // Save the new user, then log in
        fetch("http://localhost:5050/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        })
          .then((response) => response.json())
          .then((savedUser) => onLogin(savedUser))
          .catch(showServerError);
      })
      .catch(showServerError);
  };

  return (
    <Container className="py-4">
      <Row>
        {/* Left side: what WeekWise does */}
        <Col md={6}>
          <h4>WeekWise</h4>
          <h1>Know before you overspend.</h1>
          <p>A weekly budget tracker for students.</p>

          {features.map((feature) => (
            <p key={feature.title}>
              <strong>{feature.title}</strong>
              <br />
              {feature.text}
            </p>
          ))}
        </Col>

        {/* Right side: the form */}
        <Col md={6}>
          <h2>{tab === "login" ? "Welcome back" : "Create your account"}</h2>
          {/* The 2 tabs */}
          <ButtonGroup className="w-100 mb-3">
            <Button variant={tab === "login" ? "dark" : "outline-dark"} onClick={() => changeTab("login")}>
              Log in
            </Button>
            <Button variant={tab === "signup" ? "dark" : "outline-dark"} onClick={() => changeTab("signup")}>
              Sign up
            </Button>
          </ButtonGroup>

          <Form>
            {tab === "signup" && (
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" maxLength={40} name="name" value={form.name} onChange={handleChange} />
              </Form.Group>
            )}

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={form.email} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" value={form.password} onChange={handleChange} />
            </Form.Group>

            {tab === "signup" && (
              <Form.Group className="mb-3" controlId="confirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} />
              </Form.Group>
            )}
          </Form>

          {error && <Alert variant="danger">{error}</Alert>}
          {tab === "login" ? (
            <Button variant="dark" className="w-100" onClick={handleLogin}>Log in to WeekWise</Button>
          ) : (
            <Button variant="dark" className="w-100" onClick={handleSignup} disabled={saving}>Create account</Button>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Login;










