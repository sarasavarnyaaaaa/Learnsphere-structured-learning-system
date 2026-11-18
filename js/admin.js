/**
 * LearnSphere - Savera Community Initiative
 * Administrator Dashboard Controller (admin.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  renderAdminStats();
  initEnrollStudentModal();
  initRegisterMentorModal();
  initRemedialModal();
  initAdminActions();

  // Reactive listener when data updates
  window.addEventListener('learnsphere:data-updated', () => {
    renderAdminStats();
  });
});

function renderAdminStats() {
  const data = DataStore.getRawData();
  const enrolledEl = document.getElementById('kpi-enrolled-count');
  const mentorsEl = document.getElementById('kpi-mentors-count');
  const sessionsEl = document.getElementById('kpi-sessions-count');
  const paceEl = document.getElementById('kpi-pace-value');
  const paceBarEl = document.getElementById('kpi-pace-bar');
  const urgentEl = document.getElementById('kpi-urgent-count');
  const subtitleEl = document.getElementById('admin-operations-subtitle');

  if (enrolledEl) enrolledEl.textContent = data.stats.enrolledStudents || data.students.length;
  if (mentorsEl) mentorsEl.textContent = data.stats.collegiateMentors || data.mentors.length;
  if (sessionsEl) sessionsEl.textContent = data.stats.sessionsCompleted;
  if (paceEl) paceEl.textContent = `${data.stats.avgSyllabusPace}%`;
  if (paceBarEl) paceBarEl.style.width = `${data.stats.avgSyllabusPace}%`;
  if (urgentEl) {
    urgentEl.innerHTML = `${data.stats.urgentAttention} <span style="font-size: 1.1rem; font-weight: 500;">Learners</span>`;
  }

  if (subtitleEl) {
    subtitleEl.textContent = `Academic Year 2024–25 • ${data.stats.enrolledStudents || data.students.length} Active Learners • ${data.stats.collegiateMentors || data.mentors.length} Volunteer Mentors • Daily Session Sync: Active`;
  }
}

function initEnrollStudentModal() {
  const modal = document.getElementById('modal-enroll-student');
  const openBtn = document.getElementById('btn-enroll-student-modal');
  const closeBtn = document.getElementById('btn-close-enroll');
  const cancelBtn = document.getElementById('btn-cancel-enroll');
  const form = document.getElementById('form-enroll-student');

  if (!modal || !openBtn) return;

  const closeModal = () => modal.classList.remove('active');
  openBtn.addEventListener('click', () => modal.classList.add('active'));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('student-name').value.trim();
    const grade = document.getElementById('student-grade').value;
    const section = document.getElementById('student-section').value.trim();
    const primaryMentor = document.getElementById('student-mentor').value;
    const campusCenter = document.getElementById('student-center').value.trim();
    const notes = document.getElementById('student-notes').value.trim();

    if (!name) {
      showToast('Please enter the student full name.', 'warning');
      return;
    }

    const newStudent = DataStore.addStudent({
      name,
      grade,
      section,
      primaryMentor,
      campusCenter,
      coordinatorNotes: notes,
      syllabusDone: 15,
      avgScore: 78
    });

    closeModal();
    form.reset();
    showToast(`Student ${newStudent.name} (${newStudent.id}) enrolled successfully!`, 'success', 3500);
    renderAdminStats();
  });
}

function initRegisterMentorModal() {
  const modal = document.getElementById('modal-register-mentor');
  const openBtn = document.getElementById('btn-register-mentor-modal');
  const closeBtn = document.getElementById('btn-close-mentor');
  const cancelBtn = document.getElementById('btn-cancel-mentor');
  const form = document.getElementById('form-register-mentor');

  if (!modal || !openBtn) return;

  const closeModal = () => modal.classList.remove('active');
  openBtn.addEventListener('click', () => modal.classList.add('active'));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('mentor-name').value.trim();
    const subject = document.getElementById('mentor-subject').value;
    const college = document.getElementById('mentor-college').value.trim();

    if (!name) {
      showToast('Please enter the mentor name.', 'warning');
      return;
    }

    const newMentor = DataStore.addMentor({
      name,
      subject,
      college: college || 'Collegiate Volunteer'
    });

    closeModal();
    form.reset();
    showToast(`Mentor ${newMentor.name} registered into Savera Directory!`, 'success', 3500);
    renderAdminStats();
  });
}

function initRemedialModal() {
  const modal = document.getElementById('modal-schedule-remedial');
  const closeBtn = document.getElementById('btn-close-remedial');
  const cancelBtn = document.getElementById('btn-cancel-remedial');
  const confirmBtn = document.getElementById('btn-confirm-remedial');
  const studentNameEl = document.getElementById('remedial-student-name');
  const topicInput = document.getElementById('remedial-topic-input');
  const dateInput = document.getElementById('remedial-date-input');

  let activeStudentId = null;

  if (!modal) return;
  const closeModal = () => modal.classList.remove('active');
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  document.querySelectorAll('.btn-schedule-remedial').forEach(btn => {
    btn.addEventListener('click', (e) => {
      activeStudentId = e.target.getAttribute('data-id');
      const studentName = e.target.getAttribute('data-name');
      if (studentNameEl) studentNameEl.textContent = studentName;
      modal.classList.add('active');
    });
  });

  confirmBtn.addEventListener('click', () => {
    if (activeStudentId) {
      const topic = topicInput.value;
      const date = dateInput.value;
      DataStore.scheduleRemedial(activeStudentId, date, topic);
      closeModal();
      showToast(`Remedial coaching successfully booked for ${studentNameEl.textContent}!`, 'success', 4000);
    }
  });

  // Pair Co-Mentor button
  document.querySelectorAll('.btn-pair-mentor').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = e.target.getAttribute('data-name');
      e.target.textContent = 'Co-Mentor Paired ✓';
      e.target.classList.replace('btn-sage', 'btn-outline');
      showToast(`Collegiate co-mentor paired with ${name} for Science & Fractions support.`, 'info');
    });
  });

  // Re-Test Queued button
  document.querySelectorAll('.btn-retest-queued').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = e.target.getAttribute('data-name');
      showToast(`Physics Kinematics diagnostic re-test scheduled for ${name} this Saturday.`, 'info');
    });
  });
}

function initAdminActions() {
  // Export Curriculum CSV
  const exportCsvBtn = document.getElementById('btn-export-curriculum-csv');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      DataStore.exportCSV('curriculum');
      showToast('Curriculum Mastery CSV downloaded!', 'success');
    });
  }

  // Broadcast Reminders
  const broadcastBtn = document.getElementById('btn-broadcast-reminders');
  if (broadcastBtn) {
    broadcastBtn.addEventListener('click', () => {
      showToast('Broadcast push notification sent to all mentors with logs >48h overdue!', 'success', 4000);
    });
  }

  // Single reminder pings
  document.querySelectorAll('.send-single-ping').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const mentor = btn.getAttribute('data-mentor') || 'Mentor';
      showToast(`SMS & WhatsApp ping reminder dispatched to ${mentor}.`, 'info');
    });
  });

  // Download PDF Report
  const pdfBtn = document.getElementById('btn-download-pdf-report');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      showToast('Generating official Savera Academic Compliance PDF...', 'info');
      setTimeout(() => {
        window.print();
      }, 600);
    });
  }

  // Create JSON Snapshot
  const jsonBtn = document.getElementById('btn-create-json-snapshot');
  if (jsonBtn) {
    jsonBtn.addEventListener('click', () => {
      DataStore.exportJSONSnapshot();
      showToast('Comprehensive LearnSphere JSON snapshot created and downloaded!', 'success');
    });
  }
}
