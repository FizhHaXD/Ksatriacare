(function (global) {
  var ORDER_KEY = 'ksatriacare_order';
  var QUEUE_KEY = 'ksatriacare_orders_queue';
  var CLEANERS_KEY = 'ksatriacare_cleaners';

  var DEFAULT_ORDER = {
    orderId: '#KC-ITPLN-042',
    studentName: 'Fadlan',
    kosName: 'Kos H. Malik',
    roomType: 'standard',
    roomLabel: 'Kamar Kos Standar Mahasiswa',
    freq: 'mingguan',
    paketLabel: 'Paket Rutin Mingguan',
    basePrice: 55000,
    focusValue: '0',
    focusLabel: 'Sistem Bergantian (Hemat)',
    addons: ['Sapu Sarang Laba-laba & Sudut Plafon Tinggi', 'Bawa Alat Pel Lengkap dari Petugas'],
    addonsText: 'Sapu Sarang Laba-laba & Sudut Plafon Tinggi, Bawa Alat Pel Lengkap dari Petugas',
    addonsExtra: 5000,
    subtotal: 60000,
    promoActive: true,
    discount: 5000,
    total: 55000,
    dateLabel: 'Besok (5 Des)',
    timeLabel: '15:00 WIB',
    schedule: 'Besok (5 Des), 15:00 WIB',
    supervision: 'ditunggu',
    doorOpen: true,
    verifiedOnly: true,
    rules: 'Mode Ditunggu + Pintu Terbuka',
    note: '',
    paymentMethod: 'QRIS',
    cleanerName: 'Mas Rizky',
    status: 'berlangsung',
    stage: 2,
    checklist: ['done', 'process', 'pending'],
    rating: 0
  };

  var DEFAULT_QUEUE = [
    {
      id: '#KC-ITPLN-042',
      student: 'Fadlan',
      kos: 'Kos H. Malik (Kamar 08)',
      paket: 'Paket Rutin Mingguan',
      detail: 'Sistem Bergantian (Hemat) • Alat Pel Lengkap',
      schedule: 'Hari Ini, 15:00 WIB',
      rules: 'Mode Ditunggu + Pintu Terbuka',
      note: '',
      payment: 'QRIS',
      cleaner: 'Mas Rizky',
      status: 'berlangsung',
      stage: 2,
      checklist: ['done', 'process', 'pending'],
      total: 55000,
      rating: 0
    },
    {
      id: '#KC-ITPLN-043',
      student: 'Nabila Putri',
      kos: 'Kos Duri Kosambi Barat',
      paket: 'Paket Dua Mingguan',
      detail: 'Bersih Total Sekaligus • Sapu Plafon',
      schedule: 'Hari Ini, 16:30 WIB',
      rules: 'Barang Diamankan + Pintu Terbuka',
      note: 'Tolong bersihkan sudut lemari juga',
      payment: 'GoPay',
      cleaner: 'Mbak Sari',
      status: 'menunggu',
      stage: 1,
      checklist: ['pending', 'pending', 'pending'],
      total: 80000,
      rating: 0
    },
    {
      id: '#KC-ITPLN-044',
      student: 'Raka Pratama',
      kos: 'Kos Semanan Indah',
      paket: 'Sekali Panggil (On-Demand)',
      detail: 'Bersih Menyeluruh • Titip Laundry Kiloan',
      schedule: 'Hari Ini, 19:00 WIB',
      rules: 'Mode Ditunggu + Pintu Terbuka',
      note: '',
      payment: 'Dana',
      cleaner: 'Belum Ditugaskan',
      status: 'menunggu',
      stage: 1,
      checklist: ['pending', 'pending', 'pending'],
      total: 75000,
      rating: 0
    },
    {
      id: '#KC-ITPLN-041',
      student: 'Yoga Aditya',
      kos: 'Kos H. Malik (Kamar 03)',
      paket: 'Paket Rutin Mingguan',
      detail: 'Sistem Bergantian (Hemat)',
      schedule: 'Hari Ini, 10:00 WIB',
      rules: 'Mode Ditunggu + Pintu Terbuka',
      note: '',
      payment: 'Tunai ke Petugas',
      cleaner: 'Mas Bagas',
      status: 'selesai',
      stage: 3,
      checklist: ['done', 'done', 'done'],
      total: 50000,
      rating: 5
    }
  ];

  var DEFAULT_CLEANERS = [
    { name: 'Mas Rizky', area: 'Kos H. Malik & Gerbang ITPLN', rating: '4.9 ★ (120+ kos)', bio: 'KTP & SKCK terverifikasi KsatriaCare. Berpengalaman membersihkan kos area Duri Kosambi & sekitar Kampus ITPLN sejak 2024.', status: 'Sedang Tugas' },
    { name: 'Mbak Sari', area: 'Duri Kosambi Barat', rating: '4.9 ★ (95+ kos)', bio: 'KTP & SKCK terverifikasi KsatriaCare. Spesialis kamar kos putri dan pembersihan kamar mandi menyeluruh.', status: 'Siap Jalan' },
    { name: 'Mas Bagas', area: 'Semanan & Lingkar Luar', rating: '4.8 ★ (80+ kos)', bio: 'KTP & SKCK terverifikasi KsatriaCare. Cekatan dengan sapu plafon panjang & alat pel uap.', status: 'Siap Jalan' }
  ];

  function safeRead(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function safeWrite(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function formatRp(num) {
    return 'Rp ' + (Number(num) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getOrder() {
    var saved = safeRead(ORDER_KEY, {});
    return Object.assign({}, DEFAULT_ORDER, saved);
  }

  function saveOrder(patch) {
    var next = Object.assign({}, getOrder(), patch || {});
    safeWrite(ORDER_KEY, next);
    return next;
  }

  function resetOrder() {
    var fresh = JSON.parse(JSON.stringify(DEFAULT_ORDER));
    safeWrite(ORDER_KEY, fresh);
    return fresh;
  }

  function getQueue() {
    var q = safeRead(QUEUE_KEY, null);
    if (!Array.isArray(q) || !q.length) {
      q = JSON.parse(JSON.stringify(DEFAULT_QUEUE));
      safeWrite(QUEUE_KEY, q);
    }
    return q;
  }

  function saveQueue(list) {
    safeWrite(QUEUE_KEY, list);
    return list;
  }

  function commitCurrentOrder() {
    var o = getOrder();
    var queue = getQueue();
    var nextNum = 45 + queue.length;
    var newId = '#KC-ITPLN-0' + nextNum;
    var entry = {
      id: newId,
      student: o.studentName || 'Fadlan',
      kos: o.kosName || 'Kos H. Malik',
      paket: o.paketLabel || 'Paket Rutin Mingguan',
      detail: (o.focusLabel || 'Sistem Bergantian') + (o.addonsText ? ' • ' + o.addonsText : ''),
      schedule: o.schedule || 'Besok (5 Des), 15:00 WIB',
      rules: o.rules || 'Mode Ditunggu + Pintu Terbuka',
      note: o.note || '',
      payment: o.paymentMethod || 'QRIS',
      cleaner: o.cleanerName || 'Mas Rizky',
      status: 'menunggu',
      stage: 1,
      checklist: ['pending', 'pending', 'pending'],
      total: typeof o.total === 'number' ? o.total : 55000,
      rating: 0
    };
    queue.unshift(entry);
    saveQueue(queue);
    saveOrder({ orderId: newId, status: 'menunggu', stage: 1, checklist: ['pending', 'pending', 'pending'], rating: 0 });
    return entry;
  }

  function findQueueOrder(id) {
    var q = getQueue();
    for (var i = 0; i < q.length; i++) {
      if (q[i].id === id) return q[i];
    }
    return q[0] || null;
  }

  function updateQueueOrder(id, patch) {
    var q = getQueue();
    var updated = null;
    for (var i = 0; i < q.length; i++) {
      if (q[i].id === id) {
        q[i] = Object.assign({}, q[i], patch || {});
        updated = q[i];
        break;
      }
    }
    if (updated) saveQueue(q);
    var cur = getOrder();
    if (cur.orderId === id && updated) {
      saveOrder({
        cleanerName: updated.cleaner,
        status: updated.status,
        stage: updated.stage,
        checklist: updated.checklist,
        rating: updated.rating
      });
    }
    return updated;
  }

  function deleteQueueOrder(id) {
    var q = getQueue().filter(function (o) { return o.id !== id; });
    saveQueue(q);
    return q;
  }

  function resetDemoAll() {
    safeWrite(ORDER_KEY, JSON.parse(JSON.stringify(DEFAULT_ORDER)));
    safeWrite(QUEUE_KEY, JSON.parse(JSON.stringify(DEFAULT_QUEUE)));
    safeWrite(CLEANERS_KEY, JSON.parse(JSON.stringify(DEFAULT_CLEANERS)));
  }

  function getCleaners() {
    var c = safeRead(CLEANERS_KEY, null);
    if (!Array.isArray(c) || !c.length) {
      c = JSON.parse(JSON.stringify(DEFAULT_CLEANERS));
      safeWrite(CLEANERS_KEY, c);
    }
    return c;
  }

  function saveCleaners(list) {
    safeWrite(CLEANERS_KEY, list);
    return list;
  }

  function buildWaUrl(msg) {
    return 'https://wa.me/6281234567890?text=' + encodeURIComponent(msg);
  }

  global.KsatriaStore = {
    formatRp: formatRp,
    getOrder: getOrder,
    saveOrder: saveOrder,
    resetOrder: resetOrder,
    getQueue: getQueue,
    saveQueue: saveQueue,
    commitCurrentOrder: commitCurrentOrder,
    findQueueOrder: findQueueOrder,
    updateQueueOrder: updateQueueOrder,
    deleteQueueOrder: deleteQueueOrder,
    resetDemoAll: resetDemoAll,
    getCleaners: getCleaners,
    saveCleaners: saveCleaners,
    buildWaUrl: buildWaUrl
  };
})(window);
