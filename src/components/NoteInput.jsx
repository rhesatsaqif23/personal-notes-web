import React from "react";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // [Basic] kelola nilai title sebagai controlled input.
      title: "",
      // [Basic] kelola nilai body sebagai controlled textarea.
      body: "",
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const limit = 50;
    const currentTitle = event.target.value;

    // [Basic] update state dengan nilai event.target.value.
    // [Skilled] batasi judul maksimal 50 karakter dan tampilkan peringatan saat sisa karakter < 10.
    if (currentTitle.length <= limit) {
      this.setState({ title: currentTitle });
    }
  }

  onBodyChangeEventHandler(event) {
    // [Basic] update state body agar textarea menjadi controlled component.
    this.setState({ body: event.target.value });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    // [Advanced] tolak submit ketika body kurang dari 10 karakter dan tampilkan pesan error.
    if (this.state.body.length < 10) {
      return;
    }

    // [Basic] panggil props.addNote dengan data title & body dari state, lalu reset form.
    this.props.addNote({
      title: this.state.title,
      body: this.state.body,
    });

    // Reset Form
    this.setState({
      title: "",
      body: "",
    });
  }

  render() {
    // [Skilled] hitung sisa karakter jika menerapkan limit 50 karakter.
    const remainingChars = 50 - this.state.title.length;
    const { body } = this.state;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] tampilkan pesan error menggunakan elemen dengan class note-input__feedback--error. */}
        {body.length > 0 && body.length < 10 && (
          <p className="note-input__feedback--error">
            Isi catatan minimal harus 10 karakter
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* [Skilled] tampilkan sisa karakter secara dinamis ketika limit judul diterapkan */}
          <p
            className={`note-input__title__char-limit ${remainingChars < 10 ? "note-input__title__char-limit--warn" : ""}`}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>

          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />

          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />

          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
