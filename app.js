// DATA IPHONE (kategori rental, nama, harga)
  const iphoneList = [
    { id: 1, name: "iPhone 15 Pro Max", storage: "256GB", color: "Natural Titanium", pricePerDay: 160000, badge: "🔥 Best Seller", imageIcon: "📱" },
    { id: 2, name: "iPhone 15 Pro", storage: "256GB", color: "White Titanium", pricePerDay: 135000, badge: "Pro Motion", imageIcon: "📲" },
    { id: 3, name: "iPhone 15", storage: "128GB", color: "Pink / Green", pricePerDay: 100000, badge: "USB-C", imageIcon: "📱" },
    { id: 4, name: "iPhone 14 Pro", storage: "256GB", color: "Deep Purple", pricePerDay: 110000, badge: "Dynamic Island", imageIcon: "✨" },
    { id: 5, name: "iPhone 14", storage: "128GB", color: "Midnight", pricePerDay: 85000, badge: "Hemat", imageIcon: "📱" },
    { id: 6, name: "iPhone 13", storage: "128GB", color: "Starlight", pricePerDay: 70000, badge: "Value", imageIcon: "⚡" },
    { id: 7, name: "iPhone 12 Pro", storage: "256GB", color: "Pacific Blue", pricePerDay: 65000, badge: "Camera Hebat", imageIcon: "📸" },
    { id: 8, name: "iPhone SE (3rd)", storage: "64GB", color: "Red/Black", pricePerDay: 50000, badge: "Ringan", imageIcon: "🚀" }
  ];

  // render produk rental iPhone
  const deviceGrid = document.getElementById("deviceList");
  function renderDevices() {
    if (!deviceGrid) return;
    deviceGrid.innerHTML = "";
    iphoneList.forEach(device => {
      const card = document.createElement("div");
      card.className = "device-card";
      card.innerHTML = `
        <div class="device-img">
          <i class="fas fa-mobile-alt" style="font-size: 3rem;"></i> ${device.imageIcon}
        </div>
        <div class="device-info">
          <div class="device-title">
            ${device.name}
            <span style="font-size: 0.7rem; background: #eef4fe; padding: 4px 8px; border-radius: 30px;">${device.badge}</span>
          </div>
          <div class="device-spec">${device.storage} • ${device.color}</div>
          <div class="price-row">
            <div class="price">${formatRupiah(device.pricePerDay)}<small>/hari</small></div>
            <span style="color:#007aff; font-weight: 500;"><i class="fas fa-check-circle"></i> ready</span>
          </div>
          <button class="btn-order" data-device="${device.name}" data-price="${device.pricePerDay}">
            <i class="fas fa-calendar-alt"></i> Sewa ${device.name}
          </button>
        </div>
      `;
      deviceGrid.appendChild(card);
    });
    // event listener untuk tombol sewa di card
    document.querySelectorAll('.btn-order').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const deviceName = btn.getAttribute('data-device');
        const price = btn.getAttribute('data-price');
        // Pre-fill form dengan unit yang dipilih
        const selectDevice = document.getElementById('deviceSelect');
        if(selectDevice) {
          for(let i=0; i<selectDevice.options.length; i++) {
            if(selectDevice.options[i].text.includes(deviceName)) {
              selectDevice.selectedIndex = i;
              break;
            }
          }
        }
        // scroll ke form booking
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        showToast(`📱 ${deviceName} dipilih, lanjutkan isi data`);
      });
    });
  }

  function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
  }

  // toast notifikasi
  let toastTimeout;
  function showToast(message) {
    const toast = document.getElementById("toastMsg");
    if (!toast) return;
    clearTimeout(toastTimeout);
    toast.innerText = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) scale(1)";
    toastTimeout = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) scale(0.9)";
    }, 2800);
  }

  // handle form submit (simulasi)
  const rentalForm = document.getElementById("rentalForm");
  if (rentalForm) {
    rentalForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const device = document.getElementById("deviceSelect").value;
      const duration = document.getElementById("duration").value;

      if (!name || !phone || !device || !duration) {
        showToast("⚠️ Harap lengkapi semua data (nama, no HP, unit, durasi)");
        return;
      }
      if (phone.length < 8) {
        showToast("📞 Nomor telepon tidak valid");
        return;
      }
      // simulasi sukses
      showToast(`✅ Halo ${name}, permintaan rental ${device} (${duration}) berhasil. CS akan hubungi via ${phone}`);
      rentalForm.reset();
      // optional: kosongkan sedikit saja
      setTimeout(() => {
        document.getElementById("fullName").focus();
      }, 500);
    });
  }

  // smooth scroll dan inisialisasi
  document.querySelectorAll('.nav-links a, .btn-rent-nav, .btn, a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith("#") && href !== "#") {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElem = document.getElementById(targetId);
        if (targetElem) {
          targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // initial load
  renderDevices();
