/**
 * LearnSphere - Savera Community Initiative
 * Central Data Store (data.js)
 * Manages all persistent state in localStorage with reactive updates.
 */

const STORAGE_KEY = 'learnsphere_database_v1';
const DRAFT_KEY = 'learnsphere_teaching_draft_v1';

const INITIAL_DATA = {
  stats: {
    enrolledStudents: 64,
    collegiateMentors: 28,
    sessionsCompleted: 412,
    avgSyllabusPace: 67.4,
    urgentAttention: 5,
    volunteerMonthSessions: 18,
    volunteerHours: 32.5,
    continuityScore: 96
  },
  students: [
    {
      id: 'SAV-2024-042',
      name: 'Rahul Sharma',
      initials: 'RS',
      badgeColor: 'teal',
      grade: 7,
      gradeBand: 'Grade 5-8',
      section: 'Section A',
      school: 'Savera Campus Center • Room B',
      enrolled: '12 Jan 2023 (1 yr 9 mos)',
      primaryMentor: 'Priya Sharma (B.Tech 3rd Yr)',
      weekendMentor: 'Aman Verma (B.Sc 2nd Yr)',
      campusCenter: 'OA L01',
      attendance: 92,
      attendancePresent: 46,
      attendanceTotal: 50,
      syllabusDone: 68,
      syllabusUnitsDone: 28,
      syllabusTotalUnits: 43,
      avgScore: 81,
      status: 'Active',
      stage: 'Stage 4/6',
      assignedVolunteer: 'Priya Sharma (Assigned to Me)',
      volunteerKey: 'Priya Sharma',
      enrolledSubjects: ['Mathematics', 'Science', 'English'],
      lastUpdated: 'Today, Oct 24 • Period 3',
      coordinatorNotes: 'Rahul demonstrates strong retention when concepts are grounded in tactile or everyday analogies.',
      attentionStatus: 'Foundational algebraic transposition requires ongoing drill.',
      avatar: 'assets/images/rahul-avatar.jpg',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 55,
          status: 'On Track',
          chaptersDone: 6,
          totalChapters: 11,
          currentTopic: 'Linear Equations in 1 Variable (Ex 4.1 Transposition Method)',
          lastTaught: 'Oct 24',
          mentor: 'Priya S.'
        },
        {
          name: 'Science',
          icon: 'fa-flask',
          percentage: 72,
          status: 'Ahead',
          chaptersDone: 8,
          totalChapters: 12,
          currentTopic: 'Acids, Bases & Salts (Lab: Neutralization reactions)',
          lastTaught: 'Oct 22',
          mentor: 'Aman V.'
        },
        {
          name: 'English',
          icon: 'fa-book-open',
          percentage: 80,
          status: 'Excellent',
          chaptersDone: 8,
          totalChapters: 10,
          currentTopic: 'Formal Letters & Tenses (Format, Salutation & Body)',
          lastTaught: 'Oct 20',
          mentor: 'Rohan R.'
        },
        {
          name: 'Social Studies',
          icon: 'fa-landmark',
          percentage: 60,
          status: 'Steady',
          chaptersDone: 6,
          totalChapters: 10,
          currentTopic: 'Our Environment (Geo) (Ecosystem & Biotic Factors)',
          lastTaught: 'Oct 18',
          mentor: 'Priya S.'
        }
      ]
    },
    {
      id: 'SAV-2024-019',
      name: 'Pooja Kumari',
      initials: 'PK',
      badgeColor: 'teal',
      grade: 5,
      gradeBand: 'Grade 5-8',
      section: 'Section B',
      school: 'Savera Campus Center • Room A',
      enrolled: '10 Feb 2023 (1 yr)',
      primaryMentor: 'Sneha Rao (English Dept.)',
      weekendMentor: 'Kavita Rao',
      campusCenter: 'OA L02',
      attendance: 96,
      attendancePresent: 48,
      attendanceTotal: 50,
      syllabusDone: 82,
      syllabusUnitsDone: 35,
      syllabusTotalUnits: 42,
      avgScore: 88,
      status: 'Active',
      stage: 'Stage 5/6',
      assignedVolunteer: 'Sneha Rao (English Dept.)',
      volunteerKey: 'Sneha Rao',
      enrolledSubjects: ['Mathematics', 'English', 'Hindi'],
      lastUpdated: 'Yesterday, Oct 23 • Homework Pass',
      coordinatorNotes: 'High performer with rapid comprehension of both numerical logic and literature.',
      attentionStatus: 'On track for academic honours acceleration.',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 82,
          status: 'Ahead',
          chaptersDone: 9,
          totalChapters: 11,
          currentTopic: 'Fractions and Multi-digit Multiplication',
          lastTaught: 'Oct 23',
          mentor: 'Sneha Rao'
        },
        {
          name: 'Hindi',
          icon: 'fa-pen-fancy',
          percentage: 90,
          status: 'Excellent',
          chaptersDone: 9,
          totalChapters: 10,
          currentTopic: 'Sahitya & Kavita Recitation',
          lastTaught: 'Oct 21',
          mentor: 'Sneha Rao'
        },
        {
          name: 'Environmental Sci.',
          icon: 'fa-leaf',
          percentage: 86,
          status: 'Excellent',
          chaptersDone: 7,
          totalChapters: 8,
          currentTopic: 'Natural Habitats and Water Cycle',
          lastTaught: 'Oct 19',
          mentor: 'Meera Sen'
        }
      ]
    },
    {
      id: 'SAV-2024-088',
      name: 'Amit Patel',
      initials: 'AP',
      badgeColor: 'tan',
      grade: 9,
      gradeBand: 'Grade 9-10',
      section: 'Section C',
      school: 'Govt. Senior Secondary • Sector 4',
      enrolled: '15 Jul 2023 (1 yr 3 mos)',
      primaryMentor: 'Vikram Joshi (Physics Lab)',
      weekendMentor: 'Vikram Malhotra',
      campusCenter: 'OA L03',
      attendance: 76,
      attendancePresent: 38,
      attendanceTotal: 50,
      syllabusDone: 41,
      syllabusUnitsDone: 18,
      syllabusTotalUnits: 44,
      avgScore: 47,
      status: 'Needs Support',
      stage: 'Needs Attention',
      assignedVolunteer: 'Vikram Joshi (Physics Lab)',
      volunteerKey: 'Vikram Joshi',
      enrolledSubjects: ['Science', 'Mathematics'],
      lastUpdated: '3 days ago, Oct 21 • Trig Basics',
      coordinatorNotes: 'Struggling with Trigonometric Ratios • Missed 2 consecutive classes due to family travel.',
      attentionStatus: 'Needs Attention (41%) - Missed 2 classes, requires trigonometry remedial.',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 38,
          status: 'Needs Remedial',
          chaptersDone: 4,
          totalChapters: 12,
          currentTopic: 'Trigonometric Ratios & Height-Distances',
          lastTaught: 'Oct 21',
          mentor: 'Vikram Joshi'
        },
        {
          name: 'Physics',
          icon: 'fa-atom',
          percentage: 44,
          status: 'Review',
          chaptersDone: 5,
          totalChapters: 11,
          currentTopic: 'Laws of Motion and Friction Vectors',
          lastTaught: 'Oct 19',
          mentor: 'Vikram Joshi'
        }
      ]
    },
    {
      id: 'SAV-2024-031',
      name: 'Sneha Gupta',
      initials: 'SG',
      badgeColor: 'teal',
      grade: 6,
      gradeBand: 'Grade 5-8',
      section: 'Section B',
      school: 'Savera Campus Center • Room B',
      enrolled: '05 Mar 2023 (1 yr 7 mos)',
      primaryMentor: 'Priya Sharma (Assigned to Me)',
      weekendMentor: 'Neha Sen',
      campusCenter: 'OA L01',
      attendance: 91,
      attendancePresent: 45,
      attendanceTotal: 50,
      syllabusDone: 75,
      syllabusUnitsDone: 30,
      syllabusTotalUnits: 40,
      avgScore: 84,
      status: 'Active',
      stage: 'Stage 4/5',
      assignedVolunteer: 'Priya Sharma (Assigned to Me)',
      volunteerKey: 'Priya Sharma',
      enrolledSubjects: ['English', 'Social Studies', 'Science'],
      lastUpdated: 'Oct 21, Grammar Test',
      coordinatorNotes: 'Excellent reader. Needs encouragement to speak answers out loud before writing.',
      attentionStatus: 'Pacing smooth; on track for term targets.',
      subjectCurriculum: [
        {
          name: 'English Literature',
          icon: 'fa-book',
          percentage: 75,
          status: 'Ahead',
          chaptersDone: 7,
          totalChapters: 10,
          currentTopic: 'Short Stories & Descriptive Essay Writing',
          lastTaught: 'Oct 21',
          mentor: 'Neha Sen'
        },
        {
          name: 'Social Studies',
          icon: 'fa-landmark',
          percentage: 68,
          status: 'On Track',
          chaptersDone: 6,
          totalChapters: 9,
          currentTopic: 'The Village Panchayat & Civic Governance',
          lastTaught: 'Oct 19',
          mentor: 'Priya S.'
        },
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 62,
          status: 'Steady',
          chaptersDone: 6,
          totalChapters: 10,
          currentTopic: 'Area and Perimeter Formulas',
          lastTaught: 'Oct 17',
          mentor: 'Priya S.'
        }
      ]
    },
    {
      id: 'SAV-2024-104',
      name: 'Deepak Yadav',
      initials: 'DY',
      badgeColor: 'teal',
      grade: 10,
      gradeBand: 'Grade 9-10',
      section: 'Section A',
      school: 'Model High School • North Zone',
      enrolled: '18 Nov 2023 (11 mos)',
      primaryMentor: 'Arjun Nair (Engineering Student)',
      weekendMentor: 'Arjun Nair',
      campusCenter: 'OA L04',
      attendance: 88,
      attendancePresent: 44,
      attendanceTotal: 50,
      syllabusDone: 59,
      syllabusUnitsDone: 24,
      syllabusTotalUnits: 40,
      avgScore: 64,
      status: 'Active',
      stage: 'Stage 3/5',
      assignedVolunteer: 'Arjun Nair (Engineering Student)',
      volunteerKey: 'Arjun Nair',
      enrolledSubjects: ['Physics', 'Chemistry', 'Mathematics'],
      lastUpdated: 'Oct 22, Board Prep Session',
      coordinatorNotes: 'Preparing for 10th Board exams. Strong theoretical concepts, needs numeric problem practice.',
      attentionStatus: 'Board exam revision started.',
      subjectCurriculum: [
        {
          name: 'Physics',
          icon: 'fa-atom',
          percentage: 65,
          status: 'On Track',
          chaptersDone: 6,
          totalChapters: 10,
          currentTopic: 'Light Reflection and Refraction Mirrors',
          lastTaught: 'Oct 22',
          mentor: 'Arjun Nair'
        },
        {
          name: 'Chemistry',
          icon: 'fa-flask-vial',
          percentage: 55,
          status: 'Steady',
          chaptersDone: 5,
          totalChapters: 9,
          currentTopic: 'Carbon and its Chemical Compounds',
          lastTaught: 'Oct 20',
          mentor: 'Arjun Nair'
        }
      ]
    },
    {
      id: 'SAV-2024-055',
      name: 'Ananya Verma',
      initials: 'AV',
      badgeColor: 'teal',
      grade: 3,
      gradeBand: 'Grade 1-4',
      section: 'Primary Batch',
      school: 'Primary Section • Campus Center',
      enrolled: '14 Jan 2024 (9 mos)',
      primaryMentor: 'Meera Sen (Primary Specialist)',
      weekendMentor: 'Meera Sen',
      campusCenter: 'OA L01',
      attendance: 98,
      attendancePresent: 49,
      attendanceTotal: 50,
      syllabusDone: 90,
      syllabusUnitsDone: 27,
      syllabusTotalUnits: 30,
      avgScore: 92,
      status: 'Thriving',
      stage: 'Exemplary',
      assignedVolunteer: 'Meera Sen (Primary Specialist)',
      volunteerKey: 'Meera Sen',
      enrolledSubjects: ['Basic Math', 'Reading'],
      lastUpdated: 'Oct 23, Storytelling Badge',
      coordinatorNotes: 'Exceptional primary learner, won Savera campus storytelling badge.',
      attentionStatus: 'Exemplary performance across basic phonics and arithmetic.',
      subjectCurriculum: [
        {
          name: 'Basic Math',
          icon: 'fa-calculator',
          percentage: 92,
          status: 'Ahead',
          chaptersDone: 9,
          totalChapters: 10,
          currentTopic: 'Skip counting by 5s and 10s',
          lastTaught: 'Oct 23',
          mentor: 'Meera Sen'
        },
        {
          name: 'Reading & Phonics',
          icon: 'fa-book-open',
          percentage: 88,
          status: 'Ahead',
          chaptersDone: 8,
          totalChapters: 9,
          currentTopic: 'Short vowel stories & comprehension',
          lastTaught: 'Oct 21',
          mentor: 'Meera Sen'
        }
      ]
    },
    {
      id: 'SAV-2024-073',
      name: 'Karan Singh',
      initials: 'KS',
      badgeColor: 'red',
      grade: 8,
      gradeBand: 'Grade 5-8',
      section: 'Section B',
      school: 'City Govt. Middle School',
      enrolled: '02 Sep 2024 (1 mo)',
      primaryMentor: 'Unassigned',
      weekendMentor: 'Pending',
      campusCenter: 'OA L02',
      attendance: 65,
      attendancePresent: 26,
      attendanceTotal: 40,
      syllabusDone: 34,
      syllabusUnitsDone: 12,
      syllabusTotalUnits: 36,
      avgScore: 40,
      status: 'Pending Volunteer',
      stage: 'Critical',
      assignedVolunteer: 'Unassigned',
      volunteerKey: 'Unassigned',
      enrolledSubjects: ['Science', 'Mathematics'],
      lastUpdated: '6 days ago, Diagnostic Taken',
      coordinatorNotes: 'Urgent intake! Needs volunteer tutor assigned immediately for foundational arithmetic.',
      attentionStatus: 'Needs immediate volunteer pairing and remedial bootcamp.',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 30,
          status: 'Critical',
          chaptersDone: 3,
          totalChapters: 10,
          currentTopic: 'Rational Numbers & Operations',
          lastTaught: 'Oct 18',
          mentor: 'Pending'
        },
        {
          name: 'Science',
          icon: 'fa-flask',
          percentage: 38,
          status: 'Critical',
          chaptersDone: 4,
          totalChapters: 10,
          currentTopic: 'Crop Production & Agricultural Practices',
          lastTaught: 'Oct 16',
          mentor: 'Pending'
        }
      ]
    },
    {
      id: 'SAV-2024-062',
      name: 'Riya Mondal',
      initials: 'RM',
      badgeColor: 'teal',
      grade: 4,
      gradeBand: 'Grade 1-4',
      section: 'Primary Batch',
      school: 'Savera Campus Center • Room A',
      enrolled: '19 Aug 2023 (1 yr 2 mos)',
      primaryMentor: 'Rohit Das (Mathematics Club)',
      weekendMentor: 'Rohit Das',
      campusCenter: 'OA L01',
      attendance: 89,
      attendancePresent: 40,
      attendanceTotal: 45,
      syllabusDone: 70,
      syllabusUnitsDone: 21,
      syllabusTotalUnits: 30,
      avgScore: 78,
      status: 'Active',
      stage: 'Stage 3/4',
      assignedVolunteer: 'Rohit Das (Mathematics Club)',
      volunteerKey: 'Rohit Das',
      enrolledSubjects: ['English', 'Mathematics'],
      lastUpdated: 'Oct 20, Division Assessment',
      coordinatorNotes: 'Steady progress in division concepts and vocabulary building.',
      attentionStatus: 'Consistent attendance and homework submission.',
      subjectCurriculum: [
        {
          name: 'English',
          icon: 'fa-book-open',
          percentage: 74,
          status: 'On Track',
          chaptersDone: 6,
          totalChapters: 8,
          currentTopic: 'Punctuation and basic creative sentences',
          lastTaught: 'Oct 20',
          mentor: 'Rohit Das'
        },
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 66,
          status: 'On Track',
          chaptersDone: 6,
          totalChapters: 9,
          currentTopic: 'Long division with single digit divisors',
          lastTaught: 'Oct 18',
          mentor: 'Rohit Das'
        }
      ]
    },
    {
      id: 'SAV-2024-015',
      name: 'Sunita Kumari',
      initials: 'SK',
      badgeColor: 'tan',
      grade: 6,
      gradeBand: 'Grade 5-8',
      section: 'Section A',
      school: 'Savera Campus Center • Room B',
      enrolled: '11 Apr 2023 (1 yr 6 mos)',
      primaryMentor: 'Priya Sharma',
      weekendMentor: 'Priya Sharma',
      campusCenter: 'OA L01',
      attendance: 82,
      attendancePresent: 41,
      attendanceTotal: 50,
      syllabusDone: 43,
      syllabusUnitsDone: 16,
      syllabusTotalUnits: 38,
      avgScore: 49,
      status: 'Needs Support',
      stage: 'Needs Attention',
      assignedVolunteer: 'Priya Sharma (Assigned to Me)',
      volunteerKey: 'Priya Sharma',
      enrolledSubjects: ['Science', 'Mathematics'],
      lastUpdated: '4 days ago • Fractions lag',
      coordinatorNotes: 'Foundational fractions lag • Science pacing on track. Recommending co-mentor pairing.',
      attentionStatus: 'Needs Attention (43%) - Foundational fractions lag.',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 40,
          status: 'Needs Remedial',
          chaptersDone: 4,
          totalChapters: 10,
          currentTopic: 'Unlike fractions addition and subtraction',
          lastTaught: 'Oct 19',
          mentor: 'Priya S.'
        },
        {
          name: 'Science',
          icon: 'fa-flask',
          percentage: 58,
          status: 'On Track',
          chaptersDone: 5,
          totalChapters: 9,
          currentTopic: 'Body Movements and Joints',
          lastTaught: 'Oct 17',
          mentor: 'Priya S.'
        }
      ]
    },
    {
      id: 'SAV-2024-099',
      name: 'Rohit Verma',
      initials: 'RV',
      badgeColor: 'tan',
      grade: 11,
      gradeBand: 'Grade 11-12',
      section: 'Science Stream',
      school: 'Sector 8 Govt. Inter College',
      enrolled: '22 May 2023 (1 yr 5 mos)',
      primaryMentor: 'Aman Verma',
      weekendMentor: 'Aman Verma',
      campusCenter: 'OA L04',
      attendance: 79,
      attendancePresent: 39,
      attendanceTotal: 50,
      syllabusDone: 44,
      syllabusUnitsDone: 19,
      syllabusTotalUnits: 43,
      avgScore: 52,
      status: 'Review',
      stage: 'Review',
      assignedVolunteer: 'Aman Verma',
      volunteerKey: 'Aman Verma',
      enrolledSubjects: ['Physics', 'Mathematics'],
      lastUpdated: '5 days ago • Kinematics test',
      coordinatorNotes: 'Physics Kinematics test re-attempt pending. Theoretical grasp is good, numericals need drill.',
      attentionStatus: 'Review (44%) - Physics Kinematics re-attempt queued.',
      subjectCurriculum: [
        {
          name: 'Physics',
          icon: 'fa-atom',
          percentage: 42,
          status: 'Review',
          chaptersDone: 4,
          totalChapters: 10,
          currentTopic: 'Kinematics in 1D and Vectors',
          lastTaught: 'Oct 19',
          mentor: 'Aman Verma'
        },
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: 46,
          status: 'Review',
          chaptersDone: 5,
          totalChapters: 11,
          currentTopic: 'Trigonometric Functions & Graphs',
          lastTaught: 'Oct 16',
          mentor: 'Aman Verma'
        }
      ]
    }
  ],
  mentors: [
    {
      id: 'MENT-001',
      name: 'Priya Sharma',
      initials: 'PS',
      subject: 'Mathematics',
      college: 'B.Tech 3rd Year',
      hoursLogged: 42,
      sessionsCompleted: 24,
      totalSessionsTarget: 24,
      attendanceRate: 100,
      activeLearnersCount: 6
    },
    {
      id: 'MENT-002',
      name: 'Aman Verma',
      initials: 'AV',
      subject: 'Physics',
      college: 'B.Sc 2nd Year',
      hoursLogged: 38,
      sessionsCompleted: 22,
      totalSessionsTarget: 22,
      attendanceRate: 100,
      activeLearnersCount: 5
    },
    {
      id: 'MENT-003',
      name: 'Sneha Rao',
      initials: 'SR',
      subject: 'Basic English',
      college: 'English Dept.',
      hoursLogged: 36,
      sessionsCompleted: 20,
      totalSessionsTarget: 20,
      attendanceRate: 100,
      activeLearnersCount: 5
    },
    {
      id: 'MENT-004',
      name: 'Vikram Joshi',
      initials: 'VJ',
      subject: 'Physics & STEM',
      college: 'M.Sc Physics',
      hoursLogged: 34,
      sessionsCompleted: 18,
      totalSessionsTarget: 18,
      attendanceRate: 98,
      activeLearnersCount: 4
    },
    {
      id: 'MENT-005',
      name: 'Arjun Nair',
      initials: 'AN',
      subject: 'Chemistry & Board Prep',
      college: 'B.Tech Chem Engg',
      hoursLogged: 30,
      sessionsCompleted: 16,
      totalSessionsTarget: 16,
      attendanceRate: 96,
      activeLearnersCount: 4
    },
    {
      id: 'MENT-006',
      name: 'Meera Sen',
      initials: 'MS',
      subject: 'Primary Education',
      college: 'B.Ed Final Yr',
      hoursLogged: 32,
      sessionsCompleted: 17,
      totalSessionsTarget: 17,
      attendanceRate: 100,
      activeLearnersCount: 4
    }
  ],
  teachingSessions: [
    {
      id: 'SESS-2024-101',
      date: 'Oct 24, 2024',
      time: '3:30 PM - 5:00 PM',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      volunteerName: 'Priya Sharma',
      volunteerInitials: 'PS',
      subject: 'Mathematics',
      room: 'Room B',
      chapter: 'Chapter 4: Linear Equations in One Variable',
      topic: 'Linear Equations (Transposition method, Ex 4.1 Q1-Q8)',
      understandingText: 'Got the hang of it',
      understandingPercent: 80,
      understandingTag: 'Good',
      participation: 'High (Active)',
      handoverNote: 'Rahul grasps variable substitution smoothly. Please review negative sign transposition before starting Q9 next class.',
      stumblingBlocks: 'Struggles with negative sign transposition when shifting terms across equal sign (e.g. 3x - 7 = 11). Next volunteer please review Q7-Q10 before starting word problems.',
      homeworkAssigned: 'Solve NCERT Exercise 4.1 remaining Questions 9 to 14 in the green class notebook.',
      homeworkDeadline: 'Tomorrow / Next Session (Oct 25, 2024)'
    },
    {
      id: 'SESS-2024-098',
      date: 'Oct 22, 2024',
      time: '4:00 PM - 5:30 PM',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      volunteerName: 'Aman Verma',
      volunteerInitials: 'AV',
      subject: 'Science',
      room: 'Lab Demo',
      chapter: 'Acids, Bases & Salts',
      topic: 'Acids & Bases (Litmus paper test experiment demonstration & pH indicators)',
      understandingText: 'Aced it!',
      understandingPercent: 95,
      understandingTag: 'Excellent',
      participation: 'High (Active)',
      handoverNote: 'Extremely attentive during neutralization reaction demo. Completed table diagram with full accuracy.',
      stumblingBlocks: 'None observed. Concept well assimilated.',
      homeworkAssigned: 'Draw and label Human Digestive System diagram in practical folder.',
      homeworkDeadline: 'Oct 22, 2024'
    },
    {
      id: 'SESS-2024-095',
      date: 'Oct 20, 2024',
      time: '3:30 PM - 5:00 PM',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      volunteerName: 'Rohan Roy',
      volunteerInitials: 'RR',
      subject: 'English',
      room: 'Reading Corner',
      chapter: 'Silent Letters & Reading Fluency',
      topic: 'Prepositions & Silent letters reading comprehension',
      understandingText: 'Got the hang of it',
      understandingPercent: 82,
      understandingTag: 'Good',
      participation: 'Moderate',
      handoverNote: 'Practiced pronunciation for "thought" and "through". Reading pace noticeably improved since last month.',
      stumblingBlocks: 'Hesitates slightly with irregular past participles.',
      homeworkAssigned: 'Grammar Tenses Worksheet Exercises A & B.',
      homeworkDeadline: 'Oct 28, 2024'
    },
    {
      id: 'SESS-2024-092',
      date: 'Oct 21, 2024',
      time: '5:15 PM - 6:30 PM',
      studentId: 'SAV-2024-031',
      studentName: 'Sneha Gupta',
      volunteerName: 'Neha Sen',
      volunteerInitials: 'NS',
      subject: 'English & Social Studies',
      room: 'Room B',
      chapter: 'The Village Panchayat',
      topic: 'Reading Comprehension & Local Government Structures',
      understandingText: 'Got the hang of it',
      understandingPercent: 85,
      understandingTag: 'Good',
      participation: 'Moderate',
      handoverNote: 'Sneha finished reading "The Village Panchayat" chapter. She needs assistance structuring short descriptive answers. Encourage her to speak aloud before writing.',
      stumblingBlocks: 'Drafting multi-sentence answers independently without verbal prompt.',
      homeworkAssigned: 'Maths Exercise 7.1 Area and Perimeter problems.',
      homeworkDeadline: 'Nov 4, 2024'
    }
  ],
  assessments: [
    {
      id: 'ASS-2024-001',
      date: 'Oct 24, 2024',
      assessmentTitle: 'Mid-Term Paper 1',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      cohort: 'Grade 8 • Roll #04',
      grade: 7,
      subject: 'Mathematics',
      topic: 'Algebraic Equations & Factors',
      score: 42,
      total: 50,
      percentage: 84,
      status: 'Mastery',
      badgeClass: 'badge-success',
      evaluator: 'Priya Sharma',
      evaluatorRole: 'Volunteer Tutor',
      remarks: 'Solid quadratic simplification. Needs practice on negative transpositions.'
    },
    {
      id: 'ASS-2024-002',
      date: 'Oct 20, 2024',
      assessmentTitle: 'Unit Mastery Test',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      cohort: 'Grade 8 • Roll #04',
      grade: 7,
      subject: 'General Science',
      topic: 'Cell Structure & Microorganisms',
      score: 18,
      total: 20,
      percentage: 90,
      status: 'Distinction',
      badgeClass: 'badge-success',
      evaluator: 'Arjun Nair',
      evaluatorRole: 'Lead STEM Mentor',
      remarks: 'Exceptional neatness in anatomical diagrams and cell organelle differentiation.'
    },
    {
      id: 'ASS-2024-003',
      date: 'Oct 18, 2024',
      assessmentTitle: 'Weekly Quiz #6',
      studentId: 'SAV-2024-088',
      studentName: 'Amit Patel',
      cohort: 'Grade 9 • Roll #12',
      grade: 9,
      subject: 'Physics',
      topic: 'Work, Energy & Motion Laws',
      score: 14,
      total: 30,
      percentage: 47,
      status: 'Needs Attention',
      badgeClass: 'badge-danger',
      evaluator: 'Priya Sharma',
      evaluatorRole: 'Volunteer Tutor',
      remarks: 'Struggling with vector signs. 1-on-1 remedial session scheduled.'
    },
    {
      id: 'ASS-2024-004',
      date: 'Oct 16, 2024',
      assessmentTitle: 'Diagnostic Unit 2',
      studentId: 'SAV-2024-031',
      studentName: 'Sneha Gupta',
      cohort: 'Grade 7 • Roll #09',
      grade: 6,
      subject: 'English Grammar',
      topic: 'Active-Passive & Tense Consistency',
      score: 21,
      total: 25,
      percentage: 84,
      status: 'Proficient',
      badgeClass: 'badge-success',
      evaluator: 'Kavita Rao',
      evaluatorRole: 'Humanities Mentor',
      remarks: 'Strong improvement in pronoun clarity and active voice transitions.'
    }
  ],
  homework: [
    {
      id: 'HW-2024-001',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      grade: 7,
      subject: 'Mathematics',
      title: 'Math Exercise 4.1 (Linear Eq)',
      details: 'Solve NCERT Exercise 4.1 remaining Questions 9 to 14 in the green class notebook.',
      assignedDate: 'Oct 24, 2024',
      dueDate: 'Oct 25, 2024 • 4:00 PM',
      status: 'Due Tomorrow',
      badgeClass: 'badge-danger',
      isCompleted: false,
      progressInfo: 'Review Draft (3/5 done)'
    },
    {
      id: 'HW-2024-002',
      studentId: 'SAV-2024-088',
      studentName: 'Amit Patel',
      grade: 8,
      subject: 'Science',
      title: 'Science: Reproduction in Plants question bank',
      details: 'Syllabus Chapter 3 - solve 10 multiple choice and 3 short notes questions.',
      assignedDate: 'Oct 22, 2024',
      dueDate: 'Oct 27, 2024 • 5:30 PM',
      status: 'Pending',
      badgeClass: 'badge-warning',
      isCompleted: false,
      progressInfo: 'Syllabus Ch 3'
    },
    {
      id: 'HW-2024-003',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      grade: 7,
      subject: 'English',
      title: 'Grammar: Tenses Worksheet',
      details: 'Worksheet PDF - Complete exercises on past perfect and simple past verbs.',
      assignedDate: 'Oct 20, 2024',
      dueDate: 'Oct 28, 2024 • 4:00 PM',
      status: 'Pending',
      badgeClass: 'badge-neutral',
      isCompleted: false,
      progressInfo: 'Worksheet PDF'
    },
    {
      id: 'HW-2024-004',
      studentId: 'SAV-2024-031',
      studentName: 'Sneha Gupta',
      grade: 6,
      subject: 'Mathematics',
      title: 'Maths Exercise 7.1 (Area and Perimeter)',
      details: 'Solve rectangle and square composite figure word problems.',
      assignedDate: 'Oct 21, 2024',
      dueDate: 'Nov 4, 2024 • 4:00 PM',
      status: 'Pending',
      badgeClass: 'badge-neutral',
      isCompleted: false,
      progressInfo: 'Worksheet PDF'
    },
    {
      id: 'HW-2024-005',
      studentId: 'SAV-2024-088',
      studentName: 'Amit Patel',
      grade: 8,
      subject: 'English',
      title: 'Grammar: Punctuations Worksheet',
      details: 'Punctuate paragraph using quotation marks and apostrophes.',
      assignedDate: 'Oct 22, 2024',
      dueDate: 'Oct 28, 2024 • 4:00 PM',
      status: 'Pending',
      badgeClass: 'badge-neutral',
      isCompleted: false,
      progressInfo: 'Worksheet PDF'
    },
    {
      id: 'HW-2024-006',
      studentId: 'SAV-2024-042',
      studentName: 'Rahul Sharma',
      grade: 7,
      subject: 'Science',
      title: 'Human Digestive System Diagram',
      details: 'Neat coloring and labeled parts (stomach, liver, small intestine). Reviewed by Aman.',
      assignedDate: 'Oct 20, 2024',
      dueDate: 'Submitted Oct 22',
      status: 'Graded: A',
      badgeClass: 'badge-success',
      isCompleted: true,
      progressInfo: 'Completed & Graded'
    }
  ],
  curriculumMastery: [
    {
      subject: 'Mathematics',
      symbol: 'Σ',
      percentage: 62,
      subtopics: 'Algebra • Geometry • Calculus',
      statusLabel: '3 flagged units',
      statusType: 'warning'
    },
    {
      subject: 'Natural Sciences',
      symbol: '⚗',
      percentage: 74,
      subtopics: 'Mechanics • Organic • Optics',
      statusLabel: 'On pace',
      statusType: 'success'
    },
    {
      subject: 'Language & Lit',
      symbol: '📖',
      percentage: 78,
      subtopics: 'Grammar • Prose • Spoken Club',
      statusLabel: '+12% over goal',
      statusType: 'success'
    },
    {
      subject: 'Social Studies',
      symbol: '🏛',
      percentage: 56,
      subtopics: 'Civics • Modern History',
      statusLabel: 'Target: 70% by Dec',
      statusType: 'neutral'
    }
  ],
  pendingSubmissions: [
    {
      id: 'PEND-01',
      name: 'Rohan K.',
      subject: 'Chemistry',
      task: 'Session Log #409 (52h overdue)',
      overdueHours: 52
    },
    {
      id: 'PEND-02',
      name: 'Meera Sen',
      subject: 'Grade 5 English',
      task: 'Quiz Marks Update (64h overdue)',
      overdueHours: 64
    }
  ]
};

/**
 * DataStore Controller
 */
const DataStore = {
  init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      this.resetToDefaults();
    }
  },

  resetToDefaults() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    console.log('LearnSphere DataStore initialized with default dataset.');
    return INITIAL_DATA;
  },

  getRawData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return this.resetToDefaults();
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error('Failed to parse localStorage data, resetting...', e);
      return this.resetToDefaults();
    }
  },

  saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    // Dispatch custom event for reactive UI components across the page
    window.dispatchEvent(new CustomEvent('learnsphere:data-updated', { detail: data }));
  },

  // --------------------------------------------------------------------------
  // Students Operations
  // --------------------------------------------------------------------------
  getStudents(filterFn = null) {
    const data = this.getRawData();
    if (typeof filterFn === 'function') {
      return data.students.filter(filterFn);
    }
    return data.students;
  },

  getStudentById(id) {
    const students = this.getStudents();
    return students.find(s => s.id === id) || null;
  },

  addStudent(studentData) {
    const data = this.getRawData();
    const newId = 'SAV-2024-' + String(Math.floor(100 + Math.random() * 900));
    
    // Compute initials & colors
    const names = (studentData.name || 'Student').trim().split(' ');
    const initials = names.length > 1 ? (names[0][0] + names[names.length - 1][0]).toUpperCase() : names[0].substring(0, 2).toUpperCase();
    
    const gradeNum = parseInt(studentData.grade, 10) || 5;
    let gradeBand = 'Grade 5-8';
    if (gradeNum <= 4) gradeBand = 'Grade 1-4';
    else if (gradeNum <= 8) gradeBand = 'Grade 5-8';
    else if (gradeNum <= 10) gradeBand = 'Grade 9-10';
    else gradeBand = 'Grade 11-12';

    const newStudent = {
      id: newId,
      name: studentData.name,
      initials: initials,
      badgeColor: 'teal',
      grade: gradeNum,
      gradeBand: gradeBand,
      section: studentData.section || 'Section A',
      school: studentData.school || 'Savera Campus Center',
      enrolled: 'Today (' + new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) + ')',
      primaryMentor: studentData.primaryMentor || 'Unassigned',
      weekendMentor: 'TBD',
      campusCenter: studentData.campusCenter || 'OA L01',
      attendance: 100,
      attendancePresent: 1,
      attendanceTotal: 1,
      syllabusDone: parseInt(studentData.syllabusDone, 10) || 10,
      syllabusUnitsDone: 2,
      syllabusTotalUnits: 25,
      avgScore: parseInt(studentData.avgScore, 10) || 75,
      status: studentData.status || 'Active',
      stage: 'Stage 1/5',
      assignedVolunteer: studentData.primaryMentor || 'Unassigned',
      volunteerKey: studentData.primaryMentor ? studentData.primaryMentor.split(' ')[0] : 'Unassigned',
      enrolledSubjects: Array.isArray(studentData.enrolledSubjects) ? studentData.enrolledSubjects : ['Mathematics', 'Science'],
      lastUpdated: 'Just now • Enrolled',
      coordinatorNotes: studentData.coordinatorNotes || 'Newly enrolled learner at Savera Community.',
      attentionStatus: 'New intake. Mentor orientation pending.',
      subjectCurriculum: [
        {
          name: 'Mathematics',
          icon: 'fa-calculator',
          percentage: parseInt(studentData.syllabusDone, 10) || 10,
          status: 'Starting',
          chaptersDone: 1,
          totalChapters: 10,
          currentTopic: 'Foundational Baseline Review',
          lastTaught: 'Today',
          mentor: studentData.primaryMentor || 'Unassigned'
        }
      ]
    };

    data.students.unshift(newStudent);
    data.stats.enrolledStudents += 1;
    this.saveData(data);
    return newStudent;
  },

  updateStudent(id, updatedFields) {
    const data = this.getRawData();
    const index = data.students.findIndex(s => s.id === id);
    if (index !== -1) {
      data.students[index] = { ...data.students[index], ...updatedFields };
      this.saveData(data);
      return data.students[index];
    }
    return null;
  },

  deleteStudent(id) {
    const data = this.getRawData();
    const prevLength = data.students.length;
    data.students = data.students.filter(s => s.id !== id);
    if (data.students.length !== prevLength) {
      data.stats.enrolledStudents = Math.max(0, data.stats.enrolledStudents - 1);
      this.saveData(data);
      return true;
    }
    return false;
  },

  // --------------------------------------------------------------------------
  // Teaching Sessions Operations (Daily Teaching Update)
  // --------------------------------------------------------------------------
  getTeachingSessions(studentId = null) {
    const data = this.getRawData();
    if (studentId) {
      return data.teachingSessions.filter(s => s.studentId === studentId);
    }
    return data.teachingSessions;
  },

  addTeachingSession(sessionPayload) {
    const data = this.getRawData();
    const newSession = {
      id: 'SESS-' + Date.now(),
      date: sessionPayload.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: sessionPayload.duration || '1 Hour 30 Mins (Standard)',
      studentId: sessionPayload.studentId,
      studentName: sessionPayload.studentName,
      volunteerName: sessionPayload.volunteerName || 'Priya Sharma',
      volunteerInitials: 'PS',
      subject: sessionPayload.subject || 'Mathematics',
      room: sessionPayload.room || 'Room B',
      chapter: sessionPayload.chapter || 'Linear Equations',
      topic: sessionPayload.topic || sessionPayload.chapter,
      understandingText: sessionPayload.understandingText || 'Got the hang of it',
      understandingPercent: sessionPayload.understandingPercent || 80,
      understandingTag: sessionPayload.understandingPercent >= 90 ? 'Excellent' : sessionPayload.understandingPercent >= 75 ? 'Good' : 'Needs Review',
      participation: sessionPayload.participation || 'High (Active)',
      handoverNote: sessionPayload.handoverNote || '',
      stumblingBlocks: sessionPayload.stumblingBlocks || '',
      homeworkAssigned: sessionPayload.homeworkAssigned || '',
      homeworkDeadline: sessionPayload.homeworkDeadline || 'Next Session'
    };

    data.teachingSessions.unshift(newSession);

    // Update global and volunteer session stats
    data.stats.sessionsCompleted += 1;
    data.stats.volunteerMonthSessions += 1;
    data.stats.volunteerHours += 1.5;

    // Update the student's progress and syllabus
    const student = data.students.find(s => s.id === sessionPayload.studentId);
    if (student) {
      if (sessionPayload.updatedProgress) {
        student.syllabusDone = parseInt(sessionPayload.updatedProgress, 10);
      }
      student.lastUpdated = 'Today • Period ' + Math.floor(1 + Math.random() * 4);
      
      // Update or add subject curriculum item
      const subj = student.subjectCurriculum.find(sc => sc.name.toLowerCase() === (sessionPayload.subject || '').toLowerCase());
      if (subj) {
        if (sessionPayload.updatedProgress) subj.percentage = parseInt(sessionPayload.updatedProgress, 10);
        subj.currentTopic = sessionPayload.chapter || subj.currentTopic;
        subj.lastTaught = 'Today';
        subj.mentor = 'Priya S.';
      }

      // If homework was given, automatically record homework
      if (sessionPayload.homeworkAssigned) {
        const newHw = {
          id: 'HW-' + Date.now(),
          studentId: student.id,
          studentName: student.name,
          grade: student.grade,
          subject: sessionPayload.subject || 'Mathematics',
          title: sessionPayload.homeworkAssigned.substring(0, 45) + (sessionPayload.homeworkAssigned.length > 45 ? '...' : ''),
          details: sessionPayload.homeworkAssigned,
          assignedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          dueDate: sessionPayload.homeworkDeadline || 'Next Session',
          status: 'Pending',
          badgeClass: 'badge-warning',
          isCompleted: false,
          progressInfo: 'Assigned today'
        };
        data.homework.unshift(newHw);
      }
    }

    this.saveData(data);
    this.clearDraftSession();
    return newSession;
  },

  // Draft operations for Daily Teaching Log
  saveDraftSession(draft) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  },

  getDraftSession() {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  clearDraftSession() {
    localStorage.removeItem(DRAFT_KEY);
  },

  // --------------------------------------------------------------------------
  // Assessments Operations
  // --------------------------------------------------------------------------
  getAssessments(filterFn = null) {
    const data = this.getRawData();
    if (typeof filterFn === 'function') {
      return data.assessments.filter(filterFn);
    }
    return data.assessments;
  },

  addAssessment(assessmentData) {
    const data = this.getRawData();
    const score = parseFloat(assessmentData.score) || 0;
    const total = parseFloat(assessmentData.total) || 50;
    const pct = Math.round((score / total) * 100);

    let status = 'Proficient';
    let badgeClass = 'badge-success';
    if (pct >= 90) {
      status = 'Distinction';
      badgeClass = 'badge-success';
    } else if (pct >= 75) {
      status = 'Mastery';
      badgeClass = 'badge-success';
    } else if (pct >= 50) {
      status = 'Developing';
      badgeClass = 'badge-warning';
    } else {
      status = 'Flagged Remedial';
      badgeClass = 'badge-danger';
    }

    const student = data.students.find(s => s.id === assessmentData.studentId);
    const newAssessment = {
      id: 'ASS-' + Date.now(),
      date: assessmentData.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      assessmentTitle: assessmentData.assessmentTitle || 'Diagnostic Unit',
      studentId: assessmentData.studentId,
      studentName: student ? student.name : assessmentData.studentName,
      cohort: student ? `Grade ${student.grade} • Roll #${student.id.slice(-2)}` : 'Savera Cohort',
      grade: student ? student.grade : 7,
      subject: assessmentData.subject,
      topic: assessmentData.topic || assessmentData.assessmentTitle,
      score: score,
      total: total,
      percentage: pct,
      status: status,
      badgeClass: badgeClass,
      evaluator: assessmentData.evaluator || 'Priya Sharma',
      evaluatorRole: assessmentData.evaluatorRole || 'Volunteer Tutor',
      remarks: assessmentData.remarks || 'Assessment evaluated and recorded.'
    };

    data.assessments.unshift(newAssessment);

    // If score is below 50%, flag student for remedial
    if (student) {
      if (pct < 50) {
        student.status = 'Needs Support';
        student.stage = 'Needs Attention';
        student.attentionStatus = `Flagged in ${assessmentData.subject} (${pct}%). Remedial scheduled.`;
        data.stats.urgentAttention = Math.max(5, data.stats.urgentAttention + 1);
      }
      // Re-calculate average score
      const studentAss = data.assessments.filter(a => a.studentId === student.id);
      if (studentAss.length > 0) {
        const sum = studentAss.reduce((acc, curr) => acc + curr.percentage, 0);
        student.avgScore = Math.round(sum / studentAss.length);
      }
    }

    this.saveData(data);
    return newAssessment;
  },

  // --------------------------------------------------------------------------
  // Homework Operations
  // --------------------------------------------------------------------------
  getHomework(filterFn = null) {
    const data = this.getRawData();
    if (typeof filterFn === 'function') {
      return data.homework.filter(filterFn);
    }
    return data.homework;
  },

  addHomework(hwData) {
    const data = this.getRawData();
    const student = data.students.find(s => s.id === hwData.studentId);
    const newHw = {
      id: 'HW-' + Date.now(),
      studentId: hwData.studentId,
      studentName: student ? student.name : hwData.studentName,
      grade: student ? student.grade : 7,
      subject: hwData.subject,
      title: hwData.title,
      details: hwData.details || '',
      assignedDate: hwData.assignedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      dueDate: hwData.dueDate,
      status: 'Pending',
      badgeClass: 'badge-warning',
      isCompleted: false,
      progressInfo: hwData.progressInfo || 'Worksheet PDF'
    };

    data.homework.unshift(newHw);
    this.saveData(data);
    return newHw;
  },

  updateHomeworkStatus(id, newStatus, isCompleted = true) {
    const data = this.getRawData();
    const hw = data.homework.find(h => h.id === id);
    if (hw) {
      hw.status = newStatus;
      hw.isCompleted = isCompleted;
      hw.badgeClass = isCompleted ? 'badge-success' : 'badge-warning';
      this.saveData(data);
      return hw;
    }
    return null;
  },

  // --------------------------------------------------------------------------
  // Mentors Operations
  // --------------------------------------------------------------------------
  getMentors() {
    return this.getRawData().mentors;
  },

  addMentor(mentorData) {
    const data = this.getRawData();
    const names = (mentorData.name || 'Mentor').trim().split(' ');
    const initials = names.length > 1 ? (names[0][0] + names[names.length - 1][0]).toUpperCase() : names[0].substring(0, 2).toUpperCase();

    const newMentor = {
      id: 'MENT-' + Date.now(),
      name: mentorData.name,
      initials: initials,
      subject: mentorData.subject || 'General STEM',
      college: mentorData.college || 'Collegiate Mentor',
      hoursLogged: 0,
      sessionsCompleted: 0,
      totalSessionsTarget: 20,
      attendanceRate: 100,
      activeLearnersCount: 0
    };

    data.mentors.unshift(newMentor);
    data.stats.collegiateMentors += 1;
    this.saveData(data);
    return newMentor;
  },

  // --------------------------------------------------------------------------
  // Attendance & Remedial Actions
  // --------------------------------------------------------------------------
  markAttendance(studentId, isPresent = true) {
    const data = this.getRawData();
    const student = data.students.find(s => s.id === studentId);
    if (student) {
      student.attendanceTotal += 1;
      if (isPresent) {
        student.attendancePresent += 1;
      }
      student.attendance = Math.round((student.attendancePresent / student.attendanceTotal) * 100);
      student.lastUpdated = 'Today • Attendance Marked (' + (isPresent ? 'Present' : 'Absent') + ')';
      this.saveData(data);
      return student;
    }
    return null;
  },

  scheduleRemedial(studentId, date = 'Tomorrow', topic = 'Special 1-on-1 Coaching') {
    const data = this.getRawData();
    const student = data.students.find(s => s.id === studentId);
    if (student) {
      student.attentionStatus = `Remedial scheduled for ${date} on "${topic}". Pair mentor active.`;
      this.saveData(data);
      return student;
    }
    return null;
  },

  // --------------------------------------------------------------------------
  // Exports (CSV & JSON)
  // --------------------------------------------------------------------------
  exportCSV(type = 'students') {
    const data = this.getRawData();
    let csvContent = '';
    let filename = `learnsphere_${type}_${new Date().toISOString().slice(0, 10)}.csv`;

    if (type === 'students') {
      const headers = ['ID', 'Name', 'Grade', 'Section', 'Primary Mentor', 'Attendance %', 'Syllabus %', 'Status', 'Last Updated'];
      const rows = data.students.map(s => [
        `"${s.id}"`,
        `"${s.name}"`,
        `"${s.grade}"`,
        `"${s.section}"`,
        `"${s.primaryMentor}"`,
        `"${s.attendance}%"`,
        `"${s.syllabusDone}%"`,
        `"${s.status}"`,
        `"${s.lastUpdated}"`
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    } else if (type === 'assessments') {
      const headers = ['ID', 'Date', 'Student', 'Cohort', 'Subject', 'Assessment Title', 'Score', 'Total', 'Percentage', 'Evaluator'];
      const rows = data.assessments.map(a => [
        `"${a.id}"`,
        `"${a.date}"`,
        `"${a.studentName}"`,
        `"${a.cohort}"`,
        `"${a.subject}"`,
        `"${a.assessmentTitle}"`,
        `"${a.score}"`,
        `"${a.total}"`,
        `"${a.percentage}%"`,
        `"${a.evaluator}"`
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    } else if (type === 'curriculum') {
      const headers = ['Subject', 'Mastery Percentage', 'Subtopics Covered', 'Status'];
      const rows = data.curriculumMastery.map(c => [
        `"${c.subject}"`,
        `"${c.percentage}%"`,
        `"${c.subtopics}"`,
        `"${c.statusLabel}"`
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  exportJSONSnapshot() {
    const data = this.getRawData();
    const snapshot = {
      organization: 'Savera Community Initiative',
      platform: 'LearnSphere',
      timestamp: new Date().toISOString(),
      governancePolicy: 'Free Education Policy 2024 compliance certified',
      data: data
    };
    const jsonString = JSON.stringify(snapshot, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `learnsphere_snapshot_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Initialize immediately upon loading script
DataStore.init();

if (typeof window !== 'undefined') {
  window.DataStore = DataStore;
}

