const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">
  
  <button type="button" class="list-group-item list-group-item-action">
    <div class="d-flex w-100 justify-content-between">
      <h2 class="h6 mb-1" id="name"></h2>
      <small id="category"></small>
    </div>
    <p class="mb-1 small text-body-secondary" id="description"></p>
  </button>
`;

class ResourceItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.render();
  }

  // This method pulls the attributes you set in resource-results.js
  render() {
    this.shadowRoot.getElementById('name').textContent = this.getAttribute('name');
    this.shadowRoot.getElementById('category').textContent = this.getAttribute('category');
    this.shadowRoot.getElementById('description').textContent = this.getAttribute('description');
  }
}

customElements.define('resource-item', ResourceItem);