/**
 * LearnSphere - Savera Community Initiative
 * Volunteer Dashboard Controller (volunteer.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  renderVolunteerHomework();
  initAttendanceDirect();
  initAttendanceSheetModal();
  initSyllabusModal();
  initExternalApiQuote();

  window.addEventListener('learnsphere:data-updated', () => {
    renderVolunteerHomework();
  });
});

function renderVolunteerHomework() {
  const container = document.getElementById('volunteer-homework-list');
  if (!container) return;

  const homework = DataStore.getHomework();
  container.innerHTML = '';

  homework.slice(0, 5).forEach(hw => {
    const item = document.createElement('div');
    item.className = 'homework-due-item';
    item.innerHTML = `
      <div class="hw-item-header">
        <span class="hw-title">${hw.title}</span>
        <span class="badge ${hw.badgeClass || 'badge-neutral'}" style="font-size: 0.7rem;">${hw.status}</span>
      </div>
      <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 2px;">
        Student: <strong style="color: var(--text-main);">${hw.studentName}</strong> (Grade ${hw.grade})
      </div>
      <div class="hw-meta">
        <span><i class="fa-regular fa-clock"></i> ${hw.dueDate}</span>
        <button class="btn btn-outline btn-sm review-hw-btn" style="padding: 2px 8px; font-size: 0.72rem;" data-title="${hw.title}">
          ${hw.progressInfo || 'Review'}
        </button>
      </div>
    `;
    container.appendChild(item);
  });

  // Attach click handler on review buttons
  container.querySelectorAll('.review-hw-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const title = e.currentTarget.getAttribute('data-title');
      showToast(`Reviewing student submission for: "${title}"`, 'info');
    });
  });
}

function initAttendanceDirect() {
  const directBtn = document.querySelector('.btn-mark-attendance-direct');
  if (directBtn) {
    directBtn.addEventListener('click', () => {
      const studentId = directBtn.getAttribute('data-id');
      const studentName = directBtn.getAttribute('data-name');
      DataStore.markAttendance(studentId, true);
      directBtn.innerHTML = '<i class="fa-solid fa-check"></i> Marked Present ✓';
      directBtn.classList.replace('btn-sage', 'btn-outline');
      directBtn.style.color = 'var(--secondary-green)';
      directBtn.disabled = true;
      showToast(`Attendance recorded: ${studentName} is marked Present!`, 'success');
    });
  }

  // Open reading materials
  const matBtn = document.querySelector('.btn-open-materials');
  if (matBtn) {
    matBtn.addEventListener('click', () => {
      showToast('Opening "The Village Panchayat" Savera Reader PDF preview...', 'info');
    });
  }
}

function initAttendanceSheetModal() {
  const modal = document.getElementById('modal-attendance-sheet');
  const openBtn = document.getElementById('btn-open-attendance-sheet');
  const closeBtn = document.getElementById('btn-close-attendance');
  const cancelBtn = document.getElementById('btn-cancel-attendance');
  const saveBtn = document.getElementById('btn-save-attendance-sheet');
  const listEl = document.getElementById('attendance-students-list');

  if (!modal || !openBtn) return;

  const closeModal = () => modal.classList.remove('active');
  openBtn.addEventListener('click', () => {
    renderAttendanceList();
    modal.classList.add('active');
  });
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  function renderAttendanceList() {
    const students = DataStore.getStudents().slice(0, 6);
    listEl.innerHTML = '';

    students.forEach(s => {
      const row = document.createElement('div');
      row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #FAFAF8; border-radius: 8px; border: 1px solid var(--border-subtle);';
      row.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <div class="watch-avatar" style="width: 32px; height: 32px; font-size: 0.75rem;">${s.initials}</div>
          <div>
            <div style="font-weight: 700; font-size: 0.88rem; color: var(--text-main);">${s.name}</div>
            <div style="font-size: 0.74rem; color: var(--text-muted);">Grade ${s.grade} &bull; ${s.id}</div>
          </div>
        </div>
        <div style="display: flex; gap: 6px;">
          <button type="button" class="btn btn-sage btn-sm att-toggle-btn active" data-id="${s.id}" data-status="present">Present</button>
          <button type="button" class="btn btn-outline btn-sm att-toggle-btn" data-id="${s.id}" data-status="absent">Absent</button>
        </div>
      `;
      listEl.appendChild(row);
    });

    // Toggle button active states
    listEl.querySelectorAll('.att-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const parent = e.target.closest('div');
        parent.querySelectorAll('.att-toggle-btn').forEach(b => {
          b.classList.remove('active', 'btn-sage');
          b.classList.add('btn-outline');
        });
        e.target.classList.add('active', 'btn-sage');
        e.target.classList.remove('btn-outline');
      });
    });
  }

  saveBtn.addEventListener('click', () => {
    const presentBtns = listEl.querySelectorAll('.att-toggle-btn.active[data-status="present"]');
    presentBtns.forEach(btn => {
      const sid = btn.getAttribute('data-id');
      DataStore.markAttendance(sid, true);
    });
    closeModal();
    showToast('Class attendance sheet submitted and saved to session logs!', 'success');
  });
}

function initSyllabusModal() {
  const modal = document.getElementById('modal-syllabus-map');
  const closeBtn = document.getElementById('btn-close-syllabus');
  const okBtn = document.getElementById('btn-ok-syllabus');

  if (!modal) return;
  const closeModal = () => modal.classList.remove('active');
  closeBtn.addEventListener('click', closeModal);
  okBtn.addEventListener('click', closeModal);

  document.querySelectorAll('.btn-view-syllabus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      modal.classList.add('active');
    });
  });
}

function initExternalApiQuote() {
  const quoteText = document.getElementById('external-quote-text');
  const quoteAuthor = document.getElementById('external-quote-author');
  const stemFact = document.getElementById('external-stem-fact');
  const sourceBadge = document.getElementById('external-api-source-badge');
  const refreshBtn = document.getElementById('btn-refresh-external-quote');

  if (!quoteText) return;

  const fetchQuote = async () => {
    quoteText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Fetching live pedagogical inspiration from external API...';
    try {
      if (typeof API !== 'undefined') {
        const [quoteRes, factRes] = await Promise.all([
          API.external.getQuote().catch(() => null),
          API.external.getStemFact().catch(() => null)
        ]);

        if (quoteRes && quoteRes.data) {
          quoteText.textContent = `"${quoteRes.data.quote}"`;
          quoteAuthor.textContent = `— ${quoteRes.data.author} (${quoteRes.data.category || 'Education'})`;
          if (sourceBadge) sourceBadge.textContent = `${quoteRes.source || 'Quotable API'} • Fetched live`;
        } else {
          quoteText.textContent = '"Live as if you were to die tomorrow. Learn as if you were to live forever."';
          quoteAuthor.textContent = '— Mahatma Gandhi (Education & Growth)';
        }

        if (factRes && factRes.data && factRes.data.fact) {
          stemFact.innerHTML = `<i class="fa-solid fa-lightbulb" style="color: #E29B27;"></i> <strong>STEM Trivia:</strong> ${factRes.data.fact.substring(0, 95)}...`;
        }
      }
    } catch (err) {
      quoteText.textContent = '"Live as if you were to die tomorrow. Learn as if you were to live forever."';
      quoteAuthor.textContent = '— Mahatma Gandhi';
    }
  };

  fetchQuote();

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      fetchQuote();
      if (typeof showToast === 'function') {
        showToast('Refreshing live educational data from external API...', 'info', 2000);
      }
    });
  }
}
