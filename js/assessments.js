/**
 * LearnSphere - Savera Community Initiative
 * Assessments & Homework Controller (assessments.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initStudentFilterOptions();
  renderAssessmentsTable();
  renderHomeworkBoard();
  initRecordAssessmentModal();
  initAssignHomeworkModal();

  window.addEventListener('learnsphere:data-updated', () => {
    renderAssessmentsTable();
    renderHomeworkBoard();
  });
});

function initTabs() {
  const btnAss = document.getElementById('tab-btn-assessments');
  const btnHw = document.getElementById('tab-btn-homework');
  const panelAss = document.getElementById('panel-assessments');
  const panelHw = document.getElementById('panel-homework');

  if (!btnAss || !btnHw) return;

  btnAss.addEventListener('click', () => {
    btnAss.classList.add('active');
    btnHw.classList.remove('active');
    panelAss.classList.add('active');
    panelHw.classList.remove('active');
  });

  btnHw.addEventListener('click', () => {
    btnHw.classList.add('active');
    btnAss.classList.remove('active');
    panelHw.classList.add('active');
    panelAss.classList.remove('active');
  });
}

function initStudentFilterOptions() {
  const students = DataStore.getStudents();
  const filterSelect = document.getElementById('filter-assessment-student');
  const modalAssSelect = document.getElementById('record-student-select');
  const modalHwSelect = document.getElementById('hw-student-select');

  students.forEach(s => {
    const text = `${s.name} (Grade ${s.grade})`;

    if (filterSelect) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = text;
      filterSelect.appendChild(opt);
    }
    if (modalAssSelect) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.name} (${s.id}, Grade ${s.grade})`;
      modalAssSelect.appendChild(opt);
    }
    if (modalHwSelect) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.name} (${s.id}, Grade ${s.grade})`;
      modalHwSelect.appendChild(opt);
    }
  });

  // Attach filter change listeners
  const subjSelect = document.getElementById('filter-assessment-subject');
  const typeSelect = document.getElementById('filter-assessment-type');

  if (filterSelect) filterSelect.addEventListener('change', renderAssessmentsTable);
  if (subjSelect) subjSelect.addEventListener('change', renderAssessmentsTable);
  if (typeSelect) typeSelect.addEventListener('change', renderAssessmentsTable);

  const hwStatusFilter = document.getElementById('filter-hw-status');
  const hwSubjFilter = document.getElementById('filter-hw-subject');
  if (hwStatusFilter) hwStatusFilter.addEventListener('change', renderHomeworkBoard);
  if (hwSubjFilter) hwSubjFilter.addEventListener('change', renderHomeworkBoard);

  const exportBtn = document.getElementById('btn-export-assessments-csv');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      DataStore.exportCSV('assessments');
      showToast('Assessment records exported to CSV!', 'success');
    });
  }
}

function renderAssessmentsTable() {
  const tbody = document.getElementById('assessments-table-tbody');
  const countEl = document.getElementById('assessment-entries-count');
  if (!tbody) return;

  const studentFilter = document.getElementById('filter-assessment-student')?.value || 'all';
  const subjFilter = document.getElementById('filter-assessment-subject')?.value || 'all';
  const typeFilter = document.getElementById('filter-assessment-type')?.value || 'all';

  let list = DataStore.getAssessments();

  if (studentFilter !== 'all') {
    list = list.filter(a => a.studentId === studentFilter);
  }
  if (subjFilter !== 'all') {
    list = list.filter(a => (a.subject || '').toLowerCase().includes(subjFilter.toLowerCase()));
  }
  if (typeFilter !== 'all') {
    list = list.filter(a => (a.assessmentTitle || '').toLowerCase().includes(typeFilter.toLowerCase()));
  }

  tbody.innerHTML = '';
  if (countEl) countEl.textContent = `Showing ${list.length} recorded entries`;

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 30px; color: var(--text-muted);">
          No assessment entries found matching selected filters.
        </td>
      </tr>
    `;
    return;
  }

  list.forEach(a => {
    const tr = document.createElement('tr');

    // Colored badge based on percentage
    let badgeClass = 'badge-success';
    let statusText = 'Mastery';
    if (a.percentage >= 90) {
      badgeClass = 'badge-success';
      statusText = 'Distinction';
    } else if (a.percentage >= 75) {
      badgeClass = 'badge-success';
      statusText = 'Mastery';
    } else if (a.percentage >= 50) {
      badgeClass = 'badge-warning';
      statusText = 'Developing';
    } else {
      badgeClass = 'badge-danger';
      statusText = 'Needs Attention';
    }

    const student = DataStore.getStudentById(a.studentId);
    const initials = student ? student.initials : 'ST';
    const initialsColor = student ? student.badgeColor : 'teal';

    tr.innerHTML = `
      <td>
        <div style="font-weight: 700; color: var(--text-main); font-size: 0.88rem;">${a.date}</div>
        <div style="font-size: 0.74rem; color: var(--text-muted);">${a.assessmentTitle}</div>
      </td>
      <td>
        <div style="display: flex; align-items: center; gap: 8px;">
          <div class="student-initials-badge ${initialsColor}" style="width: 28px; height: 28px; font-size: 0.72rem;">${initials}</div>
          <div>
            <strong style="color: var(--text-main); font-size: 0.85rem; display: block;">${a.studentName}</strong>
            <span style="font-size: 0.72rem; color: var(--text-muted);">${a.cohort || `Grade ${a.grade || 7}`}</span>
          </div>
        </div>
      </td>
      <td>
        <div style="font-weight: 600; color: var(--text-main); display: flex; align-items: center; gap: 5px;">
          <i class="fa-solid fa-graduation-cap" style="color: var(--secondary-green); font-size: 0.8rem;"></i>
          ${a.subject}
        </div>
        <div style="font-size: 0.74rem; color: var(--text-muted);">${a.topic || a.assessmentTitle}</div>
      </td>
      <td style="font-weight: 700; font-size: 0.95rem; color: var(--primary-dark); white-space: nowrap;">
        ${a.score} / <span style="font-size: 0.8rem; font-weight: 500; color: var(--text-muted);">${a.total}</span>
      </td>
      <td>
        <span class="badge ${badgeClass}" style="white-space: nowrap;">
          ${a.percentage}% &bull; ${statusText}
        </span>
      </td>
      <td>
        <div style="font-size: 0.82rem; font-weight: 600; color: var(--text-main);">
          <i class="fa-regular fa-user" style="color: var(--text-muted); margin-right: 4px;"></i>
          ${a.evaluator || 'Priya Sharma'}
        </div>
        <div style="font-size: 0.7rem; color: var(--text-muted);">${a.evaluatorRole || 'Volunteer Tutor'}</div>
      </td>
      <td style="font-size: 0.78rem; color: var(--text-muted); max-width: 240px; line-height: 1.35;">
        ${a.remarks || 'Standard diagnostic test evaluated.'}
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function renderHomeworkBoard() {
  const container = document.getElementById('homework-board-cards');
  const countBadge = document.getElementById('badge-homework-count');
  if (!container) return;

  const statusFilter = document.getElementById('filter-hw-status')?.value || 'all';
  const subjFilter = document.getElementById('filter-hw-subject')?.value || 'all';

  let list = DataStore.getHomework();

  if (statusFilter === 'Completed') {
    list = list.filter(h => h.isCompleted);
  } else if (statusFilter === 'Pending') {
    list = list.filter(h => !h.isCompleted);
  } else if (statusFilter === 'Due Tomorrow') {
    list = list.filter(h => (h.status || '').includes('Tomorrow'));
  }

  if (subjFilter !== 'all') {
    list = list.filter(h => (h.subject || '').toLowerCase().includes(subjFilter.toLowerCase()));
  }

  if (countBadge) countBadge.textContent = list.length;
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = `<p style="padding: 20px; color: var(--text-muted);">No homework cards found matching filters.</p>`;
    return;
  }

  list.forEach(hw => {
    const card = document.createElement('div');
    card.className = 'hw-board-card';
    card.innerHTML = `
      <div>
        <div class="hw-board-head">
          <span class="badge badge-sage" style="font-size: 0.72rem;">${hw.subject}</span>
          <span class="badge ${hw.badgeClass || 'badge-neutral'}" style="font-size: 0.7rem;">${hw.status}</span>
        </div>
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">${hw.title}</h4>
        <div style="font-size: 0.76rem; color: var(--secondary-green); font-weight: 600; margin-bottom: 6px;">
          Student: ${hw.studentName} (Grade ${hw.grade})
        </div>
        <div class="hw-board-body">
          <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.4;">${hw.details}</p>
        </div>
      </div>
      <div class="hw-board-foot">
        <span style="color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${hw.dueDate}</span>
        <button class="btn ${hw.isCompleted ? 'btn-outline' : 'btn-primary'} btn-sm toggle-hw-btn" data-id="${hw.id}">
          ${hw.isCompleted ? 'Graded ✓' : 'Mark Completed'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  container.querySelectorAll('.toggle-hw-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const hw = DataStore.getHomework().find(h => h.id === id);
      if (hw) {
        DataStore.updateHomeworkStatus(id, hw.isCompleted ? 'Pending' : 'Graded: A', !hw.isCompleted);
        showToast(`Homework status updated for ${hw.studentName}!`, 'success');
        renderHomeworkBoard();
      }
    });
  });
}

function initRecordAssessmentModal() {
  const modal = document.getElementById('modal-record-assessment');
  const openBtn = document.getElementById('btn-open-record-assessment');
  const closeBtn = document.getElementById('btn-close-assessment');
  const cancelBtn = document.getElementById('btn-cancel-record-ass');
  const form = document.getElementById('form-record-assessment');

  if (!modal || !openBtn) return;
  const closeModal = () => modal.classList.remove('active');

  openBtn.addEventListener('click', () => modal.classList.add('active'));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const studentId = document.getElementById('record-student-select').value;
    const title = document.getElementById('record-ass-title').value.trim();
    const subject = document.getElementById('record-ass-subject').value;
    const topic = document.getElementById('record-ass-topic').value.trim();
    const score = document.getElementById('record-ass-score').value;
    const total = document.getElementById('record-ass-total').value;
    const remarks = document.getElementById('record-ass-remarks').value.trim();

    DataStore.addAssessment({
      assessmentTitle: title,
      studentId,
      subject,
      topic,
      score,
      total,
      remarks,
      evaluator: 'Priya Sharma',
      evaluatorRole: 'Volunteer Tutor'
    });

    closeModal();
    form.reset();
    showToast('Student assessment recorded and logged!', 'success');
    renderAssessmentsTable();
  });
}

function initAssignHomeworkModal() {
  const modal = document.getElementById('modal-assign-homework');
  const openBtn = document.getElementById('btn-open-assign-hw');
  const closeBtn = document.getElementById('btn-close-assign-hw');
  const cancelBtn = document.getElementById('btn-cancel-assign-hw');
  const form = document.getElementById('form-assign-homework');

  if (!modal || !openBtn) return;
  const closeModal = () => modal.classList.remove('active');

  openBtn.addEventListener('click', () => modal.classList.add('active'));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const studentId = document.getElementById('hw-student-select').value;
    const subject = document.getElementById('hw-subject').value;
    const title = document.getElementById('hw-title').value.trim();
    const dueDate = document.getElementById('hw-due-date').value.trim();
    const details = document.getElementById('hw-details').value.trim();

    DataStore.addHomework({
      studentId,
      subject,
      title,
      dueDate,
      details
    });

    closeModal();
    form.reset();
    showToast('Homework assigned and added to tracker!', 'success');
    renderHomeworkBoard();
  });
}
