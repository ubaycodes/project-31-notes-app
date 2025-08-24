export class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  set onSubmit(callback) {
    this._onSubmit = callback;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="style.css">
      <form id="noteForm">
        <input type="text" id="title" placeholder="Judul Catatan" required />
        <textarea id="content" placeholder="Isi Catatan" rows="5" required></textarea>
        <button type="submit">Tambah Catatan</button>
      </form>
      <button id="clearAllBtn" class="clear-btn">Bersihkan Semua Catatan</button>
      <button id="resetBtn" class="reset-btn">Reset ke Default</button>
    `;

    const form = this.shadowRoot.querySelector("#noteForm");
    const clearBtn = this.shadowRoot.querySelector("#clearAllBtn");
    const resetBtn = this.shadowRoot.querySelector("#resetBtn");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = this.shadowRoot.querySelector("#title").value;
      const content = this.shadowRoot.querySelector("#content").value;

      if (this._onSubmit) {
        this._onSubmit({ title, content });
      }
      form.reset();
    });

    clearBtn.addEventListener("click", () => {
      if (confirm("Yakin ingin menghapus semua catatan?")) {
        if (this._onSubmit) this._onSubmit({ clearAll: true });
      }
    });

    resetBtn.addEventListener("click", () => {
      if (
        confirm(
          "Yakin ingin mengembalikan ke data default? Semua catatan sekarang akan hilang."
        )
      ) {
        if (this._onSubmit) this._onSubmit({ resetDefault: true });
      }
    });
  }
}

customElements.define("note-form", NoteForm);
