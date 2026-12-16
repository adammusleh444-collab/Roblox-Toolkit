let currentLang = 'ar';

const translations = {
  ar: {
    tab_robux: 'حاسبة Robux',
    tab_sens: 'حساسية الماوس',
    tab_servers: 'السيرفرات',
    tab_stats: 'الإحصائيات',
    robux_title: 'حاسبة أسعار وضريبة Robux',
    robux_input_label: 'أدخل كمية الـ Robux:',
    robux_after_tax: 'الصافي بعد ضريبة روبلوكس (30%):',
    robux_need_sell: 'للحصول على هذا المبلغ يجب أن تبيع بـ:',
    robux_devex: 'قيمة السحب للمطورين (DevEx):',
    sens_title: 'حاسبة حساسية الماوس (eDPI)',
    dpi_label: 'DPI الماوس الحالي:',
    roblox_sens_label: 'حساسية روبلوكس (Camera Sensitivity):',
    edpi_result: 'قيمة eDPI الخاصة بك:',
    valorant_equiv: 'ما يعادلها في Valorant:',
    servers_title: 'قائمة سيرفراتك المفضلة',
    server_name_label: 'اسم اللعبة أو السيرفر:',
    server_link_label: 'رابط السيرفر (VIP Link):',
    add_server_btn: '+ إضافة السيرفر',
    join_btn: 'دخول',
    del_btn: 'حذف',
    stats_title: 'متتبع إحصائياتك',
    stat_name_label: 'اسم الإحصائية (مثل: انتصارات، ليفل، Robux):',
    stat_val_label: 'القيمة الحالية:',
    add_stat_btn: '+ إضافة إحصائية'
  },
  en: {
    tab_robux: 'Robux Calc',
    tab_sens: 'Mouse Sens',
    tab_servers: 'VIP Servers',
    tab_stats: 'Stats Tracker',
    robux_title: 'Robux Tax & Price Calculator',
    robux_input_label: 'Enter Robux Amount:',
    robux_after_tax: 'Net after Roblox tax (30%):',
    robux_need_sell: 'To receive this amount, list item for:',
    robux_devex: 'Developer Exchange (DevEx) Value:',
    sens_title: 'Mouse Sensitivity Calculator (eDPI)',
    dpi_label: 'Current Mouse DPI:',
    roblox_sens_label: 'Roblox Camera Sensitivity:',
    edpi_result: 'Your eDPI:',
    valorant_equiv: 'Equivalent in Valorant:',
    servers_title: 'Your Favorite VIP Servers',
    server_name_label: 'Game or Server Name:',
    server_link_label: 'Server Link (VIP URL):',
    add_server_btn: '+ Add Server',
    join_btn: 'Join',
    del_btn: 'Delete',
    stats_title: 'Your Stats Tracker',
    stat_name_label: 'Stat Name (e.g., Wins, Level, Robux):',
    stat_val_label: 'Current Value:',
    add_stat_btn: '+ Add Stat'
  }
};

function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = currentLang === 'ar' ? 'English' : 'العربية';
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[currentLang][key];
  });
  renderServers();
  renderStats();
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
}

function calcRobux() {
  const val = parseFloat(document.getElementById('robuxAmount').value) || 0;
  document.getElementById('netRobux').textContent = Math.floor(val * 0.7);
  document.getElementById('grossRobux').textContent = Math.ceil(val / 0.7);
  document.getElementById('usdValue').textContent = '$' + (val * 0.0035).toFixed(2);
}

function calcSens() {
  const dpi = parseFloat(document.getElementById('mouseDpi').value) || 0;
  const sens = parseFloat(document.getElementById('robloxSens').value) || 0;
  const edpi = dpi * sens;
  document.getElementById('edpiVal').textContent = Math.round(edpi);
  document.getElementById('valSens').textContent = (sens * 0.7).toFixed(2);
}

function addServer() {
  const name = document.getElementById('serverName').value.trim();
  const link = document.getElementById('serverLink').value.trim();
  if (!name || !link) return;
  
  const servers = JSON.parse(localStorage.getItem('rbx_servers') || '[]');
  servers.push({ name, link });
  localStorage.setItem('rbx_servers', JSON.stringify(servers));
  
  document.getElementById('serverName').value = '';
  document.getElementById('serverLink').value = '';
  renderServers();
}

function deleteServer(index) {
  const servers = JSON.parse(localStorage.getItem('rbx_servers') || '[]');
  servers.splice(index, 1);
  localStorage.setItem('rbx_servers', JSON.stringify(servers));
  renderServers();
}

function renderServers() {
  const list = document.getElementById('serverList');
  const servers = JSON.parse(localStorage.getItem('rbx_servers') || '[]');
  list.innerHTML = servers.map((s, i) => `
    <div class="list-item">
      <strong>${s.name}</strong>
      <div class="item-actions">
        <a href="${s.link}" target="_blank" class="btn-sm btn-join">${translations[currentLang].join_btn}</a>
        <button onclick="deleteServer(${i})" class="btn-sm btn-del">${translations[currentLang].del_btn}</button>
      </div>
    </div>
  `).join('');
}

function addStat() {
  const name = document.getElementById('statName').value.trim();
  const value = parseInt(document.getElementById('statValue').value) || 0;
  if (!name) return;

  const stats = JSON.parse(localStorage.getItem('rbx_stats') || '[]');
  stats.push({ name, value });
  localStorage.setItem('rbx_stats', JSON.stringify(stats));

  document.getElementById('statName').value = '';
  document.getElementById('statValue').value = '';
  renderStats();
}

function updateStat(index, delta) {
  const stats = JSON.parse(localStorage.getItem('rbx_stats') || '[]');
  stats[index].value += delta;
  localStorage.setItem('rbx_stats', JSON.stringify(stats));
  renderStats();
}

function deleteStat(index) {
  const stats = JSON.parse(localStorage.getItem('rbx_stats') || '[]');
  stats.splice(index, 1);
  localStorage.setItem('rbx_stats', JSON.stringify(stats));
  renderStats();
}

function renderStats() {
  const list = document.getElementById('statList');
  const stats = JSON.parse(localStorage.getItem('rbx_stats') || '[]');
  list.innerHTML = stats.map((st, i) => `
    <div class="list-item">
      <strong>${st.name}</strong>
      <div class="item-actions">
        <button onclick="updateStat(${i}, -1)" class="btn-sm btn-step">-</button>
        <span class="stat-badge">${st.value}</span>
        <button onclick="updateStat(${i}, 1)" class="btn-sm btn-step">+</button>
        <button onclick="deleteStat(${i})" class="btn-sm btn-del">${translations[currentLang].del_btn}</button>
      </div>
    </div>
  `).join('');
}

calcSens();
renderServers();
renderStats();
