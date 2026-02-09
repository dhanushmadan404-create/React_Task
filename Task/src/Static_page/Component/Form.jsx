import "../Style/Form.css";

function Form() {
  return (
    <form className="Form">
      <h1>Sign Up</h1>
      <br />
      <input type="text" name="Name" placeholder="Name" />
      <br />
      <input type="text" name="email" placeholder="Email" />
      <br />
      <button>Sign Up</button>
    </form>
  );
}

export default Form;
