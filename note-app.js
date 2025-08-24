import { notesData } from "./notes-data.js";
import "./note-form.js";
import "./note-list.js";

class NoteApp extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.notes = JSON.parse(localStorage.getItem("notes")) || [...notesData];

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="style.css">
      <div class="app-grid">
        <note-form></note-form>
        <note-list></note-list>
      </div>
    `;
  }

  connectedCallback() {
    this.form = this.shadowRoot.querySelector("note-form");
    this.list = this.shadowRoot.querySelector("note-list");

    this.form.onSubmit = (data) => {
      if (data.clearAll) {
        this.notes = [];
      } else if (data.resetDefault) {
        this.notes = [...notesData]; // reset ke default
      } else {
        this.notes.push({
          id: "notes-" + Date.now(),
          title: data.title,
          body: data.content,
          createdAt: new Date().toISOString(),
          archived: false,
        });
      }
      this.saveToLocalStorage();
      this.render();
    };

    this.list.onDelete = (index) => {
      this.notes.splice(index, 1);
      this.saveToLocalStorage();
      this.render();
    };

    this.render();
  }

  saveToLocalStorage() {
    localStorage.setItem("notes", JSON.stringify(this.notes));
  }

  render() {
    this.list.notes = this.notes;
  }
}

customElements.define("note-app", NoteApp);
