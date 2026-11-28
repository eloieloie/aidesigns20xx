const routes = {
  overview: () => `
    <h1>Overview</h1>
    <div class="stats">
      <div class="stat"><span>Visitors</span><strong>12,480</strong></div>
      <div class="stat"><span>Revenue</span><strong>$8,230</strong></div>
      <div class="stat"><span>Conversion</span><strong>3.4%</strong></div>
    </div>
    <div class="panel"><div class="bars">
      ${[40, 65, 50, 80, 95, 70, 85].map((h) => `<div style="height:${h}%"></div>`).join('')}
    </div></div>`,
  reports: () => `
    <h1>Reports</h1>
    <div class="panel"><table>
      <tr><th>Report</th><th>Owner</th><th>Status</th></tr>
      <tr><td>Weekly traffic</td><td>Ana</td><td>Ready</td></tr>
      <tr><td>Revenue Q4</td><td>Sam</td><td>Draft</td></tr>
      <tr><td>Churn analysis</td><td>Lee</td><td>Ready</td></tr>
    </table></div>`,
  settings: () => `
    <h1>Settings</h1>
    <div class="panel">
      <label><input type="checkbox" checked> Email notifications</label>
      <label><input type="checkbox"> Weekly digest</label>
    </div>`
};

function render() {
  const name = location.hash.replace('#/', '') || 'overview';
  const key = routes[name] ? name : 'overview';
  document.getElementById('view').innerHTML = routes[key]();
  document.querySelectorAll('aside a').forEach((a) =>
    a.classList.toggle('active', a.getAttribute('href') === '#/' + key)
  );
}

window.addEventListener('hashchange', render);
render();
