/* -------------------------------------------------------------
 * ANIMATION ENGINE - ASTRA CORPORATE DMAIC PRESENTATION (VERSI 2)
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Fishbone Diagram
  const fishboneBones = document.querySelectorAll('.fishbone-bone');
  fishboneBones.forEach(bone => {
    bone.addEventListener('mouseenter', () => {
      // Scale up current bone and highlight
      bone.style.transform += ' scale(1.05)';
      bone.style.transition = 'transform 0.2s ease-in-out, border-color 0.2s';
      bone.style.borderColor = 'var(--accent-orange)';
    });

    bone.addEventListener('mouseleave', () => {
      // Revert standard transforms based on top/bottom positioning
      const isTop = bone.classList.contains('top');
      bone.style.transform = isTop ? 'skewX(-30deg)' : 'skewX(30deg)';
      bone.style.borderColor = 'var(--astra-blue)';
    });
  });

  // 2. Expandable 5-Why Analysis Cards
  const whyCards = document.querySelectorAll('.why-card');
  whyCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.style.transition = 'background-color 0.3s, transform 0.3s';
    
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateX(5px)';
      card.style.backgroundColor = 'var(--astra-blue-light)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateX(0)';
      // Keep pink background for root cause
      if (card.parentElement.classList.contains('root-cause')) {
        card.style.backgroundColor = '#FFEBEE';
      } else {
        card.style.backgroundColor = '#FFFFFF';
      }
    });
  });

  // 3. Mockup Interactions: QR Scanning flow simulation
  const startScanBtn = document.getElementById('btnStartScanMock');
  const scannerMock = document.getElementById('scannerMock');
  const mockStatusText = document.getElementById('mockStatusText');
  const mockResultCard = document.getElementById('mockResultCard');

  if (startScanBtn && scannerMock) {
    startScanBtn.addEventListener('click', () => {
      startScanBtn.disabled = true;
      startScanBtn.textContent = 'Scanning...';
      scannerMock.style.backgroundColor = 'rgba(0, 168, 150, 0.15)';
      mockStatusText.textContent = 'Mencari QR Code...';
      mockResultCard.style.display = 'none';

      // Phase 1: Found code
      setTimeout(() => {
        mockStatusText.textContent = 'Membaca data QR...';
        scannerMock.style.borderColor = 'var(--accent-teal)';
      }, 1200);

      // Phase 2: Decoded and verified
      setTimeout(() => {
        startScanBtn.disabled = false;
        startScanBtn.textContent = 'Scan Ulang';
        scannerMock.style.backgroundColor = 'rgba(0, 82, 156, 0.05)';
        scannerMock.style.borderColor = 'var(--astra-blue)';
        mockStatusText.textContent = 'Scan Sukses!';
        mockResultCard.style.display = 'block';
        mockResultCard.classList.add('animate-fade-in-up');
      }, 2500);
    });
  }

  // 4. Live Tick Simulation on Dashboard Mockup
  const liveUsersCounter = document.getElementById('mockLiveUsers');
  const activeLoansCounter = document.getElementById('mockActiveLoans');

  if (liveUsersCounter && activeLoansCounter) {
    setInterval(() => {
      // Simulate live traffic fluctuations
      const usersDiff = Math.random() > 0.5 ? 1 : -1;
      let currentUsers = parseInt(liveUsersCounter.textContent, 10);
      currentUsers = Math.max(1, Math.min(25, currentUsers + usersDiff));
      liveUsersCounter.textContent = currentUsers;

      // Random ticket increment / decrement
      if (Math.random() > 0.85) {
        let currentLoans = parseInt(activeLoansCounter.textContent, 10);
        currentLoans += Math.random() > 0.5 ? 1 : -1;
        activeLoansCounter.textContent = currentLoans;
      }
    }, 4000);
  }
});
