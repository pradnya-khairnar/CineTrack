import "./Contact.css";

export default function Contact() {
  function onSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log("formdata", data);
  }
  return (
    <div className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="name" placeholder="enter name"></input>
        <input type="email" name="email" placeholder="enter email"></input>
        <textarea placeholder="Message" name="message"></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
