export class NoteItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set note(note) {
    this._note = note;
    this.render();
  }

  set onDelete(callback) {
    this._onDelete = callback;
  }

  render() {
    if (!this._note) return;

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="style.css">
      <div class="note">
        <h3>${this._note.title}</h3>
        <p>${this._note.body}</p>
        <small><i>${new Date(this._note.createdAt).toLocaleString()}</i></small>
        <button class="delete-btn">Hapus</button>
      </div>
    `;

    this.shadowRoot
      .querySelector(".delete-btn")
      .addEventListener("click", () => {
        if (this._onDelete) this._onDelete();
      });
  }
}

customElements.define("note-item", NoteItem);
