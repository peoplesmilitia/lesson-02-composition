 const template = document.createElement('template');
    template.innerHTML = `
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">
    <section>
        <div class="card h-100">
        <div class="card-header d-flex justify-content-between align-items-center">
            <strong>Results</strong>
            <span class="badge text-bg-secondary" id="result-count">0</span>
        </div>

        <div class="list-group list-group-flush" id="results-list"></div>
        </div>
    </section>
    `;
class ResourceResults extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    
    this.render();
  }

  render() {
    const listContainer = this.shadowRoot.getElementById('results-list');
    
    const resources = [
      { name: 'Peer Tutoring Centre', category: 'Academic', description: 'Drop-in tutoring and study support.' },
      { name: 'Counselling Services', category: 'Wellness', description: 'Confidential mental health supports.' },
      { name: 'Student Awards and Bursaries', category: 'Financial', description: 'Funding options and application help.' },
      { name: 'IT Service Desk', category: 'Tech', description: 'Account access, Wi-Fi, BYOD support.' }
    ];

    this.shadowRoot.getElementById('result-count').textContent = resources.length;

    resources.forEach(data => {
      const item = document.createElement('resource-item');
      
      item.setAttribute('name', data.name);
      item.setAttribute('category', data.category);
      item.setAttribute('description', data.description);
      
      listContainer.appendChild(item);
    });
  }
}

customElements.define('resource-results', ResourceResults);