import "./note-item.js";

export class NoteList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set notes(notes) {
    this._notes = notes;
    this.render();
  }

  set onDelete(callback) {
    this._onDelete = callback;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="style.css">
      <div class="notes-list">
        ${
          this._notes && this._notes.length === 0
            ? `<p class="empty">Belum ada catatan.</p>`
            : ""
        }
      </div>
    `;

    const container = this.shadowRoot.querySelector(".notes-list");

    if (this._notes && this._notes.length > 0) {
      this._notes.forEach((note, index) => {
        const item = document.createElement("note-item");
        item.note = note;
        item.onDelete = () => this._onDelete(index);
        container.appendChild(item);
      });
    }
  }
}

customElements.define("note-list", NoteList);
