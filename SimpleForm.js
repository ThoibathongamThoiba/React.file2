function SimpleForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitted, setSubmitted] = React.useState(null);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted({ name, email, password });
  };

  const clear = () => {
    setName("");
    setEmail("");
    setPassword("");
    setSubmitted(null);
  };

  return (
    <form onSubmit={submit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />

      <button type="submit">Submit</button>
      <button type="button" onClick={clear}>Clear</button>

      {submitted && (
        <div>
          <p>{submitted.name}</p>
          <p>{submitted.email}</p>
          <p>{submitted.password}</p>
        </div>
      )}
    </form>
  );
}