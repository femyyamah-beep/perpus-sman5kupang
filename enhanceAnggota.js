const fs = require('fs');
let content = fs.readFileSync('./database/mockStore.js', 'utf8');

// Enhance anggota filter in executeMockQuery
const oldAnggotaCheck = `      } else if (lower.includes('nomor_anggota = ? or email = ?')) {
        const val = String(params[0]).trim();
        list = list.filter(a => (a.nomor_anggota === val || a.email === val) && a.status_keanggotaan === 'Aktif');
      }`;

const newAnggotaCheck = `      } else if (lower.includes('nomor_anggota') || lower.includes('nisn') || lower.includes('email')) {
        const val = String(params[0]).trim();
        list = list.filter(a => (String(a.nisn || '') === val || String(a.nomor_anggota || '') === val || String(a.email || '').toLowerCase() === val.toLowerCase()));
      }`;

content = content.replace(oldAnggotaCheck, newAnggotaCheck);

// Add UPDATE anggota support
if (!content.includes('update anggota set')) {
  const updateAnggotaCode = `
  // UPDATE anggota (skor perilaku, sentimen, status, tanggungan)
  if (lower.startsWith('update anggota set')) {
    const idMatch = cleanSql.match(/where\s+id_anggota\s*=\s*(\d+|\?)/i);
    const targetId = idMatch && idMatch[1] !== '?' ? parseInt(idMatch[1], 10) : (params[params.length - 1]);
    const member = data.anggota.find(a => a.id_anggota === parseInt(targetId, 10));
    if (member) {
      if (lower.includes('skor_perilaku')) {
        // params: [skor_perilaku, sentimen, targetId] or similar
        params.forEach(p => {
          if (typeof p === 'number' && p <= 100) member.skor_perilaku = p;
          if (typeof p === 'string' && (p.includes('Positif') || p.includes('Pembinaan') || p.includes('Netral'))) member.sentimen = p;
          if (p === 'Aktif' || p === 'Ditangguhkan' || p === 'Non-Aktif') member.status_keanggotaan = p;
        });
      }
      if (lower.includes('flag_kerusakan')) {
        member.flag_kerusakan = 1;
      }
    }
    return { affectedRows: 1 };
  }
  `;
  content = content.replace("async function executeMockQuery(sql, params = []) {", "async function executeMockQuery(sql, params = []) {\n" + updateAnggotaCode);
}

fs.writeFileSync('./database/mockStore.js', content, 'utf8');
console.log('? Anggota query and update handling enhanced.');
