// JavaScript Pendukung: Sistem Perpustakaan SMA Negeri 5 Kupang

document.addEventListener('DOMContentLoaded', function () {
  // 1. Toggle Sidebar untuk tampilan mobile
  const sidebarToggle = document.getElementById('sidebarToggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', function (e) {
      e.preventDefault();
      document.body.classList.toggle('sb-sidenav-toggled');
      const wrapper = document.getElementById('wrapper');
      if (wrapper) {
        wrapper.classList.toggle('toggled');
      }
    });
  }

  // 2. Inisialisasi DataTables otomatis jika tabel memiliki class .datatable
  if (typeof $ !== 'undefined' && $.fn.DataTable) {
    $.fn.dataTable.ext.errMode = 'none'; // Cegah alert popup browser
    $('.datatable').DataTable({
      order: [], // Pertahankan urutan terbaru dari server (ORDER BY created_at DESC)
      language: {
        search: "Cari data:",
        lengthMenu: "Tampilkan _MENU_ baris",
        info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
        infoEmpty: "Tidak ada data tersedia",
        infoFiltered: "(disaring dari _MAX_ total data)",
        zeroRecords: "Data tidak ditemukan",
        paginate: {
          first: "Awal",
          last: "Akhir",
          next: "Selanjutnya",
          previous: "Sebelumnya"
        }
      },
      pageLength: 10,
      responsive: true
    });
  }

  // 3. Konfirmasi Hapus dengan SweetAlert2
  window.confirmDelete = function (formId, itemName = 'data ini') {
    const formEl = document.getElementById(formId);
    if (!formEl) return;
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Konfirmasi Penghapusan',
        text: `Apakah Anda yakin ingin menghapus ${itemName}? Tindakan ini tidak dapat dibatalkan.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Ya, Hapus Sekarang',
        cancelButtonText: 'Batal',
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          formEl.submit();
        }
      });
    } else {
      if (confirm(`Apakah Anda yakin ingin menghapus ${itemName}?`)) {
        formEl.submit();
      }
    }
  };

  // Delegasi klik tombol hapus berbasis data-attribute agar judul bertanda kutip tetap aman
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-confirm-delete');
    if (!btn) return;
    e.preventDefault();
    window.confirmDelete(btn.getAttribute('data-form-id'), btn.getAttribute('data-item-name') || 'data ini');
  });
});
